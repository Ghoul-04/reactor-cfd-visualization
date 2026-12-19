/* Run from tools after installing playwright-core. See ../README.md. */
const { chromium } = require('playwright-core')
const { spawn, execFileSync } = require('node:child_process')
const { once } = require('node:events')
const path = require('node:path')
const { pathToFileURL } = require('node:url')
const fs = require('node:fs')
const assert = require('node:assert/strict')
const root = path.resolve(__dirname, '..')
const target = pathToFileURL(path.join(root, 'offline', 'reactor-offline.html')).href
const movie = k => path.join(root, 'videos', 'Reactor_' + k + 'D_startup.mp4')
const selected = process.argv[2] || 'check'
const frame = async (page,k,n) => Buffer.from(await page.evaluate(([k,n]) => window.frame(k,n), [k,n]), 'base64')
async function encode(page,k) {
  const filename = movie(k)
  const temp = filename.replace('.mp4','.rendering.mp4')
  const ff = spawn('ffmpeg', [
    '-loglevel','error','-hide_banner','-y','-f','image2pipe','-vcodec','png',
    '-framerate','30','-i','pipe:0','-an','-c:v','libx264','-preset','medium',
    '-crf','18','-pix_fmt','yuv420p','-r','30','-movflags','+faststart',temp
  ], {stdio:['pipe','inherit','inherit'],windowsHide:true})
  const finished = once(ff, 'exit')
  try {
    for (let i = 0; i < 600; ++i) {
      const png = await frame(page,k,i)
      if (!ff.stdin.write(png)) await once(ff.stdin,'drain')
      if (i % 60 === 0) console.log(k+'D', i+'/600')
    }
    ff.stdin.end()
    assert.equal((await finished)[0],0)
    inspectMovie(temp)
    fs.renameSync(temp,filename)
  } catch (err) {
    ff.kill()
    throw err
  }
}
function inspectMovie(file) {
  const probe = execFileSync('ffprobe', [
    '-v','error','-select_streams','v:0','-show_entries',
    'stream=codec_name,width,height,avg_frame_rate,pix_fmt,nb_frames,duration','-of','json',file
  ],{windowsHide:true})
  const v = JSON.parse(probe).streams[0]
  assert.deepEqual([v.codec_name,v.width,v.height,v.avg_frame_rate,v.pix_fmt,+v.nb_frames,+v.duration],
                  ['h264',1920,1080,'30/1','yuv420p',600,20])
  console.log(path.basename(file), 'H.264, 1920 × 1080, 30 fps, 600 frames, 20 s')
}
async function check(page) {
  await page.goto(target)
  await page.waitForSelector('#fig[data-ready="3d"]')
  await page.locator('#checks').click()
  const rows = await page.locator('#detail .row').allTextContents()
  assert(rows.length >= 10 && rows.every(s=>s.includes('✓')))
  console.log(rows.join('\n'))
  await page.locator('#close').click()
  await page.getByRole('button',{name:'Laminar',exact:true}).click()
  assert.equal(await page.locator('#v11').textContent(),'0.7238')
  await page.getByRole('button',{name:'Turbulent',exact:true}).click()
  assert.equal(await page.locator('#v10').textContent(),'0.7920')
  for (const name of ['3d_turbulent_rate','3d_laminar_rate','2d_fields_steady','plot_validation','plot_radial']) {
    const data = fs.readFileSync(path.join(root,'images',name+'.png'))
    assert.equal(data.subarray(1,4).toString(),'PNG')
    assert.deepEqual([data.readUInt32BE(16), data.readUInt32BE(20)],[1920,1080])
  }
  console.log('Five full-HD PNGs verified')
  for (let k of [2,3]) inspectMovie(movie(k))
}
;(async()=>{
  assert(['2','3','all','check'].includes(selected),'Use 2, 3, all or check')
  const options = process.env.CHROME_PATH ? {executablePath:process.env.CHROME_PATH} : {channel:'chrome'}
  const browser = await chromium.launch({...options,headless:true,args:['--enable-unsafe-swiftshader','--disable-background-timer-throttling']})
  try {
    const ctx = await browser.newContext({offline:true,viewport:{width:1600,height:900}})
    const page = await ctx.newPage()
    const requests = [], errors = []
    page.on('request', r=>{if(!/^(file|data|blob):/.test(r.url()))requests.push(r.url())})
    page.on('pageerror',e=>errors.push(e.message))
    if (selected==='check') await check(page)
    else {
      await page.goto(target+'#render')
      await page.evaluate(async()=>{
        await Promise.all(['500 24px Inter','650 48px "Space Grotesk"'].map(s=>document.fonts.load(s)))
        await document.fonts.ready
      })
      for (const k of selected==='all'?[2,3]:[+selected]) await encode(page,k)
    }
    assert.deepEqual(requests,[])
    assert.deepEqual(errors,[])
    console.log('Offline test passed with zero external requests')
  } finally { await browser.close() }
})().catch(err=>{console.error(err);process.exitCode=1})

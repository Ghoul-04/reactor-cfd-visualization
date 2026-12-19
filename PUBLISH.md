# Publish the reactor on GitHub

These instructions use Windows PowerShell, Git and GitHub CLI. The public project name is **reactor-cfd-visualization**. Sign in only through GitHub’s own browser window.

## 1. Open the project and confirm the account

Extract the ZIP. Open the folder containing `index.html` in File Explorer. Right-click in the folder and choose **Open in Terminal**. Use a PowerShell tab and run each block in order in that same tab. If a command reports an error, stop before the next block.

```powershell
Get-Item .\index.html, .\offline\reactor-offline.html, .\videos\*.mp4
git --version
gh --version
gh auth login --hostname github.com --git-protocol https --web
gh auth setup-git
$owner = gh api user --jq .login
$accountId = gh api user --jq .id
$name = "reactor-cfd-visualization"
$repo = "$owner/$name"
$site = "https://$owner.github.io/$name/"
Write-Output "Account $owner  |  Repository $repo  |  Expected site $site"
```

Confirm the displayed account is the one you intend to publish from. If the repo already exists, inspect it before proceeding. The steps below assume a new repository.

## 2. Create the first commit and public repository

These commands use your GitHub username and GitHub’s private commit email for this repository. They leave your global Git settings alone.

```powershell
git init -b main
git config --local user.name "$owner"
git config --local user.email "${accountId}+${owner}@users.noreply.github.com"
git add -- index.html offline videos images tools README.md PUBLISH.md LICENSE THIRD-PARTY-NOTICES.txt .gitignore .nojekyll
git status --short
git commit -m "Publish Group 26 reactor visualization and start-up videos"
gh repo create "$repo" --public --source=. --remote=origin --push
gh repo view "$repo" --web
```

The [GitHub CLI repository command](https://cli.github.com/manual/gh_repo_create) creates the remote and pushes `main`.

**Website alternative for creating the repository** — After the commit, replace the two `gh repo` lines above with these steps. Open [New repository](https://github.com/new), choose your personal account and enter `reactor-cfd-visualization`. Choose **Public** and leave README, license and .gitignore initialization off. Click **Create repository**. Then run the following in the same terminal.

```powershell
git remote add origin "https://github.com/$repo.git"
git push -u origin main
```

## 3. Enable Pages and verify it

1. Open the repository and select **Settings → Pages**.
2. Under **Build and deployment**, set **Source** to **Deploy from a branch**.
3. Select **main** and **/(root)**. Click **Save**.
4. In **Actions**, wait for the Pages deployment to succeed. Return to **Settings → Pages** and click **Visit site**. See [GitHub’s branch publishing guide](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site).
5. Verify the address and HTML from PowerShell. A custom domain can change the published address, so use the URL GitHub returns.

```powershell
$site = gh api "repos/$repo/pages" --jq .html_url
$response = Invoke-WebRequest -UseBasicParsing -Uri $site
if ($response.StatusCode -ne 200 -or $response.Content -notmatch "Isothermal Tubular Reactor") { throw "The deployed reactor was not found" }
Write-Output "Verified HTML at $site"
Start-Process $site
```

Confirm the reactor appears in the browser. Open **Model checks ✓**, switch to **2-D Field Maps** and press **Space**. Check that the clock advances and the four fronts move.

## 4. Publish v1.0 with three assets

Choose one of the two methods.

**PowerShell**

```powershell
gh release create v1.0 ".\offline\reactor-offline.html" ".\videos\Reactor_3D_startup.mp4" ".\videos\Reactor_2D_startup.mp4" --repo "$repo" --target main --title "Isothermal Tubular Reactor v1.0" --notes "Interactive Group 26 reactor, offline HTML and two full-HD start-up videos. Live page $site"
gh release view v1.0 --repo "$repo" --json url,assets --jq '{url,files:[.assets[].name]}'
```

The [release command](https://cli.github.com/manual/gh_release_create) creates the tag on `main`, uploads the assets and publishes the release.

**GitHub website**

1. On the repository home page, open **Releases → Draft a new release** or **Create a new release**.
2. Open **Choose a tag**, type `v1.0`, create that tag and select **main** as the target.
3. Enter **Isothermal Tubular Reactor v1.0** as the title. Include your Pages link in the description.
4. Drag `offline/reactor-offline.html` and both MP4s from `videos/` into the attachment area. Wait for all three uploads to finish.
5. Click **Publish release**. Expand **Assets** and verify the three filenames. See [GitHub’s release guide](https://docs.github.com/en/repositories/releasing-projects-on-github/managing-releases-in-a-repository).

Download the HTML asset once and open it with Wi-Fi off to confirm the standalone copy works.

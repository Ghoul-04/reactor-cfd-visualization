# Isothermal tubular reactor

**University of Basra · Group 26 · Reactor Design · Homework 4, Q4**

The turbulent reactor reaches a mixing-cup conversion of **0.792**. The segregated laminar model reaches **0.7238** at the same nominal residence time. The plots compare both with an ideal PFR and the OpenFOAM values supplied for the assignment.

![Turbulent reactor with a longitudinal cutaway, a reaction-rate scale and three radial sections](images/3d_turbulent_rate.png)

## Classroom use

- [Open the student view](https://ghoul-04.github.io/reactor-cfd-visualization/). On a phone, tap **Play** and switch between **Turbulent**, **Laminar** and **Compare**. Drag to rotate the tube, pinch to zoom or tap a field to inspect it. The three-dot menu contains exports and model checks.
- [Open presentation mode](https://ghoul-04.github.io/reactor-cfd-visualization/#present) on a laptop. Select **QR** to display the student link. The video button plays either movie on demand. Press **P** to toggle presentation mode or **F** for fullscreen. The same presentation controls are available in the downloaded HTML, with the videos supplied separately.
- If the external 3-D library cannot load on campus Wi-Fi, follow the link to the [self-contained edition](https://ghoul-04.github.io/reactor-cfd-visualization/offline/reactor-offline.html). The maps and plots can run without WebGL 2.

## Open the visualization

- **Offline** — Save [reactor-offline.html](offline/reactor-offline.html) and double-click it. The single file embeds Three.js r170, OrbitControls, the two fonts, colour tables, CSS and application code. System fonts provide fallbacks. No server or internet connection is required.
- **Online** — Open the deployed GitHub Pages address. For local testing, open [index.html](index.html) in a modern browser with internet access. The import map loads Three.js and OrbitControls from jsDelivr. See [publication instructions](PUBLISH.md) for the Git commands, Pages settings, live URL check and v1.0 release.
- **Browser** — Use a current browser with WebGL 2 for the 3-D view. Chrome was used for verification. The maps and plots also work without WebGL. Use landscape or fullscreen for the largest figure.

Select **Start-up** and press **Play**, or drag the time slider. Pressing Play directly from Steady also starts the water-displacement sequence. **Reset** restores water at 0 s. **Steady** displays the limiting solution. The marked times on the 0–300 s timeline are τ and 2τ.

| View | What to try |
|---|---|
| 3-D Reactor | Choose a field and flow case. Drag to orbit, right-drag to pan and scroll to zoom. Hover the cut plane, shell or section discs. The cross-section preset isolates x/L = 0.50. |
| 2-D Field Maps | Compare both cases on the same axes. Hover for local values. The vertical coordinate is signed across the diameter. The model uses its absolute value. |
| Plots | Inspect axial validation, radial profiles at mid-length and outlet, or the outlet response. Hover to read curves. The first two plots are steady references. |

**Keyboard** — Space plays or pauses. Keys 1, 2 and 3 select the views. R resets the camera. F toggles fullscreen.

**Export PNG** saves the active scientific figure at 1920 × 1080. **Record video** captures that canvas as a WebM stream targeting 30 fps. Start playback and choose **Stop & save** to download it. Real-time recording depends on browser support and hardware. The supplied MP4s use deterministic frame stepping.

## Media

| Start-up movies | Reference figures |
|---|---|
| [3-D, four simultaneous views](videos/Reactor_3D_startup.mp4) | [Turbulent rate](images/3d_turbulent_rate.png) · [Laminar rate](images/3d_laminar_rate.png) |
| [2-D, four axial and radial fields](videos/Reactor_2D_startup.mp4) | [Steady fields](images/2d_fields_steady.png) · [Axial validation](images/plot_validation.png) · [Radial profiles](images/plot_radial.png) |

## Process and data source

Data: OpenFOAM 3-D CFD, Group 26 report. The supplied assignment specifies 126,000 hexahedral cells and k–ω SST. The turbulent axial data, check points, comparison values, geometry and feed conditions come from that brief. The visualizer reconstructs fields from those data and the analytical models below. No raw OpenFOAM mesh or transient solution was supplied. The tee, fittings and supports are schematic. Only the specified reactor dimensions carry design significance.

The liquid-phase reaction at 16 °C is CH₃COOC₂H₅ (A) + NaOH (B) → CH₃COONa (C) + C₂H₅OH (D).

| Stream | Concentration | Flow |
|---|---|---|
| A, ethyl acetate | 0.30 mol/L | 0.5 L/s |
| B, sodium hydroxide | 0.45 mol/L | 1.0 L/s |
| Mixed inlet | Cₐ₀ = 0.10 mol/L and Cᵦ₀ = 0.30 mol/L | 1.5 L/s |

The inlet ratio θᵦ = 3. The PFR design target is Xₐ = 0.80 at τ = 113.18 s and V = 169.8 L. The tube has D = 0.20 m, R = 0.10 m, L = 5.40 m and L/D = 27. The equivalent ideal CSTR needs 475.1 L at the target conversion. The comparison card uses the common-volume reference conversions from the report.

| Ideal PFR | Turbulent CFD | Laminar CFD | Segregated model | Ideal CSTR |
|---:|---:|---:|---:|---:|
| 0.8000 | 0.7919 | 0.7217 | 0.7238 | 0.6084 |

The six turbulent interpolation nodes end at 0.792. The comparison card retains the additional digit in 0.7919. The laminar CFD value is a separate reference.

## Equations and averaging

Write z = x/L, ρ = |r|/R, and use t in seconds. To preserve the specified residence time, the calculation uses Uᵦ = L/τ = 0.0477116098 m/s, displayed as 0.0477 m/s. The reported length, volume, flow and velocity are rounded design inputs. Changing the drawn radius affects display geometry only.

### Elementary kinetics

~~~text
k = 0.0574 L/(mol·s)
a = CA0 (θB − 1) k = 0.01148 s⁻¹
X(t) = θB [1 − exp(−at)] / [θB − exp(−at)]
CA = CA0 (1 − X)                    CB = CA0 (θB − X)
CC = CD = CA0 X
−rA = 1000 k CA CB = 1000 k CA0² (1 − X)(θB − X)    mmol/(L·s)
~~~

The ideal PFR follows X(zτ). A mixing-cup value of a field g is the velocity-weighted integral ⟨g⟩ = ∫₀¹ 2ρ u(ρ)g(ρ) dρ / Uᵦ. Rates are averaged **after** evaluating the local nonlinear rate law.

### Turbulent reactor, Re = 8,600

The profile u = 1.32 Uᵦ (1 − ρ)^(1/5) has a centreline speed of 0.0630 m/s. The conversion curve M(z) uses Fritsch–Carlson monotone cubic Hermite interpolation. Interior tangents start at adjacent secant means and the monotonicity limiter constrains each interval.

| z | 0.0 | 0.2 | 0.4 | 0.6 | 0.8 | 1.0 |
|---|---:|---:|---:|---:|---:|---:|
| M(z) | 0.000 | 0.308 | 0.501 | 0.632 | 0.725 | 0.792 |
| CFD −rA, mmol/(L·s) | 1.722 | 1.070 | 0.717 | 0.500 | 0.359 | 0.264 |
| Ideal PFR −rA, mmol/(L·s) | 1.722 | 1.065 | 0.706 | 0.488 | 0.347 | 0.253 |

The uniform core extends to ρ = 0.9. Define w = 0.12 [max(0, ρ − 0.9)/0.1]². The unscaled field is Y = M + (1 − M)w. The displayed field is X = M Y / [M + (1 − M)⟨w⟩], with X = 0 at the inlet. The denominator is the analytical flow-weighted mean of Y. Thus ⟨X⟩ = M at every section.

The validation plot retains the supplied rate markers. The analytical PFR rate at z = 0.2 is 1.06925 mmol/(L·s), while the report gives 1.065 mmol/(L·s). The reconstructed turbulent rate there is 1.06936 mmol/(L·s). These differences remain visible in the data and hover values.

### Laminar verification, Re = 1,000

Use u = 2 Uᵦ (1 − ρ²) and X = X(x/u). Downstream at the wall the steady limits are u → 0, X → 1 and −rA → 0. With s = 1 − ρ² the flow weight is 2s ds. The steady outlet integral is ∫₀¹ 2s X(τ/(2s)) ds ≈ 0.723829. Both cases share the stipulated residence time and drawing. The Reynolds numbers identify the two specified cases.

### Start-up from water

At t = 0 all solute concentrations are zero. For t > 0 the inlet is mixed feed. The turbulent occupancy is the Gaussian CDF Φ[(Uᵦ t − x)/(0.06x)] for x > 0. Laminar occupancy is one exactly where t ≥ x/u and zero elsewhere. The local steady concentrations are multiplied by occupancy f. The rate uses these concentrations, so it is multiplied by f². The velocity is present during displacement.

In the transient plots Xₐ is product concentration relative to feed A, fX, and the outlet is its mixing-cup mean. Equivalently, this is product molar flux divided by incoming A molar flux. This definition gives zero in water. In laminar flow the lower integration limit becomes min(1, τ/(2t)) at the outlet.

**Why the videos end with a separate steady reference.** At 2τ = 226.36 s, the laminar outlet has received 93.75% of its steady feed flux. At 250 s the fraction is 1 − (113.18/500)² ≈ 0.9488 and the normalized outlet product flux is 0.6733. The wall has zero velocity, so exact laminar displacement approaches steady state asymptotically. Both movies reach 250 s and then switch to a clearly labelled steady field showing 0.792 and 0.7238. The interactive timeline keeps the exact arrival law through 300 s.

### Visual encoding

| Field | Palette | Fixed interval |
|---|---|---|
| Cₐ | viridis | 0–0.10 mol/L |
| Cᵦ | viridis | 0–0.30 mol/L |
| Xₐ | viridis | 0–1 |
| −rA | inferno | 0–1.75 mmol/(L·s) |
| u | coolwarm | 0–0.13 m/s |

Each case uses 4,000 deterministic circular-section tracers advected along x by the local u(ρ), wrapping to the inlet. The turbulent front separately follows the prescribed bulk dispersion law. The cross-section discs are at z = 0.25, 0.50 and 0.75. The cut plane and inset discs show the field colours directly. Transparent glass, lighting and compositing affect the apparent colour on the shell. Hover values use the equations at the picked coordinates.

## Verification

The **Model checks ✓** panel recalculates the kinetic and flow checks in the browser.

| Quantity | Result |
|---|---:|
| Ideal X(113.18 s) | 0.80000515 → 0.8000 |
| Inlet and ideal outlet −rA | 1.722 and 0.253 mmol/(L·s) |
| Turbulent mixing-cup outlet X | 0.792 |
| Segregated laminar outlet X | 0.723829, within ±0.0005 |
| Centreline / bulk velocity, turbulent and laminar | 1.32 and 2.00 |
| Bulk velocity, both profiles | 0.0477 m/s |
| Maximum numerical cup discrepancy across 101 sections | < 0.00000004 |
| Standalone HTML opened over file with networking disabled | 0 external requests |
| CDN edition | Both pinned jsDelivr modules loaded in Chrome |
| Figures | Five PNGs, each 1920 × 1080 |
| Videos | Both H.264, yuv420p, 1920 × 1080, 30 fps, 600 frames, 20 s |
| Decoded final frames | Steady state, turbulent 0.792 and laminar 0.7238 |

**Velocity convention.** The physical bulk speed is the area mean ∫₀¹ 2ρ u dρ = Q/A. The brief calls this a flow-weighted mean. Weighting u itself by flow instead gives ∫u² dA / ∫u dA, which is approximately 0.04948 m/s for the turbulent profile and 0.06362 m/s for the laminar profile. The requested 0.0477 m/s applies to the bulk speed. Flow weighting is used for section conversion and rate.

## Reproduce or check the movies

With Node.js, Google Chrome, FFmpeg and ffprobe available, run these commands from the repository root. Installing the build tool requires internet once. The subsequent browser session runs offline. The render commands replace the corresponding MP4 after encoding and verification.

~~~powershell
Set-Location tools
npm install --no-save --no-package-lock playwright-core@1.66.1
node render.cjs check
node render.cjs all
~~~

Use `2` or `3` in place of `all` for a single movie. The renderer also accepts an executable path through the CHROME_PATH environment variable.

Playwright opens the embedded renderer in the standalone HTML. For frames 0 through 554, the clock is 250 n/554 s and the 3-D camera azimuth moves from −6° to +14°. Frames 555 through 599 hold the steady reference for 1.5 s. PNG data go directly to FFmpeg through a pipe. Encoding uses libx264, CRF 18, medium preset, yuv420p, 30 fps and fast-start metadata. The 2-D movie uses the interactive map renderer. The 3-D movie uses four WebGL views with particles and section discs hidden to expose the fronts.

## Credits and licensing

The project code is under the [MIT license](LICENSE). The visualizer uses Three.js r170 with OrbitControls, Inter, Space Grotesk and colour tables sampled from Matplotlib 3.11.2. Their [third-party notices](THIRD-PARTY-NOTICES.txt) are included in the repository and in both HTML files.

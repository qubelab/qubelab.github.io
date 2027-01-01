/* Theory, equations and reference keys: interference, coherence and polarization. */
QSeq.notes(String.raw`
#double-slit
The path difference between the slits changes across the screen, so bright and dark fringes alternate. An extended source blurs the fringes because each of its points has its own shifted pattern.
= I(x) = I_0 sinc^2(\frac{ax}{λL})[1+V cos\frac{2πdx}{λL}] || Fringes with slit width a and separation d; sinc x = sin(πx)/(πx)
= V = \frac{I_{max}-I_{min}}{I_{max}+I_{min}} || Visibility
= V_s = |sinc(\frac{sd}{λL_s})| || Loss of visibility for a source of width s at distance L_s
@ young1804 bornwolf
? Fringe spacing and contrast, which give wavelength or slit separation.
+ Direct proof of wave interference.
- Most of the light is blocked.
- Needs spatially coherent light.
#michelson
The beam is split, sent along two arms and recombined. The mirror moves the path difference by twice its displacement. Rays at an angle have a shorter path difference, which gives rings.
= I = \frac{I_0}{2}[1+V cos(\frac{4πd}{λ}cos θ)] || Output for mirror displacement d and ray angle θ
= V(Δ) = |γ(\frac{Δ}{c})| || Visibility equals the degree of temporal coherence
@ michelson1887 bornwolf
? Fringe shift against mirror position.
+ Measures displacement to a fraction of a wavelength.
- Sensitive to vibration and air.
- Ambiguous by whole fringes.
#mach-zehnder
Both arms are passed once, so a sample can be placed in one of them. Small phases are best measured at 90°, where the slope is largest. Photon statistics set the limit.
= P_{A,B} = \frac{P}{2}[1±V cos(φ+φ_0)] || Output powers
= φ = \frac{2π}{λ}Δn L || Phase of the sample
= δφ = \frac{1}{\sqrt{N}} || Shot-noise limit for N detected photons
@ zeilinger1981 caves1981
? Phase difference between a sample arm and a reference arm.
+ The sample is passed once.
+ Both outputs can be used to cancel noise.
- Hard to align and drifts, as the arms are separate.
#sagnac
A rotating loop is longer for light that travels with the rotation. The difference depends on the enclosed area and not on the shape or index of the loop.
= Δφ = \frac{8πN A}{λc}Ω || Phase of a fibre gyroscope with N turns of area A
= Δf = \frac{4A}{λL}Ω || Beat frequency of a ring laser with perimeter L
@ post1967 vali1976
? Phase shift between opposite directions around a loop, which gives rotation.
+ Common path cancels most disturbances.
+ No moving parts.
- The phase is tiny, so it needs large loops or long fibres.
#fabry-perot
The sum of many partial waves is large only when each round trip adds a multiple of 2π. The finesse counts how many linewidths fit between two resonances.
= T = \frac{T_{max}}{1+F sin^2(δ/2)}, \quad F = \frac{4R}{(1-R)^2} || Airy function
= FSR = \frac{c}{2nd}, \quad f_{FP} = \frac{π\sqrt{R}}{1-R} || Free spectral range and finesse
@ perot1899 ismail2016
? Transmission peaks against frequency, which give very fine line structure.
+ Extremely high resolving power in a small device.
- Free spectral range is narrow, so orders overlap.
- Needs excellent mirrors.
#thin-film
Light reflected from the front and the back of the film interferes. A reflection at a denser medium adds half a wave. The thickness decides which colours are strong.
= Δ = 2d\sqrt{n^2-sin^2θ} || Optical path difference
= Δ = (m+\frac{1}{2})λ || Bright reflection when exactly one surface adds half a wave
@ bornwolf macleod
? Reflected colours against film thickness.
+ Shows thickness by eye without contact.
- Ambiguous beyond a few orders.
- Needs the refractive index.
#newton-rings
The gap between a sphere and a flat grows with the square of the radius. Each ring marks a step of half a wavelength in the gap.
= t(r) = \frac{r^2}{2R} || Gap thickness
= r_m^2 = \frac{mλR}{n} || Radius of the dark rings in reflection
@ bornwolf saleh
? Ring radii, which give the radius of curvature.
+ Simple workshop test of lens surfaces.
- Contact can deform or scratch the surface.
- Dust shifts the centre.
#temporal-coherence
The degree of coherence is the normalized Fourier transform of the power spectrum (Wiener–Khinchin theorem). A wide spectrum means short coherence.
= γ(τ) = \frac{\int S(ν)e^{-2πiντ}dν}{\int S(ν)dν} || Degree of temporal coherence
= τ_c = \int |γ(τ)|^2 dτ || Coherence time
= τ_c = \frac{0.664}{Δν}, \quad \frac{0.318}{Δν} || Gaussian and Lorentzian line with full width Δν
@ wiener1930 mandel1965
? Fringe visibility against path difference, which gives spectral width.
+ Measures very narrow lines without a spectrometer.
- Visibility alone does not reveal the shape of an asymmetric line.
- Needs long, stable path differences.
#spatial-coherence
Light from an incoherent source becomes partially coherent on propagation. The degree of coherence between two points is the Fourier transform of the source shape (van Cittert–Zernike theorem).
= V(B) = |\frac{2J_1(πθB/λ)}{πθB/λ}| || Visibility for a uniform disk of angular diameter θ
= B_0 = 1.22\frac{λ}{θ} || Baseline at which the fringes vanish
@ michelson1921 zernike1938
? Fringe visibility against telescope separation, which gives the size of a star.
+ Resolution set by separation, not mirror size.
- Needs bright objects, stable paths and many separations.
#fresnel-equations
Continuity of the tangential fields gives the amplitudes of the reflected and transmitted waves. At Brewster's angle the reflected p wave would have to leave along the direction of the oscillating dipoles.
= r_s = \frac{n_1 cos θ_1-n_2 cos θ_2}{n_1 cos θ_1+n_2 cos θ_2} || Amplitude reflection for s polarization
= r_p = \frac{n_2 cos θ_1-n_1 cos θ_2}{n_2 cos θ_1+n_1 cos θ_2} || Amplitude reflection for p polarization
= tan θ_B = \frac{n_2}{n_1} || Brewster's angle
@ bornwolf lakhtakia1989
? Reflectance against angle for s and p light; the zero gives Brewster’s angle.
+ Exact for ideal surfaces.
+ Gives the index.
- Real surfaces are rough or oxidized.
- Absorbing media need a complex index.
#stokes-mueller
Stokes parameters are sums and differences of measured intensities. They also describe partially polarized light. A rotating quarter-wave plate in front of a polarizer encodes all four in the harmonics of the signal.
= S = (S_0, S_1, S_2, S_3), \quad S_{out} = M S_{in} || Stokes vector and Mueller matrix
= P = \frac{\sqrt{S_1^2+S_2^2+S_3^2}}{S_0} || Degree of polarization
= I(θ) = \frac{1}{2}[A+B sin 2θ+C cos 4θ+D sin 4θ] || Signal behind a rotating quarter-wave plate
@ berry1977 schaefer2007
? Four Stokes parameters and the action of optical elements.
+ Describes partial polarization.
+ Uses intensities only.
- Ignores absolute phase, so it cannot describe interference.
#liquid-crystal
A twisted nematic layer is a stack of thin wave plates with turning axes. If the birefringence is large compared with the twist, the polarization follows the molecules.
= T_{leak} = \frac{sin^2(φ\sqrt{1+u^2})}{1+u^2}, \quad u = \frac{πΔn d}{φλ} || Gooch–Tarry formula for twist φ between parallel polarizers
= u = \sqrt{3}, \sqrt{15}, … || Zeros of the leakage for a 90° twist
@ schadt1971 gooch1975
? Transmission against voltage.
+ Low power and cheap.
+ The basis of displays.
- Slow (ms).
- Depends on viewing angle and temperature.
#optical-activity
A chiral medium has different indices for left and right circular light. Linear light is rotated. Differential absorption makes it slightly elliptical.
= α = [α] l c_m = \frac{π(n_L-n_R)l}{λ} || Rotation; [α] is the specific rotation
= θ(deg) = 32.98 ΔA, \quad ΔA = Δε c l || Ellipticity from circular dichroism
= φ(λ) = \frac{2}{π}\int \frac{θ(λ')λ'}{λ^2-λ'^2}dλ' || Kramers–Kronig relation between rotation and ellipticity
@ moffitt1956 greenfield2006
? Rotation angle and circular dichroism against wavelength.
+ Tells mirror-image molecules apart.
+ Monitors protein folding.
- Weak effects.
- Linear birefringence causes artefacts.
#photoelasticity
Stress makes many transparent plastics birefringent in proportion to the difference of the principal stresses. Crossed polarizers turn the retardance into fringes.
= N = \frac{Ct}{λ}(σ_1-σ_2) || Fringe order from the stress-optic law
= σ_x = \frac{2P}{πDt}, \quad σ_y = -\frac{6P}{πDt} || Stresses at the centre of a disk under diametral load
= I = I_0 sin^2(πN) sin^2(2α) || Plane polariscope; α is the principal stress direction
@ ramesh2020 bornwolf
? Fringe pattern, which shows the difference of principal stresses.
+ Whole-field view of stress concentrations.
- Needs a transparent model.
- Gives only the difference of the stresses.
#fourier-spectroscopy
All wavelengths reach the detector during the whole scan. The longest path difference works like the size of a grating. A window function removes side lobes at the cost of width.
= I(x) = \int S(\bar{ν})cos(2π\bar{ν}x)d\bar{ν} || Interferogram without its constant part
= Δ\bar{ν} = \frac{0.603}{x_{max}} || Line width without apodization
= δx ≤ \frac{1}{2\bar{ν}_{max}} || Sampling condition
@ connes1966 norton1976
? An interferogram, whose transform is the spectrum.
+ High throughput and all wavelengths at once.
+ Accurate wavelength scale.
- Needs a precise moving mirror.
- No gain when shot noise dominates.
#photon-correlation
The second-order correlation compares the arrival times of photons at two detectors. A value below one at zero delay cannot be explained by classical waves.
= g^{(2)}(τ) = \frac{⟨I(t)I(t+τ)⟩}{⟨I⟩^2} || Classical definition; for photons use normally ordered operators
= g^{(2)}(τ) = 1-e^{-(Γ+W)|τ|} || Two-level emitter with decay rate Γ and pump rate W
= g^{(2)}(τ) = 1+|γ(τ)|^2 || Thermal light
@ hanburybrown1956 kimble1977
? Coincidence rate against delay, which gives the type of light source.
+ Independent of losses.
+ Proves single-photon emission.
- Needs fast detectors and long averaging.
#hong-ou-mandel
The two ways to get one photon in each output have opposite signs and cancel for identical photons. The width of the dip measures the photon wave packet.
= |1,1⟩ → \frac{i}{\sqrt{2}}(|2,0⟩+|0,2⟩) || Two identical photons at a balanced beamsplitter
= \frac{C(τ)}{C_∞} = 1-V e^{-σ^2τ^2} || Dip for Gaussian spectra with angular width σ
= V = \frac{2RT}{R^2+T^2} || Visibility limit of an unbalanced splitter
@ hong1987 zeilinger1981
? Coincidences against delay, whose dip shows that photons are identical.
+ Femtosecond timing.
+ Insensitive to phase drift.
- Needs single-photon sources.
- Low count rates.
`);

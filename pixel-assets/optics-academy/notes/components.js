/* Theory, equations and reference keys: optical components. */
QSeq.notes(String.raw`
#metal-mirror
Free electrons give a metal a complex refractive index. The field decays within a few tens of nanometres and most of the power is reflected.
= R = \frac{(n-1)^2+κ^2}{(n+1)^2+κ^2} || Reflectance of a thick metal at normal incidence
= I(z) = I_0 e^{-4πκz/λ} || Decay inside the metal
@ johnson1972 rakic1998
? Reflectance against wavelength, angle and polarization.
+ Very broadband and works at all angles.
- Absorbs a few percent, so it heats and is damaged by strong lasers.
- Soft surface.
#parabolic-mirror
A parabola has equal optical paths from a plane wave to its focus, so the axial image is perfect at every aperture. Off-axis beams suffer from coma, which grows linearly with field angle.
= z = \frac{r^2}{4f} || Surface of the paraboloid
= C_{tan} = \frac{3θ}{16N^2} || Angular length of the tangential coma (third order)
@ mahajan1994 bornwolf
? Focus quality on and off axis.
+ Perfect axial focus with no colour error.
- Strong coma off axis.
- Harder to make and align.
#beamsplitter
Energy conservation requires a unitary scattering matrix. The reflected and transmitted amplitudes are then 90° out of phase for a symmetric splitter.
= E_A = tE_1+irE_2, \quad E_B = irE_1+tE_2 || Fields at the outputs
= |r|^2+|t|^2 = 1, \quad r^{*}t+rt^{*} = 0 || Conditions for a lossless splitter (complex amplitudes)
@ zeilinger1981 saleh
? Reflected and transmitted fields and their phase difference.
+ Divides and recombines beams, the heart of interferometers.
- Ratio depends on polarization and wavelength.
- Ghost beams.
#ar-coating
Reflections from both faces of a thin layer cancel if they have equal size and opposite phase. The characteristic matrix treats any number of layers exactly.
= n_1 = \sqrt{n_0 n_s}, \quad d = \frac{λ}{4n_1} || Ideal single layer
= M_j = [cos δ_j, -\frac{i}{η_j} sin δ_j; -iη_j sin δ_j, cos δ_j] || Matrix of layer j
= δ_j = \frac{2π}{λ} n_j d_j cos θ_j, \quad η_s = n cos θ, \quad η_p = \frac{n}{cos θ} || Phase thickness and admittance
@ macleod bornwolf
? Reflectance against wavelength for one or more layers.
+ Cuts loss from 4 % to well below 1 % per surface.
- Works for a limited band and angle.
- A single layer needs a suitable index.
#bragg-mirror
Every interface of a quarter-wave stack reflects in phase at the design wavelength. The bandwidth depends only on the index ratio.
= R = (\frac{1-Y}{1+Y})^2, \quad Y = (\frac{n_H}{n_L})^{2N}\frac{n_H^2}{n_s} || Peak reflectance of N pairs plus one high-index layer
= \frac{Δν}{ν_0} = \frac{4}{π} arcsin\frac{n_H-n_L}{n_H+n_L} || Relative width of the stop band
@ macleod yeh1977
? Reflectance of a layer stack against wavelength.
+ Above 99.9 % reflection with almost no absorption.
- Narrow band that shifts with angle.
- Many precise layers.
#bandpass-filter
The spacer between two mirrors is a small Fabry–Perot cavity. A longer path at an angle has the opposite effect to intuition: the resonance moves to shorter wavelengths.
= λ_m = \frac{2n_{sp}d}{m} || Resonance of the spacer
= λ(θ) = λ_0\sqrt{1-\frac{sin^2θ}{n_{eff}^2}} || Shift when the filter is tilted
@ macleod saleh
? Transmission line of two mirrors with a spacer.
+ Narrow lines with high peak transmission.
- Shifts to blue when tilted.
- Needs extra blocking away from the line.
#polarizer
A polarizer transmits the projection of the field on its axis. Three polarizers show that a measurement-like projection changes the state of the light.
= I = I_0 cos^2 θ || Malus's law for linearly polarized light
= I = \frac{I_0}{2} cos^2(θ_2-θ_1) cos^2(θ_3-θ_2) || Unpolarized light through three ideal polarizers
@ jones1941 bornwolf
? Transmitted power against angle, which follows Malus’s law.
+ Simple way to set or analyse polarization and power.
- Finite extinction.
- Absorbing types are damaged by strong light.
#wave-plate
The two axes of a birefringent plate have different indices and so a different phase. The Jones matrix describes the change of polarization.
= Γ = \frac{2π}{λ}Δn d || Retardance
= J(θ) = R(-θ)[e^{-iΓ/2}, 0; 0, e^{iΓ/2}]R(θ) || Jones matrix of a plate with its fast axis at θ
@ jones1941 hale1988
? Output polarization against plate angle and wavelength.
+ Converts polarization with almost no loss.
- Retardance depends on wavelength, tilt and temperature.
#fresnel-rhomb
Total reflection leaves the power unchanged but shifts the phase of p and s light by different amounts. The value depends on the index only, so the element is nearly achromatic.
= tan\frac{Δ}{2} = \frac{cos θ\sqrt{sin^2θ-n^{-2}}}{sin^2θ} || Relative phase per total reflection for a glass of index n in air
@ bornwolf hale1988
? Phase delay from two total reflections.
+ Quarter-wave action over a wide range of wavelengths.
- Long and bulky.
- Shifts the beam.
- Stress in the glass matters.
#diffraction-grating
Light from neighbouring grooves adds in phase only in certain directions. A blazed groove acts as a small mirror that sends most light to one order.
= d(sin α+sin β) = mλ || Grating equation
= \frac{dβ}{dλ} = \frac{m}{d cos β} || Angular dispersion
= \frac{λ}{Δλ} = mN || Resolving power for N illuminated grooves
@ palmer1975 bornwolf
? Angles and efficiencies of the diffraction orders.
+ High, nearly linear dispersion in a thin element.
- Orders overlap.
- Efficiency depends on wavelength and polarization.
#optical-fibre
Light is guided by total reflection. With a small index step the modes are linearly polarized (LP). The number of modes follows from the V number.
= V = \frac{2πa}{λ}\sqrt{n_1^2-n_2^2} || Normalized frequency; single mode for V < 2.405
= \frac{uJ_{l-1}(u)}{J_l(u)} = -\frac{wK_{l-1}(w)}{K_l(w)}, \quad u^2+w^2 = V^2 || Mode condition for LP modes
= \frac{w_m}{a} ≈ 0.65+1.619V^{-3/2}+2.879V^{-6} || Mode-field radius of the fundamental mode
@ gloge1971 marcuse1977
? Guided modes and their number against core size and wavelength.
+ Transmits light over kilometres with very little loss.
- Alignment is critical for single-mode fibre.
- Bending loss.
- Dispersion.
#optical-isolator
A magnetic field along the beam makes the two circular polarizations travel at different speeds. The rotation has the same sense for both directions, unlike rotation by a sugar solution.
= θ = V B L || Faraday rotation; V is the Verdet constant
= T_{fwd} = cos^2(θ-θ_P), \quad T_{back} = cos^2(θ+θ_P) || Transmission with the output polarizer at angle θ_P
@ aplet1964 saleh
? Forward and backward transmission.
+ Protects lasers from back-reflection.
- Needs a strong magnet.
- Works near one wavelength.
- Adds loss.
#acousto-optic
The sound wave changes the index periodically and travels, so diffracted light is Doppler shifted by the sound frequency. A thick grating (Q > 2π) has only one strong order.
= Q = \frac{2πλL}{nΛ^2} || Klein–Cook parameter
= η = sin^2(\frac{π}{\sqrt{2}λ}\sqrt{\frac{M_2 L P}{H}}) || Bragg diffraction efficiency
= sin θ_B = \frac{λ}{2Λ}, \quad ν_{±1} = ν_0±f_a || Bragg angle outside the crystal and frequency shift
@ klein1967 gordon1966
? Power, angle and frequency of the diffracted beam.
+ Fast switching without moving parts.
+ Shifts frequency exactly.
- Limited efficiency.
- Speed depends on beam size.
- Small angles.
#electro-optic
In the Pockels effect the index changes linearly with the electric field. The voltage for a phase of π characterizes the modulator.
= Δn = \frac{1}{2}n^3rE || Linear electro-optic effect
= V_π = \frac{λ}{2n^3r_{63}} || Half-wave voltage, longitudinal cell of KDP type
= T = sin^2(\frac{πV}{2V_π}) || Transmission between crossed polarizers
@ kaminow1966 saleh
? Transmission against voltage.
+ Modulates up to many GHz.
- Needs high voltage in bulk form.
- Drifts with temperature.
#slm
A phase ramp of 2π per period steers all light into the first order. Discrete levels and gaps between pixels send light into other orders.
= η_1 = sinc^2(\frac{1}{M}) || Efficiency of a ramp with M phase levels, sinc x = sin(πx)/(πx)
= sin θ = \frac{λ}{N p} || Steering angle for N pixels of pitch p per period
@ savage2009 goodman
? Power in a steered beam against steering angle.
+ Programmable optics: beams, lenses and holograms.
- Slow (about 60–500 Hz).
- Limited angles.
- Light lost to other orders.
#microlens-array
The spot behind each lenslet moves by the focal length times the local wavefront slope. A least-squares fit to the slopes returns the Zernike coefficients.
= Δx = f\frac{∂W}{∂x} || Spot shift behind a lenslet
= W(ρ,φ) = \sum_{j} a_j Z_j(ρ,φ) || Expansion in Zernike polynomials with RMS weight a_j
@ platt2001 noll1976
? Spot shifts behind small lenses, which give the wavefront.
+ Single-shot, compact and insensitive to vibration.
- Coarse sampling.
- Limited range before spots cross.
#retroreflector
Reflection at three perpendicular mirrors inverts all three components of the direction. This holds for any incoming direction and any order of the mirrors.
= \vec{k}' = -\vec{k} || Three reflections at right angles
= δ ≈ 2\sqrt{\frac{2}{3}}ε || Beam deviation for one angle error ε, beam along the diagonal
@ faller1969 saleh
? Direction of the returned beam against tilt and angle error.
+ Sends light back without alignment.
- Changes polarization.
- Edges disturb the beam.
#photodetector
Photons arrive at random, so the count has a standard deviation equal to its square root. Thermal noise of the resistor and dark current add independent contributions.
= S = \frac{η e λ}{hc} || Responsivity
= σ_I^2 = 2e(I+I_d)B+\frac{4k_B T B}{R} || Variance of the current in bandwidth B
= SNR = \frac{I^2}{σ_I^2} || Signal-to-noise ratio of the electrical power
@ schottky1918 nyquist1928 saleh
? Signal-to-noise ratio against light level.
+ Shows whether a measurement is limited by shot, read or dark noise.
- Real detectors also saturate and have other noise, such as 1/f.
`);

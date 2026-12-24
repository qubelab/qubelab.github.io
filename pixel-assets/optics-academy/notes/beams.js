/* Theory, equations and reference keys: beams, resonators, pulses and nonlinear optics. */
QSeq.notes(String.raw`
#gaussian-beam
The Gaussian beam solves the paraxial wave equation and keeps its shape. The factor M² compares a real beam with this ideal.
= w(z) = w_0\sqrt{1+(\frac{z}{z_R})^2}, \quad z_R = \frac{πw_0^2}{M^2λ} || Beam radius and Rayleigh range
= R(z) = z+\frac{z_R^2}{z}, \quad ζ = arctan\frac{z}{z_R} || Wavefront radius and Gouy phase
= θ w_0 = M^2\frac{λ}{π} || Beam parameter product
@ kogelnik1966 siegman1990
? Beam radius against distance, which gives waist and divergence.
+ Two numbers describe the whole beam.
- Real beams deviate.
- Needs the M² factor.
#beam-focusing
A lens transforms the complex beam parameter like the ABCD law for rays. The waist does not lie exactly at the focal length unless the input waist is one focal length in front.
= \frac{1}{q} = \frac{1}{R}-\frac{iλ}{πw^2}, \quad q' = \frac{Aq+B}{Cq+D} || Complex beam parameter and ABCD law
= m = \frac{f}{\sqrt{(s-f)^2+z_R^2}}, \quad w'_0 = m w_0 || Magnification of the waist
= s' = f+m^2(s-f) || Position of the new waist
@ self1983 kogelnik1966
? Spot size and depth of focus behind a lens.
+ Predicts the focus of a laser with simple formulas.
- Ignores aberrations.
- Small spots have short depth.
#beam-expander
Two lenses with a common focus enlarge the beam and lower its divergence. Rough structure is focused away from the axis and can be blocked.
= M = \frac{f_2}{f_1}, \quad θ' = \frac{θ}{M} || Expansion and new divergence
= w_f = \frac{λf_1}{πw}, \quad x_{ripple} = \frac{λf_1}{Λ} || Focus radius; position of a ripple with period Λ
@ self1983 goodman
? Output size and divergence; effect of a pinhole.
+ Smaller divergence and a cleaner profile.
- Pinhole alignment is delicate.
- Loses some power.
#knife-edge
The transmitted power is the integral over the uncovered part of the beam. Its derivative is the beam profile.
= P(x) = \frac{P_0}{2}[1-erf(\frac{\sqrt{2}(x-x_0)}{w})] || Gaussian beam behind a blade
= x_{84}-x_{16} ≈ w || Distance between the 84 % and 16 % points
@ arnaud1971 siegman1990
? Power against blade position, which gives beam radius.
+ Cheap.
+ Works for small and strong beams.
- Measures one axis at a time.
- Assumes a known profile.
#hermite-gauss
Products of Hermite polynomials and Gaussians also keep their shape on propagation. Any beam can be written as a sum of these modes.
= u_{mn} ∝ H_m(\frac{\sqrt{2}x}{w})H_n(\frac{\sqrt{2}y}{w})e^{-(x^2+y^2)/w^2} || Mode field
= M_x^2 = 2m+1, \quad ζ_{mn} = (m+n+1)arctan\frac{z}{z_R} || Beam quality and Gouy phase
= P_m = e^{-a^2}\frac{a^{2m}}{m!}, \quad a = \frac{x_0}{w} || Mode content of a Gaussian beam shifted by x₀
@ kogelnik1966 anderson1984
? Intensity patterns and sizes of higher modes.
+ Complete set to describe any beam.
+ Helps to align a laser.
- Higher modes focus worse.
#laguerre-gauss
The phase winds l times around the axis, so the intensity must vanish there. The Poynting vector spirals and the beam carries angular momentum.
= u ∝ (\frac{\sqrt{2}r}{w})^{|l|}L_p^{|l|}(\frac{2r^2}{w^2})e^{-r^2/w^2}e^{ilφ} || Mode field
= L_z = l ħ || Orbital angular momentum per photon
= r_{max} = w\sqrt{\frac{|l|}{2}} || Radius of the ring for p = 0
@ allen1992 yao2011
? Ring-shaped intensity and the fork that shows the helical phase.
+ Rotates particles.
+ Adds independent channels for communication.
- Mode purity is hard to keep.
- Larger divergence.
#bessel-beam
Plane waves on a cone interfere to a Bessel function whose profile does not change along the axis. A real beam has this property only where the plane waves overlap.
= I(r) = I_0 J_0^2(k_r r), \quad k_r = \frac{2π}{λ}sin β || Transverse profile
= β = arcsin(n sin α)-α || Cone angle behind an axicon with base angle α
= z_{max} = \frac{w}{tan β} || Length of the focal line
@ durnin1987 mcleod1954
? Size of the central spot against distance.
+ Stays narrow over a long range and heals behind obstacles.
- Most of the power is in the rings.
#resonator-stability
One round trip is a ray matrix. Rays stay bounded if its trace lies between −2 and 2. The Gaussian beam that repeats itself is the cavity mode.
= g_i = 1-\frac{L}{R_i}, \quad 0 < g_1 g_2 < 1 || Stability condition
= w_0^4 = (\frac{λL}{π})^2\frac{g_1g_2(1-g_1g_2)}{(g_1+g_2-2g_1g_2)^2} || Waist of the cavity mode
= w_1^4 = (\frac{λL}{π})^2\frac{g_2}{g_1(1-g_1g_2)} || Beam radius on mirror 1
@ kogelnik1966 fox1961
? The product g₁g₂ and the beam size in a cavity.
+ Shows at once whether a laser cavity can work.
- Ignores thermal lenses and losses.
#cavity-modes
The phase after a round trip must be a multiple of 2π. The Gouy phase shifts higher transverse modes.
= ν_{q m n} = \frac{c}{2L}[q+(m+n+1)\frac{arccos(±\sqrt{g_1g_2})}{π}] || Resonance frequencies
= τ_p = \frac{f_{FP}}{2π FSR} || Photon lifetime from the finesse
@ kogelnik1966 fox1961
? Frequencies of the cavity resonances under the gain curve.
+ Explains single- and multimode lasing.
- Real spacing shifts with temperature and gain.
#laser-threshold
Inversion and photon number drive each other. After switch-on they oscillate until the gain equals the loss. Spontaneous emission starts the process.
= \frac{dn}{dt} = \frac{r-n(1+s)}{τ_2} || Inversion in units of its threshold value; r is the pump ratio
= \frac{ds}{dt} = \frac{(n-1)s+βn}{τ_c} || Photon number in units of its saturation value
= ω_R ≈ \sqrt{\frac{r-1}{τ_2τ_c}} || Relaxation oscillation
@ schawlow1958 maiman1960 mccumber1964
? Output power against pump, and the start-up spikes.
+ Gives threshold and efficiency of a laser.
- Rate equations ignore spatial effects and several modes.
#q-switching
During the short pulse, pumping and spontaneous decay can be neglected. The initial inversion alone fixes peak power, energy and width.
= \frac{dn}{dt} = -\frac{ns}{τ_c}, \quad \frac{ds}{dt} = \frac{(n-1)s}{τ_c} || Rate equations with s in units of the threshold inversion
= s_{max} = r-1-ln r || Peak photon number for initial inversion r
= 1-\frac{n_f}{r} = 1-e^{-(r-n_f)} || Fraction of extracted energy
@ wagner1963 degnan1989
? Shape and energy of a giant pulse.
+ Megawatt peak power in nanoseconds from a simple laser.
- Pulses cannot be shorter than a few round trips.
- Risk of damage.
#mode-locking
Modes with equal spacing and fixed phases are a Fourier series of a pulse train. More modes give shorter pulses. The peak power grows with the number of modes.
= E(t) = \sum_{k} E_k e^{i(2πk f t+φ_k)} || Sum over cavity modes
= T_{rep} = \frac{1}{f} = \frac{2L}{c} || Repetition time
= Δt Δν ≥ 0.441 || Limit for Gaussian pulses
@ haus2000 hargrove1964
? Pulse duration against number of locked modes.
+ Shortest pulses, down to femtoseconds.
- Needs broadband gain and exact control of dispersion.
#pulse-dispersion
The spectral phase of glass is not linear in frequency, so parts of the spectrum arrive at different times. The spectrum itself is unchanged and a compressor can undo the effect.
= GVD = \frac{d^2k}{dω^2} = \frac{λ^3}{2πc^2}\frac{d^2n}{dλ^2} || Group-velocity dispersion
= τ' = τ\sqrt{1+(\frac{4 ln 2 G}{τ^2})^2} || Pulse width after total dispersion G
@ treacy1969 malitson1965 strickland1985
? Pulse duration after a piece of glass.
+ Predicts and corrects stretching.
- Second-order model fails for very short pulses.
#autocorrelation
Second-harmonic light is produced only when both copies overlap. The intensity autocorrelation gives the width if the shape is known. Interferometric traces also react to chirp.
= A(τ) = \frac{\int I(t)I(t+τ)dt}{\int I^2(t)dt} || Intensity autocorrelation
= I_{ac}(τ) ∝ \int|[E(t)+E(t+τ)]^2|^2dt || Interferometric autocorrelation; peak to background is 8:1
= \frac{τ_A}{τ} = 1.414, \quad 1.543 || Width ratio for Gaussian and sech² pulses
@ diels1985 trebino1997
? Signal of a pulse with its delayed copy, which gives duration.
+ Resolves femtoseconds with a slow detector.
- Hides pulse asymmetry and phase.
- The shape must be assumed.
#second-harmonic
The induced polarization at twice the frequency radiates all along the crystal. The contributions add in phase only if the indices at both wavelengths are matched, or if the crystal is poled.
= \frac{dA_1}{dz} = iΓA_1^{*}A_2e^{-iΔkz}, \quad \frac{dA_2}{dz} = iΓA_1^2e^{iΔkz} || Coupled waves, normalized to the input
= η = tanh^2(ΓL), \quad Γ^2 = \frac{2ω^2d^2I}{n^3ε_0c^3} || Conversion with perfect matching
= η ≈ (ΓL)^2[\frac{sin(ΔkL/2)}{ΔkL/2}]^2 || Low conversion with mismatch Δk
@ franken1961 armstrong1962 fejer1992
? Doubled light against crystal length and phase mismatch.
+ Produces new laser colours.
+ Can exceed 50 % efficiency.
- Needs strong light and exact phase matching (angle, temperature).
#optical-tweezers
The light polarizes the particle, and the dipole is pulled towards high intensity. Scattering pushes it along the beam. A tight focus is needed for a stable trap.
= U = -\frac{2πn_m a^3}{c}(\frac{m^2-1}{m^2+2})I || Gradient potential for a small sphere; m is the index ratio
= F_s = \frac{n_mσ_s}{c}I, \quad σ_s = \frac{8π}{3}k^4a^6(\frac{m^2-1}{m^2+2})^2 || Scattering force
= κ = \frac{4U_0}{w_0^2} || Radial spring constant for trap depth U₀
@ ashkin1986 harada1996
? Trap stiffness and force on a bead.
+ Measures piconewton forces on single molecules without contact.
- Heats the sample.
- Small working volume.
- Needs bead calibration.
#fibre-coupling
The coupled power is the squared overlap of the incoming field with the fibre mode. For Gaussian fields all errors have closed formulas.
= η = \frac{|\int E_1^{*}E_2 dA|^2}{\int|E_1|^2dA \int|E_2|^2dA} || Overlap integral
= η_0 = (\frac{2w_1w_2}{w_1^2+w_2^2})^2 || Mismatch of the mode radii
= η = η_0 exp(-\frac{2x^2}{w_1^2+w_2^2}) || Lateral offset x
@ marcuse1977 joyce1984
? Coupled power against mode mismatch and misalignment.
+ Shows which error costs most.
- Micrometre tolerances for single-mode fibre.
- Ideal modes assumed.
`);

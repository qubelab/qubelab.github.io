/* Theory, equations and reference keys: diffraction and Fourier optics. */
QSeq.notes(String.raw`
#single-slit
Each point of the slit sends out a wave. In the far field their phases grow linearly across the slit, so the sum is a Fourier transform.
= I(θ) = I_0 sinc^2(\frac{a sin θ}{λ}) || Far-field pattern; sinc x = sin(πx)/(πx)
= sin θ_m = \frac{mλ}{a} || Minima, m = ±1, ±2, …
= N_F = \frac{(a/2)^2}{λL} << 1 || Condition for the far field
@ goodman bornwolf
? Width of the diffraction pattern, which gives slit width.
+ Simple.
+ Measures sizes too small for a ruler.
- Needs monochromatic light and a distant screen or lens.
#n-slits
Waves from N equal slits add like a geometric series. Main maxima appear where the phase step is a multiple of 2π; their width falls as 1/N.
= I = I_0 sinc^2(\frac{a sin θ}{λ})[\frac{sin(Nδ/2)}{N sin(δ/2)}]^2 || Slit envelope times grating function
= δ = \frac{2πd sin θ}{λ} || Phase step between neighbouring slits
@ bornwolf goodman
? Sharpness of the maxima against number of slits.
+ Shows why gratings resolve close lines.
- Assumes equal slits.
- Errors create ghost lines.
#aperture-diffraction
The field far behind an aperture, or in the focal plane of a lens, is the two-dimensional Fourier transform of the opening. A round hole gives the Airy pattern.
= U(x,y) ∝ \int\int A(ξ,η)e^{-2πi(xξ+yη)/(λL)}dξ dη || Fraunhofer diffraction
= I(r) = I_0[\frac{2J_1(z)}{z}]^2, \quad z = \frac{2πar}{λL} || Airy pattern of a hole with radius a
= r_1 = 1.22\frac{λL}{2a} || First dark ring
@ airy1835 goodman
? Far-field pattern of an opening.
+ The symmetry and size of the opening can be read directly.
- The phase is lost, so shape is not unique.
#fresnel-edge
At finite distance the quadratic phase must be kept. The integral over the open half plane gives Fresnel integrals, whose graph is the Cornu spiral.
= I = \frac{I_0}{2}[(C(w)+\frac{1}{2})^2+(S(w)+\frac{1}{2})^2] || Intensity behind the edge
= C(w)+iS(w) = \int_{0}^{w} e^{iπt^2/2}dt, \quad w = x\sqrt{\frac{2}{λz}} || Fresnel integrals and scaled position
@ goodman bornwolf
? Fringe positions near a shadow edge.
+ Shows the breakdown of ray optics.
+ The Cornu spiral gives a picture.
- Little practical information.
- Needs coherent light.
#fresnel-slit
The same integral between two limits describes the slit at any distance. The Fresnel number alone fixes the shape of the pattern.
= U(x,z) = \frac{1}{\sqrt{iλz}}\int A(ξ)e^{iπ(x-ξ)^2/(λz)}dξ || Fresnel diffraction in one dimension
= N_F = \frac{(a/2)^2}{λz} || Fresnel number
@ goodman bornwolf
? Pattern against distance, from shadow to far field.
+ One number, the Fresnel number, tells which regime applies.
- The paraxial formula fails very close to the slit.
#arago-spot
All points on the rim of the disk are equally far from the axis, so their waves arrive in phase. By Babinet's principle disk and hole fields add up to the free wave.
= U_{disk}+U_{hole} = U_0 || Babinet's principle
= I_{hole}(0,z) = 4I_0 sin^2(\frac{πa^2}{2λz}) || Axis intensity behind a hole of radius a
= I_{disk}(0,z) = I_0 || Axis intensity behind a disk (paraxial)
@ reisinger2009 bornwolf
? Brightness in the centre of a round shadow.
+ Striking proof of wave optics.
+ A test of beam quality.
- Needs a very round, smooth disk and good coherence.
#angular-spectrum
A field is split into plane waves by a Fourier transform. Each plane wave has a known phase after the distance z. Waves with too high frequency are evanescent.
= U(x,y;z) = F^{-1}[F[U(x,y;0)]H] || Propagation as a linear filter
= H = exp(2πiz\sqrt{λ^{-2}-ν_x^2-ν_y^2}) || Transfer function of free space
@ goodman matsushima2009
? The field at any plane from the field at one plane.
+ Exact for scalar waves and fast with the FFT.
- Sampling and window size cause wrap-around errors.
#zone-plate
Zones of equal area contribute with alternating sign. Removing every second zone, or reversing its phase, makes all contributions add at the focus.
= r_n^2 = nλf+\frac{n^2λ^2}{4} || Zone radii
= f(λ) = \frac{r_1^2}{λ} || Strong chromatic aberration: focal length is inversely proportional to wavelength
= η = \frac{1}{π^2}, \quad \frac{4}{π^2} || First-order efficiency of amplitude and phase plates
@ kirz1974 goodman
? Focus size and efficiency of a ring pattern.
+ Focuses X-rays and other waves without lenses.
- Only about 10 % efficiency for amplitude zones.
- Strong colour error.
- Extra foci.
#talbot
A periodic field contains only discrete plane waves. After the Talbot length all their phases are multiples of 2π and the field repeats.
= z_T = \frac{2d^2}{λ} || Talbot length
= U(x,z) = \sum_{n} c_n e^{2πi n x/d}e^{-iπλzn^2/d^2} || Propagation of a grating field
@ talbot1836 berry1996
? Self-images of a grating against distance.
+ Images without a lens.
+ Used in X-ray phase imaging and lithography.
- Needs coherent light and a periodic object.
#speckle
Many waves with random phases add up to a random walk in the complex plane. The intensity then follows an exponential law, and its contrast is one.
= p(I) = \frac{1}{⟨I⟩}e^{-I/⟨I⟩} || Statistics of fully developed speckle
= C = \frac{σ_I}{⟨I⟩} = \frac{1}{\sqrt{M}} || Contrast after averaging M independent patterns
= δx ≈ 1.22\frac{λL}{D} || Grain size
@ goodman1976 dainty1977
? Grain size and contrast of a random pattern.
+ Measures roughness, motion and strain without contact.
- Unwanted noise in laser images.
#fourier-theorems
The Fourier transform writes a function as a sum of waves. A narrow function has a wide spectrum. A shift changes only the phase of the spectrum.
= F(ν) = \int f(x)e^{-2πiνx}dx || Definition used here
= f(x-x_0) → e^{-2πiνx_0}F(ν), \quad f(x/w) → wF(wν) || Shift and scaling rules
= f⊗g → F G, \quad \int|f|^2dx = \int|F|^2dν || Convolution theorem and Parseval's theorem
@ goodman bracewell
? How simple changes of an object alter its transform.
+ Predicts patterns without calculation.
- Assumes linear, shift-invariant systems.
#sampling
Samples at spacing p cannot tell a frequency from its copies shifted by 1/p. Only signals below half the sampling frequency are recorded without ambiguity.
= ν_N = \frac{1}{2p} || Nyquist frequency
= ν_{seen} = |ν-\frac{k}{p}| || Alias frequency for the nearest integer k
= MTF_{pixel} = |sinc(νa)| || Contrast loss by averaging over a pixel of active width a
@ shannon1949 goodman
? False patterns caused by too few samples.
+ Gives a clear rule for pixel size.
- Real objects are never band-limited, so some aliasing remains.
#lens-transform
A lens collects all light with the same direction in one point of its focal plane. The amplitude there is the Fourier component of that direction.
= U_f(u,v) = \frac{e^{iφ}}{iλf}\int\int U_o(x,y)e^{-2πi(xu+yv)/(λf)}dx dy || Field in the back focal plane
= φ = \frac{π(u^2+v^2)}{λf}(1-\frac{d}{f}) || Phase factor; it vanishes for an object in the front focal plane
= ν_x = \frac{u}{λf} || Spatial frequency at position u
@ goodman vanderlugt1964
? The field in the back focal plane, which is the spatial spectrum.
+ An optical Fourier transform at the speed of light.
- Cameras record intensity only.
- Limited by aperture and aberrations.
#spatial-filtering
In a 4f system the spectrum is accessible between the two lenses. A mask there multiplies the spectrum, which equals a convolution of the image.
= U_i = F^{-1}[H(ν_x,ν_y)F[U_o]] || Filtered image field
= I_i = |U_o⊗h|^2 || The same in real space, with h the transform of the mask
@ abbe1873 goodman
? An image after a mask in the Fourier plane.
+ Removes noise or highlights edges optically.
- Needs coherent light and exact alignment of the mask.
#phase-contrast
A weak phase object scatters light that is 90° out of phase with the direct beam. Shifting the direct beam by a quarter wave makes the two interfere. Other methods block or shear the direct light.
= e^{iφ} ≈ 1+iφ || Weak phase object
= I = |i+iφ|^2 ≈ 1+2φ || Positive phase contrast with a 90° plate
= I_{DIC} ≈ sin^2(\frac{Δφ+φ_0}{2}) || Differential interference contrast for shear phase Δφ and bias φ₀
@ zernike1942
? An image of a transparent object with visible contrast.
+ Shows living cells without staining.
- Halos around objects.
- Not quantitative without calibration.
#abbe-imaging
Illuminating a grating gives diffraction orders. The objective must accept at least two of them to form an image with the right period.
= d_{min} = \frac{λ}{NA} || Axial illumination
= d_{min} = \frac{λ}{2NA} || Oblique illumination
= U(x) = \sum_{|sin θ_n|≤NA} c_n e^{2πi n x/d} || Image from the accepted orders
@ abbe1873 goodman
? Finest grating resolved for a given aperture and illumination.
+ Explains the resolution limit by diffraction orders.
- Assumes a coherent, periodic object.
#coherent-imaging
Coherent light is linear in amplitude, incoherent light is linear in intensity. Their transfer functions differ in shape and cut-off.
= I_c = |U_o⊗h|^2, \quad I_i = |U_o|^2⊗|h|^2 || Coherent and incoherent images
= OTF = \frac{P⋆P}{\int|P|^2} || The incoherent transfer function is the autocorrelation of the pupil
@ hopkins1953 goodman
? Images of the same object in laser and lamp light.
+ Shows which illumination suits which object.
- Laser light gives ringing and speckle.
- Lamp light loses phase.
#transfer-function
The optical transfer function is the overlap of two shifted pupils. Aberrations add a phase inside the overlap and lower the contrast.
= MTF(s) = \frac{2}{π}(arccos s-s\sqrt{1-s^2}), \quad s = νλN || Perfect lens with a round pupil
= ν_{cut} = \frac{1}{λN} || Cut-off frequency
= δz = 8W_{20}N^2 || Defocus distance for an edge error W₂₀
@ hopkins1955 goodman
? Contrast against spatial frequency.
+ Complete description of lens sharpness.
+ Factors multiply for a whole system.
- Valid for incoherent light.
- Ignores phase objects and stray light.
#zernike-psf
Zernike polynomials are orthogonal over a round pupil. For small errors only the RMS value matters for the peak intensity, not the type of aberration.
= PSF = |F[P(ρ,φ)e^{2πiW/λ}]|^2 || Point-spread function of the aberrated pupil
= S ≈ e^{-(2πσ/λ)^2} || Strehl ratio for RMS wavefront error σ
= σ ≤ \frac{λ}{14} → S ≥ 0.8 || Maréchal criterion
@ noll1976 mahajan1983
? Image of a point for each wavefront error, with the Strehl ratio.
+ Orthogonal terms are easy to measure and correct.
- Defined on a circular pupil.
- Strong errors need many terms.
#holography
The camera stores the interference of object and reference wave. With a tilted reference the image terms separate in the spectrum, and one of them holds the complete object wave.
= I = |R|^2+|O|^2+R^{*}O+RO^{*} || Recorded hologram
= O(x,y;0) = P_{-z}[F^{-1}[F[I]_{+1}]] || Select one order, then propagate back by z
@ gabor1948 leith1962 schnars1994
? Amplitude and phase of a wave from one fringe image.
+ Refocuses by computer after recording.
+ Nanometre phase precision.
- Needs stable coherent light.
- The tilt uses up camera resolution.
#phase-retrieval
Two intensity measurements in Fourier-related planes strongly restrict the phase. The algorithm replaces the amplitude by the known value in each plane in turn.
= G = F[|A|e^{iφ}] || Go to the Fourier plane
= φ' = arg F^{-1}[|T|\frac{G}{|G|}] || Keep the phase, impose the target amplitude and return
@ fienup1982
? The missing phase from intensities in two planes.
+ No reference beam or lens.
+ Also designs holograms.
- May stall in a wrong solution.
- Needs good constraints.
#optical-correlator
Correlation measures how well a pattern fits at each position. The matched filter gives the best signal-to-noise ratio in white noise; a phase-only filter gives sharper peaks.
= C(x) = F^{-1}[F[s]F[r]^{*}] || Correlation of scene s and reference r
= H_{POF} = \frac{R^{*}}{|R|} || Phase-only filter
@ vanderlugt1964 horner1984
? Bright peaks where a pattern occurs in a scene.
+ Finds position at once by optics.
- Sensitive to rotation and scale of the pattern.
#structured-illumination
A striped illumination shifts parts of the object spectrum by the stripe frequency. Three phases separate the shifted copies, which are then moved back and combined.
= D(\vec{k}) = O(k)[S(\vec{k})+\frac{m}{2}S(\vec{k}-\vec{p})+\frac{m}{2}S(\vec{k}+\vec{p})] || Observed spectrum with stripe vector p and transfer function O
= k_{max} = k_0+p ≤ 2k_0 || Extended cut-off
@ gustafsson2000 heintzmann1999
? An image with twice the usual resolution.
+ Works with ordinary dyes and is fast.
- Limited to a factor of two.
- Reconstruction artefacts.
- Needs stable stripes.
#deconvolution
Blur multiplies the spectrum by the transfer function. Where this is small, noise dominates. The Wiener filter weights each frequency by its reliability.
= \hat{S} = \frac{H^{*}}{|H|^2+K}G || Wiener filter; K is the noise-to-signal power ratio
@ wiener1949 goodman
? A sharpened image after removal of the blur.
+ Improves existing images without new hardware.
- Needs the point-spread function.
- Amplifies noise.
#ptychography
Neighbouring beam positions overlap, so each part of the sample is seen several times. This removes the ambiguity of single diffraction patterns. No image-forming lens is needed.
= ψ_j = P(\vec{r}-\vec{R}_j)O(\vec{r}) || Exit wave at beam position j
= O ← O+\frac{P^{*}}{|P|^2_{max}}(ψ'_j-ψ_j) || Update after the measured amplitudes have been imposed
@ rodenburg2004 maiden2009
? Amplitude and phase from overlapping diffraction patterns.
+ Resolution not limited by the lens.
+ Also finds the beam shape.
- Large data and long computing.
- Needs accurate, stable positions.
`);

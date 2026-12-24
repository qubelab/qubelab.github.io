/* Theory, equations and reference keys: optical instruments. */
QSeq.notes(String.raw`
#eye
Refractive error is the difference between the power of the eye and the power it would need for its length. Accommodation adds power for near objects. A spectacle lens in front of the eye needs a slightly different power from a contact lens.
= \frac{1}{s_{far}} = -E || Far point for a refractive error E in dioptres
= S = \frac{E}{1+vE} || Spectacle power at vertex distance v
= β ≈ |ΔD| d || Blur angle for a focus error ΔD and pupil diameter d
@ campbell1965 atchison2016
? Near and far points with and without spectacles.
+ Explains corrections with one number, the dioptre.
- Simple lens model.
- Ignores astigmatism and the retina.
#magnifier
The naked eye sees an object largest at about 250 mm. A lens allows a shorter distance while the eye still looks at a distant image.
= M = \frac{250\text{ mm}}{f} || Magnification with the image at infinity
= M = 1+\frac{250\text{ mm}}{f} || Image at 250 mm with the eye at the lens
@ bornwolf saleh
? Angular magnification for different viewing conditions.
+ Simple and gives an upright, bright image.
- Limited to about 10–20×.
- Short working distance and field.
#compound-microscope
Each point becomes an Airy disk whose size depends on the wavelength and the numerical aperture. The condenser aperture matters as well as the objective.
= r = \frac{0.61λ}{NA} || Rayleigh criterion for self-luminous points
= d = \frac{λ}{NA_{obj}+NA_{cond}} || Abbe limit for periodic objects
= Δz = \frac{nλ}{NA^2}+\frac{n p}{M NA} || Depth of field with camera pixel p
@ rayleigh1896 abbe1873
? Resolution and magnification from objective and eyepiece.
+ High magnification with resolution near 200 nm.
- Limited by diffraction.
- Thin focus.
- Needs contrast in the sample.
#telescope
The objective forms an image in its focal plane and the eyepiece acts as a magnifier for it. All light of one star leaves through the exit pupil.
= M = -\frac{f_1}{f_2} || Angular magnification
= D_{exit} = \frac{D}{|M|} || Exit pupil
= θ_{min} = 1.22\frac{λ}{D} || Diffraction limit
@ bornwolf rayleigh1896
? Angular magnification and exit pupil.
+ Enlarges distant objects and collects more light.
- Colour errors in lens telescopes.
- Small field at high magnification.
#camera
Points away from the focused distance form a disk on the sensor. A small aperture makes this disk smaller but increases the Airy disk.
= H = \frac{f^2}{Nc}+f || Hyperfocal distance for circle of confusion c
= s_n = \frac{s(H-f)}{H+s-2f}, \quad s_f = \frac{s(H-f)}{H-s} || Near and far limits of sharpness
= d_{Airy} = 2.44λN || Airy disk diameter
@ bornwolf hopkins1955
? Blur against distance and f-number.
+ Shows the best aperture for a wanted depth of field.
- Depth, light and diffraction limit cannot all be improved together.
#spectrometer
The grating images the entrance slit in every colour at a different place. Resolution is limited by the slit image, the pixels, or in the end by diffraction at the grating.
= \frac{dλ}{dx} = \frac{d cos β}{m f} || Reciprocal linear dispersion
= w' = w\frac{cos α}{cos β} || Width of the slit image (equal focal lengths)
= Δλ_{min} = \frac{λ}{mN} || Diffraction limit for N grooves
@ czerny1930 palmer1975
? Line width against slit, grating and pixel size.
+ Records a whole spectrum at once and is robust.
- A narrow slit costs light.
- Resolution and range compete.
#confocal
The sample point must be both illuminated and imaged onto the pinhole. The two point-spread functions multiply, so light from other depths is suppressed.
= PSF = |h_{ex}|^2 (|h_{em}|^2 ⊗ P) || Confocal response with pinhole function P
= h(v,u) = 2\int_{0}^{1} J_0(vρ)e^{iuρ^2/2}ρ dρ || Focused field in scaled radial and axial coordinates
= v = \frac{2π}{λ}NA r, \quad u = \frac{2π}{λ}\frac{NA^2}{n}z || Optical coordinates
@ sheppard1977 wilson2011
? Axial and lateral response with a pinhole.
+ Optical sections and better contrast in thick samples.
- Point scanning is slow.
- Bleaches out-of-focus dye.
- Loses light.
#light-sheet
Illumination from the side gives optical sectioning without exposing the rest of the sample. The sheet is a Gaussian beam, so thickness and useful width are linked.
= w(x) = w_0\sqrt{1+(\frac{x}{x_R})^2}, \quad x_R = \frac{πn w_0^2}{λ} || Sheet thickness along the beam
= δz_{det} = \frac{0.885λ}{n-\sqrt{n^2-NA^2}} || Depth response of the detection lens
@ huisken2004 power2017
? Sheet thickness and field of view.
+ Fast 3D imaging with little bleaching.
- Needs side access.
- Shadows.
- Thin sheets cover short fields.
#ellipsometer
Reflection from a film gives a complex ratio of the p and s amplitudes. Two measured angles are compared with an exact film calculation. The result needs no intensity reference.
= ρ = \frac{r_p}{r_s} = tan Ψ e^{iΔ} || Ellipsometric angles
= r = \frac{r_{01}+r_{12}e^{2iβ}}{1+r_{01}r_{12}e^{2iβ}}, \quad β = \frac{2π}{λ}n_1 d cos θ_1 || Reflection of a single film
@ aspnes1983 malitson1965
? Amplitude ratio and phase between p and s light, which give film thickness and index.
+ Sub-nanometre sensitivity without contact or reference.
- Indirect: needs a layer model.
- Flat, uniform films only.
#oct
The spectrum of the interference signal carries one cosine for each layer. A Fourier transform turns these frequencies into depths. A broad spectrum gives a short coherence length.
= I(k) = S(k)|1+\sum_{j} r_j e^{2ik n z_j}|^2 || Spectral interferogram with reference amplitude 1
= l_c = \frac{2 ln 2}{π}\frac{λ_0^2}{nΔλ} || Depth resolution for a Gaussian spectrum
= z_{max} = \frac{π}{2nδk} || Depth range for wavenumber sampling δk
@ huang1991 fercher1995
? Reflection against depth from broadband interference.
+ Micrometre depth resolution in tissue, without contact.
- Penetrates only 1–2 mm.
- Speckle.
- Little chemical information.
`);

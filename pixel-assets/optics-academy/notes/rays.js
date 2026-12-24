/* Theory, equations and reference keys: ray optics. */
QSeq.notes(String.raw`
#snell
The tangential component of the wavevector is the same on both sides of a flat interface. This fixes the angle in each medium. For small angles sines can be replaced by angles, which gives paraxial optics.
= n_1 sin θ_1 = n_2 sin θ_2 || Snell's law; angles are measured from the surface normal
= sin θ_c = \frac{n_2}{n_1} || Critical angle for light that leaves the denser medium
@ bornwolf
? The refraction angle against the incidence angle, which gives the refractive index.
+ Simple and accurate.
+ Needs only a protractor and a ray.
- Precision depends on angle reading.
- Needs a flat, clear sample.
#fermat
Light takes a path for which the optical path length is stationary against small changes. For a flat interface the stationary path is a minimum, and the condition is Snell's law.
= δ\int n ds = 0 || Fermat's principle
= T(x) = \frac{n_1\sqrt{x^2+h_1^2}+n_2\sqrt{(d-x)^2+h_2^2}}{c} || Travel time through a crossing point x
= \frac{dT}{dx} = 0 → n_1 sin θ_1 = n_2 sin θ_2 || Stationary time gives Snell's law
@ bornwolf saleh
? Travel time along nearby paths, whose minimum marks the real ray.
+ One principle explains reflection, refraction and lenses.
- A way of thinking rather than a measurement.
- Ignores diffraction.
#total-internal-reflection
Above the critical angle the field in the second medium decays exponentially and carries no power away. If a second dense medium comes within about a wavelength, light tunnels through the gap.
= I(z) = I(0) e^{-z/d_p} || Evanescent intensity
= d_p = \frac{λ}{4π\sqrt{n_1^2 sin^2θ-n_2^2}} || Penetration depth of the intensity
@ zhu1986 bornwolf
? Reflectance against angle, and transmission across a thin gap.
+ Lossless reflection.
+ The evanescent field probes only about 100 nm of a surface.
- Needs a dense first medium and clean contact.
- Very sensitive to gap size.
#plane-plate
Refraction at two parallel faces leaves the direction unchanged but displaces the ray. A converging beam comes to a focus further away.
= D = t sin θ [1-\frac{cos θ}{\sqrt{n^2-sin^2θ}}] || Lateral displacement of the ray
= Δ_{focus} = t(1-\frac{1}{n}) || Paraxial focus shift
@ bornwolf saleh
? Sideways shift of a beam and focus shift caused by a tilted plate.
+ Fine, repeatable beam positioning without changing direction.
- Adds aberration in converging beams.
- Ghost reflections.
#prism
The deviation is smallest when the ray crosses the prism symmetrically. Measuring this angle is a precise way to find the index. The change of index with wavelength spreads the colours.
= δ = θ_1+θ_2-A || Total deviation for apex angle A
= n = \frac{sin[(δ_{min}+A)/2]}{sin(A/2)} || Index from the minimum deviation
= n^2(λ) = 1+\sum_{i} \frac{B_i λ^2}{λ^2-C_i} || Sellmeier equation used for all glasses
= V_d = \frac{n_d-1}{n_F-n_C} || Abbe number
@ malitson1965 daimon2007 bornwolf
? Deviation against angle and wavelength; the minimum gives the index.
+ High transmission and no overlapping orders.
+ Precise index values.
- Dispersion is small and not linear in wavelength.
- Large prisms are heavy.
#spherical-mirror
Paraxial rays meet at half the radius of curvature. A ray at height h meets the axis closer to the mirror, which is spherical aberration.
= \frac{1}{s}+\frac{1}{s'} = \frac{2}{R} = \frac{1}{f} || Mirror equation
= m = -\frac{s'}{s} || Magnification
= f(h) = R-\frac{R}{2\sqrt{1-h^2/R^2}} || Exact crossing point measured from the mirror
@ bornwolf saleh
? Image position and size, and the focus error of marginal rays.
+ No chromatic aberration.
+ Cheap to make.
- Spherical aberration.
- The image may lie in the incoming beam.
#thin-lens
The lens adds a phase that grows with the square of the distance from the axis. This links object and image distance.
= \frac{1}{s}+\frac{1}{s'} = \frac{1}{f} || Imaging equation; s′ < 0 means a virtual image
= m = \frac{h'}{h} = -\frac{s'}{s} || Lateral magnification
= x x' = f^2 || Newton's form, with distances measured from the focal points
@ bornwolf saleh
? Image distance and magnification, which give the focal length.
+ One simple equation covers most setups.
- Fails for thick lenses, large angles and several colours.
#ray-matrices
A paraxial ray is a vector with height y and angle θ. Each element multiplies this vector by a matrix, and a whole system is the product of its matrices.
= M_{free} = [1, d; 0, 1], \quad M_{lens} = [1, 0; -1/f, 1] || Free propagation and thin lens (rows separated by semicolons)
= \frac{1}{f} = -C = \frac{1}{f_1}+\frac{1}{f_2}-\frac{d}{f_1 f_2} || Power of two separated lenses
= s'_{F} = -\frac{A}{C}, \quad AD-BC = 1 || Back focal distance; determinant for equal outer media
@ kogelnik1966 saleh
? The system matrix, with focal length and principal planes.
+ Any sequence of paraxial elements reduces to four numbers.
+ Also works for Gaussian beams.
- Ignores aberrations and apertures.
#thick-lens
Each surface contributes the power (n − 1)/R. The thickness couples the two powers and shifts the principal planes.
= \frac{1}{f} = (n-1)[\frac{1}{R_1}-\frac{1}{R_2}+\frac{(n-1)t}{n R_1 R_2}] || Lensmaker's equation in air
= s'_{F} = f[1-\frac{(n-1)t}{n R_1}] || Back focal distance
@ bornwolf saleh
? Focal length and focal planes of a real lens from its data.
+ Exact within the paraxial range.
+ Needed for lens design.
- Aberrations need ray tracing.
#spherical-aberration
A spherical surface bends marginal rays too strongly. In third order the focus shift grows with the square of the ray height. Sharing the bending between both surfaces lowers it.
= q = \frac{R_2+R_1}{R_2-R_1} || Shape factor
= Δs'(h) ≈ -\frac{h^2}{f} K(n,q) || Third-order focus shift; K depends on glass and shape only
= q_{best} = \frac{2(n^2-1)}{n+2} || Best shape for a distant object (thin lens, third order)
@ bornwolf mahajan1994
? Focus position against ray height, for different lens shapes.
+ Shows how bending a lens lowers the error at no cost.
- Cannot be removed fully with one spherical lens.
- Optimum depends on the distances.
#chromatic-aberration
A single lens has a focal length that follows the dispersion of the glass. Two glasses with different Abbe numbers cancel the difference between two wavelengths. A small secondary spectrum remains.
= \frac{Δf}{f} ≈ \frac{1}{V} || Focus difference between F and C light for a singlet
= \frac{φ_1}{V_1}+\frac{φ_2}{V_2} = 0, \quad φ_1+φ_2 = φ || Achromat condition for lens powers φ
= φ_1 = φ\frac{V_1}{V_1-V_2} || Power of the crown element
@ bornwolf malitson1965
? Focal length against wavelength for a singlet and a doublet.
+ An achromat corrects two wavelengths with two cheap glasses.
- A residual secondary spectrum remains.
- Doublets are thicker and cost more.
#seidel-aberrations
The wavefront error in the pupil is expanded in powers of pupil and field coordinates. The transverse ray error is its gradient times twice the f-number.
= W = W_{040}ρ^4+W_{131}Hρ^3 cos φ+W_{222}H^2ρ^2 cos^2φ+W_{220}H^2ρ^2+W_{311}H^3ρ cos φ || Spherical, coma, astigmatism, field curvature, distortion
= ε_y = -2N\frac{∂W}{∂y} || Transverse ray error for normalized pupil coordinates
@ mahajan1994 bornwolf
? Spot patterns of the five primary aberrations.
+ Links each pattern to one cause, which guides alignment and design.
- Third-order theory only.
- Real systems mix several terms.
#grin-lens
A quadratic index profile gives a harmonic equation for paraxial rays. After one pitch length the ray returns to its start.
= n(r) = n_0(1-\frac{g^2r^2}{2}) || Index profile
= \frac{d^2y}{dz^2} = -g^2 y || Ray equation; solutions are sine curves with period 2π/g
= \frac{1}{f} = n_0 g sin(gL) || Power of a rod of length L
@ saleh kogelnik1966
? Ray paths in a rod with graded index, against its length.
+ Flat end faces, small size and easy coupling to fibres.
- Small aperture.
- Aberrations and strong wavelength dependence.
#mirage
In a layered medium the product of index and cosine of the grazing angle is constant along a ray. Rays that arrive flatter than a limiting angle turn round before they reach the ground.
= \frac{d}{ds}(n\frac{d\vec{r}}{ds}) = ∇n || Ray equation in a graded medium
= n-1 ∝ \frac{P}{T} || Refractivity of air follows its density
= α_{max} = \sqrt{2(n_{eye}-n_{ground})} || Largest grazing angle that is turned back
@ berry2013 bornwolf
? Ray bending in an air layer with a temperature gradient.
+ Shows continuous refraction in nature.
- The real temperature profile is unstable and unknown.
#rainbow
The deviation of rays in a drop has a stationary point. Many rays leave near this angle, which gives a bright bow. Each colour has its own index and thus its own bow angle.
= D(b) = 2 arcsin b-2(k+1) arcsin\frac{b}{n}+kπ || Deviation for impact parameter b and k reflections
= cos θ_i = \sqrt{\frac{n^2-1}{k(k+2)}} || Incidence angle of the rainbow ray
@ nussenzveig1977 daimon2007
? Exit angle against entry height, whose extreme gives the bow angle.
+ Explains position and colour order with rays only.
- Misses supernumerary bows, which need wave optics.
`);

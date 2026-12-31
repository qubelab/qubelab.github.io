/* Theory, equations and reference keys: blur and restoration. */
QSeq.notes(String.raw`
#the-point-spread-function
A microscope images a point source as a small pattern, the point spread function, and the whole picture is the sum of one such pattern for every point of the object. For a circular aperture the pattern is the Airy disc: a bright core holding about eighty-four per cent of the light, surrounded by rings. Its width across the picture is about 0.51 wavelengths over the numerical aperture, and along the axis two to four times wider still, which is why depth is always the weak direction.
= h(r) = (\frac{2J_1(v)}{v})^2 \quad v = \frac{2π\text{NA}r}{λ} || Airy pattern
= d_{\text{FWHM}} ≈ \frac{0.51λ}{\text{NA}} || Width across
= d_z ≈ \frac{1.77nλ}{\text{NA}^2} || Width along the axis
@ airy1835 abbe1873 born1999 pawley2006
? The shape and width of the image of a point, against aperture and wavelength.
+ The whole of image formation follows from this one function.
+ The share of light in the core can be checked against the known value.
- The ideal pattern assumes no aberration and a thin, index-matched sample.
- Defocus follows the scalar theory for small angles, which is only rough at the highest apertures.
#psf-from-beads
The point spread function of a real instrument is measured by imaging beads much smaller than the resolution, so that each gives the pattern itself. One bead is too noisy to use: many are found, centred to a fraction of a pixel and averaged, which both reduces the noise and reveals aberration as asymmetry. A bead of finite size broadens the answer, so the measured width must have the bead size removed in quadrature.
= h_{\text{meas}} = h * b || The bead adds its own size
= w^2 = w_{\text{psf}}^2 + d_{\text{bead}}^2 || Removing it in quadrature
= \bar h = \frac{1}{N}\sum_i h_i(x - x_i) || Averaging many centred beads
@ cole2011 pawley2006 jonkman2020
? The width of a measured point spread function against the size of the beads used.
+ Gives the actual instrument's blur, aberrations included.
+ Averaging many beads makes the result usable for deconvolution.
- Needs beads of known size, mounted in the same medium as the sample.
- The blur deeper in a real sample differs from that of a bead on a coverslip.
#optical-transfer-function
The Fourier transform of the point spread function says what the microscope does to each spatial frequency: contrast falls steadily from one at zero to nothing at the cut-off of twice the aperture over the wavelength. Information beyond that frequency is not attenuated but absent, and no processing can return it. The shape of the curve explains why fine detail is always low in contrast even when it is resolved.
= \text{OTF}(f) = \hat h(f) || Transform of the point spread function
= f_c = \frac{2\text{NA}}{λ} || Cut-off
= \text{OTF}(f) = \frac{2}{π}(\text{arccos}(\frac{f}{f_c}) - \frac{f}{f_c}\sqrt{1 - (\frac{f}{f_c})^2}) || The ideal curve
@ hopkins1955 born1999 wilson2011
? The contrast of a sinusoidal pattern of known spacing, against its spatial frequency.
+ Separates what is attenuated from what is lost.
+ The measured curve of an instrument can be compared with the ideal one.
- The ideal expression holds for an aberration-free, incoherent system.
- Noise is not in the formula, though it decides what can actually be recovered.
#inverse-filter-fails
If the blur is known, dividing the Fourier transform of the picture by that of the blur undoes it exactly, so long as there is no noise. With noise the division amplifies it by the reciprocal of the transfer function, which grows without limit near the cut-off, and the result is dominated by noise at the highest frequencies. Every usable restoration is therefore a regularised version of this division.
= \hat f = \frac{\hat g}{\hat h} || Inverse filter
= \hat f = \hat f_{\text{true}} + \frac{\hat n}{\hat h} || The noise is amplified
= \frac{1}{\hat h} → ∞ \quad \text{as} \quad f → f_c || Why it breaks down
@ sibarita2005 wiener1949 mcnally1999
? The error of a restored picture against the noise in the recorded one.
+ Shows that the blur is invertible in principle and not in practice.
+ The failure appears exactly where theory says it should.
- Useful only as a demonstration; never as a method.
- Assumes the blur is known exactly, which is itself optimistic.
#wiener-deconvolution
Wiener's filter is the division of the inverse filter with a term added that is the ratio of noise to signal power at each frequency. Where the signal is strong it divides; where the noise dominates it suppresses, and it is the linear filter with the smallest mean squared error. One number, the assumed noise to signal ratio, sets the balance, and it should be chosen from the measured noise rather than by eye.
= \hat f = \frac{\hat h^{*}\hat g}{|\hat h|^2 + \frac{S_n}{S_f}} || Wiener filter
= K = \frac{S_n}{S_f} || Noise to signal ratio
= \text{MSE} \quad \text{minimised over all linear filters} || What it achieves
@ wiener1949 helstrom1967 sibarita2005
? The error of the restored picture against the regularisation chosen.
+ One parameter, a clear optimum and a closed form.
+ Fast: one forward and one inverse transform.
- Linear, so it can return negative brightness and ringing beside bright objects.
- Assumes the noise is independent of the signal, which is false for photon noise.
#richardson-lucy
Richardson and Lucy's method finds the brightness distribution most likely to have produced the counts under Poisson statistics. Each iteration compares the blurred estimate with the data and multiplies the estimate by the back-projected ratio, so the result can never go negative and the total number of counts is conserved exactly. Iterations sharpen the picture and amplify noise, so the number of them is the regularisation and must be reported.
= f^{(k+1)} = f^{(k)}(h^{*} * \frac{g}{h * f^{(k)}}) || One iteration
= \sum_x f^{(k)}(x) = \sum_x g(x) || The total is conserved
= P(g|f) = \prod_x \frac{(h*f)^{g}e^{-(h*f)}}{g!} || The likelihood being maximised
@ richardson1972 lucy1974 shepp1982 dempster1977
? The error and the roughness of the estimate against the number of iterations.
+ Keeps brightness positive and conserves the total, so amounts survive.
+ Matches the actual noise of photon counting.
- Noise grows with iterations, so the stopping point is a free choice.
- Slow: each iteration costs two convolutions.
#wrong-psf
A restoration uses an assumed point spread function, and the answer is only as good as that assumption. A function narrower than the truth leaves the picture blurred; one wider than the truth over-sharpens it into rings and bright speckle, which are easy to mistake for structure. Spherical aberration from a refractive index mismatch widens the real function with depth, so the same assumed function cannot be right throughout a thick sample.
= \hat f = \frac{\hat h_{\text{true}}}{\hat h_{\text{used}}}\hat f_{\text{true}} || What a wrong function leaves
= \frac{h_{\text{used}}}{h_{\text{true}}} > 1 → \quad \text{rings} || Too wide
= \frac{h_{\text{used}}}{h_{\text{true}}} < 1 → \quad \text{blur remains} || Too narrow
@ sibarita2005 mcnally1999 hell1993 cole2011
? The error of the restoration against the width of the assumed point spread function.
+ Shows that the best answer is at the true width and nowhere else.
+ Makes the artefacts of an over-wide assumption recognisable.
- One parameter, the width, stands in for the whole shape of the function.
- Depth-dependent aberration is not modelled.
#widefield-versus-confocal
A widefield objective collects light from the whole depth of the sample, so every plane carries the haze of every other. A confocal pinhole rejects that haze optically and throws away photons doing it. Which wins depends on the thickness: in a thin sample widefield with deconvolution has more photons and the better signal to noise, while in a thick one the haze is so large that no processing can separate it from the object.
= I_{\text{wide}} = \int h(x, z)f(x, z)\,dz || Every plane contributes
= I_{\text{conf}} ≈ h_{\text{eff}}f \quad h_{\text{eff}} = h_{\text{ill}}h_{\text{det}} || The pinhole multiplies two functions
= d_z^{\text{conf}} ≈ \frac{0.88λ}{n - \sqrt{n^2 - \text{NA}^2}} || Optical section thickness
@ wilson2011 conchello2005 pawley2006 swedlow2002
? The share of the recorded brightness that comes from the plane in focus.
+ Puts the two instruments on the same footing, at the same photon budget.
+ Shows where deconvolution replaces a pinhole and where it cannot.
- The haze is modelled by a simple depth weighting, not the full three dimensional blur.
- Photon losses in the pinhole are approximated by a single factor.
#deconvolution-and-quantity
A restoration that conserves the total number of counts can be used for measurement; one that does not, cannot. Richardson–Lucy conserves it exactly, which is why the sum over a restored object remains proportional to the amount of dye, and why deconvolution before measurement can improve a quantitative result rather than spoil it. The background must still be removed, since the algorithm redistributes it along with the signal.
= \sum_x \hat f(x) = \sum_x g(x) || The total is conserved
= \hat f = \text{proportional to the amount} || What makes a measurement possible
= \text{slope} = 1 \quad \text{for restored against true} || The test
@ mcnally1999 swedlow2007 verveer1999 waters2009
? The restored total brightness of objects against the amount of dye put into them.
+ Tests a claim about restoration that can be checked directly.
+ Shows that the background must be measured after the restoration, not before.
- Assumes the point spread function is right; a wrong one moves counts between objects.
- Objects close together exchange counts whatever the algorithm.
#learned-denoising
A network trained on pairs of noisy and clean pictures learns to remove noise far better than any fixed filter, and it does not need clean data: two independent noisy pictures of the same scene suffice, because the mean of the noise is zero and a network trained to predict one from the other learns the clean image. The risk is that it also learns what the training data looked like, and will produce plausible structure where there is none.
= \text{argmin} \sum_i \|F(x_i) - y_i\|^2 || Trained on pairs
= E[y|x] = f_{\text{clean}} \quad \text{when} \quad E[n] = 0 || Why noisy targets work
= \text{blind spot}: \hat f(x) \quad \text{from the neighbours of} \quad x || Training on one picture alone
@ weigert2018 krull2019 belthangady2019
? The noise left and the detail preserved, against a plain filter at the same smoothing.
+ Much better noise removal at the same loss of detail.
+ Needs no clean reference, only repeated noisy frames.
- Invents structure resembling the training data where the signal is weak.
- Must be validated on data unlike the training set before any measurement.
#resolution-after-deconvolution
Deconvolution raises contrast at frequencies the microscope passed weakly, so two objects that were merged can be separated and the measured resolution improves by a factor of one and a half to two. It cannot create frequencies beyond the cut-off: what looks like finer detail there comes from the assumed smoothness and positivity, not from the data. Any claim of improved resolution should be supported by a measurement, such as Fourier ring correlation between two independent frames.
= f_c \quad \text{unchanged by any deconvolution} || The hard limit
= \text{gain} ≈ 1.5 \quad \text{to} \quad 2 || Typical improvement in practice
= \text{FRC}(f) = \frac{\sum F_1F_2^{*}}{\sqrt{\sum|F_1|^2\sum|F_2|^2}} || Fourier ring correlation
@ nieuwenhuizen2013 banterle2013 koho2019 demmerle2017
? The smallest separation at which two objects still show a dip, before and after restoring.
+ Measures resolution from the data rather than assuming it.
+ Shows the improvement and its ceiling in the same picture.
- Needs two statistically independent pictures of the same field.
- The threshold used with the correlation curve is a convention, not a law.
`);

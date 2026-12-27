/* Theory, equations and reference keys: filtering and enhancement. */
QSeq.notes(String.raw`
#convolution-and-kernels
Most filters replace each pixel by a weighted sum of its neighbours. The weights are the kernel, and the operation is a convolution: it is linear, it commutes, and it multiplies the Fourier transform of the picture by that of the kernel. A kernel whose weights sum to one keeps the mean brightness; a kernel whose weights sum to zero reports change rather than level, which is why edge filters look dark everywhere the picture is flat.
= (f * k)(x) = \sum_{u} f(x-u)k(u) || Convolution
= \hat y = \hat f \hat k || Convolution is a product in frequency
= σ_{\text{out}} = σ_{\text{in}}\sqrt{\sum_u k(u)^2} || Noise after a linear filter
@ jahne2005 russ2017
? The brightness of the same picture after kernels of different weights, and the noise left behind.
+ One operation explains smoothing, sharpening and edge finding together.
+ The noise factor follows from the weights alone and can be checked.
- Only space-invariant filters; the microscope's own blur varies with depth.
- Edges of the picture must be handled by a convention that the formula ignores.
#gaussian-smoothing
A Gaussian is the only kernel that is separable, strictly positive, and introduces no new structure as it widens, which makes it the standard smoother. Its width is set by the standard deviation, and the noise is reduced by about one over twice the square root of pi times that width, while detail of a scale smaller than the width is lost. Matching the width to the point spread function removes noise without removing anything the microscope could have recorded.
= g(x) = \frac{1}{2πσ^2}e^{-\frac{x^2+y^2}{2σ^2}} || Gaussian kernel
= \hat g(f) = e^{-2π^2σ^2f^2} || Its transform is again a Gaussian
= σ_{\text{out}} = \frac{σ_{\text{in}}}{2σ\sqrt{π}} || Noise after smoothing
@ lindeberg1994 jahne2005
? The noise and the loss of contrast of a fine pattern, against the width of the filter.
+ Separability makes it fast, and the effect is easy to predict.
+ Matching the width to the microscope's spot is a defensible rule.
- Blurs edges as readily as noise; nothing distinguishes them to a linear filter.
- A truncated kernel is no longer exactly Gaussian.
#median-filter
Replacing a pixel by the median of its neighbourhood removes outliers completely while leaving a step edge in place, because a median is unmoved by values far from the middle. That makes it the right tool for hot pixels and for salt and pepper noise, and the wrong tool for Gaussian noise, where a mean of the same window is about fifty per cent more effective. It is also not linear, so it cannot be undone and should not be applied before any measurement of amount.
= y(x) = \text{med}(f(x-u)) \quad u ∈ W || Median filter
= σ_{\text{out}} ≈ \frac{σ_{\text{in}}}{\sqrt{4nφ^2}} || Noise after a median of n points
@ huang1979 arias2010 jahne2005
? The removal of outliers and the sharpness of an edge, against the size of the window.
+ Removes spikes that no linear filter can.
+ Keeps edges where a mean filter rounds them.
- Destroys fine detail smaller than half the window and shifts corners.
- Not linear, so it changes totals and cannot precede quantitative work.
#edge-detection
An edge is a large gradient, so the first derivative of the picture finds it. The derivative of noise is larger still, which is why every practical edge filter smooths first: the Sobel kernels combine a derivative in one direction with a smoothing in the other, and Canny's method smooths with a Gaussian, takes the gradient, keeps only the ridge of the gradient magnitude and follows it with two thresholds. The output is a map of change, not of objects, and must still be closed into boundaries.
= ∇ f = (\frac{∂ f}{∂ x}, \frac{∂ f}{∂ y}) || Gradient
= |∇ f| = \sqrt{f_x^2 + f_y^2} || Gradient magnitude
= θ = \text{atan2}(f_y, f_x) || Direction of the edge
@ canny1986 marr1980 jahne2005
? The position of a boundary found by the gradient, against the true boundary.
+ Smoothing before differentiating makes the method usable on noisy pictures.
+ Direction as well as strength is available.
- The answer is a ridge, not a closed outline, so objects do not follow directly.
- A blurred edge spreads the ridge, and its position shifts where two edges are close.
#laplacian-of-gaussian
The second derivative crosses zero at an edge and has a strong response at a blob of matching size, which makes the Laplacian of a Gaussian the standard detector of small round objects. Its scale is chosen as the radius of the object divided by the square root of two, and with the response normalised by the squared scale the peak value over scales measures the size as well as the position. It is the basis of almost every spot finder in microscopy.
= ∇^2 g_σ = \frac{x^2+y^2-2σ^2}{σ^4}g_σ || Laplacian of a Gaussian
= σ_{\text{best}} = \frac{r}{\sqrt{2}} || Scale matched to a disc of radius r
= \text{DoG} ≈ (k-1)σ^2∇^2 g_σ || Difference of Gaussians approximates it
@ marr1980 lindeberg1998 sage2005
? The response at the centre of round objects of known size, against the scale of the filter.
+ Gives position and size together, and suppresses both noise and slow background.
+ The difference of two Gaussians is a fast and accurate stand-in.
- Responds to anything round, including noise peaks and dirt.
- A single scale misses objects of other sizes; several must be tried.
#unsharp-mask
A blurred copy of the picture holds its slow variation, so subtracting a share of it leaves the fine detail enhanced. The result looks sharper, but nothing has been restored: the operation is a high-pass filter that amplifies noise by the same factor as detail and creates a bright halo along every strong edge. It is a tool for display, and it must never precede a measurement of brightness.
= y = f + α(f - g_σ * f) || Unsharp mask
= \hat y = \hat f (1 + α(1 - \hat g_σ)) || The same, as a filter
@ russ2017 polesel2000
? The contrast of fine detail and the halo beside an edge, against the strength of the mask.
+ Makes faint detail visible with one parameter.
+ Shows plainly that sharpening is not restoration.
- Amplifies noise exactly as much as signal.
- The halo it creates is often mistaken for a real structure.
#fourier-filtering
Any filter can be described by what it does to each spatial frequency, and some are far easier to express there: a periodic interference pattern is a pair of isolated points in the Fourier plane and can be removed by hand, where no kernel in the picture would do it cleanly. The price is that a sharp cut in frequency is a ringing in space, so a smooth, apodised mask should always be used.
= F(u) = \sum_x f(x)e^{-2πiux} || Fourier transform
= Y(u) = M(u)F(u) || Filtering in the Fourier plane
= M(u) \quad \text{sharp} → \quad \text{ringing in space} || Why masks are smoothed
@ jahne2005 russ2017
? The strength of a periodic pattern before and after a mask is applied in the Fourier plane.
+ Removes periodic noise that no local filter can.
+ Makes the limits of the optics visible as a cut-off in the spectrum.
- A sharp mask rings; every mask must be softened.
- Interpreting the Fourier plane takes practice, and masks drawn by hand are hard to report.
#rolling-ball-background
A slowly varying background can be estimated by rolling a ball of chosen radius beneath the intensity surface: what the ball cannot reach is background. The same result follows from grey-scale morphology, as an opening with a ball-shaped structuring element, and the radius must be larger than any real object or the objects are removed along with the background. It is the standard first step on pictures with uneven illumination and nothing like a usable flat frame.
= B = γ_r(f) = δ_r(ε_r(f)) || Opening with a structuring element of radius r
= y = f - B || What remains after removal
= r > r_{\text{object}} || The condition on the radius
@ sternberg1983 soille2003 schindelin2012
? The flatness of the background and the brightness of the objects, against the radius of the ball.
+ Needs no reference picture and copes with gradients of any shape.
+ Equivalent to a morphological opening, so its behaviour is understood.
- A radius too small eats the objects; too large leaves the gradient.
- Not linear, so the brightnesses it leaves are not proportional to the amount of dye.
#edge-preserving-smoothing
A bilateral filter weights neighbours both by distance and by how similar their brightness is, so it averages within a region and not across its boundary. Non-local means goes further and averages pixels whose whole neighbourhoods resemble each other, wherever they lie in the picture. Both reduce noise far more than a Gaussian at the same loss of detail, and both are nonlinear, so they can invent structure where the noise happens to look like a pattern.
= y(x) = \frac{1}{Z}\sum_u f(x-u)\,g_{σ_s}(u)\,g_{σ_r}(f(x-u)-f(x)) || Bilateral filter
= w(x,y) = e^{-\frac{|P_x-P_y|^2}{h^2}} || Weight in non-local means
@ tomasi1998 buades2005 darbon2008
? The noise inside a region and the sharpness of its boundary, against the two widths.
+ Keeps edges that a Gaussian of the same strength destroys.
+ The two parameters separate the spatial and the brightness scales.
- Nonlinear: brightness is no longer proportional and totals are not kept.
- A brightness scale set too wide turns it back into a Gaussian; too narrow and it does nothing.
#averaging-and-denoising
Averaging n independent pictures of the same scene reduces the noise by the square root of n and changes nothing else, which makes it the only denoising that is beyond argument. Every filter instead trades detail for noise. The useful comparison is therefore between a filter and the average of as many frames as the filter's blur costs in signal to noise, and the honest report gives both the noise and the resolution after filtering.
= σ_n = \frac{σ_1}{\sqrt{n}} || Noise after averaging n frames
= \text{SNR}_n = \sqrt{n}\quad \text{SNR}_1 || Signal to noise after averaging
@ pawley2006 waters2009 buades2005
? The noise and the preserved detail of an averaged picture against those of a filtered single frame.
+ Gives the standard against which filters should be judged.
+ Shows that more frames and a shorter exposure are usually better than a strong filter.
- Needs a sample that does not move or bleach between frames.
- The total light, and therefore the total damage, is the same as one long exposure.
#variance-stabilisation
Poisson noise grows with brightness, which breaks every method that assumes a single noise level. The Anscombe transform, twice the square root of the counts plus three eighths, turns it into noise of roughly constant spread of one, so ordinary filters can be applied and the result transformed back with the exact unbiased inverse. For mixed Poisson and Gaussian noise the generalised version includes the read noise, and below about four photons per pixel the spread is no longer constant and a Poisson method must be used directly.
= A(x) = 2\sqrt{x + \frac{3}{8}} || Anscombe transform
= A_{g}(x) = \frac{2}{g}\sqrt{gx + \frac{3}{8}g^2 + σ^2} || The generalised form
= \text{var}(A(x)) ≈ 1 || Spread after the transform
@ anscombe1948 makitalo2011 makitalo2013 zhang2008
? The spread of the noise against brightness, before and after the transform.
+ Lets any ordinary filter be used on photon-limited data.
+ The exact inverse removes the bias that the naive inverse leaves.
- Fails at very low counts, where the transform cannot equalise the spread.
- Needs the gain and the read noise, which must be calibrated first.
#contrast-and-display
Choosing how counts are mapped to grey levels changes nothing in the data and everything in the picture, which is why the mapping must be reported and must be the same for every panel that is compared. Stretching to the extremes of each picture separately makes two samples look alike; a gamma other than one makes a dim object look brighter without changing a single count. A bar for scale and a bar for intensity, with the limits written on it, make a figure checkable.
= y = (\frac{f - f_{\text{min}}}{f_{\text{max}} - f_{\text{min}}})^{1/γ} || Stretch with a gamma
= y = \text{cdf}(f) \quad \text{histogram equalisation} || Histogram equalisation
@ rossner2004 jambor2021 schmied2024 cromey2010
? The apparent brightness of the same data under different display settings.
+ Separates what is measured from what is shown.
+ Makes clear why identical settings across panels are a requirement, not a courtesy.
- Non-linear display settings are easy to apply and hard to detect afterwards.
- Perceptually uniform colour maps help the eye but still need their limits stated.
`);

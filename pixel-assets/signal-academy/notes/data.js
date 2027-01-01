/* Theory, equations and reference keys: data analysis and fitting. */
QSeq.notes(String.raw`
#linear-regression
The best line makes the sum of the squared vertical distances as small as possible. For a straight line the solution is a formula. The errors of slope and intercept follow from the scatter of the points. The band around the line is narrowest at the mean of x and opens to both sides.
= b = \frac{\sum(x_i-\bar x)(y_i-\bar y)}{\sum(x_i-\bar x)^2},  a = \bar y-b\bar x || Slope and intercept
= s_b = \frac{s}{\sqrt{\sum(x_i-\bar x)^2}} || Standard error of the slope, s is the scatter
= Δy = t\text{ }s\sqrt{1+\frac{1}{n}+\frac{(x-\bar x)^2}{\sum(x_i-\bar x)^2}} || Range for a new point
@ gauss1809 draper bevington
? Slope, intercept and their errors from pairs of values.
+ Exact solution, easy to check.
+ The residuals show at once whether a line is the right model.
- Assumes errors in y only, equal for all points.
- Predictions outside the data are risky.
#nonlinear-fit
For most models the sum of squares has no simple minimum. The method of Levenberg and Marquardt mixes a cautious downhill step with a fast step that assumes a parabola. It finds the nearest valley. Frequencies and peak positions have many valleys, so the first guess decides.
= χ^2 = \sum_i\frac{[y_i-f(x_i,p)]^2}{σ_i^2} || Quantity to be made small
= (J^TWJ+λD)δ = J^TW(y-f) || Step δ, damped by λ, with the derivatives J
= C = (J^TWJ)^{-1} || Covariance of the parameters
@ levenberg marquardt bevington
? The parameters of a curve that describes the data best.
+ Works for every model that can be calculated.
+ Gives errors and correlations of the parameters.
- May stop in a wrong valley.
- The errors are only valid for the right model and small noise.
#error-propagation
Near the measured point every smooth formula is almost a straight line. The error of the result is then the sum of the squared contributions, and correlated errors add a mixed term. When the errors are large, the curvature matters and the result becomes lopsided. Random draws show this without any calculus.
= σ_f^2 = (\frac{∂f}{∂x})^2σ_x^2+(\frac{∂f}{∂y})^2σ_y^2+2\frac{∂f}{∂x}\frac{∂f}{∂y}σ_{xy} || General rule
= (\frac{σ_f}{f})^2 = (\frac{σ_x}{x})^2+(\frac{σ_y}{y})^2 || Products and quotients, independent errors
@ kuerror gum bevington
? The uncertainty of a calculated result.
+ Shows which measurement should be improved first.
+ The simulation works for any formula and distribution.
- The simple rule fails for large relative errors.
- Forgotten correlations give wrong errors in both directions.
#confidence-region
Parameters of one fit share the same data, so their errors are linked. The region of likely values is an ellipse in the plane of two parameters. Its projection on an axis is the error of one parameter. Its width at fixed other parameter is smaller. A tilted, thin ellipse means that only a combination is known well.
= Δχ^2 = (p-\hat p)^TC^{-1}(p-\hat p) || Rise of χ² around the best values
= Δχ^2 = 1.00 \quad \text{and} \quad 2.30 || Limits for 68.3 % with one and with two parameters
= ρ = \frac{C_{12}}{\sqrt{C_{11}C_{22}}} || Correlation of the parameters
@ avni lampton bevington
? The common uncertainty of two parameters of a fit.
+ Shows parameters that cannot be determined separately.
+ Suggests which additional measurement would help.
- The ellipse is only an approximation for curved models.
- Regions for more than two parameters are hard to draw.
#model-selection
Each new parameter makes the fit to the same data better, so the misfit alone cannot choose a model. New data show the truth: from some point on, extra parameters describe noise, and the prediction gets worse. AIC, BIC and cross-validation estimate this from the existing data.
= \text{AIC} = n\text{ ln}\frac{\text{RSS}}{n}+2k+\frac{2k(k+1)}{n-k-1} || Corrected Akaike criterion with k parameters
= \text{BIC} = n\text{ ln}\frac{\text{RSS}}{n}+k\text{ ln }n || Schwarz criterion
= F = \frac{\text{RSS}_1-\text{RSS}_2}{\text{RSS}_2/(n-k_2)} || Test of one additional parameter, k_2 parameters in the larger model
@ akaike schwarz stone1974 burnham
? The number of parameters that the data really support.
+ Protects against reading meaning into noise.
+ Works for models that do not contain each other.
- Criteria can disagree when data are few.
- The best of several wrong models is still wrong.
#robust-fit
Squared distances give a point at ten times the noise a hundred times the weight of a normal one. Robust methods let the influence of a point grow only up to a limit, or remove it for distant points. The scatter is estimated from the median, which ignores up to half of wild values.
= \text{min}\sum_iρ(\frac{r_i}{s}) || General form with the loss function ρ
= ψ(u) = \text{max}(-c,\text{ min}(c,u)),  c = 1.345 || Influence of a point, Huber
= s = 1.483\text{ median}|r_i| || Scatter from the median
= b = \text{median}\frac{y_j-y_i}{x_j-x_i} || Slope from all pairs of points
@ huber1964 beatontukey sen1968 theil
? A trend in data with some wild points.
+ No point has to be deleted by hand.
+ Almost as accurate as least squares for clean data.
- Points far out in x can still mislead some methods.
- Hides outliers that may be the real discovery.
#bootstrap
The measured points are the best available picture of the unknown distribution. Drawing new data sets from them, with replacement, imitates the repetition of the whole experiment. The scatter of the calculated quantity over these sets is its error. No assumption about its distribution is needed.
= \hatθ^* = θ(x^*_1,…,x^*_n) || Quantity of a new data set x* drawn from the data
= s_{\text{boot}} = \sqrt{\frac{1}{B-1}\sum_b(\hatθ^*_b-\bar θ^*)^2} || Error from B data sets
@ efron efrontibshirani
? The error of any quantity that can be calculated from data.
+ Works for medians, ratios and complete analysis chains.
+ Shows lopsided error ranges.
- Unreliable for fewer than about ten points and for extreme values.
- Data that depend on each other need a special form.
#savitzky-golay
A polynomial is fitted to the points inside a moving window, and its value in the middle replaces the point. This is a linear filter whose weights need to be calculated only once. Because the polynomial can bend, peaks lose much less height than with an average. The same fit also gives smooth derivatives.
= y_i = \sum_{j=-m}^{m}c_jx_{i+j} || Filter with the weights c
= c = (A^TA)^{-1}A^T,   A_{jk} = j^k || Weights from the polynomial fit
= σ_y = σ_x\sqrt{\sum c_j^2} || Noise that passes
@ savitzky steinier schafer
? A smoothed signal or its derivative.
+ Keeps height, width and area of peaks.
+ Smooth derivatives in one step.
- Weak suppression of high frequencies.
- A window wider than the peak still flattens it.
#baseline-correction
The background is assumed to be smoother than the peaks. A smooth curve is fitted with small weight for points above it and large weight for points below it. After a few rounds the curve lies under the peaks. The polynomial method does the same by cutting off everything above the last fit.
= \text{min}\sum_iw_i(y_i-z_i)^2+λ\sum_i(Δ^2z_i)^2 || Smooth curve z with the stiffness λ
= w_i = p \quad \text{for} \quad y_i > z_i, \quad \text{else} \quad 1-p || Asymmetric weights
@ eilers2003 lieber mazet
? Peaks on a slow background of unknown shape.
+ Automatic, with only two settings.
+ Works for Raman, infrared, chromatography and EPR data.
- Broad peaks are taken for background.
- The settings influence the peak areas and must be reported.
#peak-overlap
A visible dip between two lines is not needed for separating them. The fit uses the exact shape, and close lines make the sum wider and flatter than a single one. The error of the distance grows quickly when the distance falls below the width. Knowing the width in advance helps a lot.
= y = h_1g(\frac{x-x_1}{w})+h_2g(\frac{x-x_2}{w}) || Two lines with the same width
= σ_d^2 = C_{11}+C_{22}-2C_{12} || Error of the distance from the covariance of the two positions
= I_{jk} = \sum_i\frac{1}{σ^2}\frac{∂y_i}{∂p_j}\frac{∂y_i}{∂p_k} || Information in the data, C is its inverse
@ marquardt bevington ramrober
? Position and height of two lines that overlap.
+ Resolves lines closer than their width when the noise is low.
+ The expected error can be calculated before the measurement.
- Depends entirely on the assumed line shape.
- A third hidden line would spoil the result.
#deconvolution
Blurring removes fine details almost completely. The exact inverse multiplies them by huge factors, together with the noise. A penalty on large or rough solutions gives up what cannot be known and keeps the rest. The bend in the plot of misfit against penalty marks a good compromise.
= b = Ax+n || Blurred and noisy data
= \text{min}‖Ax-b‖^2+λ‖Lx‖^2 || Penalty on size (L = 1) or roughness (L = second difference)
= x = (A^TA+λL^TL)^{-1}A^Tb || Solution
@ tikhonov phillips hansen
? The original signal behind a known blur.
+ Improves the resolution without a new measurement.
+ Also gives distance distributions from pulsed EPR and lifetimes from decays.
- The strength of the penalty shapes the result.
- The blur must be known exactly.
#kalman-filter
The filter carries two things: the best estimate and its uncertainty. Between two readings the estimate moves according to a model, and the uncertainty grows. A new reading pulls the estimate towards itself, more strongly when the filter is unsure. During a gap the filter keeps predicting with growing error bars.
= x_k^- = Fx_{k-1},   P_k^- = F P_{k-1}F^T+Q || Prediction
= K = P^-H^T(HP^-H^T+R)^{-1} || Weight of the new reading
= x_k = x_k^-+K(z_k-Hx_k^-) || Correction
@ kalman welch2006 maybeck
? Position and velocity of a moving object from noisy readings.
+ Best possible estimate for linear motion with normal noise.
+ Needs only the last state, so it runs in real time.
- Needs realistic numbers for both kinds of noise.
- Sudden changes that the model does not expect are followed late.
#low-rank-denoising
Spectra measured one after another during a reaction are mixtures of a few pure spectra. The matrix of all data then has only a few large singular values. Noise gives many small ones below a sharp edge. Keeping only the large ones removes most of the noise without blurring a single spectrum.
= Y = \sum_kσ_ku_kv_k^T || Singular value decomposition of the data
= σ_{\text{edge}} = s(\sqrt{m}+\sqrt{n}) || Largest singular value of pure noise s, m × n matrix
= Y_r = \sum_{k≤r}σ_ku_kv_k^T || Best approximation with r components
@ eckart henryhofrichter gavish
? A series of spectra and the number of independent species in it.
+ Uses all spectra to clean each one.
+ Counts the species before any model is chosen.
- Components are mixtures, not pure spectra.
- Weak species below the edge are lost.
#bayesian-sampling
Bayes' rule combines earlier knowledge with the data to a probability for every value of the parameters. A random walk that prefers probable places visits each value as often as it deserves. The visited points show ranges, lopsided errors and correlations without any approximation.
= P(θ|D) = \frac{P(D|θ)P(θ)}{P(D)} || Bayes' rule
= a = \text{min}(1,\frac{P(θ'|D)}{P(θ|D)}) || Chance to accept a step from θ to θ', symmetric steps
= N_{\text{eff}} = \frac{N}{1+2\sum_kρ_k} || Independent samples with the autocorrelation ρ
@ metropolis1953 hastings gelman
? The probability of each value of the parameters of a decay.
+ Correct error ranges even for few and noisy data.
+ Earlier knowledge enters in an open way.
- The choice of the earlier knowledge matters when data are few.
- Steps of the wrong size make the walk slow.
#hypothesis-test
The test compares the measured difference with the scatter of a difference of means. The p-value is the chance of an equal or larger difference if nothing is there. It is not the chance that the idea is wrong. The power tells how often a real difference would be found. Small studies with low power produce many misleading results.
= t = \frac{\bar y-\bar x}{s\sqrt{2/n}} || Test value for two groups of n points
= α_m = \frac{α}{m} || Bonferroni limit for m tests
= \text{FDR} = \frac{α(1-π)}{α(1-π)+(1-β)π} || Wrong results among the significant ones, share π of true ideas
@ student benjamini ioannidis wasserstein
? The difference of two groups compared with its random scatter.
+ A clear rule that is fixed before the experiment.
+ The number of points can be planned in advance.
- Significant does not mean important.
- Many tests on the same data give false alarms.
#counting-fit
A channel with few counts does not have a normal error. Weights taken from the counts themselves favour channels that happen to be low, so the fitted lifetime comes out wrong. The likelihood of the Poisson distribution treats empty channels correctly and reaches the best possible accuracy.
= P(n|μ) = \frac{μ^ne^{-μ}}{n!} || Poisson distribution of the counts
= -\text{ln }L = \sum_i(μ_i-n_i\text{ ln }μ_i)+… || Quantity to be made small
= σ_τ ≥ \sqrt{(I^{-1})_{ττ}} || Smallest possible error from the information I
@ bakercousins mauslaurence cash
? A lifetime from very few photons.
+ Correct mean value even for one hundred photons.
+ Needed for lifetime images with little light per pixel.
- Needs iteration, even for a straight line.
- The background and the response must be known.
`);

/* Theory, equations and reference keys: uncertainty and choosing experiments. */
QSeq.notes(String.raw`
#bayesian-line
A belief about all possible curves is narrowed by every measurement. The result is not one curve but a bundle with weights, which opens up outside the measured range. The evidence, the probability of the data averaged over the prior, punishes models that could fit anything and so chooses the degree without any test data.
= p(w∣y) ∝ p(y∣w)\,p(w) || The posterior
= Σ = (\frac{X^{\text{T}}X}{σ^2} + \frac{I}{α^2})^{-1},\quad μ = \frac{Σ X^{\text{T}}y}{σ^2} || Mean and spread of the coefficients
= p(y) = \int p(y∣w)p(w)\,\text{d}w || Evidence for the model
@ jeffreys1939 mackay1992 bishop2006
? The spread of the predicted curve at every place, and the evidence for each model.
+ The error bar grows honestly where there are no data.
+ The evidence compares models without a test set.
- The band is only as good as the assumed family of curves.
- The integrals are simple only for linear models with bell-shaped noise.
#gaussian-process
A Gaussian process is a probability distribution over functions, fixed by a kernel that says how strongly two points are linked. Between the measurements the error bar grows, near them it shrinks towards the noise. The length over which values are similar can be learned from the marginal likelihood, and the calculation costs the cube of the number of points.
= f ∼ \text{GP}(0,k(x,x')) || A distribution over curves
= μ(x_*) = k_*^{\text{T}}(K+σ^2I)^{-1}y,\quad σ^2(x_*) = k_{**}-k_*^{\text{T}}(K+σ^2I)^{-1}k_* || Prediction and its spread
= log p(y) = -\frac12 y^{\text{T}}(K+σ^2I)^{-1}y - \frac12log|K+σ^2I| - \frac n2log 2π || Marginal likelihood
@ rasmussen2006 krige1951 matheron1963 neal1996
? The predicted value and its uncertainty at every place, from a few measurements.
+ An error bar everywhere, with very few assumptions about the shape.
+ The kernel parameters follow from the likelihood of the data.
- The cost grows with the cube of the number of points.
- A wrong kernel gives confident and wrong predictions.
#kernel-choice
Kernels can be added and multiplied, and the curve is then a sum or product of independent parts. A smooth kernel fits the past perfectly but returns to the mean outside the data; a line plus a periodic part continues sensibly into the future. The likelihood finds the period without being told.
= k(x,x') = k_{\text{lin}} + k_{\text{per}} + k_{\text{rbf}} || Sum of parts
= k_{\text{per}}(x,x') = exp(-\frac{2sin^2(π|x-x'|/T)}{ℓ^2}) || Periodic kernel
@ rasmussen2006 duvenaud2013 wilson2013
? The forecast beyond the measured range and its uncertainty, for each choice of kernel.
+ Knowledge about trend and period can be stated in the kernel.
+ The likelihood ranks the choices against each other.
- The wrong kernel gives a confident nonsense forecast.
- Periodic kernels assume the period does not change.
#changing-noise
A single error bar is too wide where the measurement is good and too narrow where it is bad. Here the logarithm of the variance is a second curve, learned together with the mean, so good readings count more. This uncertainty belongs to the measurement: more data make it better known, but not smaller.
= y ∼ N(f(x),\,σ^2(x)),\quad logσ^2(x) = g(x) || Two curves
= -log L = \frac12\sum_i[logσ^2(x_i) + \frac{(y_i-f(x_i))^2}{σ^2(x_i)}] || What is made small
@ nix1994 goldberg1998 kersting2007
? The share of new readings that fall inside the stated interval, region by region.
+ The interval fits the data in every region.
+ Good measurements automatically get more weight in the mean curve.
- Mean and noise are fitted together, which can be unstable.
- Very few points in a region give a badly estimated noise.
#network-ensemble
The same network trained from different random starts gives different answers where there are no data. The mean is never worse than the average of its members, and their spread is a cheap warning sign. It is not a calibrated error bar: all members share the same habits and can be wrong together.
= \bar f(x) = \frac1M\sum_m f_m(x),\quad s^2(x) = \frac{1}{M-1}\sum_m(f_m(x)-\bar f(x))^2 || Mean and disagreement
@ lakshminarayanan2017 hansen1990 fort2019
? The disagreement between independently trained networks at every place, and the error of their mean.
+ Needs no change to the model and parallelises perfectly.
+ The disagreement grows where data are missing.
- The cost is the number of members times the cost of training.
- The spread is not a calibrated probability.
#guaranteed-ranges
Take any model, however poor, and measure its errors on a set of extra samples not used for fitting. The chosen quantile of those errors gives a range that contains the truth with the asked share, whatever the shape of the noise. The only assumption is that old and new samples come from the same source in random order.
= q = ⌈ (n+1)(1-α)⌉\text{-th smallest }|y_i-\hat f(x_i)| || The quantile that is used
= 1-α ≤ P(y_{n+1}∈ \hat C(x_{n+1})) ≤ 1-α+\frac{1}{n+1} || The guarantee
@ vovk2005 lei2018 angelopoulos2023
? The share of new samples whose true value falls inside the stated range.
+ The promise holds for any model and any noise.
+ Only a few extra samples are needed, and no retraining.
- The promise is about the average, not about every region.
- It fails if the source of the data changes.
#optimal-design
If the model is a polynomial, the design that makes the information largest uses only as many different places as there are coefficients, and always both ends of the range. By a famous theorem the same design makes the largest error of the fitted curve as small as possible. Its weakness is that nobody would notice if the polynomial were the wrong model.
= M(ξ) = \sum_k w_k\,f(x_k)f(x_k)^{\text{T}} || Information of a design
= max_ξ log\text{det} M(ξ) \;⇔\; min_ξ max_x f(x)^{\text{T}}M^{-1}f(x) || Equivalence theorem of Kiefer and Wolfowitz
= \text{SE}_{max} = σ\sqrt{\frac{p}{n}} || Smallest possible largest error
@ kiefer1960 fedorov1972 atkinson2007
? The uncertainty of the fitted curve at every place, for a given set of measurement points.
+ Says exactly where to measure and how many points are needed.
+ The best design can be computed before any measurement.
- It assumes the model is right, and it cannot detect that it is not.
- Only a few distinct settings are used, which is uncomfortable in practice.
#active-learning
The uncertainty of a Gaussian process depends only on where the measurements are, not on what they gave. Asking for the largest uncertainty therefore spreads points evenly; to collect points where the structure is, the measured values must enter the choice. Such a rule finds a peak faster, but it can also miss one it has never touched.
= x_{\text{next}} = \text{arg}max_x σ(x) || Largest uncertainty
= x_{\text{next}} = \text{arg}max_x [σ(x)\,w(x)] || Weighted by the structure found so far
@ mackay1992b settles2012 cohn1996
? The error of the learned curve against the number of measurements, for each rule for choosing them.
+ Fewer measurements for the same knowledge.
+ The rule is explicit and can be inspected before use.
- A greedy rule can be trapped by what it has not yet seen.
- The chosen points are not a random sample, which complicates later statistics.
#bayesian-optimization
A Gaussian process predicts the yield and its uncertainty everywhere, and a rule weighs a high prediction against a large uncertainty. The expected improvement is the mean gain over the best result so far. Always trying the best guess gets stuck on the first hill; a little curiosity finds the global one.
= \text{EI}(x) = (μ(x)-f^+)\,Φ(z) + σ(x)\,φ(z),\quad z = \frac{μ(x)-f^+}{σ(x)} || Expected improvement
= \text{UCB}(x) = μ(x) + κ\,σ(x) || Upper confidence limit
@ jones1998 mockus1978 srinivas2012 shahriari2016
? The best result found after a given number of expensive trials.
+ Finds good settings in tens of trials instead of thousands.
+ Works with noisy measurements and states its own uncertainty.
- It suits few knobs and smooth behaviour.
- A wrong kernel can make it search in the wrong place for a long time.
#multi-armed-bandit
Every trial of the worse option costs something, but without trying nothing is learned. Good rules lose only as much as the logarithm of the number of trials, which is the best possible. Thompson sampling draws one possible value for each option from the present belief and takes the largest.
= \text{regret}(T) = Tμ^* - \sum_t μ_{a_t} || What is lost
= \text{UCB}_a = \hatμ_a + \sqrt{\frac{2log t}{n_a}} || Upper confidence limit
= \text{lim inf}_{T→∞}\frac{\text{regret}(T)}{log T} ≥ \sum_{a:μ_a<μ^*}\frac{μ^*-μ_a}{\text{KL}(μ_a∣∣μ^*)} || Limit of Lai and Robbins
@ thompson1933 lai1985 auer2002 russo2018
? The number of successes lost against a rule that knew the best option from the start.
+ Balances learning and earning with a simple rule.
+ The best possible loss is known exactly.
- The bound describes very long runs, not short trials.
- Real trials have context and constraints that a plain bandit ignores.
#cheap-and-expensive
The exact curve is written as a scale factor times a cheap curve plus a smooth rest. The rest is easier to learn than the curve itself, so a few exact values suffice. Typical pairs are a fast and an accurate quantum-chemical method, or a simulation and an experiment. If the cheap method is unrelated to the truth, nothing is gained.
= f_{\text{hi}}(x) = ρ\,f_{\text{lo}}(x) + δ(x) || Two levels of accuracy
= k([x,l],[x',l']) = ρ^{l+l'}k_{\text{lo}} + δ_{ll'}k_{δ} || Kernel over both levels
@ kennedy2000 perdikaris2017 pilania2017
? The exact value predicted from many cheap and few expensive measurements.
+ A handful of expensive values is often enough.
+ The scale factor itself says how useful the cheap method is.
- It assumes a simple relation between the two levels.
- A cheap method with random rather than systematic error does not help.
#approximate-beliefs
Variational inference replaces a difficult belief by the closest simple one, and the measure of closeness decides what is lost. The usual measure punishes a bell curve that puts weight where the truth is nearly zero, so with two peaks it settles on one of them and becomes too sure. Matching mean and spread instead covers both peaks but may centre on an empty region.
= \text{KL}(q∣∣p) = \int qlog\frac{q}{p} || What is made small
= log p(y) ≥ \text{E}_q[log p(y,θ)] + H[q] || The bound that is maximised
@ jordan1999 blei2017 minka2001
? The mismatch between the true belief and the best simple approximation.
+ Turns an integral into an optimisation that scales to large models.
+ The bound also gives a usable comparison between models.
- The approximation is systematically too narrow.
- Which of several peaks is found depends on the start.
`);

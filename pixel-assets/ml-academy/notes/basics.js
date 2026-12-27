/* Theory, equations and reference keys: learning from data. */
QSeq.notes(String.raw`
#polynomial-overfitting
A model with many free numbers can pass through every measured point and still be useless between them. The error on the training points falls for ever as the degree grows, while the error on new points falls, reaches a minimum and then rises steeply. The honest measure of a model is therefore always its error on data that were not used to fit it.
= \hat y(x) = \sum_{k=0}^{d} w_k x^k || Polynomial of degree d
= \hat w = (X^{\text{T}}X)^{-1}X^{\text{T}}y || Least squares
= \text{E}[(y-\hat y)^2] = σ^2(1+\frac{d+1}{n}) || Expected error on new points at the same places
@ stone1974 hastie2009 belkin2019
? The error of a fit on points it has never seen, against the number of free parameters.
+ Shows in one picture why a better fit can mean a worse model.
+ The expected error has a simple closed form to compare with.
- Only polynomials in one variable; real models fail in more interesting ways.
- The true function here is smooth, which favours low degrees.
#bias-variance
The error of a model on new data splits into three parts: the noise, which nothing can remove; the bias, the error of the average model; and the variance, how much the model moves when the data change. Simple models have large bias and small variance, flexible models the other way round. The best model is the one with the smallest sum, not the smallest bias.
= \text{E}[(y-\hat f(x))^2] = σ^2 + (\bar f(x)-f(x))^2 + \text{E}[(\hat f(x)-\bar f(x))^2] || Noise, bias and variance
= \bar f(x) = \text{E}[\hat f(x)] || The average model over many data sets
@ geman1992 hastie2009
? The spread and the mean of many fits, each from a fresh data set of the same size.
+ Separates two very different reasons for a wrong answer.
+ Needs no test data, only repeated experiments.
- Only possible in a simulation, where the truth and many data sets are available.
- The split is exact for squared error, not for other losses.
#cross-validation
Data are split into a few groups. Each group in turn is held back while the model is fitted on the rest, and the predictions for the held-back group are collected. Every point is predicted exactly once by a model that has not seen it, so the whole data set serves as a test set. For least squares the result can be had from a single fit.
= \text{CV}_K = \frac1n\sum_{k=1}^{K}\sum_{i∈ G_k}(y_i-\hat f^{(-k)}(x_i))^2 || Cross-validation error
= \text{CV}_n = \frac1n\sum_i(\frac{y_i-\hat f(x_i)}{1-h_i})^2 || Leave one out, from one fit
@ stone1974 arlot2010 hastie2009
? The error of a model on data withheld from its own fit, averaged over all the ways of withholding.
+ Uses every point for fitting and for testing.
+ Works for any model, not only for least squares.
- Costs K fits, unless a shortcut exists.
- Leaving out single points gives a nearly unbiased but noisy estimate.
#ridge-and-lasso
A penalty on the size of the coefficients keeps a flexible model under control. A penalty on the squares shrinks all coefficients smoothly towards zero; a penalty on the absolute values sets most of them exactly to zero and so selects features. Above a known penalty every coefficient of the second kind vanishes.
= \hat w = \text{arg}min \frac{1}{2n}‖y-Xw‖^2 + \frac{λ}{2}‖w‖_2^2 || Ridge
= \hat w = \text{arg}min \frac{1}{2n}‖y-Xw‖^2 + λ‖w‖_1 || Lasso
= λ_{max} = \frac{1}{n}max_j |x_j^{\text{T}}y| || Above this the lasso gives only zeros
@ hoerl1970 tibshirani1996 efron2004
? How many features a fit keeps, and its error on new data, as the penalty is raised.
+ The absolute-value penalty gives a short, readable model.
+ Both penalties can be tuned by cross-validation alone.
- Among correlated features the choice is arbitrary and unstable.
- The coefficients are biased towards zero, so their size understates the effect.
#loss-functions
The loss says what counts as a bad prediction. Squared error is easy to handle but a single wild point can move the whole fit. The absolute value answers with the middle value instead of the mean and ignores how far away an outlier lies. A compromise is squared for small errors and linear for large ones.
= L_2(r)=\frac12 r^2,\quad L_1(r)=|r| || Squared and absolute error
= L_δ(r) = \frac{1}{2}r^2 \quad (|r|≤δ), \quad L_δ(r) = δ(|r|-\frac{1}{2}δ) \quad (|r|>δ) || The loss of Huber
@ huber1964 hastie2009
? How far a fitted line moves when a few points are made wildly wrong.
+ Shows that the choice of loss is a statement about the noise.
+ The robust losses need no points to be thrown away by hand.
- A robust fit needs iteration; there is no formula in one step.
- With few points, robustness costs accuracy when the noise really is bell-shaped.
#nearest-neighbours
The simplest prediction is the answer of the most similar known case. Nothing is fitted; all the data are kept. One neighbour follows every detail of the noise, many neighbours smooth it away. For infinitely many points the single neighbour errs at most twice as often as the best possible rule.
= \hat y(x) = \frac1k\sum_{i∈ N_k(x)} y_i || The mean of the k nearest neighbours
= R^* ≤ R_{1\text{NN}} ≤ 2R^*(1-R^*) || Limit of Cover and Hart
@ cover1967 hastie2009
? The share of wrong answers against the number of neighbours used.
+ No training at all, and it can follow any shape of border.
+ The error has a famous bound in terms of the best possible one.
- Every prediction searches the whole data set.
- In many dimensions all points are nearly equally far away.
#curse-of-dimensionality
In many dimensions, space is almost empty. The nearest known point to a new one lies far away, nearly all the volume of a ball sits in a thin shell near its surface, and all pairs of points have nearly the same distance. Methods that rely on neighbours therefore fail unless the data really live on a low-dimensional surface inside the high-dimensional space.
= \text{E}[d_{min}] ≈ (\frac{1}{n})^{1/d} || Distance to the nearest of n points in d dimensions
= \frac{d_{max}-d_{min}}{d_{min}} → 0 \quad (d→∞) || All distances become alike
@ bellman1961 beyer1999 hastie2009
? The distance from a new point to its nearest neighbour as the number of features grows.
+ Explains why more features can make a model worse.
+ The numbers are simple enough to work out by hand.
- Says nothing about data that lie on a curved surface of low dimension.
- Real features are rarely independent, which softens the effect.
#learning-curve
The error of a model falls with the number of examples, first quickly and then as a straight line on a doubly logarithmic plot. Beyond some point only the noise is left. Such curves are the honest way to answer whether to collect more data or to change the model.
= ε(n) ≈ ε_∞ + \frac{c}{n^{α}} || Error against the number of examples
= ε(n) - ε_∞ ∝ \frac{p}{n} || Slope for a fit with p free numbers
@ amari1992 hastie2009
? The error on new data against the number of training examples, at a fixed model.
+ Separates a lack of data from a lack of model.
+ Predicts the gain from more measurements before they are made.
- The curve must be measured, which means fitting the model many times.
- The straight part can bend again at sizes that are out of reach.
#data-leakage
If anything about the test data enters the training, the measured error is far too good. Scaling with the mean of all data, choosing features by looking at all labels, or splitting correlated measurements at random are the usual ways in which this happens. The remedy is to do every step of the preparation inside the training part alone.
= \hatμ,\hatσ \text{ from the training part only} || Rule for every preparation step
= \text{E}[\text{error}_{\text{leaked}}] < \text{E}[\text{error}_{\text{honest}}] || The leak always flatters
@ kaufman2012 hastie2009
? The difference between an honest error and one measured after the test data have influenced the fit.
+ Shows the size of the effect, which is often large.
+ The honest procedure costs nothing but discipline.
- The simulation cannot cover every path by which information leaks.
- With grouped or repeated measurements, even an honest split needs care.
#test-set-size
The measured error is itself an estimate with an error bar. A test set of a hundred points gives a share of correct answers with an uncertainty of several per cent, which is often larger than the difference between two models. Comparing two models on the same test set is easier, because the points they both get right cancel out.
= \text{SE} = \sqrt{\frac{p(1-p)}{m}} || Uncertainty of a share from m test points
= m ≈ \frac{4p(1-p)}{w^2} || Points needed for a confidence interval of ± w
@ dietterich1998 hastie2009
? The spread of the measured error over many independent test sets of the same size.
+ Gives the size of the test set needed before it is collected.
+ The paired comparison is more sensitive than two separate measurements.
- Assumes the test points are independent samples of the same source.
- Says nothing about a model that is wrong in a systematic way.
#double-descent
As the number of free numbers passes the number of data points, the error on new data rises to a peak and then falls again. Beyond the peak, many sets of weights fit the data exactly, and the fit of smallest size behaves gently. Very flexible models can therefore work well, which the classical picture did not expect.
= p = n || Where the peak sits
= \hat w = X^{+}y || The smallest solution among all exact fits
@ belkin2019 bartlett2020 hastie2022
? The error on new data against the number of free numbers, through and beyond the point where the model fits the data exactly.
+ Reconciles classical statistics with the success of large models.
+ The peak and both branches can be computed exactly for linear fits.
- Needs a penalty, or the smallest solution, to be well behaved beyond the peak.
- The peak is a feature of the fitting method as much as of the model.
#feature-scaling
Features measured in different units are not comparable. A penalty, a distance or a gradient step then treats a length in metres differently from the same length in millimetres. Subtracting the mean and dividing by the spread puts all features on the same footing and makes the optimisation much better conditioned.
= z_j = \frac{x_j-μ_j}{σ_j} || Standardised feature
= κ = \frac{λ_{max}}{λ_{min}} || Condition number, which sets the speed of gradient steps
@ hastie2009 lecun2012
? The error and the number of steps to convergence, with and without common units.
+ Costs nothing and helps nearly every method.
+ Makes penalties and distances mean the same for every feature.
- The scaling must be learned on the training data alone.
- A heavy-tailed feature needs a different transformation, not only a scale.
`);

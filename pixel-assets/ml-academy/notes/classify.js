/* Theory, equations and reference keys: classification and trees. */
QSeq.notes(String.raw`
#logistic-regression
A straight line in the inputs gives the logarithm of the odds, and the logistic curve turns it into a probability between zero and one. The parameters are those under which the observed yes and no answers are most likely. If one input separates the two answers perfectly, the slope grows without limit and a small penalty or more data are needed.
= p(x) = \frac{1}{1+e^{-(a+bx)}} || Logistic curve
= log\frac{p}{1-p} = a+bx || Log-odds are linear
= ℓ = \sum_i [y_ilog p_i + (1-y_i)log(1-p_i)] || Log-likelihood
@ berkson1944 cox1958 mccullagh1989
? A yes-or-no outcome at many settings of one or more inputs, such as survival after a dose.
+ Gives probabilities, not only decisions, and they are usually well calibrated.
+ The coefficients are odds ratios and can be interpreted directly.
- A straight log-odds is an assumption that may be wrong.
- Perfectly separated data break the fit without a penalty.
#perceptron
Whenever the rule gets a point wrong, the dividing line is turned a little towards it. If a line can separate the two classes, the corrections stop after a number of steps that depends only on the size of the data and the width of the gap. If no line can, the rule never comes to rest.
= w ← w + y_i x_i \quad \text{if } y_i\,w^{\text{T}}x_i ≤ 0 || Correction after a mistake
= \#\text{mistakes} ≤ (\frac{R}{γ})^2 || Bound of Novikoff, R the largest length, γ the half gap
@ rosenblatt1958 novikoff1962 minsky1969
? The number of corrections and the share of wrongly placed points during training.
+ The first learning rule with a proof, and it still underlies modern methods.
+ Each step uses one point only, so it works on endless streams of data.
- It does not converge if the classes overlap.
- No single layer can solve the exclusive or.
#linear-discriminant
Two groups with the same shape are best separated along a direction that points at the difference of their means, corrected for the common scatter. A feature that is useless on its own can therefore help a great deal, because it removes noise shared with another feature. The distance between the groups is measured in units of that scatter.
= w ∝ S^{-1}(μ_1-μ_0) || Best direction
= D^2 = (μ_1-μ_0)^{\text{T}}S^{-1}(μ_1-μ_0) || Distance of Mahalanobis
= \text{error} = Φ(-\frac12 D) || Smallest possible error for equal shares
@ fisher1936 mahalanobis1936 hastie2009
? The share of wrong answers when samples are projected on one direction and cut in the middle.
+ One formula, no iteration, and it is optimal when both groups are bell-shaped with equal scatter.
+ Shows clearly why correlated features must be treated together.
- Different shapes of the two groups need a curved border.
- The inverse of the scatter matrix is unstable when features outnumber samples.
#support-vector-machine
The border is placed so that the empty street between the classes is as wide as possible. Only the points at the kerb, the support vectors, decide where it lies; all others could be removed without any change. A kernel compares points as if they had been mapped into a space with many dimensions, where a flat border is enough.
= min \frac12‖w‖^2 + C\sum_i ξ_i,\quad y_i(w^{\text{T}}x_i+b)≥ 1-ξ_i || Widest street with exceptions
= f(x) = \sum_i α_i y_i k(x_i,x) + b || The border from the support vectors
= \text{width} = \frac{2}{‖w‖} || Width of the street
@ boser1992 cortes1995 scholkopf2002
? The share of wrong answers on new points, and how many points lie at or inside the kerb.
+ Only a few points matter, and the kernel allows curved borders.
+ The fit is a convex problem with a single solution.
- The price of mistakes and the kernel width must be tuned.
- It gives a score, not a probability, and the cost grows quickly with the number of points.
#decision-tree
A tree asks one simple question after another, each time cutting the data in a way that lowers a measure of disorder as much as possible. Deep trees learn the noise by heart; limits on depth and leaf size keep them readable. The borders are always parallel to the axes, so a slanted border becomes a staircase.
= G = 1-\sum_c p_c^2,\quad H = -\sum_c p_clog_2 p_c || Gini and entropy
= Δ = G(\text{parent}) - \frac{n_L}{n}G(L) - \frac{n_R}{n}G(R) || Disorder removed by a question
@ breiman1984 quinlan1986 hastie2009
? The share of wrong answers against the depth, and which question the tree asks first.
+ A small tree can be read, drawn and discussed with anyone.
+ It needs no scaling and handles mixed kinds of features.
- A slightly different data set can give a very different tree.
- The greedy search is blind to pairs of questions that only help together.
#random-forest
Many trees are grown, each on a random sample of the data and allowed only a few randomly chosen features at each question. Their mistakes are then nearly independent and the vote is much better than any single tree. The points left out of each sample give an honest estimate of the error without a test set.
= \hat y = \text{majority}\{T_b(x)\} || Vote of the trees
= P(\text{point not in a sample}) = (1-\frac1n)^n → e^{-1} ≈ 0.368 || Share of points left out
@ breiman2001 breiman1996 hastie2009
? The error of the vote against the number of trees, and the error measured on the left-out points.
+ Works well with no tuning and cannot be made worse by more trees.
+ The left-out points give a free estimate of the error.
- The model is no longer readable.
- Importances are biased towards features with many possible values.
#gradient-boosting
A first rough model is corrected by a small tree fitted to what is still wrong, and the correction is added with a small weight. After hundreds of such steps the result is one of the strongest methods for tables of numbers. Unlike a forest, boosting can learn the noise if it runs too long.
= F_{m}(x) = F_{m-1}(x) + ν\, h_m(x) || One boosting step with learning rate ν
= h_m ≈ -(\frac{∂ L}{∂ F})_{F_{m-1}} || The tree fits the slope of the loss
@ friedman2001 freund1997 chen2016
? The error on training and on new data against the number of steps.
+ Very accurate on tables, and it works with any differentiable loss.
+ Small steps and shallow trees give fine control over flexibility.
- The number of steps must be chosen on withheld data.
- Training is sequential, so it is harder to spread over many machines.
#naive-bayes
The evidence of all features is multiplied as if they were independent given the class. The decision is often good even when they are not, but the probabilities become far too extreme: ten features that share their noise may carry the information of two, while the method counts all ten.
= p(c∣x) ∝ p(c)\prod_j p(x_j∣c) || The naive assumption
= log\frac{p(1∣x)}{p(0∣x)} = log\frac{p(1)}{p(0)} + \sum_j log\frac{p(x_j∣1)}{p(x_j∣0)} || Evidence adds up
@ maron1961 domingos1997 hand2001
? The share of correct answers and how well the stated probabilities match reality.
+ Trains in one pass and needs very little data.
+ Still a good baseline for text and for high-dimensional counts.
- The probabilities are overconfident when features are correlated.
- A category never seen in training gets probability zero unless counts are smoothed.
#roc-and-precision
A model gives a score and the user chooses a limit. The ROC curve shows how the share of real events found grows with the share of false alarms; the area under it is the probability that a real event scores higher than another sample. It does not depend on how rare the events are. The precision does, and for rare events it is the number that matters.
= \text{AUC} = P(s_+ > s_-) || Meaning of the area
= \text{precision} = \frac{π\,\text{TPR}}{π\,\text{TPR} + (1-π)\,\text{FPR}} || Share of alarms that are real
= F_1 = \frac{2\,\text{TPR}·\text{precision}}{\text{TPR}+\text{precision}} || One number from both
@ hanley1982 davis2006 saito2015
? Hits and false alarms at every possible limit, from the scores of a model.
+ The area summarises the ranking without fixing a limit.
+ The precision curve shows what a user of the alarm actually experiences.
- The area treats all limits alike, including useless ones.
- For very rare events the share of correct answers is meaningless.
#costly-mistakes
A missed disease and a false alarm rarely cost the same. If the stated probabilities are honest, the best rule is to act when the probability exceeds the cost of a false alarm divided by the sum of both costs. The usual limit of one half is best only for equal costs, and a model has value only if it beats always acting and never acting.
= p^* = \frac{c_{\text{FP}}}{c_{\text{FP}}+c_{\text{FN}}} || Best probability at which to act
= C(p^*) = c_{\text{FN}}\,π\,\text{FNR} + c_{\text{FP}}(1-π)\,\text{FPR} || Expected cost per case
@ metz1978 vickers2006 hand2009
? The expected cost per case at each limit, and the limit that makes it smallest.
+ Turns a model into a decision with a stated cost.
+ Makes the comparison with doing nothing explicit.
- The costs must be named, which is often uncomfortable.
- The rule holds only for probabilities that are calibrated.
#calibration
A calibrated model that says ninety per cent is right in nine of ten such cases. Large networks are often far too sure. Dividing all log-odds by a single number, the temperature, repairs the exaggeration without changing any decision; a shift needs a second number. The repair must be fitted on data not used for training.
= \hat p = \frac{1}{1+e^{-z/T}} || Temperature scaling
= \text{ECE} = \sum_b \frac{n_b}{n}|\bar p_b - \bar y_b| || Mean gap between stated and observed
= \text{Brier} = \frac1n\sum_i (\hat p_i-y_i)^2 || Brier score
@ platt1999 niculescu2005 guo2017
? The observed share of events among all cases to which the model gave a similar probability.
+ One number repairs most of the overconfidence.
+ Calibration can be checked and improved without touching the model.
- It needs a held-out set, and it does not improve the ranking.
- Good calibration on average can hide bad calibration in a subgroup.
#feature-importance
Shuffling one column and measuring how much worse the model becomes shows what the model used. Leaving a feature out and training again shows what cannot be replaced. For correlated features the two answers differ: a twin takes over when its partner is removed, which does not make either unimportant. Neither number is a statement about cause and effect.
= I_j = \text{E}[L(y,\hat f(x^{π_j}))] - \text{E}[L(y,\hat f(x))] || Importance by shuffling
= I_j^{\text{drop}} = L(\hat f_{-j}) - L(\hat f) || Importance by leaving out and refitting
@ breiman2001 strobl2008 hooker2021
? How much the error grows when one feature is made uninformative.
+ Works for any model, and the units are those of the error itself.
+ Shuffling needs no retraining.
- Correlated features share the credit in a way that depends on the model.
- Shuffling creates impossible combinations of features.
`);

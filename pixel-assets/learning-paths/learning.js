/* Learning path; the format is described in core.js. Answers are checked by self-test.js against the experiments. */
QPath.add('learning',`
T Machine Learning You Can Check
L Beginner to intermediate
I What a model actually learns, how it is tested honestly, where it fools you, and what it is good for in a laboratory: forces, spectra and the next experiment to run. Twelve steps with numbers, not slogans.
B School statistics; no programming needed.
G Explain overfitting, cross-validation and leakage to a colleague.
G Read a learning curve, a ROC curve and an uncertainty band.
G Say when a model may be trusted on new data, and when it may not.
@ ml_basics#polynomial-overfitting | Too simple, too flexible
W Fit the same points with curves of rising flexibility. The error on the points always falls; the error on new points falls, reaches a minimum and then climbs.
D Raise the degree to 9 with twelve points and compare the two errors. Then find the degree that is best for new data.
Q A model fits the training data perfectly. What does that tell you?
+ Nothing on its own; it may have learned the noise.
- That the model is correct.
- That the data are noiseless.
- That more data would not help.
X A curve with as many parameters as points can always pass through all of them.
N Set the degree to 3. What is the error on new points? || d:Degree of the polynomial := 3 || Error on new points (RMS) || 0.21773 || 4
X {a}, close to the noise of 0.2 and five times better than the ninth-degree curve.
K The useful question is never how well a model fits, but how well it predicts.
@ ml_basics#cross-validation | Testing without spare data
W Leave out a part of the data, fit the rest, test on the part, and repeat with every part. Every point is used for both, and no point is ever tested by a model that saw it.
D Change the number of parts from 2 to the number of points and watch the estimate and its scatter.
Q Why not simply choose the model with the smallest training error?
+ That error always falls with flexibility, so it would always choose the most flexible model.
- Because the training error is noisy.
- Because it cannot be computed for all models.
- Because the data are correlated.
X Cross-validation puts a price on flexibility by testing on data the model has not seen.
N Use 10 parts instead of 5. What error is estimated for the chosen degree? || k:Number of parts := 10 || Error estimated for the chosen degree || 0.35376 || 4
X {a}, close to the 0.347 found with five parts. The estimate is itself a measurement, with its own scatter.
K Cross-validation is the cheapest honest test there is. Use it before believing any accuracy.
@ ml_basics#data-leakage | When the test is no test
W A model can look brilliant because the answers reached the training data. Here are two ways it happens, tried on data that contain nothing to learn at all.
D Compare a random split with one that keeps whole samples together. Then choose the features before the split.
Q Repeats of the same sample land in both the training and the test set. What is measured?
+ How well the model recognizes samples it has already seen.
- The true accuracy, with more data.
- Nothing, because the sets are the same size.
- The noise of the measurement.
X Here the quality is 0.88 with a random split and negative when whole samples are left out: there was nothing to learn.
N Choose the second mistake, features picked before the split. What percentage is then answered correctly? || k:Mistake := Features chosen before the split || Correct when features are chosen first (%) || 95 || 4
X {a} per cent correct on data that contain nothing to learn, because the features were chosen using the test data as well. Choosing them inside each training part gives 60 per cent, against 50 for guessing.
K Split first, then do everything else. Any step that looks at all the data before the split can leak.
@ ml_basics#learning-curve | How much data is enough
W Plot the error against the amount of training data. A curve that is still falling says to collect more; a flat curve says the limit is the model or the noise.
D Raise the noise and watch where the curve levels off. Then make the model more flexible.
Q The learning curve has been flat for the last thousand samples. What should be done?
+ Change the model or the features; more data of the same kind will not help.
- Collect ten times more data.
- Lower the learning rate.
- Use a larger test set.
X A flat curve means the error is no longer limited by the amount of data.
N Raise the noise to 0.6. What is the error with all the data? || s:Noise := 0.6 || Error with all data (true values) || 0.1041 || 5
X {a}, against 0.022 with a tenth of the noise. The floor rises with the noise, and more data cannot go below it.
K A learning curve tells you whether to spend on data or on the model. Plot it before deciding.
@ ml_classify#roc-and-precision | Hits, false alarms and rare events
W A classifier gives a score and you choose the limit. The ROC curve shows hits against false alarms; for rare events it flatters the model badly, and precision is the honest measure.
D Lower the share of real events to one per cent and watch the precision collapse while the ROC area hardly moves.
Q A test with 99 per cent accuracy is used on a disease that one person in a thousand has. What can go wrong?
+ Almost every alarm can still be false, because the healthy are so many more.
- Nothing; 99 per cent is excellent.
- The test becomes less accurate.
- The ROC area falls below one half.
X Ten false alarms per thousand against one real case: nine alarms in ten are wrong.
N Lower the share of real events to 1 per cent. What percentage of the alarms are real? || q:Share of real events (%) := 1 || Alarms that are real (precision, %) || 5.0842 || 4
X Only {a} per cent, against 37 per cent at ten per cent prevalence. The model has not changed at all.
K Accuracy and ROC area hide the rare case. Ask for precision, and ask what the base rate is.
@ ml_classify#random-forest | Many trees know more than one
W A single deep tree memorizes. Many trees, each grown on a random part of the data and asking random questions, make mistakes that cancel.
D Lower the number of trees to one and watch the error. Then add useless features and see how little they matter.
Q Why does a forest beat a single tree even though its trees are worse?
+ Their errors are largely independent, so the vote averages them away.
- Each tree sees more data.
- The trees are deeper.
- The forest uses better features.
X The art is to make the trees as different from each other as possible.
N Lower the number of trees to 5. What is the error of the forest on new points, in per cent? || T:Number of trees := 5 || Error of the forest on new points (%) || 15.667 || 4
X {a} per cent, worse than the 13.6 per cent with sixty trees and already better than a single tree.
K Averaging many unstable models is the cheapest improvement in machine learning.
@ ml_unsup#principal-components | How many components are real
W Principal components order directions by variance. Pure noise also has directions of larger variance, and a bound from random matrices says how large they can be by chance.
D Lower the number of samples towards the number of features and watch the noise eigenvalues spread.
Q What does a component above the random-matrix limit mean?
+ It is unlikely to be noise, so it probably carries signal.
- It explains most of the variance.
- It is the most interpretable component.
- It is an outlier.
X Below the limit, a component is indistinguishable from noise however neatly it can be interpreted.
N Lower the number of samples to 40. How many components rise above the noise limit? || n:Number of samples := 40 || Components above the noise limit || 2 || 3
X {a}. With fewer samples the noise spreads further and real but weak components disappear under it.
K Variance explained is not evidence. Compare with what noise alone would give.
@ ml_nets#learning-rate | How large a step
W A network learns by steps down the error surface. Too small and it crawls; too large and it diverges. The limit is set by the sharpest curvature.
D Raise the learning rate past the stability limit and watch the error explode. Then switch to Adam.
Q Why does plain gradient descent diverge above a certain step?
+ The step overshoots the valley and lands higher up on the other side.
- The gradient becomes zero.
- The weights overflow.
- The data are shuffled.
X The limit is twice the inverse of the sharpest curvature, and a method with momentum shifts it.
N Set the learning rate to 10⁻¹. What is the error after training? || l:Learning rate (log₁₀) := -1 || Error after training || 0.38386 || 5
X {a}, better than the 0.41 at 10⁻¹·⁵ within the same number of steps.
K Tune the learning rate before anything else. It is the parameter that matters most.
@ ml_nets#when-to-stop | Stopping in time
W During training a network first learns the rule and then the noise. Watching a held-out set and stopping at its minimum is the cheapest regularizer there is.
D Train far beyond the best moment and compare the two errors. Then switch on weight decay.
Q Why does the error on new data rise while the training error still falls?
+ The network has begun to fit the noise of the training points.
- The learning rate has become too small.
- The data are exhausted.
- The network has forgotten the early examples.
X That crossing point is what early stopping is for.
N Switch on weight decay at 10⁻². What is the error on new data at the end? || w:Weight decay (log₁₀, −8 = none) := -2 || Error on new data at the end || 0.43141 || 5
X {a}, close to the best stopping point and far better than the 0.46 without decay.
K Early stopping and weight decay do the same job: they limit how much of the noise the model can reach.
@ ml_probab#gaussian-process | A prediction with an error bar
W Assume only that nearby points have similar values, and the measurements pin down a whole bundle of curves. Where there are no data the bundle fans out, and that is the uncertainty.
D Remove measurements from one region and watch the band widen exactly there.
Q What does a Gaussian process give that a neural network usually does not?
+ A calibrated uncertainty that grows where there are no data.
- A better fit to the training points.
- Faster prediction.
- Fewer parameters to choose.
X It is why Gaussian processes are the standard tool when each measurement is expensive.
N Use the exponential kernel instead of the Gaussian one. What is the largest uncertainty on the axis? || k:Kernel := Exponential (rough) || Largest uncertainty on the axis || 0.97864 || 4
X {a}: a rougher assumption admits more curves, so the band is wider everywhere.
K The kernel is the assumption. Choose it for what you know about the system, and check it against the likelihood.
@ ml_probab#bayesian-optimization | Choosing the next experiment
W Every experiment costs time. A surrogate model plus a rule that balances curiosity against success finds the best setting in far fewer trials than a grid.
D Compare expected improvement with the greedy rule and with random trials over twelve runs.
Q Why does the greedy rule, always trying the current best, do badly?
+ It never explores, so it stays in the first hill it finds.
- It is too slow.
- It needs more trials per step.
- It ignores the measurements.
X Here it finds the best hill in only 42 per cent of runs, against 75 for expected improvement.
N Switch to random trials. In what percentage of twelve-trial runs is the best hill found? || q:Next trial := Random || Best hill found in 12 runs, random (%) || 33.333 || 4
X {a} per cent, half the success of expected improvement with the same number of experiments.
K Optimize the experiment, not only the model. Exploration has to be paid for deliberately.
@ ml_molecules#learned-forces | Forces for free
W The force is the slope of the energy. A smooth model gives forces by differentiation, and training on measured forces adds many numbers per structure at almost no cost.
D Train on energies only, then on energies and forces, with the same number of structures.
Q Why does training on forces help so much?
+ Each structure then provides three numbers per atom instead of one for the whole structure.
- Forces are measured more accurately than energies.
- The model becomes smaller.
- It removes the need for a kernel.
X This is the reason modern machine-learned potentials need thousands, not millions, of structures.
N Train on energies and forces with the same 40 structures. What is the error of the forces? || u:Train on := Energies and forces || Error of the forces (RMS) || 0.0046047 || 5
X {a}, almost half the error from energies alone, with exactly the same structures.
K A model of a potential energy surface is judged on its forces, because that is what the dynamics uses.
= FINAL
Q Which of these is the clearest sign of overfitting?
+ The error on held-out data rises while the training error keeps falling.
- The training error is very small.
- The model has many parameters.
- The learning curve is flat.
X Only a comparison with unseen data can show it.
Q Features are selected using the whole data set, and the model is then cross-validated. What is wrong?
+ The selection has already used the test folds, so the result is optimistic.
- Nothing, if the selection is automatic.
- The folds are too small.
- Cross-validation cannot be used with feature selection.
X Selection must happen inside each fold, on the training part alone.
Q A classifier has a ROC area of 0.95 on a problem where one case in a thousand is positive. What follows?
+ Almost nothing about its usefulness; the precision could still be a few per cent.
- It is an excellent classifier.
- It will find 95 per cent of the cases.
- Its accuracy is 95 per cent.
X With rare events, always ask for the precision at the operating point.
Q What does the uncertainty band of a Gaussian process do between two distant measurements?
+ It widens, and it is widest halfway between them.
- It stays constant.
- It narrows, because the two measurements agree.
- It is undefined there.
X That behaviour is what makes it useful for deciding where to measure next.
Q Which statement about machine-learned force fields is right?
+ Training on forces gives far more information per structure than training on energies.
- They are more accurate than the quantum method they were trained on.
- They can be trusted outside the range of their training data.
- They remove the need for validation.
X A model is only as good as its training set, and extrapolation is exactly where it fails.
`);

/* Terms of the Machine Learning for Science Academy for the index of terms. */
QTerms.add('ml',"Machine Learning for Science","ml_academy.html",String.raw`
Active learning|ml_probab.html#active-learning|A loop in which the model chooses the next measurement, usually where it is least certain.
Attention|ml_nets.html#attention|A layer that weights every input by its relevance to the current query, the core of transformer models.
Autoencoder|ml_nets.html#autoencoder|A network trained to reproduce its input through a narrow layer, which learns a compact representation.
Bayesian optimization|ml_probab.html#bayesian-optimization|Finding the best settings in few trials, by fitting a surrogate model and sampling where the expected gain is largest.
Bias–variance trade-off|ml_basics.html#bias-variance|Simple models are consistently wrong, flexible ones vary with the sample; the total error has a minimum between.
Calibration|ml_classify.html#calibration|Whether a stated probability matches the observed frequency; many confident models are badly calibrated.
Conformal prediction|ml_probab.html#guaranteed-ranges|A method that turns any model into intervals with a guaranteed coverage, using the errors on held-out data.
Convolutional layer|ml_nets.html#image-filters|A layer that applies the same small filter everywhere, so the features it learns are translation invariant.
Cross-validation|ml_basics.html#cross-validation|Repeated splitting into training and test parts, which uses all the data to estimate the error honestly.
Curse of dimensionality|ml_basics.html#curse-of-dimensionality|In many dimensions all points are nearly equidistant, so distance-based methods stop working.
Data leakage|ml_basics.html#data-leakage|Information from the test set reaching the model, which makes an evaluation look far better than reality.
Decision tree|ml_classify.html#decision-tree|A model of nested yes-or-no questions, easy to read but unstable on its own.
Delta learning|ml_molecules.html#delta-learning|Learning only the difference between a cheap and an expensive calculation, which needs far less data.
Diffusion model|ml_physics.html#diffusion-model|A generative model that learns to reverse a gradual addition of noise.
Double descent|ml_basics.html#double-descent|The second fall of test error beyond the point where the model can fit the training data exactly.
Early stopping|ml_nets.html#when-to-stop|Ending training when the validation error starts to rise, a cheap and effective regularizer.
Equivariance|ml_molecules.html#rotations-and-symmetry|A model whose output rotates with its input, built in rather than learned from augmented data.
Feature importance|ml_classify.html#feature-importance|How much the error grows when one feature is shuffled; correlated features hide each other.
Feature scaling|ml_basics.html#feature-scaling|Bringing features to comparable ranges, without which distance- and gradient-based methods listen only to the largest.
Gaussian process|ml_probab.html#gaussian-process|A distribution over smooth functions that gives a prediction and an uncertainty, controlled by its kernel.
Gradient boosting|ml_classify.html#gradient-boosting|An ensemble built by fitting each new small tree to the error that remains.
Hopfield network|ml_physics.html#hopfield-memory|A recurrent network whose stable states are stored patterns, an early model of associative memory.
Kernel|ml_probab.html#kernel-choice|A function that measures similarity between inputs and encodes what the model assumes about smoothness and periodicity.
k-means|ml_unsup.html#k-means|Clustering that alternates between assigning points to the nearest centre and moving each centre to its points.
Learning curve|ml_basics.html#learning-curve|Error against the amount of training data, which says whether more measurements would help.
Logistic regression|ml_classify.html#logistic-regression|A linear model for the probability of a yes-or-no outcome, fitted by maximum likelihood.
Loss function|ml_basics.html#loss-functions|The quantity a model minimizes; the squared loss gives the mean, the absolute loss the median.
Message passing|ml_molecules.html#message-passing|A graph network in which atoms exchange information with their neighbours for several rounds.
Multi-armed bandit|ml_probab.html#multi-armed-bandit|The problem of balancing exploration against exploitation when each trial costs something.
Naive Bayes|ml_classify.html#naive-bayes|A classifier that multiplies the evidence of each feature as if they were independent.
Neural network potential|ml_molecules.html#learned-forces|A model trained on quantum energies and forces, which runs dynamics at a tiny fraction of the cost.
Overfitting|ml_basics.html#polynomial-overfitting|Fitting the noise as well as the signal, so the error on new data rises while the training error falls.
Perceptron|ml_classify.html#perceptron|The earliest learning rule: turn the dividing line a little whenever the answer is wrong.
Physics-informed network|ml_physics.html#physics-informed-network|A network whose loss includes the residual of a differential equation, so the solution obeys the physics.
Principal component analysis|ml_unsup.html#principal-components|A rotation that orders directions by variance; a random matrix bound says how many of them are real.
Random forest|ml_classify.html#random-forest|Many decorrelated trees voting together, which cancels much of the error of a single tree.
Regularization|ml_basics.html#ridge-and-lasso|A penalty on large weights; the ridge penalty shrinks them, the lasso penalty sets some exactly to zero.
Reservoir computing|ml_physics.html#reservoir-computing|Prediction with a large fixed recurrent network, in which only the output layer is trained.
ROC curve|ml_classify.html#roc-and-precision|Hits against false alarms as the threshold moves; for rare events the precision–recall curve is more honest.
Skip connection|ml_nets.html#skip-connections|A path that carries the signal past a block, which keeps gradients alive in deep networks.
Support vector machine|ml_classify.html#support-vector-machine|A classifier that places the boundary so the margin is widest; only the points on the margin matter.
Symbolic regression|ml_physics.html#equation-discovery|A search for the formula itself, not just its parameters, which can recover a known law from data.
Train–test split|ml_basics.html#test-set-size|The separation of data used for fitting from data used for judging, whose size sets how precise the judgement is.
Transfer learning|ml_probab.html#cheap-and-expensive|Using a model trained on plentiful cheap data as the starting point for scarce expensive data.
Uncertainty quantification|ml_probab.html#network-ensemble|An estimate of how much a prediction can be trusted, from an ensemble, a Bayesian treatment or conformal bounds.
`);

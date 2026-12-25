/* Theory, equations and reference keys: neural networks. */
QSeq.notes(String.raw`
#curve-from-neurons
Each hidden neuron multiplies the input by a weight, adds an offset and bends the result; the output is a weighted sum of these bends. A theorem promises that enough neurons can approximate any continuous function on a finite range as closely as one likes. It promises neither that training finds the weights nor that the curve makes sense outside the data.
= f(x) = \sum_{j=1}^{h} c_j\,σ(a_j x + b_j) || One hidden layer
= \text{sup}_{x∈ K}|f(x)-g(x)| < ε || What the theorem guarantees
@ cybenko1989 hornik1989 barron1993
? The error of the fitted curve against the target, and the contribution of each neuron.
+ Shows concretely how a curve is built from simple pieces.
+ The number of neurons sets the flexibility in a visible way.
- A step or a kink is hard for smooth bends.
- Nothing is said about behaviour outside the training range.
#backpropagation
Backpropagation is the chain rule applied from the output back to the input, with all intermediate values kept. It gives the exact slope for every weight at about the cost of two passes through the network. Testing each weight by a small change needs two passes per weight, which is hopeless for millions of weights but is the best way to check a program.
= δ^{(L)} = ∇_a L ⊙ σ'(z^{(L)}),\quad δ^{(l)} = (W^{(l+1)})^{\text{T}}δ^{(l+1)}⊙σ'(z^{(l)}) || The blame travels backwards
= \frac{∂ L}{∂ W^{(l)}_{ij}} = δ^{(l)}_i a^{(l-1)}_j || Slope for one weight
= \frac{∂ L}{∂ w}≈\frac{L(w+h)-L(w-h)}{2h} + O(h^2) || Check by a small change
@ rumelhart1986 linnainmaa1976 baydin2018
? The slope of the error with respect to every weight, compared with the slope measured by small changes.
+ Exact slopes at the price of roughly two passes, whatever the number of weights.
+ The numerical check catches nearly every programming mistake.
- It needs all intermediate values, which costs memory.
- A silent neuron passes no blame, so parts of the network may never learn.
#small-batches
The slope is estimated from a handful of samples instead of all of them. The steps are noisy but cheap, and the noise sets a floor for the error that is proportional to the learning rate divided by the batch size. A rate that falls slowly to zero averages the noise away and reaches the best possible value.
= w ← w - η\,\hat{∇ L},\quad \text{Var}[\hat{∇ L}] ∝ \frac{1}{B} || Noisy step
= \text{E}[‖w-w^*‖^2] → \frac{ησ^2}{(2-η)B} || Floor at a constant rate
= \sum_t η_t = ∞,\quad \sum_t η_t^2 < ∞ || Conditions of Robbins and Monro
@ robbins1951 bottou2018 smith2018
? The error during training at a given batch size and learning rate, averaged over many runs.
+ Explains why twice the batch allows twice the step.
+ Makes the trade-off between speed and final accuracy visible.
- The example is a single mean value, far simpler than a real network.
- The floor assumes the noise does not depend on the position.
#learning-rate
In a valley with curvature λ, plain gradient steps bounce from wall to wall and grow if the learning rate exceeds twice the inverse curvature. Momentum accumulates steps in the same direction and crosses long valleys faster. Adam scales every weight separately and forgives a poor choice of rate.
= η < \frac{2}{λ_{max}} || Limit of stability for plain steps
= v ← β v + ∇ L,\quad w ← w - η v || Momentum
= m_t,\,v_t \text{ running means of } ∇ L,\,(∇ L)^2,\quad w ← w - η\frac{\hat m_t}{\sqrt{\hat v_t}+ε} || Adam
@ polyak1964 nesterov1983 kingma2015 cohen2021
? The error after training for each learning rate, and the sharpest curvature of the error surface.
+ Gives a clear rule for the largest step that is still stable.
+ Shows why a logarithmic search over rates is the practical method.
- The curvature changes during training, so the limit is only a guide.
- Adaptive methods can reach a worse minimum than well-tuned plain steps.
#starting-weights
In a deep network the signal is multiplied layer by layer. The power of the signal is multiplied by the number of inputs times the variance of the weights, and relu halves it by silencing half of the neurons. The recommended start makes this factor one; an error of twenty per cent is harmless in one layer but changes the signal by a huge factor after thirty.
= \text{Var}[w] = \frac{1}{n_{\text{in}}} \text{ (tanh)},\quad\quad \text{Var}[w] = \frac{2}{n_{\text{in}}} \text{ (relu)} || Recommended start
= \text{E}[‖a^{(l)}‖^2] = (n\,\text{Var}[w]\,κ)^{l}\text{E}[‖a^{(0)}‖^2] || Growth per layer
@ glorot2010 he2015 poole2016
? The size of the signal going forward and of the slope coming backwards, layer by layer.
+ Explains vanishing and exploding signals with one number per layer.
+ The recommended values follow from a short calculation.
- The argument assumes wide layers and random weights.
- It describes only the start; training changes the weights.
#hidden-layers
A single layer can only draw a straight border. Hidden layers fold the plane until a straight border is enough: seen from the last hidden layer, the classes are separated by a line. More layers can build more complicated folds with fewer neurons, and without a bend any number of layers would act like one.
= f(x) = W^{(3)}σ(W^{(2)}σ(W^{(1)}x)) || Two hidden layers
= p(y=1∣x) = \frac{1}{1+e^{-f(x)}} || Output as a probability
@ minsky1969 rumelhart1986 telgarsky2016 montufar2014
? The share of wrong answers on new points, and the positions of the points as the last hidden layer sees them.
+ Shows directly what the hidden layers do to the data.
+ The same picture explains why depth can replace width.
- Small problems in two dimensions are easy for many methods.
- The folds found depend on the random start.
#when-to-stop
During training a network first learns the rule and then the noise. The error on a watching set has a minimum, and the weights of that moment are kept. Weight decay pulls all weights towards zero and has a similar effect without watching. The watching set has been used for a decision, so a third set is needed for the final test.
= \hat w = \text{arg}min_t \; L_{\text{val}}(w_t) || Stopping by the watching set
= L = L_{\text{data}} + λ‖w‖^2 || Weight decay
@ morgan1990 prechelt1998 krogh1992
? The error on training points and on withheld points at every step of the training.
+ Costs nothing and needs no change to the model.
+ Shows the moment at which flexibility becomes harmful.
- A third data set is needed for an honest final number.
- The minimum is noisy when the watching set is small.
#skip-connections
If the input of a layer is added to its output, each layer only adds a small correction and the slope has a direct path back to the first layers. A layer that is not needed can do nothing at all. Networks with hundreds of layers became trainable this way, and the equations resemble small steps in time.
= a^{(l+1)} = a^{(l)} + α\,F(a^{(l)}) || Layer with a short cut
= \frac{∂ a^{(L)}}{∂ a^{(l)}} = \prod_{k=l}^{L-1}(I + α\,∂ F_k) || Slope stays near one
@ he2016 srivastava2015 chen2018
? The size of the slope at every layer at the start, and the error after training.
+ Deep networks train at all, and unneeded layers cost nothing.
+ The same structure is used in nearly every modern network.
- The addition requires matching widths, or a projection.
- Very deep networks are still expensive, however well they train.
#image-filters
The same small set of weights is applied at every place in a picture, so a shifted picture gives a shifted answer and very few numbers have to be learned. Filters whose weights add up to zero ignore flat areas and answer only to edges. Deep networks for images learn many such filters: first edges, then corners and textures, then objects.
= (I*K)(x,y) = \sum_{u,v} K(u,v)\,I(x-u,y-v) || Convolution
= \sum_{u,v}K(u,v) = 0 \;⇒\; \text{flat areas give zero} || Edge filters
@ lecun1998 fukushima1980 hubel1962 krizhevsky2012
? The answer of a filter at every place in a picture, and the weights recovered from examples.
+ Few weights, and the answer follows the picture when it moves.
+ Learned filters resemble those measured in the first stage of vision.
- A plain convolution is not invariant to rotation or scale.
- Deep stacks need much data and much computation.
#autoencoder
The network is forced to squeeze each sample through a narrow middle and to rebuild it. One principal component can only draw a straight line through the data; the network bends the line, and the single number in the middle becomes a coordinate along it. A closed ring cannot be described by one number without a jump.
= x → z = g(x) → \hat x = h(z),\quad min ‖x-\hat x‖^2 || Encoder, code and decoder
= \text{linear case} ⇒ \text{span of the first principal components} || Equivalence for a linear network
@ hinton2006 baldi1989 kramer1991
? The error of the rebuilt points and the order of the samples along the learned coordinate.
+ Finds a curved coordinate without any labels.
+ The error falls below that of a straight principal component.
- The code has no scale or meaning of its own.
- Closed shapes and branches cannot be covered by one number.
#recurrent-memory
The state of a looped network is multiplied by the same matrix at every step. If its spectral radius is below one the past fades away; above one a linear network explodes. The same factors multiply slopes that travel backwards through time, which is why long memories are hard to learn, and tiny noise destroys the faint traces of the distant past.
= x_t = σ(Wx_{t-1} + W_{\text{in}}u_t) || State of the network
= \text{MC} = \sum_{k≥1} max_w \text{corr}^2(u_{t-k},\,w^{\text{T}}x_t) ≤ N || Memory capacity
@ jaeger2001 bengio1994 hochreiter1997 white2004
? How much of the input from k steps ago can still be read out of the present state.
+ Gives a single number for the length of the memory.
+ Explains why gates and attention were invented.
- The capacity is bounded by the number of neurons.
- A linear readout may miss information that is present but tangled.
#attention
Every item asks a question, compares it with the labels of all items and collects a weighted mean of their values. No distance is too far, unlike in a looped network, but the table of comparisons grows with the square of the length. Scalar products of random vectors grow with the square root of their length, so without the usual scale the weights become too sharp to learn from.
= \text{Attention}(Q,K,V) = \text{softmax}(\frac{QK^{\text{T}}}{\sqrt{d}})V || One head of attention
= \text{Var}[q· k] = d \;⇒\; \text{divide by } \sqrt d || Why the scale is needed
@ bahdanau2015 vaswani2017 elhage2021
? Which item each query attends to, and the values it collects.
+ Links any two places directly, whatever their distance.
+ The table of weights can be read and interpreted.
- The cost grows with the square of the length of the sequence.
- Attention weights are suggestive but are not an explanation by themselves.
`);

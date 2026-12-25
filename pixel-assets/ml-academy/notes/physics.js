/* Theory, equations and reference keys: learning physics. */
QSeq.notes(String.raw`
#equation-discovery
The time derivatives are written as a weighted sum over a library of candidate terms, and only a few terms are allowed to survive. Here every combination of up to three terms is tried and the smallest one that still fits is kept. The weak point is the estimate of the derivatives from noisy data; the library must contain the right terms, which is where the physics enters.
= \dot X = Θ(X)\,Ξ || Derivatives as a sum over the library
= min_{Ξ}\;‖\dot X-Θ(X)Ξ‖^2 \;\text{ with few non-zero entries} || Sparse fit
@ brunton2016 schmidt2009 rudy2017
? The time derivatives of the measured variables, and which terms are needed to explain them.
+ The answer is a readable equation, not a black box.
+ Sparsity prevents a flood of meaningless terms.
- Noisy derivatives ruin the result before the eye notices.
- The right terms must be in the library, and the data must explore the space.
#physics-informed-network
The network is a solution of a differential equation, found without a grid: it is punished wherever it breaks the equation and rewarded for the values at the boundary. Its derivatives are needed at every checking point, which makes training slow but allows unusual shapes and unknown parameters to be fitted at the same time.
= L = \frac{λ}{N}\sum_k R[u_θ](t_k)^2 + \sum_{\text{bc}}(u_θ-u_0)^2 || Equation and boundary
= R[u] = \ddot u + ω^2 u || Example of a residual
@ raissi2019 lagaris1998 karniadakis2021
? How badly the network breaks the equation at points where nothing was measured.
+ No grid, and unknown parameters can be fitted together with the solution.
+ Measurements and physics can be combined in one loss.
- Training is slow and the weights of the terms must be balanced.
- Stiff problems and sharp fronts are hard for smooth networks.
#reservoir-computing
A large random network is driven by the signal, and only a linear readout is trained, which takes seconds. A free run then follows a chaotic path for several Lyapunov times, after which no method can follow, yet the shape of the attractor and the statistics are still reproduced. A spectral radius near one gives the longest memory without instability.
= x_t = tanh(Ax_{t-1} + W_{\text{in}}u_t),\quad \hat u_{t+1} = W_{\text{out}}\,φ(x_t) || Reservoir and readout
= ε(t) ∼ ε_0 e^{λ t},\quad λ ≈ 0.906 \text{ (Lorenz)} || Growth of the error
@ jaeger2004 maass2002 pathak2018 lorenz1963
? How long a free-running prediction stays close to the true chaotic path.
+ Training is a single least-squares fit.
+ It reproduces the long-term statistics of a chaotic system.
- Nothing can predict chaos beyond a few Lyapunov times.
- The reservoir is random, so results vary between draws.
#modes-from-snapshots
One matrix is fitted that maps every picture to the next, and its eigenvalues give a frequency and a growth rate for each pattern. Unlike principal components, which only sort by size, these modes have a physical meaning: a negative growth rate means the pattern dies out. Noise moves the growth rates towards decay.
= X_{t+1} ≈ A X_t,\quad \bar A = U^{\text{T}}AU || The matrix and its projection
= λ_k = e^{(g_k + 2π i f_k)Δ t} || Frequency and growth from an eigenvalue
@ schmid2010 rowley2009 kutz2016
? The frequency and the growth rate of every pattern present in a series of snapshots.
+ Each mode has one frequency and one growth rate, which can be interpreted.
+ It needs only snapshots, no model of the system.
- A purely oscillating pattern needs both of its quadratures in the data.
- Noise biases the growth rates and the method assumes linear dynamics.
#hopfield-memory
The connections are the sum over the stored patterns of the products of their pixels, the rule of Hebb. Every update lowers an energy, so the network always comes to rest, and the stored patterns are the valleys. Above about 0.138 patterns per neuron the valleys merge and the network falls into mixtures it has never seen.
= w_{ij} = \frac1N\sum_{μ} ξ^μ_iξ^μ_j || Rule of Hebb
= E = -\frac12\sum_{ij} w_{ij}s_is_j || Energy that never rises
= α_c = \frac{P_{max}}{N} ≈ 0.138 || Capacity
@ hopfield1982 amit1985 hebb1949
? Whether a damaged pattern is restored to the stored one, and the energy during the recall.
+ A physical picture of memory as valleys in an energy landscape.
+ The capacity is known exactly from the theory of spin glasses.
- The capacity is small and the patterns must be nearly uncorrelated.
- Mixtures of patterns act as spurious memories.
#boltzmann-machine
The slope of the likelihood is the difference between two averages, one over the data and one over the machine itself, so the machine learns until its own statistics match those of the data. With all units visible the problem is convex and has one solution; for large machines the second average must be sampled, which is what makes this hard.
= p(s) = \frac{1}{Z}e^{-E(s)},\quad E(s) = -\sum_{ij}J_{ij}s_is_j - \sum_i h_is_i || Model of the machine
= \frac{∂ log L}{∂ J_{ij}} = ⟨ s_is_j⟩_{\text{data}} - ⟨ s_is_j⟩_{\text{model}} || Two averages
@ ackley1985 hinton2002 nguyen2017
? The couplings and fields of a spin model, inferred from samples of its configurations.
+ The learned parameters are physical couplings, not weights without meaning.
+ With all units visible the fit has a single solution.
- The model average is intractable for large systems.
- Hidden units make the problem non-convex.
#diffusion-model
Noise is added to the data in many small steps until they become a simple bell curve, and a network learns which noise was added at each level. Running the chain backwards turns pure noise into a new sample. The same idea, with much larger networks, generates images, molecules and protein structures.
= x_t = \sqrt{\barα_t}\,x_0 + \sqrt{1-\barα_t}\,ε || Adding noise
= x_{t-1} = \frac{1}{\sqrt{α_t}}(x_t - \frac{β_t}{\sqrt{1-\barα_t}}\,ε_θ(x_t,t)) + σ_t z || One step back
@ sohldickstein2015 ho2020 song2021
? The statistics of the generated samples, compared with those of the data.
+ Stable training and samples that cover the whole distribution.
+ Conditions and constraints are easy to add.
- Drawing one sample needs many passes through the network.
- It can reproduce the data closely instead of generalising.
#neural-quantum-state
The network gives the logarithm of the amplitude for every configuration of the spins. The energy is an average over configurations, and lowering it drives the network to the ground state, because no state can lie below the true energy. Here all configurations are summed exactly; real calculations sample them.
= ψ_θ(s) = e^{f_θ(s)},\quad E[θ] = \frac{⟨ψ|H|ψ⟩}{⟨ψ|ψ⟩} ≥ E_0 || Variational principle
= E_{\text{loc}}(s) = \sum_{s'}H_{ss'}\frac{ψ(s')}{ψ(s)} || Local energy
= H = -\sum_i σ^z_iσ^z_{i+1} - g\sum_iσ^x_i || Transverse-field Ising chain
@ carleo2017 sorella1998 melko2019
? The ground-state energy and the amplitudes of a quantum spin chain.
+ A small network holds exponentially many amplitudes.
+ The energy is an upper bound, so progress is unambiguous.
- Training is a hard optimisation with many local minima.
- Sign structures of fermionic or frustrated systems remain difficult.
#learned-control
Nothing about the physics is given: the learner only sets a pulse and reads a noisy result, and from the spread of the results it estimates in which direction to move. Such closed-loop methods tune real qubits, lasers and accelerators, where the true behaviour of the apparatus is never known exactly.
= θ ← θ + \frac{η}{σ n}\sum_k (F_k-\bar F)ε_k || Step of an evolution strategy
= P_{↑} = \frac{Ω^2}{Ω^2+Δ^2}sin^2(\frac12\sqrt{Ω^2+Δ^2}\,t) || Transfer of a square pulse with detuning
@ salimans2017 judson1992 niu2019 khaneja2005
? The share of spins transferred by a pulse, measured after each trial.
+ It needs no model of the apparatus at all.
+ It copes with noise and with drifting conditions.
- Every step costs real measurements.
- Without a model it can take many trials and may stop at a local optimum.
#learning-phase-transition
A network is trained only on configurations far from the transition, where cold and hot are obvious, and never sees the critical region. Its answer crosses one half close to the exact temperature of Onsager. The same trick finds transitions in models for which no order parameter is known; on small lattices the crossing lies a little above the exact value.
= T_c = \frac{2}{ln(1+\sqrt2)} ≈ 2.269 || Exact value for the square lattice
= P(\text{hot}∣s) = \frac12 \;\text{at}\; T≈ T_c || Where the network hesitates
@ carrasquilla2017 vanniewenburg2017 onsager1944 wang2016
? The probability that a network calls a configuration hot, as a function of temperature.
+ It finds the transition without being told what order means.
+ The answer can be compared with an exact result.
- Finite lattices shift the crossing.
- The network may seize on a feature that is not the order parameter.
#spectrum-to-parameters
Fitting a spectrum takes many evaluations of the model; a network trained on simulated spectra answers in microseconds, which matters when thousands of spectra arrive from an imaging run. It is only as good as the simulation: a real line shape it has never seen is read wrongly without any warning.
= S(f) = \sum_k \frac{1}{1+(\frac{f-f_k}{w})^2} || Model of the spectrum
= \hatθ = g_φ(S) \;\text{instead of}\; \hatθ = \text{arg}min_θ‖S-S_θ‖^2 || Learned inverse against a fit
@ cranmer2020 papamakarios2019 wigley2016
? The parameters of a spectrum, read directly from the measured curve.
+ Thousands of spectra can be analysed in real time.
+ The network can be trained before any measurement is made.
- It inherits every error of the simulation.
- It states no uncertainty unless one is built in.
`);

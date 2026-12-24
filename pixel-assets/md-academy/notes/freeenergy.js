/* Theory, equations and reference keys: free energy and enhanced sampling. */
QSeq.notes(String.raw`
#free-energy-profile
The free energy along a coordinate is the logarithm of the probability to find it there. All other coordinates are averaged. A wide valley has more states, so it is favoured by entropy.
= F(x) = -k_B T ln p(x)+const || Definition of the profile
= F(x) = U(x)+\frac{k_B T}{2}ln k(x)+const || Harmonic valley with stiffness k(x)
@ kirkwood1935 chipot
? Free energy along one coordinate, compared with energy alone.
+ Shows populations and the role of entropy.
- Depends on the chosen coordinate.
- A poor one hides barriers.
#umbrella-sampling
Each window is held by a spring and samples a small region well. The weighted histogram analysis combines all windows and finds the unknown constants by iteration. Neighbouring histograms must overlap.
= U_i(x) = U(x)+\frac{k}{2}(x-x_i)^2 || Biased energy of window i
= p(x) = \frac{\sum_{i} n_i(x)}{\sum_{i} N_ie^{[f_i-w_i(x)]/k_B T}} || Combined distribution
= e^{-f_i/k_B T} = \int p(x)e^{-w_i(x)/k_B T}dx || Constant of each window
@ torrie1977 kumar1992
? Free energy profile from restrained windows.
+ Reliable.
+ Windows run in parallel.
- Needs overlapping windows.
- Other slow motions stay unsampled.
#perturbation
The free energy difference is an average over one state only. The configurations that matter are those typical for the other state. If they are rare, the result is biased; intermediate steps help.
= ΔF = -k_B T ln⟨e^{-(U_B-U_A)/k_B T}⟩_A || Zwanzig equation
= ΔF ≈ ⟨ΔU⟩_A-\frac{σ^2}{2k_B T} || Second-order expansion for Gaussian energy differences
@ zwanzig1954 pohorille2010
? Free energy difference from one end state.
+ Simple and exact in principle.
- Biased unless the two states overlap well.
#thermodynamic-integration
The energy depends on a parameter that changes one state into the other. The slope of the free energy is an average that can be measured at each value. The integral is done with a few well-chosen points.
= ΔF = \int_{0}^{1}⟨\frac{∂U}{∂λ}⟩_λ dλ || Thermodynamic integration
= ΔF ≈ \sum_{i} w_i⟨\frac{∂U}{∂λ}⟩_{λ_i} || Numerical integration with weights w
= U_λ = 4ελ[\frac{1}{(α(1-λ)+r^6/σ^6)^2}-\frac{1}{α(1-λ)+r^6/σ^6}] || Soft-core interaction of the solute
@ kirkwood1935 beutler1994 mey2020
? Free energy from the mean slope at several coupling values.
+ Smooth and easy to check for errors.
- Many intermediate runs.
- Integration error where the slope changes fast.
#soft-core
A particle that is almost switched off lets other atoms come very close. With simple scaling the energy slope then grows as r⁻¹². The soft core keeps the energy finite at zero distance as long as λ is below one.
= U_λ(r) = 4ελ[\frac{1}{(α(1-λ)+r^6/σ^6)^2}-\frac{1}{α(1-λ)+r^6/σ^6}] || Soft-core Lennard-Jones potential
= U_λ(0) = 4ελ[\frac{1}{α^2(1-λ)^2}-\frac{1}{α(1-λ)}] || Finite energy at full overlap
@ beutler1994 zacharias1994
? Energy slope while a particle disappears.
+ Avoids infinite forces at the end points.
- Adds parameters.
- The path is not physical.
#bar
Bennett found the weighting of forward and backward samples with the smallest error. The estimate is the shift C at which both sums of Fermi functions are equal. MBAR extends this to many states.
= \sum_{A} \frac{1}{1+e^{(W-C)/k_B T}} = \sum_{B} \frac{1}{1+e^{(C-W)/k_B T}} || Condition for equal sample numbers; W = U_B − U_A
= ΔF = C || Result for equal sample numbers
@ bennett1976 shirts2008
? Free energy from forward and backward samples.
+ Smallest variance possible for two states.
- Still needs overlap and uncorrelated samples from both.
#metadynamics
Gaussian hills are added along chosen coordinates. In the standard form the bias converges to the negative free energy but keeps fluctuating. The well-tempered form lowers the hills as the bias grows and converges smoothly.
= V(s,t) = \sum_{t'<t} w e^{-[s-s(t')]^2/2δ^2} || Bias made of Gaussian hills
= w(t) = w_0e^{-V(s,t)/[k_B T(g-1)]} || Well-tempered hill height with bias factor g
= F(s) = -\frac{g}{g-1}V(s,∞)+const || Free energy from the bias
@ laio2002 barducci2008
? Free energy surface filled by small hills.
+ Explores unknown barriers without fixed windows.
- Needs good coordinates.
- The height and width of hills affect convergence.
#replica-exchange
Copies at several temperatures run side by side. Neighbours swap their configurations with a probability that keeps each temperature in equilibrium. The energy distributions of neighbours must overlap.
= acc = min[1,e^{(1/k_B T_i-1/k_B T_j)(U_i-U_j)}] || Exchange probability
= \frac{T_{i+1}}{T_i} = const || Usual spacing of the temperatures
@ swendsen1986 sugita1999
? Sampling of copies at several temperatures.
+ Needs no reaction coordinate.
- Number of copies grows with system size.
- Dynamics is lost.
#steered-md
Pulling at finite speed is not reversible, so the mean work is larger than the free energy change. Jarzynski's equality holds for any speed. It depends on rare pulls with little work and needs many repeats if the losses are large.
= ⟨e^{-W/k_B T}⟩ = e^{-ΔF/k_B T} || Jarzynski equality
= \frac{p_F(W)}{p_R(-W)} = e^{(W-ΔF)/k_B T} || Crooks relation; the curves cross at ΔF
= ΔF ≈ ⟨W⟩-\frac{σ_W^2}{2k_B T} || Gaussian work distribution
@ jarzynski1997 crooks1999 hummer2001
? Work of pulling and the free energy by the Jarzynski equality.
+ Imitates force spectroscopy.
+ Follows a chosen path.
- Exponential average is dominated by rare low-work runs.
#kramers
Transition-state theory counts every crossing of the barrier top. Friction causes returns, so the true rate is lower. Kramers derived the factor for moderate and strong friction.
= k_{TST} = \frac{ω_0}{2π}e^{-ΔU/k_B T} || Transition-state theory
= k = \frac{\sqrt{γ^2/4+ω_b^2}-γ/2}{ω_b}k_{TST} || Kramers rate; ω_b is the barrier frequency
= k ≈ \frac{ω_0ω_b}{2πγ}e^{-ΔU/k_B T} || Limit of strong friction
@ kramers1940 hanggi1990
? Rate of barrier crossing against friction and height.
+ Connects simulation and rate theory.
- One-dimensional picture.
- Assumes a high barrier.
#committor
The committor is the best reaction coordinate: it measures progress by the outcome. For diffusion in one dimension it follows from an integral over the barrier. States with a value of one half form the transition state.
= q(x) = \frac{\int_{a}^{x} e^{U(y)/k_B T}dy}{\int_{a}^{b} e^{U(y)/k_B T}dy} || Committor in one dimension
= m(x) ∝ q(x)[1-q(x)]e^{-U(x)/k_B T} || Density of reactive trajectories
@ du1998 bolhuis2002 evandeneijnden2010
? Chance to reach the product first, which defines the transition state.
+ Tests objectively whether a coordinate is good.
- Very costly: many short runs from each point.
#minimum-energy-path
A chain of images is relaxed so that no force acts across the path. Springs along the path keep the images apart but do not affect its shape. The climbing image moves up along the path until it reaches the saddle point.
= F_i = -∇U_⊥+k(|R_{i+1}-R_i|-|R_i-R_{i-1}|)\hat{τ} || Nudged force: true force across, spring force along the path
= F_{climb} = -∇U+2(∇U·\hat{τ})\hat{τ} || Climbing image
@ henkelman2000 jonsson1998 muller1979
? Lowest path and saddle point between two states.
+ Needs no dynamics.
+ Gives the barrier.
- Ignores entropy.
- May converge to a nearby path only.
#accelerated-md
A bias is added whenever the energy is below a threshold. It makes the wells shallow and keeps their shape. Each frame is weighted with the exponential of its bias to recover the true averages.
= ΔV = \frac{(E-U)^2}{α+E-U}, \quad U < E || Boost energy
= ⟨A⟩ = \frac{⟨Ae^{ΔV/k_B T}⟩_{boost}}{⟨e^{ΔV/k_B T}⟩_{boost}} || Reweighting
@ hamelberg2004 voter1997
? Transitions with raised valley floors and reweighted populations.
+ No coordinate needed.
+ Easy to use.
- Reweighting is noisy for large boosts.
- Kinetics is lost.
#adaptive-biasing-force
The derivative of the free energy is the mean force along the coordinate. Applying the opposite of the running average flattens the landscape. The error falls as in free diffusion.
= \frac{dF}{dx} = ⟨\frac{∂U}{∂x}⟩_x || Mean force (without geometric terms)
= F_{bias}(x) = \frac{1}{n(x)}\sum_{k} \frac{∂U}{∂x_k} || Running average in each bin
@ darve2001 comer2015
? Mean force along a coordinate and its integral.
+ Bias adapts itself.
+ No hills to tune.
- Needs a suitable coordinate.
- Slow hidden motions falsify the result.
#binding-cycle
Free energy does not depend on the path, so a cycle can replace the slow binding process. The ligand is switched off in water and in the complex. Restraints keep the ghost ligand in place, and their free energy is known.
= ΔG_{bind} = ΔG_{water}-ΔG_{complex}+ΔG_{rest} || Sum around the cycle
= ΔG_{rest} = k_B T ln[\frac{8π^2V_0}{r_0^2 sin θ_A sin θ_B}\frac{\sqrt{k_rk_θ^5}}{(2πk_B T)^3}] || Restraint and standard volume V₀ = 1.661 nm³
= K_d = c_0e^{ΔG_{bind}/k_B T} || Dissociation constant with c₀ = 1 mol/L
@ gilson1997 boresch2003 mey2020
? Binding free energy from two alchemical paths.
+ Can reach about 1 kcal/mol, useful in drug design.
- Expensive.
- Sensitive to force field, protonation and restraints.
`);

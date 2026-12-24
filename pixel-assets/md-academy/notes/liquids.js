/* Theory, equations and reference keys: structure and transport. */
QSeq.notes(String.raw`
#minimization
Steepest descent follows the force and zigzags in narrow valleys. Conjugate gradients remember the last direction. Quasi-Newton methods build up an estimate of the curvature and approach the minimum in few steps.
= x_{k+1} = x_k+α_kd_k, \quad d_k = -g_k || Steepest descent with step length α and gradient g
= d_{k+1} = -g_{k+1}+β_kd_k, \quad β_k = \frac{g_{k+1}·(g_{k+1}-g_k)}{g_k·g_k} || Conjugate gradient (Polak–Ribière)
= d_k = -H_kg_k || BFGS: H is an estimate of the inverse second derivatives
@ hestenes1952 liu1989 muller1979
? Energy against number of steps for several methods.
+ Quickly removes bad contacts.
- Finds only the nearest minimum.
- Ignores entropy.
#lj-fluid
Every simulation has the same stages: starting positions, starting velocities, equilibration, production and analysis. Averages over time replace averages over the ensemble. Only the production part is used for the results.
= ⟨A⟩ = \lim_{t→∞} \frac{1}{t}\int_{0}^{t} A(t')dt' || Time average for long times
= T^{*} = \frac{k_B T}{ε}, \quad ρ^{*} = ρσ^3, \quad t^{*} = t\sqrt{\frac{ε}{mσ^2}} || Reduced units
@ rahman1964 verlet1967 frenkelsmit
? Energy, pressure and structure of a simple fluid.
+ Complete workflow in a small, well-known system.
- Finite size and short runs.
- Not a model of polar liquids.
#radial-distribution
The radial distribution function compares the density at distance r from a particle with the mean density. Its transform is the structure factor seen in scattering. The area under the first peak gives the number of neighbours.
= g(r) = \frac{⟨n(r,r+dr)⟩}{4πr^2ρ dr} || Definition from a histogram of distances
= S(q) = 1+4πρ\int_{0}^{∞} [g(r)-1]\frac{sin qr}{qr}r^2 dr || Structure factor
= S(q) = \frac{1}{N}⟨|\sum_{j} e^{-iq·r_j}|^2⟩ || Directly from the positions
@ zernikeprins1927 yarnell1973 hansenmcdonald
? Number of neighbours against distance, and the structure factor.
+ Can be compared directly with X-ray and neutron scattering.
- Averages over angles.
- Limited to half of the box.
#melting
In a crystal the atoms vibrate around lattice sites. The order parameter measures how well they keep the lattice. Lindemann's rule says that a crystal melts when the vibration reaches 10–15 % of the neighbour distance.
= δ_L = \frac{\sqrt{⟨|r-⟨r⟩|^2⟩}}{d} || Lindemann ratio with neighbour distance d
= ψ = |\frac{1}{N}\sum_{j} e^{iG·(r_j-R_j)}| || Lattice order for reciprocal vector G
@ lindemann1910 mastny2007 alder1957
? Vibration amplitude and order against temperature.
+ Shows the loss of order directly.
- Heating overshoots the true melting point.
- Needs coexistence for accuracy.
#diffusion
After many collisions the displacement is a random walk, and its mean square grows linearly. The same constant follows from the velocity autocorrelation. In a periodic box the particle drags its images along, which slows it down.
= D = \lim_{t→∞} \frac{1}{6t}⟨|r(t)-r(0)|^2⟩ || Einstein relation for long times
= D = \frac{1}{3}\int_{0}^{∞}⟨v(0)·v(t)⟩dt || Green–Kubo relation
= D_{∞} = D(L)+\frac{2.837k_B T}{6πηL} || Correction for the box size
@ einstein1905 yeh2004 dunweg1993
? Mean squared displacement against time, which gives D.
+ Simple and comparable with NMR.
- Needs long runs.
- Depends on box size.
#velocity-correlation
In a dense liquid a particle soon bounces back from its neighbours, so the correlation becomes negative. The Fourier transform of the correlation is the density of vibrational states. Its value at zero frequency is proportional to the diffusion constant.
= C(t) = \frac{⟨v(0)·v(t)⟩}{⟨v^2⟩} || Normalized velocity autocorrelation
= g(ω) ∝ \int_{0}^{∞} C(t)cos ωt dt || Vibrational spectrum
@ rahman1964 alder1970 dickey1969
? Memory of velocity, and its spectrum of vibrations.
+ Gives diffusion and vibrational density in one step.
- Long tails are noisy.
- Intensities are not those of infrared or Raman spectra.
#viscosity
Viscosity measures how momentum spreads through a liquid. The Green–Kubo formula obtains it from the spontaneous stress fluctuations at equilibrium. The noise grows at long times, so the integral is read where it is flat.
= η = \frac{V}{k_B T}\int_{0}^{∞}⟨P_{xy}(0)P_{xy}(t)⟩dt || Green–Kubo formula
= P_{xy} = \frac{1}{V}[\sum_{i} mv_{x,i}v_{y,i}+\sum_{i<j} x_{ij}F_{y,ij}] || Shear stress
= τ_M = \frac{η}{G_∞} || Maxwell relaxation time
@ green1954 kubo1957 hess2002
? Shear viscosity from stress fluctuations at equilibrium.
+ No external force, so linear response is guaranteed.
- Slow convergence.
- Hard for viscous liquids.
#shear-flow
Periodic images above and below the box move with the flow (Lees–Edwards boundaries). The SLLOD equations add the flow to the motion. A thermostat removes the heat produced by friction.
= \dot{r}_i = \frac{p_i}{m}+γy_i\hat{x}, \quad \dot{p}_i = F_i-γp_{y,i}\hat{x} || SLLOD equations for shear rate γ
= η(γ) = -\frac{⟨P_{xy}⟩}{γ} || Shear viscosity from the mean stress
@ lees1972 evans1984 hess2002
? Stress under steady flow, which gives viscosity.
+ Better signal than equilibrium methods.
+ Shows shear thinning.
- Shear rates are far above experiment.
- The heat must be removed.
#hard-spheres
Hard spheres have no energy scale, so only the density matters. The pressure follows from the number of pairs at contact. Fluid and crystal coexist between packing fractions of 0.494 and 0.545.
= \frac{P}{ρk_B T} = 1+4φg(σ^+) || Pressure from the contact value
= \frac{P}{ρk_B T} = \frac{1+φ+φ^2-φ^3}{(1-φ)^3} || Carnahan–Starling equation
= φ = \frac{π}{6}ρσ^3 || Packing fraction
@ alder1957 carnahan1969 hoover1968
? Structure and pressure of spheres without attraction.
+ Reference system with precise theory.
+ Event-driven and fast.
- No attraction, so no liquid–gas transition.
#brownian-dynamics
At high friction the velocities relax at once and drop out of the equations. The displacement in one step is the drift caused by the force plus a random step. In a harmonic trap the spread follows from the equipartition theorem.
= Δx = \frac{D}{k_B T}FΔt+\sqrt{2DΔt}ξ || Step of Brownian dynamics
= ⟨Δx^2(t)⟩ = \frac{2k_B T}{k}(1-e^{-t/τ}), \quad τ = \frac{k_B T}{Dk} || Displacement in a trap
@ ermak1978 einstein1905
? Positions of particles with strong friction.
+ Large time steps.
+ Good for colloids and diffusion-controlled reactions.
- No inertia.
- Hydrodynamic interactions are often left out.
#polymer
Beads joined by springs form an ideal chain. The motion separates into independent Rouse modes. A bead first moves like t^{1/2}, slowed by its neighbours, and at last with the whole chain.
= ⟨R^2⟩ = (N-1)b^2, \quad R_g^2 = b^2\frac{N^2-1}{6N} || Size of an ideal chain
= τ_p = \frac{b^2}{12D sin^2(pπ/2N)} || Relaxation time of mode p
= D_{chain} = \frac{D}{N} || Diffusion of the whole chain
@ rouse1953 kremer1990 doiedwards
? Size and relaxation times of a bead–spring chain.
+ Exact theory for comparison.
+ Shows scaling laws.
- Ignores excluded volume, knots and hydrodynamics.
`);

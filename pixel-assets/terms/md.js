/* Terms of the Molecular Dynamics Academy for the index of terms. */
QTerms.add('md',"Molecular Dynamics","md_academy.html",String.raw`
Accelerated molecular dynamics|md_freeenergy.html#accelerated-md|A method that fills in the wells of the potential so that rare events happen more often, with a known reweighting.
Adaptive biasing force|md_freeenergy.html#adaptive-biasing-force|Enhanced sampling that estimates the mean force along a coordinate and cancels it as the simulation runs.
Bennett acceptance ratio|md_freeenergy.html#bar|An estimator that combines forward and backward work to give the free energy difference with the smallest variance.
Block averaging|md_analysis.html#statistical-error|An error estimate that groups a correlated trajectory into blocks until the block means are independent.
Brownian dynamics|md_liquids.html#brownian-dynamics|Motion without inertia, in which friction and random kicks move the particle; suitable for colloids and large biomolecules.
Car–Parrinello dynamics|md_quantum.html#car-parrinello|Ab initio dynamics in which the orbitals follow fictitious equations of motion instead of being converged at each step.
Committor|md_freeenergy.html#committor|The probability of reaching the product before the reactant; it equals one half at the true transition state.
Constraint algorithm|md_integrators.html#constraints|SHAKE or LINCS, which freeze the fastest bonds so that a longer time step is allowed.
Cut-off|md_forcefields.html#cutoffs|The distance beyond which pair interactions are ignored, shifted or switched to avoid a jump in energy.
Ensemble|md_ensembles.html#thermostats|The set of states a simulation samples: NVE, NVT or NPT, each with its own thermostat and barostat.
Ewald summation|md_forcefields.html#ewald|The exact treatment of long-range Coulomb interactions under periodic boundaries, split into real and reciprocal sums.
Free energy perturbation|md_freeenergy.html#perturbation|A free energy difference from the exponential average of the energy change between two Hamiltonians.
Lennard-Jones potential|md_forcefields.html#lennard-jones|4ε[(σ/r)¹² − (σ/r)⁶], the standard model of repulsion and dispersion between neutral atoms.
Langevin dynamics|md_ensembles.html#langevin-dynamics|Dynamics with friction and matching random forces, which samples the canonical ensemble and models a solvent.
Markov state model|md_analysis.html#markov-model|A coarse model that turns a long trajectory into states and transition rates between them.
Maxwell–Boltzmann distribution|md_ensembles.html#maxwell-boltzmann|The distribution of molecular speeds at a temperature, used to start and check a simulation.
Metadynamics|md_freeenergy.html#metadynamics|Enhanced sampling that deposits hills along chosen coordinates until the free energy surface is filled and known.
Metropolis algorithm|md_ensembles.html#metropolis|A Monte Carlo rule that accepts a move with probability min(1, e^{−ΔE/k_BT}), which samples the Boltzmann distribution.
Minimum energy path|md_freeenergy.html#minimum-energy-path|The lowest path between two minima, found by the nudged elastic band, whose highest point is the saddle.
Multiple time step|md_integrators.html#multiple-time-step|Integrating fast forces more often than slow ones, which saves time without losing stability.
Nosé–Hoover thermostat|md_ensembles.html#nose-hoover|A deterministic thermostat with an extra degree of freedom, which gives the canonical ensemble if the system is ergodic.
Order parameter|md_analysis.html#order-parameters|A quantity that measures how far a system has moved from one state to another; in NMR it measures the amplitude of motion.
Particle-mesh Ewald|md_forcefields.html#particle-mesh|Ewald summation with the reciprocal part on a grid, which brings the cost down to N log N.
Path integral molecular dynamics|md_quantum.html#path-integral|A method that represents a quantum particle by a ring of classical copies, giving exact quantum statistics.
Periodic boundary conditions|md_forcefields.html#periodic-boundaries|Copying the box in all directions so that a small system has no surface, with the minimum image convention for distances.
Polarizable force field|md_forcefields.html#polarization|A force field in which the charge distribution responds to the field, through Drude particles or induced dipoles.
Principal component analysis|md_analysis.html#pca|A rotation of the coordinates that orders the directions of a trajectory by variance.
QM/MM|md_quantum.html#qm-mm|A simulation with a quantum region inside a classical environment, used for reactions in enzymes.
Radial distribution function|md_liquids.html#radial-distribution|g(r), the chance of finding a neighbour at a distance r relative to a uniform fluid; it reveals the shells of a liquid.
Ramachandran plot|md_analysis.html#ramachandran|The map of backbone angles φ and ψ, whose allowed regions correspond to helices and sheets.
Replica exchange|md_freeenergy.html#replica-exchange|Parallel simulations at several temperatures that swap configurations, so barriers are crossed at the hot end.
RESPA|md_integrators.html#multiple-time-step|The reversible reference system propagator that makes multiple time stepping stable.
Ring polymer molecular dynamics|md_quantum.html#ring-polymer|Approximate quantum dynamics from the real-time motion of the path-integral ring polymer.
RMSD|md_analysis.html#rmsd|The root mean square distance between two structures after the best superposition.
Rouse model|md_liquids.html#polymer|A polymer as beads and springs in a solvent without hydrodynamics, whose relaxation times scale as N².
Soft-core potential|md_freeenergy.html#soft-core|A modified potential that removes the singularity when a particle is created or destroyed in a free-energy calculation.
Steered molecular dynamics|md_freeenergy.html#steered-md|Pulling a system along a coordinate; the work follows the Jarzynski equality back to a free energy.
Surface hopping|md_quantum.html#surface-hopping|Non-adiabatic dynamics in which a trajectory jumps between electronic surfaces with a probability from their coupling.
Thermodynamic integration|md_freeenergy.html#thermodynamic-integration|A free energy from integrating ⟨∂H/∂λ⟩ along a path between two states.
tICA|md_analysis.html#tica|A transformation that finds the slowest coordinates of a trajectory rather than the widest ones.
Time step|md_integrators.html#time-step|The integration interval; it must be short compared with the fastest vibration, typically 1 fs, or 2 fs with constrained bonds.
Umbrella sampling|md_freeenergy.html#umbrella-sampling|Biased windows along a coordinate, recombined by WHAM into one free energy profile.
Velocity Verlet|md_integrators.html#harmonic-integrators|The standard integrator of molecular dynamics: time-reversible, symplectic and cheap.
Virial|md_ensembles.html#pressure|The sum of r·F over the pairs, from which the pressure of a simulation is calculated.
Water model|md_forcefields.html#water-models|A fixed-charge geometry such as TIP3P or SPC/E, chosen because it reproduces density, structure and dielectric behaviour.
Widom insertion|md_ensembles.html#widom|A chemical potential from the energy of inserting a test particle at random positions.
Worm-like chain|md_analysis.html#worm-like-chain|A polymer model with a bending stiffness, which describes how DNA resists stretching.
`);

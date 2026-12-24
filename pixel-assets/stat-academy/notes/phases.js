/* Theory, equations and reference keys: phase transitions. */
QSeq.notes(String.raw`
#ising-chain
Each spin points up or down and gains energy when it agrees with its two neighbours. In one dimension a single wrong bond separates two ordered pieces and costs a fixed energy. The entropy of placing such walls always wins in a long chain, so there is no magnet above absolute zero. The transfer matrix solves the model exactly.
= E = -J\sum_i s_i s_{i+1}-h\sum_i s_i || Energy of the chain
= Z = λ_1^N+λ_2^N || Partition function from the two eigenvalues
= ξ = -\frac{1}{\text{ln tanh}(J/k_B T)} || Correlation length without field
@ ising kramerswannier pathria
? The magnetization and the correlation between distant spins, seen for example with neutron scattering on chain magnets.
+ Exact solution with simple formulas.
+ The same mathematics describes helices, DNA and polymers.
- Has no phase transition at finite temperature.
- Real chains always couple weakly to their neighbours and order at last.
#ising-square
On a square lattice the wall around a wrong region grows with its size. Order therefore survives up to a finite temperature. Onsager found the exact solution in 1944. A simulation flips spins with the right probabilities and samples the Boltzmann distribution. Near the critical temperature domains of all sizes appear, and flipping whole clusters is much faster than flipping single spins.
= \text{sinh}\frac{2J}{k_B T_c} = 1,\quad T_c = 2.269\frac{J}{k_B} || Critical temperature
= m = [1-\text{sinh}^{-4}(2J/k_B T)]^{1/8} || Magnetization below it
= p = \text{min}(1,e^{-ΔE/k_B T}) || Chance to accept a flip (Metropolis)
@ onsager yang metropolis1953 wolff
? The magnetization, energy and heat capacity of a model magnet, compared with the exact solution.
+ Every simulation method can be tested against exact values.
+ Many real transitions share its critical exponents.
- Small lattices round off the transition.
- Single-spin updates become extremely slow near the critical point.
#critical-scaling
At the critical point the correlation length would be infinite, but a lattice cuts it off at its own size. Every quantity then depends on the lattice size as a power law. The Binder number has the same value for all sizes exactly at the critical temperature, so its curves cross there. Rescaled with the right exponents, the data of all sizes fall on one curve.
= U = 1-\frac{⟨m^4⟩}{3⟨m^2⟩^2} || Binder number
= m = L^{-β/ν}f((T-T_c)L^{1/ν}) || Finite-size scaling of the magnetization
= \frac{β}{ν} = \frac{1}{8},\quad \frac{γ}{ν} = \frac{7}{4},\quad ν = 1 || Exact exponents in two dimensions
@ binder fisherbarber wolff
? The critical temperature and the critical exponents from simulations of a few small lattices.
+ Gives results for the endless system from small ones.
+ The crossing point needs no fit and no knowledge of the exponents.
- Very small lattices shift the crossing slightly.
- Needs accurate averages, because the fourth power enhances noise.
#mean-field-magnet
Every spin sees the average of its neighbours instead of their actual state. The average must then agree with itself, which gives one equation for the magnetization. The theory predicts a transition, two stable states and hysteresis. It ignores that neighbours fluctuate together and therefore overestimates the critical temperature. Bethe improved it by treating pairs exactly.
= m = \text{tanh}\frac{z J m+h}{k_B T} || Self-consistent magnetization with z neighbours
= T_c = \frac{z J}{k_B} || Critical temperature in this approximation
= T_c = \frac{2J}{k_B\text{ ln}(z/(z-2))} || Critical temperature of Bethe
@ weiss bethe fisher1967
? The magnetization of a magnet against temperature and field, including its hysteresis.
+ Simple, and qualitatively right in three dimensions.
+ Becomes exact for many neighbours or long-range forces.
- Wrong critical exponents and a too high critical temperature.
- Predicts a transition even in one dimension, where there is none.
#landau-theory
Close to a transition the free energy can be written as a power series in the order parameter. Symmetry allows only even powers. The first coefficient changes its sign with temperature. If the second one is positive, order grows continuously from zero. If it is negative, the order parameter jumps, there is latent heat, and both phases can exist outside their stable range for a while.
= F = \frac{a}{2}(T-T_0)m^2+\frac{B}{4}m^4+\frac{C}{6}m^6-h m || Free energy
= m = \sqrt{\frac{a(T_0-T)}{B}} || Order parameter of a continuous transition near T₀
= T_t = T_0+\frac{3B^2}{16a C} || Transition temperature when B is negative
@ landau devonshire toledano
? The order parameter near a transition, such as the polarization of a ferroelectric or the shape of a crystal cell.
+ A few numbers describe many different materials.
+ Tells immediately whether undercooling and hysteresis are possible.
- The coefficients have no direct link to the atoms.
- Fluctuations are neglected, so the exponents are wrong very close to the transition.
#van-der-waals
Van der Waals corrected the ideal gas in two ways: molecules need space, and they attract each other. Below a critical temperature the pressure curve has a rising part, which cannot be stable. Maxwell replaced it by a horizontal line that cuts off equal areas. The line is the vapour pressure, and its ends are the volumes of liquid and vapour.
= (P+\frac{a}{V^2})(V-b) = R T || Equation of van der Waals
= T_c = \frac{8a}{27R b},\quad P_c = \frac{a}{27b^2},\quad V_c = 3b || Critical point
= \int_{V_l}^{V_g}(P-P_s)\text{ d}V = 0 || Equal areas of Maxwell
@ vdw maxwell1875 guggenheim
? The pressure of a fixed amount of substance while its volume is changed at constant temperature.
+ Explains gas, liquid and critical point with only two numbers.
+ Scaled by their critical values, all substances follow almost the same curve.
- Densities and vapour pressures are only roughly right.
- The shape of the curve near the critical point is wrong.
#virial-coefficient
The pressure of a gas can be written as a series in its density. The second coefficient depends only on pairs of molecules. Repulsion makes it positive, attraction negative. At the Boyle temperature both effects cancel and the gas is nearly ideal. Its measured temperature dependence was long the best source for the forces between atoms.
= \frac{P V}{R T} = 1+\frac{B}{V}+\frac{C}{V^2}+… || Virial series
= B = -2πN_A\int_0^∞(e^{-u(r)/k_B T}-1)r^2\text{ d}r || Second coefficient from the pair energy
= μ_J = \frac{1}{C_p}(T\frac{\text{d}B}{\text{d}T}-B) || Cooling on expansion through a valve (Joule–Thomson)
@ mayer lennardjones dymond
? Small deviations of the gas pressure from the ideal gas law at different temperatures.
+ An exact link between a simple measurement and the molecular force.
+ Predicts which gases cool when they expand.
- Useful only for gases of low density.
- Different potentials can give almost the same curve.
#regular-solution
Molecules on a lattice are mixed at random. Mixing always raises the entropy, but unlike neighbours may cost energy. If this cost is large, two phases are more stable than one mixture. A common tangent to the free energy gives their compositions. In long chains the units cannot move freely, so the entropy per unit is much smaller and most pairs of polymers separate.
= \frac{ΔG}{k_B T} = \frac{x}{N_A}\text{ ln}x+\frac{1-x}{N_B}\text{ ln}(1-x)+χx(1-x) || Free energy of mixing per site
= χ_c = \frac{1}{2}(\frac{1}{\sqrt{N_A}}+\frac{1}{\sqrt{N_B}})^2 || Critical interaction
@ flory huggins hildebrand
? The temperature at which a clear mixture becomes cloudy, for different compositions.
+ One formula covers small molecules and polymers.
+ The spinodal tells how the separation will start.
- Real interaction constants often depend on composition.
- Mixtures that separate on heating need an extra entropy term.
#spinodal-decomposition
Inside the unstable region any small wave of composition lowers the free energy. Material then flows uphill, from thin to dense places. Very short waves cost too much interface and very long ones need too much transport, so one wavelength grows fastest. Later the pattern becomes coarser, and its size grows with the cube root of time.
= \frac{∂c}{∂t} = ∇^2(c^3-c-∇^2c) || Equation of Cahn and Hilliard in natural units
= λ_m = \frac{2π\sqrt{2}}{\sqrt{1-3c_0^2}} || Wavelength that grows fastest
= L ∝ t^{1/3} || Coarsening at long times
@ cahnhilliard cahn1961 lifshitz
? The ring in light or X-ray scattering of a separating alloy, glass or polymer mixture, and how it shrinks.
+ Describes the whole process with one equation.
+ Explains the structure of many alloys, glasses and membranes.
- Flow of liquids, which speeds up coarsening, is not included.
- Stresses in solids can change the pattern strongly.
#percolation
Each place of a lattice is filled at random, without any forces. Below the threshold only small islands exist. Above it one cluster spans the whole lattice. At the threshold clusters of all sizes occur, and the largest one is a fractal. The exact value of the threshold depends on the lattice, but the exponents are the same for all lattices of the same dimension.
= P_∞ ∝ (p-p_c)^{5/36} || Largest cluster just above the threshold
= n_s ∝ s^{-187/91} || Number of clusters of size s at the threshold
= M ∝ L^{91/48} || Mass of the spanning cluster
@ broadbent stauffer hoshen newmanziff
? The conductivity or permeability of a random mixture while the share of the conducting part grows.
+ The simplest model of a sharp transition, pure geometry.
+ Applies to gels, porous rock, composites and epidemics.
- Real mixtures are rarely filled completely at random.
- Results of a single small lattice scatter strongly near the threshold.
#nucleation
Molecules in a droplet gain energy, but those at its surface miss neighbours. For small droplets the surface dominates, and they evaporate again. Only droplets above a critical radius grow. The barrier falls quickly with supersaturation, so the rate changes by many powers of ten within a narrow range. On a surface that the liquid wets, only a cap is needed and the barrier is lower.
= ΔG = 4πr^2γ-\frac{4π}{3}r^3\frac{k_B T\text{ ln}S}{v} || Energy of a droplet
= r^* = \frac{2γv}{k_B T\text{ ln}S} || Critical radius
= J = J_0 e^{-ΔG^*/k_B T} || Nucleation rate
= f(θ) = \frac{(2+\text{cos}θ)(1-\text{cos}θ)^2}{4} || Barrier on a surface compared with free droplets
@ volmer beckerdoring kelton
? The supersaturation at which fog suddenly appears in a clean chamber that is cooled quickly.
+ Simple formula with measurable quantities.
+ Explains why clean vapour can be strongly overcooled.
- Uses the surface tension of a flat surface for droplets of a few dozen molecules.
- Absolute rates can be wrong by several powers of ten.
#phase-diagram
Two phases coexist when a molecule has the same chemical potential in both. Along the line of coexistence pressure and temperature must change together. The slope is the entropy change divided by the volume change. Ice takes more space than water, so its melting line leans to the left. All other lines rise. Three lines meet at the triple point.
= \frac{\text{d}P}{\text{d}T} = \frac{ΔH}{TΔV} || Equation of Clapeyron
= \text{ln}\frac{P_2}{P_1} = -\frac{ΔH}{R}(\frac{1}{T_2}-\frac{1}{T_1}) || Vapour pressure for a constant heat of evaporation
@ clausius clapeyron wagner
? The pressure at which two phases are in balance, for example the vapour pressure at different temperatures.
+ Heats of evaporation follow from pressures, without a calorimeter.
+ Predicts boiling points on mountains and in pressure cookers.
- The simple formula assumes an ideal vapour and fails near the critical point.
- High-pressure forms of solids are not included here.
`);

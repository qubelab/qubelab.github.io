/* Theory, equations and reference keys: reaction rate theory. */
QSeq.notes(String.raw`
#rate-laws
The speed of many reactions follows a power of the concentrations. The exponent is the order. It must be measured and cannot be read from the overall equation. A first-order decay has a constant half-life. In a second-order reaction each half-life is twice as long as the one before. In zeroth order, for example on a full catalyst, the amount falls along a straight line.
= -\frac{\text{d}c}{\text{d}t} = k c^n || Rate law of order n
= c = c_0e^{-k t} \quad\text{or}\quad \frac{1}{c} = \frac{1}{c_0}+k t || First and second order
= t_{1/2} = \frac{2^{n-1}-1}{(n-1)k}c_0^{1-n} || Half-life for n ≠ 1
@ wilhelmy laidler houston
? The amount of a substance over time, for example from its absorption of light.
+ The half-life test needs no fit at all.
+ A direct fit uses all points with their right weights.
- The order alone does not prove a mechanism.
- Data over less than two half-lives cannot separate the orders.
#arrhenius-plot
Most reactions become faster by a constant factor for each step in temperature. Arrhenius explained this with an energy that the molecules need to react. The logarithm of the rate against the inverse temperature is a straight line. Its slope gives the activation energy, and its intercept the prefactor at infinite temperature. The intercept is far outside the data and therefore uncertain.
= k = A e^{-E_a/R T} || Equation of Arrhenius
= E_a = -R\frac{\text{d ln}k}{\text{d}(1/T)} || Slope of the plot
= σ_E = \frac{R σ}{\sqrt{\sum_i(x_i-\bar x)^2}},\quad x = \frac{1}{T} || Error of the energy for an error σ of ln k
@ arrhenius1889 laidler1984 houston
? The rate constant at several temperatures, usually within a range of 20 to 100 K.
+ Two numbers predict the rate at other temperatures.
+ Works for reactions, diffusion, creep and many other processes.
- The two numbers are strongly linked, so they must not be compared separately.
- Curved plots appear when tunnelling or several steps take part.
#collision-theory
Gas molecules collide billions of times per second, but only few hits have enough energy along the line of centres. Their share gives the exponential factor of Arrhenius. The number of collisions gives the prefactor. For atoms this works well. Larger molecules must also hit in the right direction, and the measured rates are much smaller. The ratio is the steric factor.
= k = P N_A σ\sqrt{\frac{8k_B T}{πμ}}e^{-E_0/R T} || Rate constant between two different gases
= σ_R(E) = σ(1-\frac{E_0}{E}) || Reactive cross section above the threshold
= E_a = E_0+\frac{1}{2}R T || Link to the measured activation energy
@ trautz lewis1918 herschbach houston
? Rate constants of gas reactions, or the number of products in crossed beams of molecules.
+ Gives an upper estimate from simple molecular data.
+ Clear picture of what happens in one collision.
- The steric factor cannot be predicted.
- Molecules are not hard spheres, and their inner motion is ignored.
#transition-state
The rate is the flow of systems over the top of the barrier. It is assumed that the reactants stay in thermal balance and that no system turns back after it has crossed. Then only partition functions are needed. For the atoms and the molecule of hydrogen, all data are known from quantum mechanics. Light atoms also tunnel through the barrier, which raises the rate in the cold.
= k = κ\frac{k_B T}{h}\frac{Q^‡}{Q_A Q_B}e^{-E_0/R T} || Rate constant with the tunnelling factor κ
= κ = 1+\frac{1}{24}(\frac{h ν^‡}{k_B T})^2 || Small tunnelling correction of Wigner
= P(E) = \frac{\text{sinh}^2a}{\text{sinh}^2a+\text{cosh}^2b} || Transmission of a symmetric Eckart barrier
@ eyring1935 evanspolanyi eckart ridley
? The loss of H atoms in a flow of hydrogen, or the exchange with deuterium, at different temperatures.
+ Absolute rates without any measured rate.
+ Isotope effects follow at once from the masses.
- The simple tunnelling models are too weak below about 300 K.
- Fails when many trajectories turn back at the top.
#eyring-plot
The transition state is treated like a substance in balance with the reactants. The rate then gives its free energy. The change with temperature splits it into heat and entropy, and the change with pressure gives a volume. A negative entropy means that partners must come together in order. A negative volume means that the transition state takes less space, and pressure helps.
= k = \frac{k_B T}{h}e^{ΔS^‡/R}e^{-ΔH^‡/R T} || Equation of Eyring
= \text{ln}\frac{k}{T} = -\frac{ΔH^‡}{R T}+\text{ln}\frac{k_B}{h}+\frac{ΔS^‡}{R} || Straight line of the plot
= (\frac{∂\text{ ln}k}{∂P})_T = -\frac{ΔV^‡}{R T} || Volume of activation
@ eyring1935 lente asano
? Rate constants at several temperatures, and at pressures up to some hundred megapascals.
+ Tells whether bonds are formed or broken in the slowest step.
+ The volume adds information that temperature alone cannot give.
- Errors of heat and entropy compensate each other and can fake a relation.
- The solvent contributes to both and is hard to separate.
#isotope-effect
Deuterium has the same chemistry as hydrogen but twice the mass. A bond to it vibrates more slowly and has less zero-point energy. The bond must be stretched further to break. If the vibration is lost at the top of the barrier, hydrogen reacts about seven times faster at room temperature. Larger ratios point to tunnelling. Small ratios come from bonds that only change slightly.
= \frac{k_H}{k_D} = e^{\sum(Δν_R-Δν^‡)h/2k_B T},\quad Δν = ν_H-ν_D || Effect of the zero-point energies
= Q_t = \frac{u/2}{\text{sin}(u/2)},\quad u = \frac{hν^‡}{k_B T} || Tunnelling correction of Bell
= \frac{k_H}{k_T} = (\frac{k_H}{k_D})^{1.44} || Rule of Swain and Schaad
@ bigeleisen westheimer bell swain
? The ratio of the rates of normal and labelled molecules, in separate runs or in a mixture.
+ Shows directly whether a certain bond breaks in the slowest step.
+ Labelling changes nothing else in the reaction.
- A different slow step can hide the effect completely.
- Labelled substances are expensive and never quite pure.
#lindemann-mechanism
A molecule that falls apart alone still needs energy from collisions. Lindemann proposed two steps: a collision lifts it to an excited state, and then it either reacts or loses the energy again. At high pressure the reaction itself is slow, and the order is one. At low pressure the lifting is slow, and the order is two. Hinshelwood added that all vibrations can store the energy.
= k = \frac{k_1k_2[M]}{k_{-1}[M]+k_2} || Rate constant with the collision partner M
= k_1 = \frac{Z}{(s-1)!}(\frac{E_0}{k_B T})^{s-1}e^{-E_0/k_B T} || Lifting rate with s vibrations (Hinshelwood)
= \text{log}F = \frac{\text{log}F_c}{1+(\text{log}P_r/N)^2} || Broadening of Troe
@ lindemann hinshelwood1927 troe pilling
? The first-order rate constant of a gas reaction at pressures over many powers of ten.
+ Explains why the order of a reaction can change with pressure.
+ The basis for the rate formulas used in flame and air chemistry.
- The plain formula makes the change too sharp, so a broadening factor is fitted.
- The number of active vibrations is usually smaller than the real one.
#rrkm-rate
A molecule with the energy E shares it quickly among all its vibrations. It reacts when enough of it gathers in the right motion. The rate is the number of ways over the barrier divided by the number of states of the whole molecule. Large molecules have more states and live longer. Averaging over the energies of a gas and including collisions gives the measured rate at any pressure.
= k(E) = L\frac{W^‡(E-E_0)}{hρ(E)} || Rate at fixed energy with L equal ways over the barrier
= k_{uni} = \int\frac{ωk(E)}{ω+k(E)}P(E)\text{ d}E || Rate at the collision frequency ω
= k(E) ≈ ν(\frac{E-E_0}{E})^{s-1} || Classical estimate of Rice, Ramsperger and Kassel
@ marcusrice beyer schneider baerhase
? The rate of decay after a laser pulse with known energy, or the fall-off of a gas reaction with pressure.
+ Correct for quantum vibrations and for any energy.
+ Combines well with calculated barriers and frequencies.
- Assumes that energy spreads faster than the molecule reacts.
- Rotation and strongly bent vibrations need extra care.
#diffusion-control
If every contact leads to reaction, the rate is the flow of partners towards one molecule. Smoluchowski calculated it for spheres. In water it is about 7 × 10⁹ L/(mol s) for equal small partners. Opposite charges enlarge the catching distance, equal ones reduce it. If the chemical step itself is slow, both resistances add up like resistors in series.
= k_D = 4π(D_A+D_B)R N_A || Encounter rate of neutral spheres
= f = \frac{u}{e^u-1},\quad u = \frac{z_Az_Bq^2}{4πε_0εR k_B T} || Factor of Debye for charges
= \frac{1}{k} = \frac{1}{k_D}+\frac{1}{k_a} || Encounter and chemical step together
@ smoluchowski debye1942 collins rice1985
? The rate of quenching or of proton transfer in solvents with different viscosity.
+ Gives the upper limit for any reaction in solution.
+ Dependence on viscosity shows clearly whether this limit is reached.
- Starts from a steady state, but the first nanoseconds are faster.
- Real molecules often react only at one small spot.
#salt-effect
Two ions form a transition state that carries the sum of their charges. Salt lowers the energy of all ions, and more so for high charge. Equal charges therefore react faster with salt, opposite charges more slowly. If one partner is neutral, nothing happens at low concentration. The slope in the plot gives the product of the charges, even inside a protein.
= \text{log}\frac{k}{k_0} = 2A z_Az_B\sqrt{I} || Limiting law
= \text{log}\frac{k}{k_0} = 2A z_Az_B(\frac{\sqrt{I}}{1+\sqrt{I}}-0.3I) || With the correction of Davies
= A = 0.51 || Constant for water at 25 °C, in (L/mol)^½
@ bronsted bjerrum lamer davies
? The rate constant in solutions with increasing amounts of a simple salt.
+ Reveals the charges at the place of reaction.
+ Needs only simple rate measurements.
- Valid only below about 0.1 mol/L.
- Salt ions that bind to a partner give a wrong slope.
#temperature-jump
A discharge or a laser pulse heats the solution within microseconds or less. The equilibrium constant changes at once, the concentrations follow. Because the deviation is small, the return is exponential for any mechanism. The relaxation rate contains both the forward and the backward rate constant. Manfred Eigen used this to measure reactions that had been called infinitely fast.
= \frac{1}{τ} = k_f([A]+[B])+k_b || Relaxation of A + B ⇌ AB
= \frac{1}{τ} = k_f+k_b || Relaxation of A ⇌ B
= \text{ln}\frac{K_2}{K_1} = -\frac{ΔH}{R}(\frac{1}{T_2}-\frac{1}{T_1}) || Size of the disturbance
@ eigen1954 eigendemaeyer bernasconi
? The change of absorption or fluorescence after a sudden rise of temperature by a few kelvin.
+ Reaches times far shorter than any mixing of liquids.
+ Both rate constants follow from one straight line.
- Works only if the reaction has a heat of reaction.
- The signal is small, so many shots must be averaged.
#hammett-plot
A substituent far away on a benzene ring changes the electron density at the place of reaction but not its shape. Hammett gave each group a constant from the acidity of benzoic acids. The logarithms of the rates of other reactions often follow the same constants on a straight line. The slope tells how much negative or positive charge appears in the transition state.
= \text{log}\frac{k}{k_H} = ρσ || Equation of Hammett
= σ = \text{p}K_a(\text{H})-\text{p}K_a(\text{X}) || Substituent constant from benzoic acids in water
@ hammett hansch jaffe
? The rates of a series of molecules that differ only in one group at the ring.
+ Shows the change of charge without seeing the transition state.
+ Breaks in the line reveal a change of mechanism.
- Groups next to the place of reaction disturb it by their size.
- Strong direct conjugation needs other constants, called σ⁺ and σ⁻.
`);

/* Theory, equations and reference keys: reaction networks and patterns. */
QSeq.notes(String.raw`
#consecutive-reactions
In a chain of steps the intermediate first collects and then disappears. Its maximum depends only on the ratio of the rate constants. If it reacts much faster than it is formed, its concentration stays small and nearly constant. Its rate of change can then be set to zero, which turns differential equations into simple algebra. This steady-state approximation is used in almost all kinetics.
= [B] = c_0\frac{k_1}{k_2-k_1}(e^{-k_1t}-e^{-k_2t}) || Intermediate without a backward step
= t_{max} = \frac{\text{ln}(k_2/k_1)}{k_2-k_1} || Time of the maximum
= k = \frac{k_1k_2}{k_{-1}+k_2} || Overall rate constant in the steady state
@ harcourt bodenstein houston
? The amounts of all substances over time, for example with fast spectroscopy or by quenching samples.
+ Exact solutions exist for all rate constants.
+ Shows at once when the approximation may be used.
- Exchanging both rate constants gives the same curve for the product.
- Intermediates that stay rare cannot be seen directly.
#kinetic-control
The product with the lower barrier forms first. The product with the lower energy wins in the end. Which one is found depends on whether the reaction can run backwards within the time given. Low temperature and short time favour the fast product, heat and patience the stable one. The addition of HBr to butadiene is the classic example.
= \frac{[K]}{[T]} = e^{(ΔG^‡_T-ΔG^‡_K)/R T} || Ratio at short times
= \frac{[K]}{[T]} = e^{(ΔG_T-ΔG_K)/R T} || Ratio at equilibrium
= k_{back} = \frac{k_B T}{h}e^{-(ΔG^‡-ΔG)/R T} || Rate of the backward step
@ kharasch woodwardbaer berson
? The ratio of two products after different times and at different temperatures.
+ Explains how to steer a reaction to the wanted product.
+ Simple to test, because the ratio changes when one waits longer.
- Direct conversion of one product into the other is left out here.
- Barriers must be known within a few kJ/mol for useful predictions.
#michaelis-menten
The enzyme first binds its substrate and then converts it. With much more substrate than enzyme, the amount of the complex becomes constant within milliseconds. The rate then rises with the substrate like a binding curve. The Michaelis constant is the substrate concentration at half the largest rate. It equals the dissociation constant only if the chemical step is slow.
= v = \frac{V_{max}[S]}{K_M+[S]} || Equation of Michaelis and Menten
= K_M = \frac{k_{-1}+k_2}{k_1},\quad V_{max} = k_2E_0 || Constants in the steady state (Briggs and Haldane)
= E_0 ≪ K_M+S_0 || Condition for the formula
@ michaelis briggs segel cornish
? The starting rate at different substrate concentrations, usually from the colour of a product.
+ Two numbers describe most enzymes under given conditions.
+ The ratio of turnover number and Michaelis constant allows comparison of enzymes.
- Double reciprocal plots give too much weight to the smallest rates.
- The formula fails if there is much enzyme, as often in cells.
#enzyme-inhibition
A competitive inhibitor sits in the place of the substrate, and more substrate drives it out. An uncompetitive one binds only to the complex and works best with much substrate. A mixed one binds to both. The apparent constants change in a different way for each type. Some enzymes are even blocked by their own substrate when there is too much of it.
= v = \frac{V_{max}[S]}{K_M(1+[I]/K_i)+[S](1+[I]/K_i')} || General rate with an inhibitor
= IC_{50} = K_i(1+\frac{[S]}{K_M}) || Half inhibition for a competitive inhibitor
= v = \frac{V_{max}[S]}{K_M+[S]+[S]^2/K_{s}} || Inhibition by the substrate
@ cheng haldane segel cornish
? Rates at several concentrations of substrate and inhibitor.
+ Tells where a drug binds, without a structure.
+ Allows values from different laboratories to be compared.
- The IC₅₀ value alone depends on the substrate concentration.
- Inhibitors that bind very tightly or permanently need other formulas.
#surface-catalysis
Molecules from the gas compete for places on the metal. The reaction is fastest when both partners cover the surface to equal parts. Too much of one partner poisons the surface, and its order becomes negative. With rising temperature the rate first grows, then the molecules leave the surface before they react, and the rate falls. Carbon monoxide on platinum behaves like this.
= r = k θ_Aθ_B = \frac{k K_AP_A\sqrt{K_BP_B}}{(1+K_AP_A+\sqrt{K_BP_B})^2} || Both partners adsorbed (Langmuir–Hinshelwood)
= r = kθ_BP_A || One partner comes from the gas (Eley–Rideal)
= n_A = \frac{∂\text{ ln}r}{∂\text{ ln}P_A} = 1-2θ_A || Order in A for the first mechanism
@ langmuir1922 hinshelwood eley ertl
? The amount of product per second behind a catalyst at different pressures and temperatures.
+ Explains orders below zero and rates that fall with heat.
+ The orders tell which molecule covers the surface.
- Real surfaces have several kinds of places, and neighbours influence each other.
- Good fits do not prove the mechanism.
#volcano-plot
On a metal that binds weakly, the barrier to split the molecule is high. On a metal that binds strongly, the fragments never leave. Both barriers depend on the same binding energy, along straight lines. The best catalyst is a compromise, as Sabatier noted in 1911. Computed binding energies now allow thousands of materials to be placed on such a plot.
= E_a = E_0+αΔE || Barrier follows the reaction energy (Brønsted, Evans, Polanyi)
= 2k_1P(1-θ)^2 = k_2θ || Balance of splitting and removal
= r = k_2θ || Turnovers per place and second
@ sabatier evans1938 norskov medford
? The activity of many metals, drawn against one computed or measured binding energy.
+ One number is enough to sort many catalysts.
+ Shows in which direction a material must be changed.
- The same line that gives the plot also limits the best possible activity.
- Steps, supports and other steps of the reaction are left out.
#chain-reaction
Heat splits a few bromine molecules into atoms. Each atom starts a cycle: it takes a hydrogen atom from H₂, and the free H atom attacks the next Br₂. The bromine atom is back and starts again. One pair of atoms can thus make many molecules. The product HBr catches H atoms and slows its own formation. Bodenstein and Lind found the rate law in 1906, thirteen years before it was explained.
= \frac{\text{d}[\text{HBr}]}{\text{d}t} = \frac{2k_2\sqrt{K}[\text{H}_2][\text{Br}_2]^{1/2}}{1+[\text{HBr}]/(8.4[\text{Br}_2])} || Rate law of the chain
= [\text{Br}] = \sqrt{K[\text{Br}_2]} || Bromine atoms in balance with the molecules
= ν = \frac{r}{r_{start}} || Chain length
@ bodensteinlind christiansen polanyi1920 baulch
? The bromine that is left after heating for a given time, from its colour or by titration.
+ A measured rate law with a half power that proves atoms as carriers.
+ The steady state for atoms holds almost perfectly.
- Traces of oxygen or other radical catchers stop the chain.
- Light also splits bromine and must be kept out.
#branching-explosion
One hydrogen atom that meets oxygen leads to three new atoms. This wins against the losses only in a certain range of pressure. At low pressure atoms reach the wall before they react. At high pressure a third molecule helps H and O₂ to form HO₂, which reacts slowly. The mixture therefore explodes between two limits. The upper limit rises with temperature, the lower one falls.
= \frac{\text{d}[\text{H}]}{\text{d}t} = (2k_2[\text{O}_2]-k_9[\text{O}_2][M]-k_w)[\text{H}] || Balance of the hydrogen atoms
= [M]_2 = \frac{2k_2}{k_9} || Upper limit
= k_w ≈ \frac{D}{(d/2π)^2} || Loss by diffusion to the wall of a sphere with diameter d
@ semenov hinshelwoodthompson lewiselbe baulch
? The pressure at which a heated glass sphere with hydrogen and oxygen flashes when gas is let in or out.
+ Explains a strange observation with only three rates.
+ Important for engines and for safety with hydrogen.
- The lower limit depends on the coating and history of the wall.
- Dangerous experiments that need shielding and small amounts.
#thermal-runaway
The heat from a reaction grows exponentially with temperature, but cooling grows only in proportion. At low wall temperature both curves cross, and the vessel stays just a little warmer than the wall. At a critical wall temperature they only touch. Above it no balance exists, and the temperature runs away. The vessel can be only RT²/E warmer than the wall before this happens.
= Δ T_{ad}k(T) = \frac{T-T_w}{τ} || Balance of heating and cooling
= ψ = \frac{ΔT_{ad}k(T_w)τE}{R T_w^2} < \frac{1}{e} || Condition for safety (Semenov)
= t_{ad} = \frac{R T^2}{EΔT_{ad}k(T)} || Time to runaway without cooling
@ semenov1928 frank bowes
? The temperature inside a reaction vessel at different wall temperatures.
+ A simple number tells whether a process is safe.
+ Explains why large tanks are more dangerous than flasks.
- Assumes perfect stirring. Solids and powders are hotter in the middle.
- Side reactions at high temperature can change everything.
#stirred-reactor
In a stirred flow reactor heat is made by the reaction and carried away by the flow. The first follows an S-shaped curve, the second a straight line. They can cross three times. The hot and the cold state are stable, the one between is not. If the flow is changed slowly, the reactor jumps at different points on the way up and down. This is hysteresis.
= X = \frac{kτ}{1+kτ} || Conversion of a first-order reaction
= T-T_0 = ΔT_{ad}X(T) || Steady states without cooling
= \frac{\text{d}X}{\text{d}T}ΔT_{ad} < 1 || Condition for a stable state
@ vanheerden uppal bilous
? The temperature and composition of the outflow while the flow is slowly changed.
+ Explains sudden ignition and extinction in chemical plants.
+ A graph alone shows number and stability of the states.
- Perfect mixing is hard to reach in large vessels.
- With cooling, oscillations can appear, which are not included here.
#autocatalysis-front
The product helps to make more of itself. Where it touches fresh mixture, a reaction front forms. Diffusion brings some product ahead, and there it multiplies. For the simple rate law the front is pulled by its thin leading edge and moves with a fixed smallest speed. With two product molecules in the rate law the front is pushed from behind, and a small seed dies out.
= \frac{∂u}{∂t} = D\frac{∂^2u}{∂x^2}+k u(1-u) || Equation of Fisher and Kolmogorov
= v = 2\sqrt{kD} || Speed of the front
= v = \sqrt{\frac{kD}{2}} || Speed for the cubic law u²(1 − u)
@ fisher1937 kpp luther saul
? The position of a coloured front in a thin tube or gel against time.
+ The speed gives the rate constant if the diffusion coefficient is known.
+ The same equation describes flames, epidemics and spreading species.
- Convection in open vessels disturbs the front easily.
- The final speed is reached slowly, from below.
#lotka-volterra
More prey lets the hunters multiply, more hunters reduce the prey, and then the hunters starve. The numbers swing with a shift of about a quarter of a period. In the plain model a quantity is conserved, so every start leads to its own closed curve. This makes it sensitive to any change. A limit for the prey damps the swings, and chance in small populations ends in extinction.
= \frac{\text{d}x}{\text{d}t} = a x-b x y,\quad \frac{\text{d}y}{\text{d}t} = c x y-d y || Prey x and hunters y
= T ≈ \frac{2π}{\sqrt{a d}} || Period of small swings
= H = c x-d\text{ ln}x+b y-a\text{ ln}y || Conserved quantity
@ lotka volterra blasius gillespie1977
? The numbers of two species over years, such as the furs of hare and lynx, or cells in a flow vessel.
+ Two short equations already give oscillations.
+ Shows clearly how chance differs from the average.
- The size of the swings depends on the start, which is not realistic.
- Real food webs have many species and seasons.
#brusselator
Prigogine and Lefever invented this scheme to show that a chemical system can oscillate if it is far from equilibrium. The step 2 X + Y → 3 X feeds itself. For small B the steady state is stable. Beyond a limit it becomes unstable, and all starts end on the same closed curve. This limit cycle does not depend on the start, unlike the swings of Lotka and Volterra.
= \frac{\text{d}X}{\text{d}t} = A+X^2Y-(B+1)X || First species
= \frac{\text{d}Y}{\text{d}t} = B X-X^2Y || Second species
= B_c = 1+A^2,\quad ω_c = A || Limit and frequency at the start of the oscillation
@ prigogine nicolis strogatz
? The state of a model reaction, used to understand signals of real oscillating reactions.
+ The simplest chemical scheme with a true limit cycle.
+ All limits can be calculated by hand.
- The step with three molecules is not realistic.
- It is a teaching model and not a real reaction.
#bz-reaction
Bromate oxidizes an organic acid with the help of a metal catalyst. Bromide blocks the fast step. When it has been used up, HBrO₂ grows explosively, and the catalyst changes its colour. The oxidized catalyst then makes new bromide, which stops the fast step. The model with three species, the Oregonator, reproduces this cycle with measured rate constants.
= ε\frac{\text{d}x}{\text{d}τ} = q y-x y+x(1-x) || HBrO₂, the switch
= ε'\frac{\text{d}y}{\text{d}τ} = -q y-x y+f z || Bromide, the brake
= \frac{\text{d}z}{\text{d}τ} = x-z || Oxidized catalyst, the colour
@ zhabotinsky fieldkoros fieldnoyes tysonbz
? The colour of the solution, or the voltages of a platinum and a bromide electrode, over an hour.
+ A cheap and impressive experiment for the classroom.
+ In a thin layer it shows travelling rings and spirals.
- The model has a free factor f that hides unknown organic steps.
- In a closed vessel the oscillation ends when the bromate is used up.
#turing-pattern
Two substances react and diffuse. The driver makes more of itself and of the brake. If the brake spreads much faster, a small excess of the driver grows on the spot, while the brake holds back its surroundings. Only waves within a certain range of lengths grow, so the pattern has a natural size. Alan Turing proposed this in 1952 to explain the markings of animals.
= \frac{∂u}{∂t} = a-u+u^2v+∇^2u || Driver (model of Schnakenberg)
= \frac{∂v}{∂t} = b-u^2v+d∇^2v || Brake with the diffusion ratio d
= d f_u+g_v > 2\sqrt{d(f_ug_v-f_vg_u)} || Condition for a pattern
@ turing schnakenberg1979 castets murray
? The colour pattern in a gel that is fed with fresh chemicals from both sides.
+ Creates order without any template.
+ The size of the pattern follows from rates and diffusion coefficients.
- Needs very different diffusion coefficients, which are rare for small molecules.
- Proof of the mechanism in living tissue is difficult.
`);

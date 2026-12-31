/* Theory, equations and reference keys: cells. */
QSeq.notes(String.raw`
#bacterial-growth
As long as nothing is short, each cell divides after the same time, so the number grows by a power of the time. Growth slows when a nutrient falls to the level at which uptake is half saturated, and stops abruptly when it is gone. With two sugars the cells use the better one first and pause while they build the machinery for the second, the double curve that Monod described.
= μ = μ_{\text{max}}\frac{S}{K_S+S} || Growth rate after Monod
= \frac{\text{d}N}{\text{d}t} = μN,\quad \frac{\text{d}S}{\text{d}t} = -\frac{μN}{Y} || Cells and nutrient
= t_d = \frac{\text{ln}2}{μ} || Doubling time
@ monod monodannu novickszilard neidhardt
? The number of cells over time, the growth rate and how much the nutrient allows.
+ Reproduces lag, exponential growth, the stationary phase and the double curve.
+ The yield relates the final number directly to the nutrient given.
- The lag is put in by hand rather than derived.
- Death and maintenance in the stationary phase use one constant.
#growth-laws
Only ribosomes make ribosomes, so a cell that grows twice as fast must devote twice the share of its protein to them. That straight line between growth rate and ribosome content was measured in the nineteen fifties and limits how fast any cell can grow, since even a cell made of nothing but ribosomes doubles only once in the time a ribosome needs to make another one, about six minutes, and real cells never come near that.
= φ_R = \frac{μ}{k_{\text{el}}}\frac{m_R}{m_{aa}} || Ribosomal share of the protein
= μ_{\text{max}} = \frac{k_{\text{el}}m_{aa}}{m_R} || Limit if everything were ribosomes
= \text{output} = n_R k_{\text{el}} f_{\text{active}} || Amino acids joined per second
@ schaechter maaloe scottlaw klumppgrowth
? The share of the cell that must be ribosomes at a given growth rate.
+ Derives a measured straight line from one assumption.
+ Gives an upper limit for growth that no cell can beat.
- Inactive ribosomes are summarised in one share.
- Other machinery that also limits growth is left out.
#cell-cycle-control
A dividing cell must on average double in size, otherwise the population drifts. Three rules do this: divide above a fixed size, divide after a fixed time, or add a fixed amount before dividing. Only the last agrees with the slope of one half seen in bacteria between the birth sizes of mother and daughter; the fixed size gives zero and the fixed time gives one. The adder corrects a wrong size over several generations rather than at once.
= x_{d} = x_b+Δ || The adder rule
= \text{corr}(x_b,x_b') = \frac{1}{2} || Correction per generation for the adder
= \text{CV} = \frac{σ_Δ}{\sqrt{3}\,\bar Δ} || Spread of the sizes
@ campos tanouchi amir jun
? How the size of a cell at birth is passed on, and whether the rule keeps the size steady.
+ Compares the three rules with one simulation.
+ Produces the measured slope of one half for the adder.
- Growth is exponential with no change through the cycle.
- The molecular machinery behind the rule is not modelled.
#receptor-occupancy
Binding follows a simple curve whose middle sits at the dissociation constant, but the answer of the cell can be much more sensitive, because the machinery behind the receptor saturates. If ten percent of the receptors give the full answer, the dose for half the answer lies well below the binding constant, and ninety percent of the receptors are spare.
= θ = \frac{[L]}{[L]+K_D} || Receptors occupied
= \text{EC}_{50} = K_D\frac{q/2}{1-q/2} || Dose for half the answer when a share q of the receptors gives all of it
= \text{answer} = \text{min}(1,\frac{θR}{R_{\text{needed}}}) || Answer with spare receptors
@ stephenson blackleff kenakin ariens
? The share of occupied receptors and the answer of the cell at the same dose.
+ Explains why a blocker can be taken without any loss of answer.
+ Shows occupancy and answer side by side.
- Only one kind of receptor and one ligand.
- The machinery behind the receptor is reduced to a threshold.
#signal-cascade
A chain of steps multiplies both the amount and the sharpness of a signal. One step with a Hill coefficient of one and a half gives a chain of three a coefficient near four, which is how a kinase cascade turns a gentle input into a nearly all-or-none answer. Negative feedback does the opposite and widens the useful range.
= x_{i+1} = \frac{(x_i/K)^n}{1+(x_i/K)^n} || One step
= n_{\text{total}} ≈ \prod_i n_i || Sharpness multiplies
= n_H = \frac{\text{ln}81}{\text{ln}(S_{90}/S_{10})} || Measured sharpness
@ huangferrell ferrellultra kholodenko brightman
? The answer of each step of a cascade and the sharpness of the whole chain.
+ Shows that sharpness is gained step by step.
+ Feedback can be switched on to see it flatten the curve.
- The cascade is treated at steady state.
- Sequestration of substrate by the enzymes is neglected.
#chemotaxis
A bacterium is too small to measure a gradient across its own body, so it compares what it senses now with a moment ago and lengthens its runs while things improve. Adaptation resets the comparison, which lets the same machinery work over five orders of magnitude of concentration, and the drift that results is a few percent of the swimming speed.
= \text{tumble rate} = \frac{1}{τ}e^{-g(a(t)-\bar a)} || Runs last longer while things improve
= \frac{\text{d}\bar a}{\text{d}t} = \frac{a-\bar a}{τ_{\text{adapt}}} || Adaptation
= D = \frac{v^2τ}{3} || Random spreading without a gradient
@ bergbrown bergbook segallberg barkaileibler
? The drift of a population up a gradient and the spreading around it.
+ Shows that a cell needs to move in order to sense anything.
+ Adaptation makes the answer independent of the background level.
- Rotational diffusion of the cell body is not included.
- The receptor array is reduced to a single occupancy.
#morphogen-gradient
A substance made at one end, spreading and breaking down, settles into a falling curve whose decay length is set by diffusion and lifetime alone. Thresholds in that curve mark out regions of different cell types, as in the French flag picture of Wolpert, and the precision of a border is limited by noise between cells.
= C(x) = C_0e^{-x/λ},\quad λ = \sqrt{D/k} || The gradient
= C_0 = \frac{j}{\sqrt{Dk}} || Level at the source
= δx = λ\frac{δC}{C} || Uncertainty of a border
@ wolpert turingmorph gregorbcd kicheva
? Where the borders between cell types fall, and how sharply they can be set.
+ Derives the decay length from two measurable constants.
+ Makes the precision limit of positional information visible.
- Steady state only, although real gradients are read while they form.
- Feedback from the cells on the gradient itself is not included.
#diffusion-in-cell
Nothing is carried about inside a small cell; molecules simply bump their way around. The time to cross grows with the square of the distance, which is fast over a micrometre and hopeless over a centimetre. Crowding and the viscosity of the cytoplasm slow a protein about tenfold compared with water.
= D = \frac{k_BT}{6πηR} || Stokes–Einstein relation
= t = \frac{L^2}{6D} || Time to cross a distance
= k_{\text{on}} = 4πRDN_A || Limit set by diffusion
@ einstein smoluchowski elowitzdiff luby
? How long a molecule needs to cross a cell and how often it meets a target.
+ Explains why bacteria need no transport system and nerve cells do.
+ Gives the diffusion limit on any reaction rate.
- Crowding is included by one empirical factor.
- Active transport and flow are not treated.
#apoptosis-switch
A cell must either die or live, never half. Enzymes that activate each other give a loop with two stable states, so nothing happens until a threshold is passed and then everything runs within minutes. Measurements on single cells show exactly that: a long variable delay and then a fast, complete change.
= \frac{\text{d}x}{\text{d}t} = \frac{s+bx^2/(1+x^2)}{1+k[I]}-dx || Mutual activation with an inhibitor
= \text{two stable states where } f(x) = 0 \text{ three times} || Condition for a switch
= \text{threshold } s^* \text{ from the fold of } f || Where the switch flips
@ ferrellbistable tyson albeck spencer
? Whether a cell dies at a given signal, and how long it takes to decide.
+ Produces the long delay and sudden change seen in single cells.
+ The steady states are found, not only simulated.
- The many real caspases are reduced to one variable.
- Variation between cells is not simulated.
#virus-infection
A virus enters a cell, is copied and the cell bursts. No new virus is found outside until the cell bursts, and then free virus rises in one step. For the first part of that time, the eclipse, there is no finished virus even inside the cell. The height of that step divided by the number of infected cells gives the burst size, the measurement of Ellis and Delbrück that started bacteriophage work.
= P(k) = \frac{m^ke^{-m}}{k!} || How many viruses a cell receives
= \text{burst size} = \frac{\text{virus released}}{\text{cells infected}} || From the step in the curve
= f_{\text{infected}} = 1-e^{-m} || Share of cells infected
@ ellisdelbruck delbruck luriabook adams
? The burst size of a virus and the length of the eclipse.
+ Shows the eclipse, which proves that the virus is taken apart inside.
+ The Poisson distribution of infections follows from the model.
+ Puts a measured number on a single round of infection.
- Several viruses in one cell are counted but their interference is not modelled.
- Adsorption uses one rate constant.
#antibiotic-killing
A drug kills faster than the cells grow, but the killing saturates: above a few times the minimum concentration more drug does not help. What then limits a cure is a tiny share of cells that have stopped growing. They are not resistant, since their descendants are as sensitive as before, but they survive and start again afterwards.
= \frac{\text{d}N}{\text{d}t} = (μ(c)-k(c))N || Net change under treatment
= k(c) = k_{\text{max}}\frac{c}{c+K} || Killing saturates
= N(t) = N_0e^{-|net|t}+N_{\text{dormant}} || The tail of survivors
@ bigger balaban regoes brauner
? The fall in cell number during treatment and the share that survives it.
+ Separates resistant cells from merely sleeping ones.
+ Shows why raising the dose stops helping.
- Only one drug and one kind of sleeping cell.
- Pharmacokinetics in the body is not included.
`);

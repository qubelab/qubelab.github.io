/* Theory, equations and reference keys: transcription, translation and the control of genes. */
QSeq.notes(String.raw`
#promoter-occupancy
A regulator must find one short site among millions of similar stretches of DNA. Binding everywhere is weak but there is a great deal of it, so the right site is only held when its binding energy beats the rest of the genome by roughly the logarithm of the genome size. Proteins therefore spend much of their time sliding along non-specific DNA, which also speeds up the search.
= P_{\text{site}} = \frac{w_s}{1+w_s+N w_{ns}},\quad w = \frac{K}{N_A V} || One protein distributed over the genome
= ΔG_{\text{needed}} ≈ R T\text{ ln}N || Extra energy for one site among N
= K_d = \frac{1}{K} || Dissociation constant
@ vonhippelberg gerlandhwa stormo elf
? How much of a regulator sits on its site and how much is spread over the rest of the DNA.
+ Explains why real binding sites carry so much information.
+ Includes the competition of the whole genome, not one site alone.
- All other sites are given the same weaker energy.
- Sliding and hopping along the DNA are not followed in time.
#lac-operon
The genes for using lactose are switched off by a repressor that binds two operators and loops the DNA between them. An inducer made from lactose takes the repressor off. A second signal acts through cAMP, which rises when glucose is scarce and lets its receptor protein help the polymerase start. Both signals must agree before the genes are read.
= \text{output} = (1-θ_{\text{rep}})·a_{\text{cAMP}}+\text{leak} || Two signals in series
= θ_{\text{rep}} = \frac{R_{\text{free}}}{R_{\text{free}}+K_{\text{op}}} || Operator blocked
= R_{\text{free}} = \frac{R}{1+([I]/K_I)^n} || Repressor free of inducer
@ jacobmonod gilbertmuller oehler setty
? Expression of the operon against inducer and glucose, and the fold change between the two states.
+ Shows how two signals are combined at one promoter.
+ Includes the DNA loop, which explains the very tight repression.
- Transport of the inducer and its own induction loop are left out.
- Binding is treated as an equilibrium, which ignores the speed of the polymerase.
#transcription-bursts
A promoter switches between an active and a silent state. While it is active several messages are made, so mRNA appears in bursts and identical cells differ. Fast switching gives counts close to a Poisson distribution, slow switching with large bursts gives a long tail with a variance well above the mean.
= \bar m = \frac{k_m}{γ_m}\frac{k_{\text{on}}}{k_{\text{on}}+k_{\text{off}}} || Mean number of messages
= F = \frac{σ^2}{\bar m} = 1+\frac{k_mk_{\text{off}}}{(k_{\text{on}}+k_{\text{off}})(k_{\text{on}}+k_{\text{off}}+γ_m)} || Fano factor; close to 1 + b for rare, short bursts
= b = \frac{k_m}{k_{\text{off}}} || Messages per burst
@ peccoud raj golding sanchez
? The distribution of mRNA counts over single cells and the size of the bursts.
+ Separates the size of a burst from how often bursts happen.
+ The simulation is exact, not an approximation.
- Only one gene is followed, without the noise passed on by the cell.
- Switching is treated as a simple two-state process.
#mrna-protein-dynamics
Switching a gene on does not change the cell at once. The message builds up with its own lifetime and the protein follows. The slower of the two decays sets the speed of the answer, and in growing cells most stable proteins are only diluted, so the cell cycle limits how fast their level can fall.
= \frac{\text{d}m}{\text{d}t} = k_m-γ_m m,\quad \frac{\text{d}p}{\text{d}t} = k_p m-γ_p p || The two steps
= γ_p = \text{ln}2(\frac{1}{t_{1/2}}+\frac{1}{t_{\text{cell}}}) || Decay plus dilution
= p_{\text{ss}} = \frac{k_m k_p}{γ_m γ_p} || Steady state
@ alonbook schwanhausser bernstein belle
? The time course of message and protein after a gene is switched on and off.
+ Shows why fast answers need unstable proteins.
+ Includes dilution by growth, which dominates in bacteria.
- Translation is summarised in one constant per message.
- Delays from folding and transport are not included.
#genetic-code
The code is nearly the same in all life, and the way the amino acids are placed in it is not random: similar codons usually stand for chemically similar amino acids. Comparing the real code with random ones that keep its block structure shows how well it limits the damage of mutations, in particular at the third position and for transitions.
= \text{cost} = \sum_{\text{codons}}\sum_{\text{changes}}w(\text{polar}(a)-\text{polar}(b))^2 || Damage of all single changes
= \text{silent share} = \frac{\text{changes with the same meaning}}{\text{all changes}} || Robustness
@ woese crickfrozen haighurst freelandhurst
? How the real code compares with random codes, and which positions tolerate changes.
+ Tests a claim about evolution with a simple count.
+ Random codes keep the block structure, so only the assignment is tested.
- The result depends on which chemical property is compared.
- Real mutation rates differ between the positions more than the simple weighting allows.
#codon-usage
The same amino acid can be written with several codons, and cells do not use them equally. Rare codons need rare tRNAs, so the ribosome waits longer there. Highly expressed genes avoid them, and a gene moved into another species often needs its codons adapted before it is made well.
= t = \sum_i \frac{1}{k_i} || Time to make one protein
= \text{ribosomes per mRNA} = J×t || Steady traffic at a flow J, which is never above the number of starts
= \text{yield} = \text{min}(\text{initiation},\text{slowest step})×e^{-k_{\text{drop}}t} || What limits the output
@ ikemura sharpli tuller kudla
? The speed of translation and the yield of protein for a given codon composition.
+ Separates the two things that can limit the yield.
+ Includes ribosomes falling off during long waits.
- All rare codons are given the same speed.
- Folding of the message, which also slows initiation, is left out.
#ribosome-traffic
Ribosomes move along a message in one direction and cannot overtake. The flow is limited either by how often a ribosome starts, by the slowest codon, or by the road itself when it is crowded. A slow codon builds a queue in front of it and leaves the stretch behind it empty, a pattern seen directly in ribosome profiling.
= J_{\text{max}} = \frac{k}{(1+\sqrt{ℓ})^2} || Largest flow for particles covering ℓ codons
= ρ = \frac{J}{v} || Density from flow and speed
= J_{\text{slow}} = \frac{1}{1/f+ℓ/k} || Largest flow through a codon read at the rate f
= J ≈ \text{min}(\text{starts},J_{\text{slow}},\text{release},J_{\text{max}}) || What limits the flow
@ macdonald shawzia chou ingolia
? Where ribosomes sit on a message and how many proteins are finished per second.
+ Reproduces the queue in front of a slow codon.
+ The simulation is a standard model of driven transport.
- Only one message is followed, with no competition for free ribosomes.
- Initiation is treated as a simple rate.
#rna-folding
A single RNA strand pairs with itself wherever it can. Counting the pairing with the lowest energy finds hairpins and loops, and shows why a start codon can be hidden inside a stem. The simple counting method of Nussinov and Jacobson already gives the main hairpins, while modern programs use energies of stacked neighbours.
= E_{ij} = \text{min}(E_{i,j-1},\ e_{ij}+E_{i+1,j-1},\ \text{min}_k E_{ik}+E_{k+1,j}) || Recursion for the best structure
= e_{ij} < 0 \text{ only for } G–C,\ A–U,\ G–U || Allowed pairs
@ nussinov zukerstiegler tinoco mathews
? The pairing with the lowest energy, the hairpins it contains and how strongly each region is paired.
+ Finds the best of exponentially many structures in a short time.
+ Shows directly which parts of a message are hidden.
- A fixed energy per pair over-pairs compared with real RNA.
- Pseudoknots and the path of folding are not treated.
#riboswitch
Some messages carry a sensor in front of the gene. When a small molecule binds, the sensor folds and, in the usual off switch, a terminator forms and transcription stops; without it the gene is read. A few switches work the other way round. The sensor can also fold without its ligand, which makes the switch leaky. The decision is made while the RNA is still being made, so it depends on how fast the polymerase moves and where it pauses.
= θ = \frac{K_0(1+[L]/K_D)}{1+K_0(1+[L]/K_D)},\ K_0 = e^{-ΔG/RT} || Share of folded sensors, with and without ligand
= P_{\text{term}} = \frac{k_{\text{fold}}}{k_{\text{fold}}+k_{\text{escape}}} || Kinetic competition
= \text{read through} = 1-θP_{\text{term}} \text{ (off switch)},\ 1-(1-θ)P_{\text{term}} \text{ (on switch)} || Output of the switch
@ mironov winkler wickiser serganov
? The share of messages read to the end against the amount of the small molecule.
+ Shows a switch that is decided by speed, not by equilibrium.
+ Includes the pause of the polymerase, which sets the time window.
- Folding is summarised in one rate constant.
- Switches that act on translation rather than termination are not covered.
#toggle-switch
Two genes that repress each other have two stable states, and the cell keeps the one it is in. Cooperative repression and roughly balanced strengths are needed; a short pulse of inducer flips the switch and the new state lasts for many generations. The design was built in bacteria and is a basic part of synthetic biology.
= \frac{\text{d}u}{\text{d}t} = \frac{α}{1+(v/K)^n}-βu || Gene 1
= \frac{\text{d}v}{\text{d}t} = \frac{α}{1+(u/K)^n}-βv || Gene 2
= n > 1 \text{ and } \frac{α}{βK} \text{ large enough} || Condition for two states
@ gardner ptashne cherry ozbudak
? Which of the two states the cell ends in, and whether a pulse can flip it.
+ Shows memory built from two genes only.
+ The balance curves make the two states visible.
- Noise in single molecules is not included, so the states never flip by themselves.
- Both genes are given the same parameters unless changed.
#repressilator
Three genes arranged in a ring, each repressing the next, never settle down. Each step adds a delay from making the message and the protein, and when the loop gain is large enough the steady state becomes unstable and the levels oscillate with a phase shift of a third of a cycle between the genes.
= \frac{\text{d}m_i}{\text{d}t} = \frac{α}{1+(p_{i-1}/K)^n}+α_0-γ_m m_i || Messages
= \frac{\text{d}p_i}{\text{d}t} = k m_i-γ_p p_i || Proteins
= (λ+γ_m)(λ+γ_p) = k f'(p^*)ω,\quad ω^3 = 1 || Stability of the symmetric state
@ elowitzleibler potvinmueller novakoscillators strogatz
? Whether the ring oscillates, with what period and how far apart the three genes are in phase.
+ The first synthetic genetic clock, with a measured period of about 150 minutes.
+ The stability condition is evaluated, not only the simulation.
- Cell division and noise, which blur real oscillations, are left out.
- All three genes are identical here.
#feedforward-loop
A gene A switches on B, and both are needed for C. Because B takes time to build up, short pulses of A never reach C, while long ones do. The same wiring with OR logic delays the switching off instead, and the incoherent form, where B blocks C, makes a pulse and then adapts.
= \frac{\text{d}B}{\text{d}t} = αA-γB || Middle gene
= C \text{ on if } A>K_A \text{ and } B>K_B || AND logic
= t_{\text{delay}} = \frac{1}{γ}\text{ln}\frac{1}{1-K_B γ/α} || Delay before the output answers
@ shenorr mangan alonmotifs kalir
? The answer of the output gene to pulses of different length.
+ Explains why this wiring is so common in real networks.
+ Both logic types and the incoherent form can be compared directly.
- Genes are switched with sharp thresholds instead of smooth curves.
- Protein levels are treated as continuous.
`);

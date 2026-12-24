/* Theory, equations and reference keys: radicals, rings and catalysis. */
QSeq.notes(String.raw`
#radical-halogenation
Halogen atoms start a chain in which they take a hydrogen from the alkane. Fluorine and chlorine atoms do this downhill, with an early transition state that hardly notices which radical forms. For bromine atoms the step is uphill and late, so the difference between primary, secondary and tertiary radicals is almost fully felt. The mixture follows from the number of hydrogens of each kind times their reactivity.
= x_i = \frac{n_ir_i}{\sum_jn_jr_j} || Share of product at position i
= \text{R–H}+\text{X}^• → \text{R}^•+\text{H–X} || Step that decides the position
= r_i(T) = r_i(T_0)^{T_0/T} || Selectivity at another temperature
@ russell1957 russell1958 evans1938 blanksby2003
? The position at which a halogen atom attacks an alkane.
+ Predicts mixtures by simple counting.
+ Shows the link between selectivity and an uphill step.
- Aromatic solvents can make chlorine atoms more selective, which is not included.
- Second halogenations are ignored.
#radical-clock
Radicals live for microseconds and are hard to time directly. A radical that rearranges at a known rate serves as a clock. If it meets a trap first the original skeleton is kept, otherwise the rearranged one appears. The ratio of the two products gives the rate of trapping. Clocks from a thousand to over a hundred billion ticks per second are known, and they have been used to test whether enzymes make free radicals.
= \frac{[\text{U}]}{[\text{R}]} = \frac{k_H[\text{RH}]}{k_r} || Ratio of trapped to rearranged product
= log_{10}k = log_{10}A-\frac{E_a}{2.303RT} || Temperature dependence of clock and trap
@ griller1980 newcomb1993 chatgilialoglu1981 beckwith1980
? The competition between rearrangement and trapping of a carbon radical.
+ Products measured at leisure reveal microsecond events.
+ The clock and the trap both carry their measured temperature dependence.
- The trap must be in large excess.
- A clock built into a large molecule may tick at a different rate.
#antioxidants
Oxygen adds to a carbon radical to give a peroxyl radical, which takes a hydrogen from the next molecule and so carries the chain. An antioxidant offers a hydrogen that is far easier to take. Its own radical is too stable to go on, and it stops a second peroxyl radical. As long as any is left the chains are short. Then the oxidation breaks loose, which gives the sharp corner in the oxygen curve.
= -\frac{d[\text{O}_2]}{dt} = k_p[\text{RH}]\sqrt{\frac{R_i}{2k_t}} || Rate without antioxidant
= -\frac{d[\text{O}_2]}{dt} = \frac{k_p[\text{RH}]R_i}{n k_{inh}[\text{AH}]} || Rate with a good antioxidant
= τ = \frac{n[\text{AH}]}{R_i} || Time protected
@ burton1981 burton1986 ingold1961 porter1986 yin2011
? Oxygen uptake with and without an antioxidant and the time it protects.
+ Yields the rate constant and the number of radicals stopped, as in the laboratory.
+ Compares a natural antioxidant with a food additive.
- Holds for a solution; membranes slow the reaction of vitamin E.
- Regeneration by vitamin C is not included.
#diels-alder-rates
Diels and Alder found that a diene adds to an alkene in one step to form a ring of six. Six electrons move in a closed loop, which the symmetry of the orbitals allows. The reaction is fast when the filled orbital of one partner is close in energy to the empty orbital of the other. Electron-pulling groups lower the empty orbital of the alkene. The endo product usually forms faster although it is less stable.
= k ∝ exp(-\frac{ΔG^‡}{RT}),\quad ΔE_{int} ∝ \frac{β^2}{E_{LUMO}-E_{HOMO}} || Interaction of the frontier orbitals
= \frac{[endo]}{[exo]} = exp(\frac{ΔΔG^‡}{RT}) || Endo selectivity
@ diels1928 sauer1964 woodward1965 houk1975 fukui1982
? The rate of a cycloaddition with partners of rising electron demand.
+ A measured series over seven powers of ten.
+ Full time course for any starting amounts.
- One diene and one solvent.
- The endo preference is entered by hand.
#diels-alder-equilibrium
Two molecules become one, so the reaction gains bond energy but loses freedom of movement. The enthalpy wins at low temperature and the entropy at high temperature. Cyclopentadiene dimerizes within a day or so at room temperature, and the dimer is cracked by heating and distilling off the monomer. Polymers that mend themselves on warming use the same reversible bond.
= ΔG = ΔH-TΔS || Balance of heat and disorder
= K = \frac{[\text{D}]}{[\text{M}]^2} || Equilibrium constant
= T_c = \frac{ΔH}{ΔS+R ln(c)} || Temperature at which half has joined, starting from concentration c (relative to 1 mol/L)
@ wassermann1965 kwart1968 chen2002 herndon1967
? The share of dimer and the time to form it at any temperature.
+ Speed and balance are treated together.
+ Shows why heating alone is not enough and distillation helps.
- A concentrated liquid is treated as an ideal solution.
- Higher oligomers that form on long heating are left out.
#claisen-rearrangement
An allyl vinyl ether rearranges on heating through a six-membered transition state in which three pairs of electrons shift. The activation entropy is negative because the chain must curl up. Chorismate does the same in plants and bacteria on the way to phenylalanine and tyrosine. The enzyme speeds it about a million-fold without forming a bond to it, mainly by holding the right shape and steadying the charge on oxygen.
= k = \frac{k_BT}{h}exp(\frac{ΔS^‡}{R})exp(-\frac{ΔH^‡}{RT}) || Eyring equation
= \frac{k_{cat}}{k_{un}} = exp(\frac{ΔΔG^‡}{RT}) || Speed-up by the enzyme
@ schuler1950 claisen1912 andrews1973 kast1997 martincastro2004
? The rate of the same rearrangement in a flask, in water and in an enzyme.
+ One reaction type links organic chemistry and biochemistry.
+ Enthalpy and entropy are given separately.
- Long extrapolations in temperature are uncertain.
- Enzyme values hold only while the protein is folded.
#cross-coupling-cycle
Palladium can insert into a carbon–halogen bond, exchange the halogen for a carbon group from boron and release the two groups joined together. The metal returns to its first state and starts again. The step with the largest hold-up decides both the speed and the form in which the metal rests. Loss of the bare metal as black powder ends the reaction early, which is why turnovers are quoted.
= \text{Pd}^0 \quad →^{k_1[\text{ArX}]} \quad \text{ArPdX} \quad →^{k_2[\text{ArB}]} \quad \text{ArPdAr'} \quad →^{k_3} \quad \text{Pd}^0 || The cycle
= TOF = \frac{1}{\frac{1}{k_1[\text{ArX}]}+\frac{1}{k_2[\text{ArB}]}+\frac{1}{k_3}} || Turnover frequency of three steps in a row
= TON = \frac{[\text{product}]}{[\text{Pd}]_0} || Turnover number
@ miyaura1995 amatore2011 suzuki2011 kozuch2011 fitton1971
? The yield, the turnovers and the resting state of a palladium catalyst.
+ Shows how the slow step moves as conditions change.
+ Loss of catalyst is included.
- Constants are typical and not taken from one system.
- The role of base and of ligands is hidden in the rate constants.
#enantioselectivity
In a chiral surrounding the paths to the two mirror images have different barriers. The ratio of products depends exponentially on the difference, so 7.6 kJ/mol gives 90 % ee at room temperature and 13.1 gives 99 %. Cooling usually raises selectivity. If enthalpy and entropy pull in opposite directions there is a temperature at which the preference vanishes and beyond which it is reversed.
= ee = tanh(\frac{ΔΔG^‡}{2RT}) || Purity from the difference of barriers
= ΔΔG^‡ = ΔΔH^‡-TΔΔS^‡ || Heat and disorder
= T_0 = \frac{ΔΔH^‡}{ΔΔS^‡} || Temperature where the preference turns round
@ knowles2002 noyori2002 sharpless2002 heller1999
? The purity produced by a given difference between two barriers.
+ Turns a purity into an energy and back.
+ Shows when cooling helps and when it harms.
- Assumes a single pair of competing steps.
- Product that reacts further can change the measured value.
#curtin-hammett
If two forms of an intermediate exchange faster than they react, the product ratio depends only on the difference between the two transition states and not on the amounts present. Halpern showed this for rhodium: the complex seen in solution leads to the minor product, and the rare one reacts nearly six hundred times faster. If hydrogen catches both forms before they can exchange, the advantage is lost.
= \frac{P_b}{P_a} = \frac{K_bk_b}{K_ak_a} = exp(\frac{ΔΔG^‡}{RT}) || Fast exchange
= v_i = \frac{k_ik_i'[\text{H}_2]}{k_{-i}+k_i'[\text{H}_2]} || Flow through each complex at any pressure
@ curtin1954 seeman1983 landis1987 halpern1982
? The selectivity of a hydrogenation and the amounts of its two complexes.
+ Uses the full set of measured constants for one catalyst.
+ Shows how pressure moves the system out of the simple limit.
- Later steps after hydrogen adds are taken as fast.
- Return through free catalyst is the only way for the forms to exchange.
#nonlinear-effects
Kagan noticed that the purity of a product need not follow the purity of the ligand. With two ligands on each metal, three complexes form: two pure ones that are mirror images and one mixed. If the mixed one is stable and lazy it removes the minor hand from the game, and the pure complexes work with a much purer ligand. If it is more active than the others the effect is negative.
= K = \frac{z^2}{xy} || Mixed complex z and pure complexes x and y
= ee_P = ee_0\frac{x-y}{x+y+gz} || Purity of the product
= v ∝ x+y+gz || Rate relative to a pure ligand
@ puchot1986 guillaneux1994 kitamura1989 satyanarayana2009
? The purity of a product made with a ligand of incomplete purity.
+ Solves the balance of the three complexes exactly.
+ Shows the loss of speed that comes with amplification.
- Larger clusters are not covered.
- Assumes that the complexes reach equilibrium before the reaction.
`);

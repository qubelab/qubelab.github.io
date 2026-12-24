/* Theory, equations and reference keys: metabolism. */
QSeq.notes(String.raw`
#reaction-coupling
A reaction with a positive free energy does not run by itself. If an enzyme joins it to the splitting of ATP, the free energies add. Cells hold ATP far from its balance with ADP and phosphate, which makes its splitting worth about 50 kJ/mol and not the standard 30.5. The coupling multiplies the attainable ratio of product to substrate by a hundred million or more.
= ΔG' = ΔG_1'°+ΔG_2'°+RT lnQ_1Q_2 || Free energies of coupled reactions add
= ΔG_P = ΔG'°-RT ln\frac{[\text{ATP}]}{[\text{ADP}][\text{P}_i]} || Splitting of ATP in the cell
= (\frac{[\text{P}]}{[\text{S}]})_{max} = exp(-\frac{ΔG_{tot}}{RT}) || Highest ratio that can be reached
@ lipmann1941 alberty1994 veech1979 westheimer1987
? The free energy of an uphill reaction with and without a driving reaction.
+ Uses concentrations and not only standard values.
+ Several donors of phosphate can be compared.
- Free energies are kept constant with temperature.
- Whether an enzyme for the coupling exists is a separate question.
#glycolysis-energetics
Standard free energies refer to one mole per litre of everything, far from the conditions in a cell. With the concentrations measured in red blood cells most of the ten steps lie close to balance and can run either way. Hexokinase, phosphofructokinase and pyruvate kinase remain far downhill. They are the points where the pathway is controlled, and going back to glucose needs other enzymes there.
= ΔG = ΔG'°+RT lnQ || Free energy at the actual concentrations
= Q = \frac{\prod[\text{products}]}{\prod[\text{substrates}]} || Reaction quotient
= ΔG_{tot} = \sum_{i=1}^{5}ΔG_i+2\sum_{i=6}^{10}ΔG_i || Steps after the split count twice
@ minakami1965 beutler1984 newsholme1973 park2016
? The free energy of each step of glycolysis at chosen concentrations.
+ Shows the difference between standard and real conditions.
+ Points to the steps that can control the flow.
- Small errors in a concentration can turn the sign near balance.
- The other concentrations stay fixed when one is changed.
#glycolytic-oscillations
Yeast cells that run out of oxygen show waves in NADH that repeat about once a minute. Phosphofructokinase, which is activated by the products of its own reaction, can cause them. Sel'kov reduced the pathway to two variables. For moderate supply the balance point is unstable and the system settles on a closed loop. For very low or high supply it comes to rest.
= \frac{dx}{dt} = -x+ay+x^2y || ADP
= \frac{dy}{dt} = b-ay-x^2y || Fructose 6-phosphate
= b^2 = \frac{1}{2}(1-2a±\sqrt{1-8a}) || Limits of the rhythm
@ selkov1968 ghosh1964 higgins1964 dano1999 goldbeter1972
? The course of two compounds of glycolysis and whether they oscillate.
+ The border between rest and rhythm is known exactly.
+ Shows how activation by a product creates a rhythm.
- Scaled units, so no direct comparison with measured times.
- Exchange between cells, which keeps them in step, is not included.
#citric-acid-cycle
Krebs found that a small amount of a dicarboxylic acid speeds the burning of much more fuel, because it is made again in each turn. Two carbons enter as acetyl and two leave as CO₂, but not the same two. The carbons that leave in the first turn come from oxaloacetate. Succinate looks the same from both ends, so the label is spread over two positions before the next turn.
= \text{acetyl-CoA}+3\text{NAD}^++\text{FAD}+\text{GDP}+\text{P}_i → 2\text{CO}_2+3\text{NADH}+\text{FADH}_2+\text{GTP}+\text{CoA} || Overall result, water and protons left out
= m_n = \frac{1}{2}m_{n-1}\quad (n≥3) || Methyl label left after turn n
@ krebs1937 ogston1948 potter1950 krebs1970
? The fate of each carbon of acetyl-CoA over several turns.
+ Follows every carbon position exactly.
+ Shows why the first turn releases no label.
- Side paths are represented only by one replacement share.
- Turns are treated as separate steps, although real pools mix continuously.
#atp-yield
Fuel is burned in steps that load NADH and FADH₂. The respiratory chain turns each NADH into about 2.5 ATP and each FADH₂ into about 1.5, according to the number of protons pumped. The cytosolic NADH of glycolysis must be passed through a shuttle, which costs a little. Fat gives more than twice as much ATP per gram as sugar but a little less per oxygen.
= Y = 2.5n_{\text{NADH}}+1.5n_{\text{FADH}_2}+n_{direct} || ATP per molecule
= η = \frac{YΔG_{\text{ATP}}}{ΔG_{ox}} || Share of energy kept
@ hinkle2005 mitchell1961 brand2005 rich2003
? The ATP gained from five foods with chosen yields per carrier.
+ Every contribution is listed separately.
+ Compares foods per gram and per oxygen as well as per molecule.
- Leaks and transport costs lower the real yield.
- Yields per carrier differ between organisms.
#metabolic-control
Kacser and Burns replaced the idea of one bottleneck by a number for each enzyme: the relative change in flow divided by the relative change in enzyme. In a chain these numbers add up to one. An enzyme that holds a tenth of the control can be doubled with little effect. This explains why losing one copy of a gene seldom does harm and why raising a single enzyme seldom improves production.
= C_i = \frac{∂ ln J}{∂ ln e_i} || Flux control coefficient
= \sum_iC_i = 1 || Summation theorem
= J = \frac{S\prod_iK_i-P}{\sum_iw_i/e_i},\quad w_i = \prod_{j≥i}K_j || Flow through the chain used here
@ kacser1973 heinrich1974 fell1992 kacser1981
? The share of control held by each enzyme of a four-step pathway.
+ Exact for the chosen rate law.
+ Shows the gain from raising any single enzyme.
- Saturation and feedback are not included.
- Branches need further rules.
#feedback-inhibition
Umbarger and others found that the end product of a pathway often inhibits its first enzyme. Production then adjusts to demand and the concentration of the product stays nearly constant. A very steep response combined with the delay of the steps in between leads to swings. For three equal steps the pathway is steady as long as the strength of the feedback is below eight.
= v_1 = \frac{V}{1+(x_3/K)^h} || First enzyme with its brake
= g = h\frac{(x_3/K)^h}{1+(x_3/K)^h} || Strength of the feedback
= g<\frac{(k_1+k_2+k_3)(k_1k_2+k_1k_3+k_2k_3)}{k_1k_2k_3}-1 || Condition for a steady state
@ umbarger1956 yates1956 tyson1978 hofmeyr2000 goodwin1965
? The response of a pathway to a sudden change in demand.
+ Shows control by demand and its limit in one run.
+ The border of stability is calculated exactly.
- The inner steps follow the simplest rate law.
- The first enzyme responds at once, without delay from gene control.
#isotope-labelling-flux
Schoenheimer showed with heavy isotopes that the body constantly renews itself although nothing seems to change. In a steady state the speed at which label appears depends on flow divided by pool size. The final level depends on how much of the supply is labelled. Measuring both, together with the pool, gives the flow. Pools further down follow with a delay that must be included.
= \frac{dL_A}{dt} = \frac{J}{A}(x-L_A) || Label in the first pool
= \frac{dL_B}{dt} = \frac{J}{B}(L_A-L_B) || Label in the next pool
= τ = \frac{\text{pool}}{\text{flow}} || Mean time in a pool
@ schoenheimer1938 yuan2008 sauer2006 buescher2015
? The rise of label in two pools and the flow it reveals.
+ Exact solution for two pools in a row.
+ Shows the error made by ignoring the first pool.
- Pools in different parts of the cell are not separated.
- Flow backwards through reversible steps is left out.
#overflow-metabolism
Warburg saw that tumours turn sugar into lactate even with oxygen. Fast-growing bacteria excrete acetate and yeast makes alcohol. One explanation is the cost of protein. Respiration needs large machines, so it makes less ATP per gram of protein than fermentation, although more per sugar. At low growth there is room for respiration. Above a threshold the cell must exchange respiration for fermentation to free protein for growth.
= φ_r+φ_f+bλ ≤ φ_0 || Protein that can be shared out
= ε_rφ_r+ε_fφ_f = σλ || ATP needed for growth
= λ_c = \frac{φ_0ε_r}{σ+bε_r} || Growth rate where waste begins
@ warburg1956 basan2015 molenaar2009 vanderheiden2009 crabtree1929
? The growth rate at which cells begin to waste sugar and by how much.
+ A sharp threshold follows from two balances.
+ All costs can be changed.
- Constants are rounded and suit one bacterium.
- Other explanations, such as limits of the membrane or of redox balance, are not tested.
#flux-balance
In a steady state each compound is made as fast as it is used, which gives one linear equation per compound. Limits on uptake cut out a region of possible flows. The fastest growth lies at a corner of this region and is found by linear programming. The method needs no rate constants and works for whole genomes. Removing a reaction shows whether the cell can go round it.
= \mathbf{S}\mathbf{v} = 0 || Nothing piles up
= max c^{\text{T}}\mathbf{v}\quad 0≤v_i≤u_i || Best growth within the limits
= 2.5·\text{NADH}+1.5·\text{FADH}_2 → \frac{14}{3} \text{ATP per O}_2 || Yield of respiration for sugar
@ orth2010 varma1994 edwards2001 ibarra2002
? The best growth and the waste products of a small network.
+ Finds the true optimum by checking every corner.
+ Reactions can be removed one at a time.
- Six fluxes only.
- Regulation and kinetics are left out.
`);

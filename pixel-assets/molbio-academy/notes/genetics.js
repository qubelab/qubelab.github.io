/* Theory, equations and reference keys: inheritance, variation and evolution. */
QSeq.notes(String.raw`
#mendel-crosses
Two copies of each gene separate into the gametes, and the combinations of a cross give fixed ratios. Whether a real count agrees is a question of statistics: the chi-squared test compares the counts with the expectation, and every class needs about five offspring before the test can be trusted. Alleles that are lethal when doubled remove a class and change a ratio of three to one into two to one.
= χ^2 = \sum_i \frac{(O_i-E_i)^2}{E_i} || Test of a ratio
= P(\text{A present}) = \frac{3}{4} || One gene with complete dominance
= 9 : 3 : 3 : 1 || Two independent genes
@ mendel fisher1936 bateson correns
? Whether a counted set of offspring agrees with a proposed ratio.
+ Shows how many offspring a test really needs.
+ Includes lethal alleles and incomplete dominance.
- Only one or two genes at a time.
- Differences in survival between classes are not modelled.
#linkage-mapping
Genes on the same chromosome are inherited together unless a crossover separates them. Counting the rare recombinants gives a distance, and the three-point cross also shows interference, because one crossover makes a second one nearby less likely. Measured recombination always falls short of the real distance, which the corrections of Haldane and Kosambi undo.
= \text{distance (cM)} = 100×\frac{\text{recombinants}}{\text{total}} || Map distance for short intervals
= c = \frac{\text{double recombinants observed}}{\text{expected}},\quad I = 1-c || Interference
= d = -50\,\text{ln}(1-2r) || Correction of Haldane
@ sturtevant haldanemap kosambi mullersturt
? The order of three genes and the distances between them, from one cross.
+ Measures interference as well as distance.
+ Shows why distances stop adding up beyond about twenty map units.
- Recombination is assumed uniform along the chromosome.
- Only one chromosome is followed.
#hardy-weinberg
In a large population with random mating and no selection, the genotype frequencies follow from the allele frequencies after a single generation and then stay. Any clear deviation points to selection, drift, mating preferences or hidden structure. For a rare recessive allele nearly every copy sits in a healthy carrier, which is why such alleles disappear so slowly.
= p^2+2pq+q^2 = 1 || The rule
= \text{carriers per affected} = \frac{2pq}{q^2} ≈ \frac{2}{q} || Why rare alleles persist
= f_{\text{Aa}} = 2pq(1-F) || With inbreeding coefficient F
@ hardy weinberg wrightf crowkimura
? Whether the genotypes in a sample follow the rule, and what a deviation means.
+ Gives the carrier frequency of a rare illness straight away.
+ Inbreeding can be switched on to see its effect on heterozygotes.
- One gene with two alleles only.
- Sampling is the only source of deviation unless F is set.
#genetic-drift
In a finite population allele frequencies wander at random and sooner or later one allele is fixed. The variation lost per generation is one over twice the population size, and a new allele without any advantage has exactly the chance of its own frequency to take over, which for a single copy is one in two N.
= \text{var}(Δp) = \frac{p(1-p)}{2N} || Change per generation
= H_t = H_0(1-\frac{1}{2N})^t || Loss of heterozygosity
= P(\text{fixation}) = p || Chance for a neutral allele
@ wrightdrift fisherbook kimurabook buri
? How allele frequencies wander and how much variation a population keeps.
+ Shows fixation and loss as the only possible ends.
+ The loss of heterozygosity follows the predicted curve.
- Non-overlapping generations and a constant size.
- Selection and population structure are not included unless added.
#selection-dynamics
How fast an allele spreads depends on dominance. A rare dominant advantage spreads at once, a rare recessive one almost not at all, because rare alleles sit nearly always in heterozygotes. When the heterozygote is the fittest, both alleles are kept at a stable balance, which is why some harmful alleles stay common where they protect against a disease.
= Δp = \frac{p(1-p)[p(w_{AA}-w_{Aa})+(1-p)(w_{Aa}-w_{aa})]}{\bar w} || Change per generation
= p^* = \frac{h}{2h-1} || Frequency of A at the balance with overdominance, h > 1
= P(\text{fixation}) ≈ 2s \text{ for } s ≪ 1 || Chance for one advantageous copy
@ haldaneselection fisherbook kimurafix allison
? How quickly an allele spreads, and whether chance or selection decides.
+ Compares dominant, recessive and overdominant cases on one plot.
+ Drift can be switched on to see when selection loses.
- One gene without linkage to others.
- Fitness is constant, not frequency dependent.
#mutation-selection
New harmful mutations appear in every generation and selection removes them. The two meet at a level that depends only on the mutation rate and the damage: the ratio for a dominant allele, its square root for a recessive one. That is why recessive alleles are far more common than the illnesses they cause, and why even a slight damage in carriers lowers the level strongly.
= q^* = \sqrt{\frac{u}{s}} || Balance for a recessive allele
= q^* = \frac{u}{hs} || With damage in carriers
= \text{load} = 1-\bar w ≈ 2u || Cost to the population when carriers are harmed; only u for a fully recessive allele
@ haldaneload mullerload crowload lynchmut
? The frequency at which a harmful allele settles, and how many carriers that means.
+ Shows the large difference between dominant and recessive alleles.
+ Compares the balance with the level at which drift takes over.
- One gene, constant mutation rate and constant damage.
- Compensating mutations elsewhere are not treated.
#quantitative-traits
Many genes with small effects give a smooth distribution. The share of its spread that is passed on, the heritability, decides how far selection moves the trait in one generation: the answer is the heritability times the difference between the selected parents and the whole population. Heritability belongs to a population in its environment and says nothing about differences between populations.
= V_P = V_G+V_E || Spread of the trait
= h^2 = \frac{V_G}{V_P} || Heritability
= R = h^2S || The breeders’ equation
@ falconer fisher1918 lush visscher
? How far selection moves a trait in the next generation.
+ Builds the normal distribution from many small effects.
+ The measured genetic variance can be checked against the formula.
- Only additive effects; dominance and interaction are left out.
- The environment is independent of the genes.
#inbreeding
Children of relatives carry more pairs of identical copies, measured by the inbreeding coefficient. That raises the risk of rare recessive illnesses, and the rarer the allele the larger the effect, because the extra risk grows with F times q while the usual risk grows with q squared. Every person carries a few harmful recessive alleles, which is the hidden load behind the effect.
= F = \sum (\frac{1}{2})^{n} || Coefficient from a pedigree
= F_{t+2} = \frac{1}{4}(1+2F_{t+1}+F_t) || Repeated pairing of brother and sister
= P = q^2+Fq(1-q) || Risk for an inbred child
= \text{load} = 1-e^{-BF} || Effect of the hidden harmful alleles, with B the number in one set of chromosomes, half of what a person carries
@ wrightf mortonload bittles charlesworth
? The risk for a child of related parents compared with the general population.
+ Shows that rare alleles are affected most.
+ Repeated pairing over generations can be followed.
- One gene at a time for the risk calculation.
- The load estimate uses one average number of harmful alleles.
#coalescent-diversity
Looking backwards, two copies of a gene meet in a common ancestor after about two N generations, so a sample carries variation much older than the population itself. The expected number of differences is four N times the mutation rate, and a bottleneck removes variation because the lines of a small population meet quickly. A bottleneck much shorter than twice its own size in generations does little.
= θ = 4Nu || Expected differences between two copies
= S = θ\sum_{i=1}^{n-1}\frac{1}{i} || Variable positions in a sample
= \frac{π}{π_0} = e^{-t/2N_b}+\frac{N_b}{N}(1-e^{-t/2N_b}) || Variation left after t generations at the size N_b
@ kingman watterson tajima hudson
? How much variation a population holds and how far back its sample coalesces.
+ Gives the frequency spectrum, not only a single number.
+ Shows how strongly a bottleneck lowers the effective size.
- Neutral evolution with no selection or recombination.
- The spectrum and the variable positions are given for a constant size.
#association-study
Comparing many people at many positions finds alleles that occur more often in the ill than in the healthy. Because about a million independent positions are tested, the threshold is five in a hundred million. Common alleles with small effects need tens of thousands of people, and neighbouring positions inherited together turn one cause into a whole peak of signals.
= \text{OR} = \frac{f_{\text{case}}(1-f_{\text{ctrl}})}{f_{\text{ctrl}}(1-f_{\text{case}})} || Odds ratio
= \text{se}(\text{ln OR}) = \sqrt{\frac{1}{2n_1f_1(1-f_1)}+\frac{1}{2n_2f_2(1-f_2)}} || Uncertainty
= α = 5×10^{-8} || Threshold used in the field
= h^2 = \frac{v}{v+π^2/3}, \quad v = 2f(1-f)(\text{ln OR})^2 || Share of the liability explained by one position
@ riskmerikangas wtccc visschergwas pritchard
? How many people a study needs to find an allele of a given effect.
+ Explains where the famous threshold comes from.
+ Shows the strong dependence on how common the allele is.
- Population structure, a major problem in practice, is not modelled.
- One position at a time, with linkage only counted as extra signals.
#resistance-evolution
A treated population is a selection experiment. Whether resistance appears depends on how many cells there are and how often the right mutation happens: it is likely as soon as the number of cells reaches the inverse of the mutation rate. Two drugs need two mutations in the same cell, which squares a small probability, and missed doses give the slower resistant cells the time they need.
= P(\text{resistance present}) = 1-e^{-Nu^m} || With m drugs
= N^* = \frac{1}{u^m} || Cells needed before it is likely
= μ_R = μ(1-c) || Growth with the cost of resistance
@ luriadelbruck bigger lipsitch maclean
? Whether resistance appears during a treatment and when it takes over.
+ Shows clearly why combinations of drugs work.
+ Missed doses can be entered and their effect seen.
- Growth and killing are treated as simple rates.
- Only one resistance mutation per drug is considered.
`);

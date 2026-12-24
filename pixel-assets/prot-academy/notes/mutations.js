/* Theory, equations and reference keys: mutations and stability. */
QSeq.notes(String.raw`
#cavity-mutations
Replacing a large buried residue with a small one does two things: it removes the contacts the side chain made and it leaves a hole. Matthews and co-workers measured both in T4 lysozyme with a series of large-to-small substitutions and found a straight line of destabilisation against the volume removed, with a slope of twenty-four to thirty-three calories per mole per cubic ångström on top of a constant term for the lost hydrophobic burial. Structures of the mutants showed the protein relaxing only partly into the hole, which is why the cost is not recovered. The same arithmetic explains why leucine to alanine in a core costs three to five kilocalories per mole almost wherever it is tried.
= ΔΔG = γΔA_{np} + c_{\text{cav}}ΔV || Cost of the lost contacts and of the hole
= ΔV = (V_1-V_2)(1-r) || Volume lost after relaxation
= f_{\text{folded}} = \frac{1}{1+exp(-ΔG/RT)} || What is left folded
@ erikson1992 matthews1995 kellis1988 xu1998 loladze2002
? The destabilisation caused by cutting a buried side chain back, split between lost contacts and the cavity left behind.
+ The two contributions are separate, which is how the experiments analysed them.
+ Partial relaxation of the structure is a parameter.
- Uses mean residue volumes rather than the geometry of a particular site.
- Assumes the mutation does not change the fold.
#double-mutant-cycles
Make two mutations separately and then together. If their effects add, the residues were not interacting; if they do not add, the difference is the interaction energy between them. The method needs no structure and no force field, and whatever the mutations do to the rest of the protein cancels in the cycle, which is why it is the gold standard for measuring a single contact. It was used to map the barnase and barstar interface residue by residue, and to show that surface ion pairs are worth a quarter to half a kilocalorie per mole rather than the several that their geometry suggests.
= ΔΔG_{int} = ΔΔG_1 + ΔΔG_2 - ΔΔG_{1,2} || Coupling energy from the cycle
= \frac{K_{WT}K_{1,2}}{K_1K_2} = exp(\frac{ΔΔG_{int}}{RT}) || The same relation as a ratio of constants
= σ_{int} = \sqrt{\sum_i σ_i^2} || Error propagated around the cycle
@ carter1984 horovitz1990 schreiberfersht1995 horovitz1996 istomin2008
? The interaction energy between two residues, measured without reference to a structure.
+ Propagates the experimental error, which decides whether a coupling is real.
+ Shows the whole cycle rather than only its result.
- Assumes the mutations do not perturb the structure elsewhere.
- Couplings below about a quarter of a kilocalorie per mole are not measurable in practice.
#alanine-scanning
Cut every side chain in an interface back to alanine and most of them cost nothing at all. Clackson and Wells scanned the growth hormone receptor interface and found that two residues of some thirty in contact carried most of the binding energy. Hot spots are enriched in tryptophan, arginine and tyrosine, and they sit near the centre of the interface, ringed by residues that contribute little themselves but keep water out. The pattern is what makes small molecules able to block some protein interfaces and not others: a concentrated hot spot can be mimicked, a spread-out interface cannot.
= ΔΔG_{bind} = RT ln\frac{K_d^{mut}}{K_d^{WT}} || Loss of binding from one mutation
= ΔG_{bind} = RT ln K_d || Binding free energy
= \text{hot spot if } ΔΔG > 1\,\text{kcal/mol} || The usual definition
@ clacksonwells1995 bogan1998 moreira2007 wells1991 keskin2005
? Which residues of an interface carry the binding energy, and how concentrated that energy is.
+ Reports the share held by the hot spots, which is the quantity that matters for drug design.
+ Scatter is simulated, so the threshold is applied to noisy data as in a real scan.
- Alanine scanning underestimates glycine and proline positions.
- Additivity across the interface is assumed.
#additivity-and-epistasis
Most pairs of mutations add their effects, which is what makes protein engineering possible: a dozen improvements found separately can be combined in one construct. Additivity holds because most mutations are far apart and share no contacts. It fails in three ways: when the residues touch, when both act through the same bond or the same part of the structure, and when the protein has already been destabilised so far that the next mutation has nothing left to take. That last kind sets the limit on how far a protein can be evolved in a single round, and it is why directed evolution proceeds in small steps with selection between them.
= ΔΔG_{total} = \sum_i ΔΔG_i + \sum_{i<j} ΔΔG_{ij} || Effects plus couplings
= ε_{ij} = ΔΔG_{ij} || Definition of pairwise epistasis
= ΔG = ΔG_0 + ΔΔG_{total} || Stability of the combined mutant
@ wells1990 starr2016 olson2014 sarkisyan2016 bloom2006
? How the stability of a multiple mutant compares with the sum of its single mutations.
+ Pairwise couplings are simulated explicitly rather than lumped into noise.
+ A threshold for function is tracked alongside the stability.
- Only pairwise terms are included, and higher-order epistasis is real.
- Couplings are drawn at random rather than taken from a structure.
#thermostability-design
Raising a melting temperature costs about a tenth to a fifth of a kilocalorie per mole per degree for a typical small protein, so twenty degrees needs two to four kilocalories per mole: a handful of good mutations. There are only a few reliable ways to find them. Consensus design takes the commonest residue at each position in a family and usually gains ten to twenty degrees for a dozen changes without needing a structure. Rigidifying loops with proline and glycine, building ion-pair networks, and adding disulfides all work, and all risk the active site, because the margin being spent is the same margin function uses.
= ΔT_m ≈ \frac{ΔΔG}{ΔS_m} || Rise in melting temperature from added stability
= ΔΔG_{\text{needed}} = -ΔG(T_{\text{target}}) || Stability needed at the target temperature
= N_{\text{tried}} = \frac{N_{\text{needed}}}{p_{\text{success}}} || How many mutations must be made
@ steipe1994 lehmann2000 eijsink2004 vanderburg1998 wijma2014
? How much stability, and how many mutations, a given rise in melting temperature will take.
+ Uses the full stability curve rather than a linear approximation.
+ Different strategies are given their own typical yields.
- Yields per mutation are averages from the literature, not predictions.
- The risk to activity is reported as a category rather than calculated.
#ddg-distribution
Mutate every residue of a protein to every alternative and the distribution of effects is always the same shape: a peak near half a kilocalorie per mole of destabilisation, a long tail reaching four or five, and under five per cent that stabilise. Buried positions carry nearly all of the tail, and exposed positions are nearly neutral. Since a protein sits only five to fifteen kilocalories per mole above the folding threshold, it can absorb most single mutations and rather few doubles at buried sites, and that arithmetic is the quantitative version of why proteins are robust to mutation but not very robust.
= P(ΔΔG) \text{ skewed towards destabilisation} || Shape of the distribution
= f_{\text{dead}} = P(ΔΔG > ΔG_0 - ΔG_{\text{thresh}}) || Fraction that would unfold the protein
= ⟨ΔΔG⟩_{\text{buried}} > ⟨ΔΔG⟩_{\text{exposed}} || Burial sets the mean
@ tokuriki2007 nisthal2019 pucci2018 serohijos2014 bloom2005
? The distribution of stability effects over every possible point mutation of a protein.
+ Buried and exposed positions are drawn from different distributions, as surveys find.
+ Counts how many mutations would take the protein below the folding threshold.
- The distributions are statistical rather than structure-based.
- Mutations to proline and glycine are not treated separately.
#stability-function-tradeoff
Active sites are made of strained geometry, buried charges and residues held in awkward rotamers, which is exactly what a stable fold avoids. Taking an active site apart therefore almost always makes a protein more stable and useless: barnase, T4 lysozyme and triosephosphate isomerase all gain one to four kilocalories per mole when their catalytic residues are replaced. The trade-off explains why enzymes are marginally stable: evolution has spent the available margin on catalysis rather than on the fold, and a thermostabilising mutation near the active site usually costs activity for the same reason in reverse.
= ΔG_{\text{enzyme}} = ΔG_{\text{fold}} - \sum_i c_i || Stability after paying for the site
= k_{cat}(n) = k_{cat}^0 r^{\,n} || Activity after removing n residues
= \text{margin} = ΔG - ΔG_{\text{thresh}} || What is left over
@ shoichet1995 beadle2002 tokuriki2008 wang2002 schreiber1994
? How much stability an active site costs and what happens to activity when it is dismantled.
+ Stability and activity are tracked together as residues are removed.
+ The folding threshold makes the margin explicit.
- Each catalytic residue is given the same cost and the same effect on activity.
- Multiplicative loss of activity is an assumption.
#mutation-and-aggregation
Aggregation needs molecules that are unfolded or partly unfolded, and the population of those depends exponentially on stability. Two kilocalories per mole lowers the stability enough to raise the unfolded population some thirtyfold, and because nucleation is at least second order in that population the rate can go up a thousandfold. That is the mechanism behind a long list of disease mutations in transthyretin, lysozyme and superoxide dismutase, whose only measurable biophysical effect is lower stability. The cell fights back with chaperones, which mop up a fixed capacity of unfolded protein, so there is a threshold rather than a gradual onset.
= f_U = \frac{1}{1+exp(ΔG/RT)} || Unfolded population
= \frac{dA}{dt} = k[\text{U}]^2 || Second-order nucleation
= [\text{U}]_{\text{free}} = max(0, c f_U - C_{\text{chap}}) || What the chaperones leave behind
@ chiti2003 dobson2003 hurshman2004 tartaglia2008 bucciantini2002
? How much faster a destabilised protein aggregates, and when the chaperone capacity is overwhelmed.
+ Makes the exponential amplification from stability to rate explicit.
+ Includes a chaperone capacity, so the threshold behaviour appears.
- Nucleation is treated as a simple second-order step.
- Sequence-specific aggregation propensity enters only as one parameter.
#stability-and-abundance
A cell degrades what it cannot fold, so the steady-state amount of a mutant protein is set by the competition between folding and the quality-control machinery. Because the unfolded fraction depends exponentially on stability, a mutation of two or three kilocalories per mole can cut the amount of protein severalfold without changing anything about its activity. Many loss-of-function disease alleles work exactly this way: the protein is made normally and then cleared, which is why a chemical chaperone can rescue them, and why the rescue shows up as more protein rather than better protein.
= k_{\text{deg}} = (1-f_U)k_N + f_U k_U || Effective degradation rate
= [\text{P}]_{ss} = \frac{s}{k_{\text{deg}}} || Steady-state abundance
= t_{1/2} = \frac{ln 2}{k_{\text{deg}}} || Half-life in the cell
@ gsponer2012 yue2005 chen2012 sahni2015 drummond2008
? How much of a destabilised protein survives in a cell, and how its half-life changes.
+ Couples a thermodynamic unfolded fraction to a kinetic degradation model.
+ Reports abundance and half-life, which are what cell experiments measure.
- Quality control is reduced to two first-order rates.
- Chaperone buffering and aggregation are not included here.
#backbone-substitutions
Two residues act on the chain itself rather than through their side chains. Glycine has no side chain and so gives the unfolded state extra backbone freedom, which has to be paid back on folding: replacing a glycine with alanine where the backbone angles allow it gains a few tenths of a kilocalorie per mole. Proline is the opposite, with its ring already restricting the chain, so putting one at the end of a loop where it fits gains the same amount. Matthews stabilised T4 lysozyme both ways. The gains are entropic and so grow with temperature, which is part of why thermophilic proteins are rich in proline at loop ends.
= ΔΔG = TΔS_{\text{bb}} || Entropic gain from restricting the backbone
= ΔS_{\text{bb}} ≈ 4\,\text{cal mol}^{-1}\text{K}^{-1} || Backbone entropy of a glycine
= ΔΔG_{\text{total}} = nΔΔG_{\text{site}} || Several sites together
@ matthews1987 nicholson1992 watanabe1994 dantas2007 trevino2007
? The stability gained or lost by changing a residue that acts on the backbone rather than through contacts.
+ The gain is computed as an entropy and so changes with temperature.
+ Penalises sites in turns, where the substitution usually fails.
- Whether the backbone angles allow the substitution is reduced to one switch.
- Strain introduced by proline is a single parameter.
`);

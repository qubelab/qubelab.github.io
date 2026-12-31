/* Theory, equations and reference keys: conservation, variants and scanning. */
QSeq.notes(String.raw`
#substitution-matrices
A substitution matrix is a table of log-odds: how often one residue replaces another in related proteins, compared with how often chance would put them in the same column. BLOSUM62 was built by counting substitutions within blocks of aligned families, with no chemistry assumed. That the resulting rows come out ordered by size, charge and water-hating is therefore a result rather than an input, and it is among the strongest evidence that the physical properties of side chains are what selection actually sees. The scores are in half bits, so a score of two means a substitution is twice as likely as chance.
= s_{ij} = \frac{1}{λ}log\frac{p_{ij}}{q_iq_j} || A log-odds substitution score
= \text{odds} = 2^{\,s/2} || BLOSUM scores are in half bits
= S = \sum_k s_{a_k b_k} || Score of an alignment
@ henikoff1992 dayhoff1978 altschul1991 eddy2004 yu2005
? What a substitution matrix says about the acceptability of one residue in place of another.
+ Uses the published BLOSUM62 values and shows the whole matrix.
+ Correlates a row against hydrophobicity, which is where the chemistry appears.
- One matrix cannot be right for all evolutionary distances.
- Position-specific constraints are invisible to a general matrix.
#conservation-score
Line up a family of sequences and the positions that never change are the ones that matter. The natural measure is information content: zero bits where a position is free and four point three where it is fixed, whatever residue it is fixed to. The measurement needs enough effective sequences, which is not the same as enough sequences: a family of a thousand near-identical members carries the information of a handful. Below about fifty effective sequences the sampling error swamps the signal, which is why conservation methods fail on small or very close families and why reweighting by similarity is standard practice.
= H = -\sum_i p_i log_2 p_i || Entropy of a column
= I = log_2 20 - H || Information content in bits
= σ_I ≈ \frac{2}{\sqrt{N_{\text{eff}}}} || Sampling error on a column
@ shannon1948 schneider1990 valdar2002 capra2007 ekeberg2013
? How strongly each position of an alignment is conserved, and whether there are enough sequences to tell.
+ Reports the sampling error alongside the scores.
+ Gaps reduce the effective number of sequences, as they do in practice.
- Sequences are treated as independent, with no phylogenetic correction.
- The alignment is simulated rather than real.
#deep-mutational-scan
Make every single mutant of a protein, put the library through one selection, and sequence what survives: the result is a map in which every position says what it will and will not accept. Buried positions reject anything polar, catalytic positions reject nearly everything, and the surface tolerates almost all of it. Such maps predict which human variants are pathogenic better than most algorithms, because they are measurements rather than models. Their limits are the library, which is never complete, and the read depth, which sets the noise on every single number in the map.
= f_{i,a} = \frac{ln(n^{\text{after}}_{i,a}/n^{\text{before}}_{i,a})}{ln(n^{\text{after}}_{wt}/n^{\text{before}}_{wt})} || Fitness of one variant from read counts
= σ ≈ \frac{1}{\sqrt{n_{\text{reads}}}} || Noise from counting statistics
= s_i = \frac{1}{19}\sum_a f_{i,a} || Sensitivity of a position
@ fowlerfields2014 araya2012 starita2015 romero2015 fowler2010
? The fitness effect of every point mutation of a protein, position by position and residue by residue.
+ Produces the full map as a heat map, as the experiments present it.
+ Library depth and read depth both appear, which is where the real errors come from.
- Fitness effects are simulated from a structural model, not measured.
- A single selection cannot separate stability from activity.
#variant-effect-prediction
Predicting what a variant does rests on a few signals that keep coming back: how conserved the position is, how buried the side chain is, how much stability the change costs, and how acceptable the substitution is in general. The signals are strongly correlated with one another, so adding more of them helps far less than it should: conservation alone gets most of the way and conservation with stability gets nearly all of it. The honest output is a probability with a prior in it rather than a verdict, because the same score means something different in a gene where most variants are benign.
= \text{score} = \sum_k w_k x_k || Weighted combination of signals
= LR = \frac{P(\text{score}|\text{path})}{P(\text{score}|\text{benign})} || Likelihood ratio
= P(\text{path}|\text{score}) = \frac{π LR}{π LR + (1-π)} || Posterior with a prior
@ adzhubei2010 nghenikoff2003 ioannidis2016 frazer2021 tavtigian2018
? The probability that a variant is damaging, given conservation, burial, stability and a prior.
+ Combines the signals through a likelihood ratio and an explicit prior.
+ Shows how much the answer moves with the prior, which is usually hidden.
- The weights are illustrative rather than trained.
- Treats the signals as independent when they are not.
#epistasis-maps
Measure double mutants as well as singles and the couplings between positions can be read directly, and most of them turn out to be contacts. The same signal is present in alignments: positions that coevolve are usually close in space, once indirect correlations are removed by a global model. That realisation, and the direct coupling analysis that made it work, is what put contact prediction into structure prediction and eventually into the deep networks that replaced it. The limits are statistical: the number of pairs grows as the square of the length, so the number of sequences or variants needed grows with it.
= ε_{ij} = ΔΔG_{ij} - ΔΔG_i - ΔΔG_j || Coupling between two positions
= \text{MI}_{ij} = \sum_{ab}p_{ij}(ab)log\frac{p_{ij}(ab)}{p_i(a)p_j(b)} || Mutual information of a pair
= \text{precision} = \frac{TP}{TP+FP} || Quality of the predicted contacts
@ morcos2011 marks2011 weigt2009 debruijn2013 hopf2017
? Which pairs of positions interact, and how well those couplings recover the real contacts.
+ Reports precision and recall against the contacts that were put in.
+ Shows the map as well as the summary statistics.
- Couplings are simulated from a contact graph rather than inferred from sequences.
- Indirect couplings, the main difficulty in real data, are not generated.
#fitness-landscape
Evolution takes one step at a time and each step must be an improvement, so when mutations interact some routes to a better protein are closed. Weinreich and co-workers made all thirty-two combinations of five mutations in a β-lactamase and found that only a few of the hundred and twenty possible orders were accessible, because most intermediates were worse than their parents. The number of local peaks decides whether a population can find the global optimum at all, and the supply of new mutations, the product of population size and mutation rate, decides how fast it can try.
= w(g) = \sum_i s_i g_i + \sum_{i<j} ε_{ij} g_i g_j || Fitness of a genotype
= \text{accessible if } w \text{ increases at every step} || Condition on a path
= θ = 2N_eμ || Supply of new mutations
@ weinreich2006 poelwijk2007 degraaf2014 kondrashov2002 wu2016
? Which mutational paths to a better protein are open, and how many peaks the landscape has.
+ Enumerates every genotype and every uphill path exactly.
+ Counts local peaks, which is what decides whether a population gets stuck.
- Only pairwise epistasis is modelled.
- Population dynamics are reduced to a mutation supply rate.
#constraint-and-depletion
Count the variants a large population actually carries and compare with the number expected if they were neutral. Genes that matter are missing variants, and the size of the shortfall measures the strength of selection. The method is simple and its weakness is power: a short gene has too few expected variants for any shortfall to reach significance, so it scores as unconstrained whatever its biology. That is why constraint scores come with confidence intervals, why they describe genes rather than variants, and why using one to classify a single variant is a mistake.
= E[\text{variants}] ≈ Lμ(4N_e ln(2n)+2ng) || Expected neutral count for L sites and n people, g generations after the population grew
= \frac{O}{E} ≈ (1-f) + f\frac{1-e^{-sg}}{sg} || Depletion from selection, when most variants are recent
= z = \frac{E-O}{\sqrt{E}} || Significance of the shortfall
@ lek2016 karczewski2020 samocha2014 cassa2017 fuller2019
? How many variants a gene is missing compared with neutral expectation, and whether the shortfall is significant.
+ Makes the dependence on gene length and sample size explicit, which is the method's main limitation.
+ Reports a z score rather than only a ratio.
- The neutral expectation uses one mutation rate for all sites.
- The history of the population is reduced to one sudden growth, a stated number of generations ago.
#classifier-performance
A variant predictor that calls ninety per cent of a test set correctly may be useless in the clinic, because the clinic sees mostly benign variants. At a prevalence of one in fifty, a classifier with ninety-four per cent sensitivity and sixty-eight per cent specificity gives more than sixteen false positives for every true one, however impressive its area under the curve. Test sets make this worse rather than better: many predictors were trained on the same databases they are evaluated against, so the published numbers are optimistic by an unknown amount.
= \text{PPV} = \frac{\text{sens}\,π}{\text{sens}\,π + (1-\text{spec})(1-π)} || Positive predictive value with a prior
= \text{AUC} = \int_0^1 \text{sens}\;d(1-\text{spec}) || Area under the curve
= \text{NPV} = \frac{\text{spec}(1-π)}{\text{spec}(1-π)+(1-\text{sens})π} || Negative predictive value
@ grimm2015 mahmood2017 pepe2003 fawcett2006 vihinen2012
? How well a variant classifier performs, and what its calls mean at a realistic prevalence.
+ Computes the predictive values at a clinical prevalence, not only on the test set.
+ Draws the curve from the simulated score distributions rather than assuming a shape.
- The two score distributions are Gaussian, which real ones are not.
- Circularity between training and test sets cannot be simulated away.
#recurrent-variants
Some positions are mutated in patient after patient, and telling a real hot spot from a position that simply mutates easily is a counting problem. The background is the difficulty: CpG dinucleotides mutate an order of magnitude faster than average, late-replicating regions collect more mutations, and long genes collect more of everything. Methods that use one average rate across a gene therefore produce false hot spots at exactly the positions where mutation is easy, and the fix is a background model that varies along the sequence rather than a stricter threshold.
= P(X ≥ k) = 1-\sum_{i<k}\frac{λ^i e^{-λ}}{i!} || Poisson tail for k hits
= λ_j = n r_j || Expected hits at position j
= p_{\text{adj}} = p L || Correction for testing every position
@ lawrence2013 chang2016 gonzalezperez2013 martincorena2017 tamborero2013
? Whether a position is mutated more often than its background rate explains.
+ Includes a context effect, so the commonest false positives are generated too.
+ Applies a multiple-testing correction, as the real analyses must.
- The background model has only two rate classes.
- Selection and mutability are the only processes included.
#codon-accessibility
A protein cannot reach every substitution in one step. One base change of one codon reaches only a handful of the nineteen alternatives, and which ones is decided by the genetic code. The code is arranged so that single changes usually give a chemically similar residue, especially at the third position, and transitions, which are commoner than transversions, are also the more conservative. Tryptophan and methionine have one codon each and so are the most isolated residues in the code, which is part of why they are rare and informative when they appear.
= \text{reachable}(a) = \{b : d_{\text{codon}}(a,b)=1\} || Residues one base change away
= κ = \frac{\text{transitions}}{\text{transversions}} || Transition bias
= ⟨s⟩_{\text{reach}} > ⟨s⟩_{\text{all}} || The code favours conservative neighbours
@ freeland1998 crick1968 knight1999 higgs2009 koonin2009
? Which amino acids a residue can reach by one base change, and how conservative those changes are.
+ Uses the real genetic code and a transition bias rather than a uniform model.
+ Compares the reachable set against all nineteen alternatives with a substitution matrix.
- Codon usage is represented by a simple composition bias.
- Multi-base changes and insertions are not considered.
`);

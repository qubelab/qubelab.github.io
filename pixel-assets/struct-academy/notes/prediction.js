/* Theory, equations and reference keys: prediction and validation. */
QSeq.notes(String.raw`
#contact-map
Which residues touch which is almost enough to determine a fold. Drawn as a square, the contacts of a helix lie in a thick band along the diagonal, while a sheet gives lines parallel to it for parallel strands and across it for antiparallel ones. What carries the fold is the long-range contacts, those between residues far apart in the sequence; contacts within a turn of a helix add nothing. Roughly one correct long-range contact per residue is enough to fold most small proteins, which is why contact prediction was for years the main route to structure from sequence.
= C_{ij} = 1 \text{ if } d_{ij} ≤ d_0 \text{ and } |i-j| ≥ 6 || Definition of a contact
= \text{precision} = \frac{\text{correct}}{\text{predicted}} \text{ over the top } L || How predictions are scored
= \text{about one long-range contact per residue folds a small protein} || Rule of thumb
@ havelwuthrich1985 vendruscolo1997 marks2011 kim2014
? The contact map of a fold and how many predicted contacts must be correct to recover it.
+ The map is computed from coordinates, so the patterns are genuine.
+ Separates long-range from local contacts, which is the distinction that matters.
- The backbones are schematic rather than real protein structures.
- Predictions are simulated by ranking true contacts first, not by a real predictor.
#coevolution-signal
If two residues touch, a change in one tends to be compensated by a change in the other, so pairs in contact appear correlated across a family of related sequences. Plain correlation also picks up chains of indirect effects, since if A touches B and B touches C then A and C look correlated too. Separating direct from indirect coupling was the step that made the idea work, and what it needs is depth: an effective number of sequences, counted after down-weighting near-identical ones, of a few tens per square root of the protein's length.
= N_{\text{eff}} = \sum_i \frac{1}{m_i} || Depth after down-weighting similar sequences
= N_f = \frac{N_{\text{eff}}}{\sqrt{L}} || Depth per residue
= P(\mathbf{σ}) ∝ e^{\sum_{i<j} J_{ij}(σ_i,σ_j)+\sum_i h_i(σ_i)} || Model behind direct coupling analysis
@ weigt2009 morcos2011 marks2011 ekeberg2013
? How precise contact prediction is for an alignment of a given depth and diversity.
+ Shows why plain correlation fails and coupling analysis works.
+ Depth, diversity and gaps all enter, as they do in practice.
- Precision against depth is a calibration from published benchmarks.
- No alignment is actually built or analysed.
#homology-model
A known structure of a relative can be used as a template, and how good the model is depends almost entirely on how similar the two sequences are. Chothia and Lesk measured that relation on pairs of known structures: the deviation over the conserved core grows roughly exponentially as identity falls, passing one ångström near fifty percent. Below about thirty percent the alignment itself becomes unreliable, and an error there shifts a whole stretch of chain by a residue or more. Loops and insertions, for which no template exists, are always the worst part of such a model.
= \text{r.m.s.d.} ≈ 0.4 e^{1.87(1-I)} || Deviation against fractional identity I
= \text{TM} > 0.5 \text{ means the same fold} || Length-independent criterion
= \text{alignment errors dominate below about 30 \% identity} || The twilight zone
@ chothialesk1986 sanderschneider1991 marti2000 baker2001
? The expected accuracy of a model built on a template of a given identity, and what it can be used for.
+ Uses the measured relation rather than a rule of thumb.
+ Distinguishes the core from loops and from side chains.
- Alignment quality is folded into one parameter.
- No model is actually built.
#prediction-confidence
Modern predictors report a confidence for every residue and an expected error for every pair of residues. Those numbers are calibrated against real errors well enough to be used as a guide: above ninety the backbone and most side chains can be trusted, between seventy and ninety the backbone is usually right, and below fifty the region is often genuinely disordered rather than wrongly predicted. The pair confidence is a separate matter; two well predicted domains can still be placed wrongly with respect to each other, so a low pair score means treating them as separate rigid bodies.
= \text{error} ≈ a e^{(100-\text{confidence})/b} || Calibration of confidence against error
= \text{confidence} > 90 \text{: side chains usually reliable} || Practical bands
= \text{pair error says whether two domains are placed correctly} || Why both scores are needed
@ jumper2021 tunyasuvunakool2021 akdel2022 terwilliger2024
? The error that a confidence score implies, and whether a model is good enough for a given task.
+ Ties the score to the task: molecular replacement, docking or active-site work.
+ Treats the pair confidence separately, which is often ignored.
- The calibration is a smooth curve fitted to published behaviour.
- Confidence for a whole model is reduced to one number per residue.
#ramachandran-validation
Ramachandran worked out from hard-sphere models which combinations of the two backbone angles are possible, and the plot named after him is still the sharpest check that a model makes sense, because it uses no experimental data at all. A well refined structure has about ninety-eight percent of its residues in the favoured regions and essentially no outliers. Glycine, having no side chain, may sit in the left-handed region freely, and proline is restricted, so a model whose outliers are all glycine is usually fine. Because the plot is now used as a restraint in refinement, it validates older structures more strongly than new ones.
= (φ,ψ) \text{ must avoid overlaps between non-bonded atoms} || Where the limits come from
= \text{favoured} ≥ 98\%,\quad \text{outliers} ≈ 0 || Modern target
= \text{glycine and proline have their own regions} || Exceptions
@ ramachandran1963 lovell2003 chen2010 readvalidation2011
? Where the residues of a model fall in the plot and how many are outliers.
+ The check needs no data, so it catches errors that fitting cannot.
+ Treats glycine separately, as any real validation does.
- Residues are drawn from the expected distribution rather than from a real model.
- Proline and the residue before it, which have their own regions, are not treated separately.
#clash-score
Adding hydrogen atoms and looking for overlaps is a check that no experimental data can fool. The clash score counts serious overlaps per thousand atoms, and a well refined structure keeps it below about ten, or below five at high resolution. Most real clashes involve hydrogens, so a model checked without them looks far better than it is, which is why validation adds them first. The score worsens at low resolution because the data cannot push atoms apart, which is exactly where restraints and checks matter most.
= \text{clash} \text{ when the overlap exceeds } 0.4\text{ Å} || Definition used by validation tools
= \text{score} = \frac{1000 × \text{clashes}}{\text{atoms}} || Clash score
= \text{target: below 10, and below 5 at high resolution} || Practical guide
@ word1999 chen2010 readvalidation2011 williams2018
? The clash score of a model, and how it depends on resolution, refinement and whether hydrogens are present.
+ Shows that leaving hydrogens out hides most clashes.
+ Puts the score in the context of deposited structures.
- The score is drawn from a calibration against resolution rather than counted in a model.
- Specific kinds of clash, such as those involving waters, are not broken out.
#model-to-map
A model is placed in a map by maximising the agreement between the model's calculated density and the map, which works well as long as the number of free parameters stays small. With enough freedom a model will fit any map, including its noise, so the same discipline as in crystallography applies: refine against one half map and test against the other, or hold back part of the data. The agreement is reported both as a correlation and as a correlation between model and map shell by shell, whose fall-off gives a resolution for the fit.
= \text{CC} = \frac{\sum(ρ_{\text{map}}-⟨ρ⟩)(ρ_{\text{model}}-⟨ρ⟩)}{\sqrt{\sum(ρ_{\text{map}}-⟨ρ⟩)^2 \sum(ρ_{\text{model}}-⟨ρ⟩)^2}} || Real-space correlation
= \text{CC}(q) \text{ between model and map, shell by shell} || Resolution of the fit
= \text{CC}_{\text{work}}-\text{CC}_{\text{free}} \text{ measures overfitting} || The honest check
@ afonine2018cryo brown2015 murshudov2016 falkner2013
? The agreement between model and map, and whether the fit is honest or has absorbed the noise.
+ Applies the same test for overfitting that crystallography uses.
+ Shows that free-atom refinement at low resolution is where the danger lies.
- Correlations come from a model of the error rather than from real maps.
- Local differences across a map are not shown.
#model-comparison
A single root mean square deviation between two structures can be ruined by one badly placed tail, because it averages the square of every displacement after a superposition that the tail itself distorts. Measures that count how many atoms fall within a series of cut-offs are far more robust, and the TM score divides by a length-dependent distance so that the same number means the same thing for a small domain and a large one: above about 0.5 the fold is the same. Local measures that compare distances between neighbours need no superposition at all and are now the standard way to score predicted models.
= \text{r.m.s.d.} = \sqrt{\frac{1}{N}\sum_i d_i^2} || After optimal superposition
= \text{TM} = \frac{1}{N}\sum_i \frac{1}{1+(d_i/d_0)^2},\quad d_0 = 1.24(N-15)^{1/3}-1.8 || Length-normalised score
= \text{lDDT: the share of neighbour distances preserved} || A local, superposition-free measure
@ zhangskolnick2004 zemla2003 mariani2013 kabsch1976
? Several ways of comparing two structures, and how differently they respond to one badly placed region.
+ All the measures are computed from the same pair of structures.
+ The local score is computed properly from preserved distances, not from displacements.
- Structures are generated by displacing a model backbone rather than taken from the databank.
- Side chains are not included in the comparison.
#side-chain-accuracy
Backbones are now predicted well; side chains are harder, and whether the first dihedral is right decides whether a model can say anything about chemistry. Buried side chains have few choices and are predicted correctly most of the time; those on the surface move, often have no single conformation, and a low score there may mean the question was ill-posed. Each further dihedral along the chain adds roughly another twenty percent chance of being wrong, so long side chains such as lysine and arginine are rarely right to the end.
= χ_1 \text{ correct within } 40° \text{ is the usual criterion} || How accuracy is counted
= \text{buried side chains are predicted far better than exposed ones} || Where the information is
= \text{each further } χ \text{ multiplies the chance of error} || Why long side chains fail
@ dunbrack1997 krivov2009 jumper2021 shapovalov2011
? The chance that each dihedral of a side chain is correct, for a given backbone accuracy and environment.
+ Separates buried from exposed residues, which behave quite differently.
+ Accounts for the length of the side chain.
- Accuracies are calibrated from published benchmarks rather than computed.
- No rotamer library is actually searched.
#complex-prediction
Predicting a pair of proteins is harder than predicting each alone, because the interface must be right as well as the two folds. Coevolution between the chains helps when the partners have evolved together, which is why permanent complexes are predicted much better than transient ones, and why antibodies and their antigens are the hardest case of all: they never evolved alongside each other, so no coevolution signal exists. Results are scored by an agreed combined measure, with values above about 0.23 counted as acceptable and above 0.49 as medium quality.
= \text{DockQ} \text{ combines interface deviation, ligand deviation and contact recall} || The agreed measure
= \text{acceptable} > 0.23,\quad \text{medium} > 0.49,\quad \text{high} > 0.80 || Quality bands
= \text{no coevolution between an antibody and its antigen} || Why that case is hardest
@ basu2016 evans2022 bryant2022 lensink2021
? The expected quality of a predicted complex and the chance that one of several models is acceptable.
+ Uses the agreed scoring bands rather than an invented scale.
+ Explains the antibody case, which is where prediction still fails.
- Scores are estimated from benchmark behaviour rather than computed from structures.
- Conformational change on binding is not treated.
`);

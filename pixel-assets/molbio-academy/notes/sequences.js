/* Theory, equations and reference keys: sequence comparison, counting and trees. */
QSeq.notes(String.raw`
#pairwise-alignment
Two sequences are compared by filling a table in which each cell holds the best score of the pieces up to that point. Following the best path back gives the alignment. The method of Needleman and Wunsch lines up the whole sequences, that of Smith and Waterman finds the best local piece by never letting the score fall below zero.
= S_{ij} = \text{max}(S_{i-1,j-1}+s(a_i,b_j),\ S_{i-1,j}-g,\ S_{i,j-1}-g) || Global alignment
= S_{ij} = \text{max}(0,\ S_{i-1,j-1}+s(a_i,b_j),\ S_{i-1,j}-g,\ S_{i,j-1}-g) || Local alignment
= g(k) = g_{\text{open}}+(k-1)g_{\text{extend}} || Cost of a gap
@ needlemanwunsch smithwaterman gotoh henikoff
? The best alignment of two sequences and its score.
+ Finds the best of all possible alignments, not a guess.
+ Global and local alignment can be compared on the same pair.
- The time grows with the product of the two lengths.
- Scores depend on the substitution matrix and the gap costs chosen.
#dotplot
Marking every position where two sequences agree over a short window shows their relationship at a glance. A diagonal line means a shared stretch, a broken line means insertions, a line at right angles means a reversed piece, and parallel lines mean repeats.
= D_{ij} = 1 \text{ if } \sum_{k} [a_{i+k} = b_{j+k}] ≥ t || Dot at position i, j
= P(\text{chance dot}) = \sum_{k≥t}\frac{w!}{k!(w-k)!}q^k(1-q)^{w-k} || Background from chance
@ gibbsmcintyre maizel sonnhammer krumsiek
? Where two sequences are similar, and what kind of rearrangement separates them.
+ Shows repeats and inversions that an alignment hides.
+ The window and threshold control the background directly.
- Only agreement is counted, with no substitution scores.
- Large plots are slow and hard to read.
#reading-frames
A piece of DNA can be read in six ways. A stretch between two stop codons that is much longer than chance suggests a gene, because in random sequence stops appear about every twenty codons. Long open frames are therefore the first sign of a coding region, and the base composition shifts that expectation.
= P(\text{stop}) = p_{\text{TAA}}+p_{\text{TAG}}+p_{\text{TGA}} || Chance per codon
= P(L ≥ ℓ) = (1-p)^{ℓ} || Chance of a long open frame
= \text{mean length} = \frac{1}{p} || Expected spacing of stops
@ fickett staden burgekarlin besemer
? The longest open reading frame in each of the six frames, and whether it is longer than chance allows.
+ Gives the length threshold from the base composition itself.
+ Finds a gene put into random sequence as a test.
- Short genes and those with introns are missed.
- Only stop codons are used, not any coding statistics.
#motif-search
A binding site is described by how often each base appears at each position. Scoring a sequence with the logarithm of those frequencies divided by the background gives a value that can be compared with a threshold. The information content of the description says how rare such a site is, and therefore how many false hits a genome will give.
= S = \sum_i \text{log}_2\frac{f_{i,b}}{p_b} || Score of a site
= I = \sum_i (2-H_i),\quad H_i = -\sum_b f_{ib}\text{log}_2f_{ib} || Information content
= \text{false hits} ≈ 2 L 2^{-S} || Expected hits by chance
@ schneider stormofields bergvonhippel bailey
? How many real and chance sites a scan finds, and where the threshold should sit.
+ Links the information content directly to the number of false hits.
+ Shows the trade-off between missed sites and false ones.
- Positions are treated as independent, which real sites are not.
- Chromatin and the state of the DNA are not considered.
#blast-statistics
The score of the best local match between unrelated sequences follows an extreme-value distribution, not a normal one. The expected number of matches with a score at least as high grows with the product of the two lengths, which is why the same alignment becomes less convincing as the database grows.
= E = K m n e^{-λS} || Expected number of matches
= S' = \frac{λS-\text{ln}K}{\text{ln}2} || Bit score
= P = 1-e^{-E} || Chance of at least one
@ karlinaltschul altschulblast altschulgapped pearson
? How surprising a match is, given the length of the query and the size of the database.
+ Makes clear why an E value depends on the size of the database.
+ Converts raw scores into bits, which are comparable between searches.
- The theory holds exactly only for alignments without gaps.
- Composition bias in real sequences inflates the scores.
#substitution-saturation
Over long times the same position changes more than once, so the differences counted fall short of the real number of changes. Correcting for this needs a model of how bases change; the simplest, due to Jukes and Cantor, assumes all changes are equally likely, while that of Kimura separates transitions from transversions.
= d = -\frac{3}{4}\text{ln}(1-\frac{4}{3}p) || Jukes–Cantor correction
= d = -\frac{1}{2}\text{ln}(1-2P-Q)-\frac{1}{4}\text{ln}(1-2Q) || Kimura two-parameter
= p_{\text{max}} = \frac{3}{4} || Saturation for four bases
@ jukescantor kimura2p felsensteinbook yangbook
? The real number of changes behind a counted difference between two sequences.
+ Shows that counting differences underestimates distance badly after saturation.
+ Compares two standard corrections on the same data.
- Rate variation between positions is not included.
- Beyond saturation no correction can recover the distance.
#phylogenetic-tree
Distances between sequences can be turned into a tree. Joining the closest pair again and again gives a tree quickly, and the neighbour-joining method corrects for lines that evolve at different speeds. Repeating the whole analysis on resampled positions gives the support for each branching.
= Q_{ij} = (n-2)d_{ij}-\sum_k d_{ik}-\sum_k d_{jk} || Criterion of neighbour joining
= d_{ij} = d_{iu}+d_{uj} || Additive distances
= \text{support} = \frac{\text{resamples with the branching}}{\text{resamples}} || Bootstrap value
@ saitounei studiermkeppler felsensteinboot fitchmargoliash
? The tree that fits a set of distances, and how strongly each branching is supported.
+ Recovers a known tree from simulated sequences, so the method can be checked.
+ Bootstrap support is computed, not assumed.
- Distance methods use less information than likelihood methods.
- Very unequal rates still mislead the reconstruction.
#molecular-clock
If changes accumulate at a steady rate, differences measure time. The rate differs enormously between positions: those that change the protein are held back by selection, while silent positions and pseudogenes change nearly as fast as mutations happen. Calibration against fossils or known splits turns distances into dates.
= d = 2μt || Divergence of two lines
= t = \frac{d}{2μ} || Date from a distance
= \text{var}(d) ≈ \frac{d}{L} || Uncertainty from the sequence length
@ zuckerkandl kimuraneutral lioli kumarclock
? The time since two lines separated, taken from how different their sequences are.
+ Shows how much of the uncertainty comes from the sequence length alone.
+ Makes the difference between position types visible.
- The clock is only approximate and differs between lines.
- Calibration points carry their own large uncertainty.
#rna-seq-counts
Counting reads per gene gives numbers whose scatter is larger than counting noise alone, because biological samples differ. The counts are therefore described by a negative binomial distribution, whose extra spread falls with the mean. Normalising for the size of each library is needed before any comparison.
= \text{var} = μ+αμ^2 || Mean and variance of the counts
= \text{CPM} = \frac{\text{counts}×10^6}{\text{library size}} || Normalisation
= \text{power} \text{ grows with } \sqrt{\text{depth}} \text{ until } α \text{ dominates} || Where more reads stop helping
@ mortazavi andersdeseq robinsonedger lovedeseq2
? How reliably a difference in expression between two groups can be seen.
+ Shows why more replicates help more than more reads.
+ Uses the distribution that real count data follow.
- Only one gene at a time; no sharing of information between genes.
- Mapping errors and genes with several transcripts are not treated.
#multiple-testing
Testing twenty thousand genes at a threshold of five percent gives a thousand false hits even when nothing is different. Controlling the chance of any false hit, as Bonferroni does, is very strict, while controlling the share of false hits among the hits, as Benjamini and Hochberg do, keeps much more power and is the usual choice.
= α_{\text{Bonferroni}} = \frac{α}{m} || One threshold for all tests
= p_{(i)} ≤ \frac{i}{m}α || Step-up rule of Benjamini and Hochberg
= \text{FDR} = \frac{\text{false hits}}{\text{all hits}} || What is controlled
@ bonferroni benjaminihochberg storey efronlarge
? How many of the hits in a large screen are expected to be false.
+ Compares the two corrections on the same simulated data.
+ Counts the false hits directly, since the truth is known here.
- Tests are simulated as independent, which genes are not.
- The share of truly changed genes must be assumed.
`);

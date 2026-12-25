/* Learning path; the format is described in core.js. Answers are checked by self-test.js against the experiments. */
QPath.add('genes',`
T From the Double Helix to a Population
L Beginner to intermediate
I Molecular biology with numbers: how long a genome is, how it is copied and read, how a gene is switched, how an experiment measures it, and how variants spread through a population. Twelve steps, each one an experiment you can run.
B School biology.
G Work out lengths, copy numbers and coverage instead of guessing them.
G Explain why identical cells differ, and what a mutation rate really measures.
G Read a growth curve, a PCR curve and an allele frequency.
@ molbio_dna#double-helix | A metre of DNA in a cell
W Two strands wind around each other every 10.5 base pairs. The numbers that follow are startling: the genome of a bacterium is a thousand times longer than the cell that holds it.
D Compare B-DNA with A-DNA, then put the human genome into a nucleus of 6 µm.
Q How does a bacterium fit 1.5 mm of DNA into a cell 1 µm across?
+ By supercoiling and folding it into a compact nucleoid; the DNA itself occupies only about one per cent of the volume.
- By breaking it into pieces.
- By stretching the cell.
- By keeping most of it outside the cell.
X Length and volume are different problems: the DNA is long, not bulky.
N Set the genome to 3200 million base pairs and the nucleus to 6 µm. What is the stretched length, in mm? || g:Length of the genome (million base pairs) := 3200; v:Diameter of the cell or nucleus (µm) := 6 || Stretched length of the genome (mm) || 1062.4 || 3
X {a} mm, about a metre of DNA, in a nucleus six micrometres across.
K The helix is thin and very long. Every problem of packing, copying and reading follows from that shape.
@ molbio_dna#semiconservative-replication | The most beautiful experiment in biology
W Grow bacteria in heavy nitrogen, move them to light nitrogen, and the density of their DNA after one and two generations rules out two of the three ways DNA could be copied.
D Switch between the three models and watch the bands after one and two generations.
Q After one generation all the DNA is half-heavy. Which model does that rule out?
+ The conservative model, which would give two separate bands at once.
- The semiconservative model.
- The dispersive model.
- None of them.
X The second generation then rules out the dispersive model, which would give one band of intermediate density.
N Run two generations in the light medium with the semiconservative model. What percentage of the DNA is light? || g:Generations in light medium := 2 || Light DNA (%) || 50 || 3
X {a} per cent light and the rest half-heavy, exactly as Meselson and Stahl found.
K Two bands, three models, one conclusion. The design matters more than the technique.
@ molbio_dna#fluctuation-test | Mutations before the test
W Luria and Delbrück asked whether resistance arises because of the selection or before it. The answer is in the variance between parallel cultures, not in the mean.
D Switch between mutations arising during growth and only on the plate, and compare the variance divided by the mean.
Q Why does the variance between cultures decide the question?
+ A mutation early in a culture gives a jackpot, so chance mutations give a variance far above the mean.
- Because the mean is hard to measure.
- Because the cultures differ in size.
- Because resistance is rare.
X If mutations arose only on the plate, the counts would be Poisson and the variance would equal the mean.
N Switch to mutations arising only on the plate. What is the variance divided by the mean? || h:Mutations arise := Only on the plate || Variance / mean || 0.97984 || 4
X {a}, near one as a Poisson distribution demands, against 304 when mutations happen during growth.
K A distribution can answer a question that a mean cannot. This experiment founded bacterial genetics.
@ molbio_expression#lac-operon | Two signals at one promoter
W The lactose operon is switched on only when lactose is present and glucose is not. A repressor and an activator meet at one promoter and compute an AND.
D Add inducer with and without glucose, and watch the expression.
Q What does glucose do to the lac operon?
+ It lowers cAMP, so the activator cannot help the promoter.
- It binds the repressor.
- It destroys the inducer.
- It makes the operon leaky.
X Catabolite repression is a second, independent input to the same promoter.
N Add 1000 µM of inducer with no glucose. What percentage of the maximum is expressed? || i:Inducer (µM) := 1000 || Expression (% of the maximum) || 28.822 || 4
X {a} per cent, against 0.3 per cent uninduced: a swing of more than a hundredfold from one small molecule.
K A promoter is a small logic gate. Its inputs are concentrations and its output is a rate.
@ molbio_expression#transcription-bursts | Why identical cells differ
W A gene switches on and off, and while it is on many messages are made at once. The result is that genetically identical cells hold very different numbers of them.
D Make the switching faster at the same mean and watch the spread collapse.
Q What does a Fano factor far above one tell you about a gene?
+ It is transcribed in bursts rather than steadily.
- It is transcribed at a high rate.
- Its messenger is very stable.
- The measurement is wrong.
X A steady, rare process gives a Poisson distribution with a Fano factor of one.
N Raise the switching-on rate to 0.5 per minute. What is the Fano factor in the simulation? || a:Switching on (1/min) := 0.5 || Variance / mean in the simulation || 1.9309 || 5
X {a}, close to the Poisson value of one. The gene is now on 83 per cent of the time, so the messages arrive almost steadily.
K Noise in a cell is structured, and its size says how a gene is controlled.
@ molbio_methods#pcr-amplification | Doubling until something runs out
W Each cycle should double the product, and for a while it does. The curve then levels off as reagents run short, which is why the threshold cycle, and not the end point, measures the starting amount.
D Lower the starting copies tenfold and watch the threshold cycle move by a fixed number of cycles.
Q Why does the threshold cycle, and not the final amount, measure the starting copies?
+ The final amount is set by the reagents, while the threshold is reached in a fixed number of doublings.
- Because the end point is too noisy.
- Because the enzyme degrades.
- Because the product is lost.
X Ten times fewer copies cost about 3.3 cycles at perfect efficiency.
N Lower the starting copies to 100. What is the threshold cycle? || n:Starting copies := 100 || Cycles until the threshold (Ct) || 31.643 || 4
X Ct = {a}, about 3.4 cycles later than with a thousand copies, which is the signature of a tenfold dilution.
K A tenfold change in template is a shift of a little over three cycles. That is the whole of quantitative PCR.
@ molbio_methods#sequencing-coverage | How much sequencing is enough
W Reads land at random, so some positions are read many times before others are read at all. The coverage needed is set by the unlucky positions, not the average.
D Lower the number of reads until a noticeable share of the genome falls below ten reads.
Q Why is a mean coverage of 10× not enough to call every position?
+ Reads land at random, so a good part of the genome is covered far less than the mean.
- Because reads are too short.
- Because the genome is repetitive.
- It is enough; 10× is the standard.
X The distribution is Poisson, so with a mean of ten, about one position in twenty thousand has fewer than two reads.
N Lower the reads to 100 million. What percentage of positions have fewer than ten reads? || N:Reads (millions) := 100 || Positions with fewer than 10 reads (%) || 98.855 || 4
X {a} per cent, against 0.004 per cent with 650 million reads. The tail of the distribution is what costs the money.
K Plan sequencing from the coverage you need at the worst position, and remember the duplicates.
@ molbio_sequences#blast-statistics | Is the hit real
W Scores of unrelated sequences follow a known distribution, so a score can be turned into the number of such hits that chance alone would produce in a database of that size. That number is E.
D Enlarge the database tenfold and watch E grow in proportion while the score stays the same.
Q The database grows ten times. What happens to the E value of the same hit?
+ It grows tenfold, because there are ten times as many chances to find it.
- It stays the same.
- It falls tenfold.
- It depends on the query length only.
X A hit that was significant can become insignificant without changing a single letter.
N Enlarge the database to 2000 million letters. What is the expectation value E? || d:Database (million letters) := 2000 || Expectation value E || 0.5457 || 4
X E = {a}, ten times the value for the smaller database. The alignment has not changed at all.
K Significance depends on how much you searched. Report the database and the query length with the E value.
@ molbio_cells#bacterial-growth | A growth curve with numbers
W Bacteria grow exponentially until a nutrient runs out. The doubling time, the yield per milligram of sugar and the final density are all readable from one curve.
D Lower the sugar and watch the final density fall in proportion while the growth rate hardly changes.
Q Why does the growth rate stay almost constant until the sugar is nearly gone?
+ The uptake saturates far above the half-speed concentration, so the rate hardly depends on the amount left.
- Because the cells store sugar.
- Because the rate is set by the temperature.
- Because the sugar is used slowly.
X With a half-speed constant of 1 mg/L, growth is still at 99 per cent when only 100 mg/L remain.
N Lower the sugar to 50 mg/L. What is the highest cell number, per mL? || s:Sugar (mg/L) := 50 || Highest cell number (per mL) || 4.9961e+10 || 4
X {a} per mL, a third of the density with 200 mg/L: yield follows the nutrient, growth rate does not.
K Rate and yield are different quantities with different causes. Read both from the curve.
@ molbio_cells#chemotaxis | Swimming up a gradient without seeing it
W A bacterium is too small to compare two ends of itself. It swims, compares what it smells now with a moment ago, and tumbles less often when things improve.
D Lengthen the adaptation time and watch the drift up the gradient change.
Q Why does a bacterium need adaptation as well as a receptor?
+ Without it the response would saturate and the cell could not compare one moment with the next.
- To save energy.
- To detect the direction of the gradient directly.
- To avoid toxins.
X Adaptation resets the baseline, so the cell always measures a change rather than a level.
N Raise the gradient to 200 per cent per mm. What is the mean position after 400 s, in mm? || g:Gradient (% change per mm) := 200 || Mean position after 400 s (mm) || 1.07 || 5
X {a} mm, against 0.35 mm in the shallower gradient. The cell moves at a fraction of its swimming speed, because much of its motion is wasted.
K A biased random walk with memory. That is the whole mechanism.
@ molbio_genetics#genetic-drift | Chance in a small population
W In a small population allele frequencies wander by themselves. Sooner or later one allele is lost, and no selection was involved at any point.
D Lower the population size and watch the fixation come sooner. Then add a little mutation.
Q What happens to the variation of a population of 50 over many generations without mutation?
+ It is lost: every population ends with one allele fixed.
- It settles at an intermediate frequency.
- It grows.
- It stays as it started.
X Variation falls by about 1/(2N) per generation, which is one per cent per generation here.
N Lower the population size to 20. What percentage of the variation is left after 200 generations? || N:Population size := 20 || Variation left after 200 generations (%) || 0.0000e+0 || 4
X {a} per cent, against 24 per cent with fifty individuals. Small populations lose variation quickly.
K Drift is strongest in small populations, and it is blind: it removes good and bad alleles alike.
@ molbio_sequences#molecular-clock | A clock, and a test for selection
W Changes that do not alter the protein accumulate steadily. Comparing them with the changes that do gives both a date and a test for selection.
D Raise the protein-changing changes above the silent ones and watch the verdict change.
Q What does a ratio of protein-changing to silent changes well below one mean?
+ Most changes to the protein were removed by selection.
- The gene evolves quickly.
- The gene is not expressed.
- The clock is running fast.
X A ratio above one is the rare and interesting case: selection for change.
N Raise the protein-changing changes to 0.6 per position. What is the ratio dN/dS? || n:Changes that alter the protein per position := 0.6 || Ratio of changing to silent (dN/dS) || 1 || 3
X dN/dS = {a}. At one, the protein is evolving as freely as the silent positions, which happens in pseudogenes.
K The silent changes are the clock; the others are the story.
= FINAL
Q A genome of 5 million base pairs sits in a cell 2 µm across. What is the main problem?
+ Its length: stretched out it is nearly a thousand times longer than the cell.
- Its volume, which exceeds that of the cell.
- Its mass.
- Its charge.
X DNA is thin; the difficulty is folding, not fitting.
Q Parallel cultures give wildly different numbers of resistant colonies. What does that show?
+ The mutations arose during growth, before any selection.
- The cultures were contaminated.
- Resistance is induced by the antibiotic.
- The counting was inaccurate.
X A jackpot culture is one where the mutation happened early.
Q A qPCR sample reaches the threshold 6.6 cycles later than another. How do their starting amounts compare?
+ About a hundredfold fewer copies
- About tenfold fewer
- About six times fewer
- About a thousandfold fewer
X Each factor of ten costs about 3.3 cycles.
Q Why does a larger sequence database make a given hit less significant?
+ More sequences mean more chances for a score that good to occur by accident.
- Because the alignment becomes worse.
- Because the search is slower.
- It does not; significance depends only on the score.
X E grows in proportion to the search space.
Q A population of 100 loses variation at what rate per generation?
+ About half a per cent
- About one per cent
- About five per cent
- It does not lose variation without selection
X The rate is 1/(2N), which is 0.5 per cent for N = 100.
`);

/* Theory, equations and reference keys: laboratory methods. */
QSeq.notes(String.raw`
#pcr-amplification
Each cycle doubles the chosen piece of DNA, as long as every ingredient is in excess. The amount therefore grows by a power of the cycle number, until primers or enzyme run short and the curve flattens. Errors made by the polymerase accumulate in the same way, so the share of correct molecules falls with the number of cycles.
= N = N_0(1+E)^n || Growth with efficiency E
= N = \frac{K N_0(1+E)^n}{K+N_0((1+E)^n-1)} || With a limit K
= \text{correct share} = e^{-μ L n_{\text{eff}}} || Errors after n cycles
@ saikipcr mullis kleppepcr barnes
? How much product a reaction gives, after how many cycles, and how many copies carry a mistake.
+ Shows the plateau, which no simple doubling model gives.
+ Counts the errors of the polymerase as well as the yield.
- Primer binding and annealing temperature are not modelled.
- Side products such as primer dimers are left out.
#qpcr-standard-curve
Following the reaction with a dye shows the cycle at which the signal rises above the background. That cycle falls by one for every doubling of the starting amount, so a dilution series gives a straight line whose slope measures the efficiency. Comparing two genes needs both efficiencies to be close to each other.
= C_t = \frac{\text{log}(N_t/N_0)}{\text{log}(1+E)} || Threshold cycle
= E = 10^{-1/\text{slope}}-1 || Efficiency from the slope
= \text{fold change} = 2^{-ΔΔC_t} || Comparison of two samples
@ higuchi livakschmittgen bustin pfaffl
? The starting amount of a target, from the cycle at which its signal appears.
+ Shows why a slope of −3.32 means perfect doubling.
+ Includes the error that unequal efficiencies cause.
- Inhibitors in the sample, a common problem, are not modelled.
- Melting-curve checks of the product are not included.
#primer-design
A primer must bind its site and nothing else. Its melting temperature follows from the stacking energies of neighbouring bases and from the salt concentration, and the two primers of a pair should match within a degree or two. A G or C at the three-prime end helps, and self-pairing must be avoided.
= T_m = \frac{ΔH}{ΔS+R\text{ ln}(C_T/4)}-273.15 || Nearest-neighbour melting temperature
= ΔS_{\text{salt}} = ΔS+0.368(N-1)\text{ln}[Na^+] || Salt correction
= T_a ≈ T_m-5\text{ K} || Annealing temperature
@ santalucia breslauer owczarzy rychlik
? The melting temperature of a primer and whether the pair is balanced.
+ Uses the nearest-neighbour energies, not a base count.
+ Includes the salt correction, which matters by several degrees.
- Mismatched or dangling ends are not treated.
- Secondary structure of the template is ignored.
#restriction-digest
An enzyme cuts DNA wherever its recognition sequence appears. For a random sequence a site of n letters appears about once every four to the n bases, and the base composition shifts that. The lengths of the pieces follow an exponential distribution, which is what a gel of a digest shows.
= \text{mean length} = \frac{1}{p_{\text{site}}} || Spacing of the sites
= P(L) = p(1-p)^{L} || Exponential distribution of fragment lengths
= p_{\text{site}} = \prod_i f_i || Chance of the site under the base composition
@ smithwilcox danna nathans robertsrebase
? How many pieces an enzyme makes and how long they are.
+ Predicts the pattern of a digest before it is run.
+ Shows how a biased base composition changes the site frequency.
- Real genomes are not random, and sites cluster.
- Blocking by methylation and partial digestion are not included.
#gel-electrophoresis
A charged molecule is pulled through a gel and is held back by the mesh. Small molecules slip through, large ones must snake through and all move at nearly the same speed, which is why very long DNA cannot be separated on an ordinary gel. Changing the gel concentration moves the useful range.
= μ = \frac{μ_0}{1+a\,\text{ln}(1+L_{\text{eff}}/L_0)} || Mobility against length
= L_{\text{eff}} = L^*(1-e^{-L/L^*}) || Pieces much longer than L* all move alike; L* falls with the field and the gel concentration
= d = μ E t || Distance travelled
= R_f = \frac{d}{d_{\text{dye}}} || Position relative to the front
@ ogston lermanfrisch slaterviovy sambrook
? How far each fragment runs and which sizes a gel can still tell apart.
+ Shows the loss of resolution for long fragments.
+ Gives the running conditions needed for a wanted separation.
- The mobility curve is an empirical fit, not a first-principles model.
- Field inversion and pulsed fields, which do separate long DNA, are not covered.
#sanger-sequencing
Copying is stopped at random positions by chain terminators, which gives a set of fragments of every length. Separating them by one base at a time reads the sequence. The peaks broaden with length, so the read ends when neighbouring peaks can no longer be told apart, usually after several hundred bases.
= P(\text{stop at }i) = p(1-p)^{i-1} || Where the copying stops
= w(i) = w_0(1+g)^i || Peak width grows with length
= \text{read length where } \frac{\text{spacing}}{w} ≈ 1 || End of the read
@ sangercoulson smithfluor prober ewingphred
? The length of a readable sequence and the quality of each called base.
+ Links the read length to peak broadening, which is the real cause.
+ Produces quality values comparable with a real trace.
- Compressions and sequence-dependent artefacts are not modelled.
- Only one direction is read, with no assembly of both strands.
#sequencing-coverage
Reads land at random positions, so the depth of coverage varies. The share of the genome missed falls exponentially with the mean depth, which is the result of Lander and Waterman, and a tenfold depth leaves only about one in twenty thousand bases uncovered. Repeats, not depth, limit how long the assembled pieces become.
= c = \frac{N L}{G} || Mean depth
= P(0) = e^{-c} || Share not covered
= \text{contigs} = N e^{-c(1-θ)} || Pieces after assembly with overlap θ
@ landerwaterman weber myersdros sims
? The depth of coverage, the share of the genome missed and the size of the assembled pieces.
+ Gives the depth needed for a wanted completeness.
+ The same formula is used to plan real sequencing runs.
- Coverage is assumed uniform, while real data are biased by composition.
- Repeats are summarised by one overlap criterion.
#crispr-editing
A guide RNA leads a nuclease to a matching sequence next to a short motif, and the cut is repaired either by joining the ends, which usually leaves small insertions or deletions, or from a template, which makes the wanted change. Mismatches in the seed region near the motif weaken the cut most, so off-target activity can be estimated from the sequence.
= f_{\text{edit}} = f_{\text{cut}}(f_{\text{HDR}}+f_{\text{NHEJ}}) || Share of cells edited
= \text{off-target weight} = \prod_i w_i^{m_i} || Penalty per mismatch
= P(\text{frameshift}) ≈ \frac{2}{3} || Insertions and deletions that shift the frame
@ jinek cong hsuoff doudnareview
? The share of cells edited, the kind of change made and the number of off-target sites.
+ Separates the two repair paths, which need different experiments.
+ Includes the seed rule for off-target cutting.
- Off-target scoring uses a simple product of weights.
- Chromatin and the state of the cell cycle are not included.
#elisa
An antibody catches the molecule of interest and a second antibody carrying an enzyme reports how much was caught. The signal follows a binding curve whose middle is near the dissociation constant, and the limit of detection is set by the blank and its scatter, not by the antibody.
= S = S_{\text{max}}\frac{[A]}{[A]+K_D}+B || Signal of the assay
= \text{LOD} = \frac{3.3σ_B}{\text{slope}} || Limit of detection
= \text{working range: } 0.2K_D \text{ to } 5K_D || Useful range
@ engvall vanweemen crowther findlay
? The amount of a molecule in a sample, from the colour it produces.
+ Shows that the blank, not the antibody, usually sets the detection limit.
+ The working range follows from the binding curve itself.
- Cross-reaction with similar molecules is not modelled.
- Washing losses and matrix effects are left out.
#purification
Each step of a purification removes contaminants but also loses some of the wanted protein. Purity and yield therefore pull against each other, and the usual table of total protein, activity and specific activity is the way to see whether a step was worth it.
= \text{fold purification} = \frac{\text{specific activity after}}{\text{specific activity before}} || Gain of a step
= \text{yield} = \prod_i y_i || Losses multiply
= \text{purity} = \frac{\text{target}}{\text{total protein}} || What is left
@ scopes burgess porath janson
? The purity and the yield after each step of a purification.
+ Produces the classic purification table.
+ Shows that an extra step can cost more than it gains.
- Each step is described by two numbers only.
- Losses by aggregation or proteolysis during handling are ignored.
#flow-cytometry
Cells pass a laser one by one and their scattered and emitted light is measured. The share that counts as positive depends on where the gate is set, and the overlap of the two populations decides how well they can be told apart. The number of cells counted sets the uncertainty of a rare population.
= \text{separation} = \frac{μ_+-μ_-}{\sqrt{(σ_+^2+σ_-^2)/2}} || Separation of two populations
= \text{CV} = \frac{1}{\sqrt{n}} || Uncertainty of a counted share
= \text{spillover corrected } x = S^{-1}y || Compensation between channels
@ herzenberg shapiro roederer maecker
? The share of cells in a population and how reliably two populations are separated.
+ Shows how the choice of gate changes the answer.
+ Gives the number of cells needed for a rare population.
- Compensation between channels is only sketched.
- Clumps and dead cells, which need extra gates, are not modelled.
#hybridization-stringency
A labelled probe binds its target, and how exactly it must match is set by temperature, salt and formamide. Washing a few degrees below the melting temperature of the perfect match removes mismatched probes, and each mismatch lowers that temperature by about one degree for every percent of mismatch.
= T_m = 81.5+16.6\text{ log}[Na^+]+0.41\text{ GC}-\frac{500}{L}-0.63F || Melting temperature of the probe
= ΔT_m ≈ 1\text{ K per }\% \text{ mismatch} || Penalty for mismatches
= T_{\text{wash}} = T_m-ΔT_{\text{stringency}} || Washing condition
@ meinkoth wetmurhyb bonner anderson
? Which probes stay bound after washing, and how well a single mismatch can be told apart.
+ Gives washing conditions for a wanted strictness.
+ Shows the trade-off between signal and specificity.
- The melting rule is empirical and valid for long probes.
- Secondary structure of the target is not included.
`);

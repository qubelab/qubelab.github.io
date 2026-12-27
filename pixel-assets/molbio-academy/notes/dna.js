/* Theory, equations and reference keys: DNA, chromosomes, replication and repair. */
QSeq.notes(String.raw`
#double-helix
Two strands run in opposite directions and are held together by base pairs inside a helix. B-DNA, the form in water, rises 0.332 nm per base pair and turns once every ten and a half pairs. Drier conditions give the wider A form, which is also the shape of double-stranded RNA, and alternating sequences can flip into the left-handed Z form. The grooves between the backbones have different widths, and proteins read the bases mostly from the wide one without opening the helix.
= L = N × 0.332\text{ nm} || Length of a stretched double helix
= \frac{N}{10.5} || Turns in a molecule of N base pairs
= R_g ≈ \sqrt{\frac{2 L_p L}{6}} || Size of a loose coil with persistence length L_p ≈ 50 nm
@ watsoncrick franklingosling wangz drewdickerson
? Geometry of the three known forms and how large a genome is compared with the cell that holds it.
+ Shows at once why a genome must be folded to fit into a cell.
+ All three forms use the same measured geometry.
- The drawing is a regular helix and leaves out the bending that real sequences show.
- Local shapes such as bent A-tracts or quadruplexes are not included.
#genome-melting
Heating separates the strands. Each pair that opens costs free energy, and pairs next to each other help each other, so whole regions open together rather than one pair at a time. Regions rich in A and T melt first because those pairs are held by two hydrogen bonds instead of three and stack less strongly. A long DNA therefore melts in steps, and the curve maps the arrangement of its regions.
= T_m = 81.5+16.6\text{ log}[Na^+]+0.41\text{ GC}-\frac{500}{N} || Rule of thumb for long DNA
= ΔG = ΔH-TΔS || Free energy of one base pair
= σ = e^{-ΔG_{\text{loop}}/R T} || Cost of opening a new bubble
@ marmurdoty santalucia polandscheraga wartellbenight
? The share of open base pairs against temperature, usually by the rise in absorption at 260 nm.
+ Shows why melting curves of long DNA have several steps.
+ The model is the standard one for cooperative melting along a chain.
- Loop entropy is simplified to one fixed cost per bubble.
- Nearest-neighbour energies of the real sequence are replaced by two average values.
#supercoiling
The two strands of a closed ring are wound around each other a fixed number of times. If an enzyme changes that number, the ring twists or coils to take up the difference, and the stored energy grows with the square of the change. Cells keep their DNA slightly underwound, which helps every process that must separate the strands.
= ΔG = \frac{1100 R T}{N}(ΔLk)^2 || Energy stored in a supercoiled ring
= σ = \frac{ΔLk}{Lk_0},\quad Lk_0 = \frac{N}{10.5} || Superhelical density
= Lk = Tw+Wr || The linking number is twist plus writhe
@ vinogradlebowitz depew whitewr bauerwr
? The energy stored by supercoiling and the share of topoisomers after an enzyme relaxes the ring.
+ Explains why promoters and origins sit in regions rich in A and T.
+ The energy constant is the one measured on real plasmids.
- Twist and writhe are not followed separately.
- Binding of proteins that hold supercoils is left out.
#nucleosome-positions
Most DNA in a plant, animal or fungus is wound around histone spools. Each nucleosome covers about 147 base pairs and leaves a short linker free. Since two spools cannot overlap, a fixed barrier puts the next ones in order behind it, and the order fades with distance. Cutting the free linkers with a nuclease gives the ladder of fragments that first showed this arrangement.
= P(x) = \sum_n \frac{k^n(x-(n-1)a)^{n-1}e^{-k(x-(n-1)a)}}{(n-1)!} || Start points of the n-th nucleosome behind a barrier
= k = \frac{1}{l-a} || Rate set by the free linker
= f = \frac{a}{l} || Share of the DNA that is covered
@ kornberg luger kornbergstryer mavrich
? Where nucleosomes sit relative to a fixed barrier and the ladder of fragments after digestion.
+ Shows that order can arise from crowding alone, without any sequence preference.
+ The ladder is directly comparable with a gel.
- Sequence preferences and remodelling enzymes are not included.
- Real linkers vary between species and cell types.
#renaturation-kinetics
Heated and separated strands find their partners again when cooled. Two strands only pair if they meet the right partner, so the time needed grows with the number of different sequences. Measuring this showed that the genomes of plants and animals contain large amounts of repeated sequence, long before any of them was sequenced.
= \frac{C}{C_0} = \frac{1}{1+k C_0 t} || Second-order pairing of one class
= C_0t_{1/2} ∝ N || Half value grows with the complexity
= \frac{C}{C_0} = \sum_i \frac{f_i}{1+C_0t/(C_0t_{1/2})_i} || Several classes together
@ brittenkohne wetmurdavidson brittensmith
? The share of DNA still single-stranded against concentration times time.
+ Measures the complexity of a genome without reading any sequence.
+ Separates unique sequence from repeats in one experiment.
- The scale depends on fragment length, salt and temperature.
- Classes with similar complexity cannot be told apart.
#semiconservative-replication
Each new double helix keeps one old strand. Meselson and Stahl showed this by growing bacteria in heavy nitrogen and then in light nitrogen, and separating the DNA by density in a spinning tube of caesium chloride. After one generation all DNA was half heavy, which rules out copying that keeps the old helix intact, and after two generations a light band appeared, which rules out mixing the strands.
= ρ(f) = ρ_{\text{light}}+f(ρ_{\text{heavy}}-ρ_{\text{light}}) || Density of a molecule with a share f of heavy strands
= \frac{\text{d}ρ}{\text{d}r} = \frac{ω^2r}{β} || Gradient built by spinning
= σ = \sqrt{\frac{ρR T}{M(\text{d}ρ/\text{d}r)ω^2r}} || Width of a band at density ρ
@ meselsonstahl meselsonvinograd ifft
? The density of DNA after growth in light medium, which shows how the strands are passed on.
+ Decides between three models with one measurement.
+ Band positions and widths follow from physics alone.
- Real gradients also broaden from convection and from uneven fragment sizes.
- Fragmentation of very long DNA during handling is ignored.
#overlapping-replication
A bacterium can divide faster than it can copy its chromosome, because it starts the next round before the last one has finished. The time to copy the chromosome, C, and the time from the end of copying to division, D, are nearly constant during fast growth, so a cell can carry several nested forks and more than one origin.
= \text{origins per cell} = 2^{(C+D)/τ} || Copies of the origin at doubling time τ
= g(x) = 2^{(C(1-x)+D)/τ} || Copies of a gene at position x
= \frac{G}{\text{cell}} = \frac{τ}{C\text{ ln}2}(2^{(C+D)/τ}-2^{D/τ}) || Chromosome equivalents per cell
@ cooperhelmstetter donachie bremerdennis
? How many copies of each gene a growing cell carries, and how much DNA it contains.
+ Explains why genes near the origin are present in several copies.
+ Uses the measured constants C and D directly.
- C and D grow longer in slow growth, which is not modelled.
- All cells are assumed to grow at the same rate.
#replication-origins
A large chromosome cannot be copied from one point in reasonable time, so thousands of origins start at different moments. Where the starts are random, the picture is the same as crystals growing in a melt: regions spread at constant speed until they meet. Gaps that start late are the slowest part, and the rate of firing rises with time to close them.
= f(t) = 1-e^{-2v\int_0^t I(u)(t-u)\text{d}u} || Share already copied
= \text{mean spacing} = \frac{L}{\text{origins used}} || Distance between origins that fire
= t_{\text{end}} ≈ \frac{d_{\text{max}}}{2v} || The last gap sets the end
@ kolmogorov johnsonmehl herrick rhind
? When each position of a long DNA is copied, and how long the whole molecule takes.
+ Shows why the end of replication is set by the few largest gaps.
+ The same mathematics describes crystal growth.
- Origins are placed at random, while real ones sit at defined sites.
- Forks are assumed never to stall.
#telomere-shortening
The machinery that copies DNA cannot finish the very end of a linear molecule, so chromosomes lose a little at every division. When the shortest end becomes too short, the cell stops dividing. Telomerase adds new repeats and keeps germ cells and most cancer cells going, which is why the number of divisions is limited in ordinary cells.
= L_n = L_0-n d || Length after n divisions
= n_{\text{max}} = \frac{L_0-L_c}{d} || Divisions from the mean length
= P(\text{stop}) = P(\text{at least }m\text{ ends below }L_c) || The shortest ends decide
@ hayflick olovnikov harley greider blackburn
? The length of telomeres and the number of divisions a cell population still manages.
+ Shows why cells stop earlier than the mean length suggests.
+ Follows single ends, not only averages.
- Loss per division is treated as random but independent of the length.
- Damage signalling and repair of the ends are simplified to one threshold.
#copying-errors
Three steps in a row give the accuracy of copying. The polymerase chooses the right base by shape and pairing, removes a wrong one with its own proofreading activity, and the mismatch repair system corrects what is left. Each step multiplies the accuracy, which is why the final error rate is about one in ten billion.
= e_{\text{total}} = e_{\text{choice}}×e_{\text{proof}}×e_{\text{repair}} || The steps multiply
= e_{\text{proof}} = \frac{s p_w}{s p_w+(1-s)p_r} || Share of wrong ends that are extended
= μ_{\text{genome}} = e N || Mutations per copied genome
@ kunkel johnsonpol modrich drakerate
? The error rate after each step and the number of mutations per copied genome.
+ Shows how three moderate filters give extreme accuracy.
+ Includes the cost: right bases that are removed as well.
- Error rates depend strongly on the sequence, which is averaged here.
- Repair of lesions other than mismatches is not treated.
#fluctuation-test
Do mutations appear by chance before the selection, or only in answer to it? Luria and Delbrück saw that the number of resistant bacteria varies enormously between parallel cultures. Mutations that happen early leave many descendants, so a few cultures carry jackpots, while a response to the selection itself would give a Poisson distribution with variance equal to the mean.
= P(m) \text{ from } p_k = \frac{m}{k}\sum_{j=0}^{k-1}\frac{p_j}{k-j+1} || Distribution for chance mutations
= m = -\text{ln}p_0 || Estimate from the empty cultures
= μ = \frac{m}{N} || Mutation rate per division
@ luriadelbruck lea masandri zheng
? The number of resistant cells in many parallel cultures, and from it the mutation rate.
+ Decides a question of principle with simple counting.
+ Gives a mutation rate without any sequencing.
- The mean alone is a poor estimate, because the distribution has no finite variance in the limit.
- Cell death and differences in growth rate shift the result.
#radiation-damage
Radiation breaks both strands of DNA. A single break from one track gives the linear term of the survival curve, two breaks from separate tracks give the quadratic term, and repair between them removes part of the second. Splitting a dose into fractions therefore spares tissue that repairs well.
= S = e^{-αD-βD^2/n} || Survival after n equal fractions
= \text{BED} = D(1+\frac{D}{n(α/β)}) || Biologically effective dose
= G = \frac{2(x-1+e^{-x})}{x^2},\quad x = λt || Reduction of the quadratic term by slow irradiation
@ ldmodel fowlerbed leaandcatcheside joinervanderkogel
? The share of cells that still form colonies after a dose, and how fractions change it.
+ The standard model behind the planning of radiotherapy schedules.
+ Links the dose to a countable number of double-strand breaks.
- It is fitted to cell cultures and not valid above about ten grays per fraction.
- Oxygen, cell cycle stage and the immune answer are not included.
`);

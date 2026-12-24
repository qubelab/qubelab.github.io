/* Theory, equations and reference keys: disorder, modification and design. */
QSeq.notes(String.raw`
#charge-hydropathy
Plot the mean net charge of a sequence against its mean hydropathy and folded proteins fall on one side of a straight line and disordered ones on the other. Uversky, Gillespie and Fink drew that line through a few dozen proteins and it has held up over thousands. Disorder needs both halves: a high net charge, which pushes the chain apart, and a low hydropathy, which leaves nothing to pack into a core. Either alone is not enough, which is why the plot needs two axes, and sequences near the line are the interesting ones, often folding only when they meet a partner or a membrane.
= ⟨H⟩ = \frac{1}{n}\sum_i h_i || Mean hydropathy of a sequence
= ⟨R⟩ = \frac{|Z|}{n} || Mean net charge per residue
= ⟨R⟩_{\text{boundary}} = 2.785⟨H⟩ - 1.151 || The Uversky boundary
@ uversky2000 dunker2001 oldfield2005 williams2001 vanderlee2014
? Whether a sequence lies on the folded or the disordered side of the charge and hydropathy boundary.
+ Uses the published boundary and the real composition of each sequence.
+ Plots several sequences together so the separation is visible.
- A whole-sequence average hides proteins that are half folded and half not.
- The boundary is empirical and misclassifies a known minority.
#disorder-prediction
Predicting disorder from sequence works because the same signals recur: few bulky aromatic and aliphatic residues, many prolines, charges and small polar residues, and no pattern that could make a core. A window of twenty or so residues along a propensity scale finds most long disordered regions, and the published predictors differ mainly in how they are trained rather than in what they look at. They agree best on long regions and worst on short loops, where most of their disagreements and most of their errors are. Proline and glutamate are the strongest signals for disorder and tryptophan and phenylalanine the strongest against.
= s_i = \frac{1}{w}\sum_{j∈\text{window}} p_j || Smoothed propensity
= P_{\text{dis}} = \frac{1}{1+exp(-βs)} || Score mapped to a probability
= \text{region if } P > θ \text{ for } ≥ L \text{ residues} || Calling a disordered stretch
@ campen2008 romero2001 dosztanyi2005 ward2004 necci2021
? Which parts of a sequence are predicted to be disordered, and how long those stretches are.
+ Three different scales can be compared on the same sequence.
+ A minimum length is required before a region is called, as real predictors do.
- A simple window method, without the training that real predictors use.
- Short disordered loops inside folded domains are missed.
#idp-dimensions
An unfolded or disordered protein is a polymer, and its size follows a scaling law in the number of residues. Chemically denatured chains sit close to the excluded-volume exponent of three fifths; many disordered proteins in water sit near one half, because the chain likes itself about as much as it likes water. Net charge pushes the exponent up and salt brings it back down, which is the clearest single-molecule evidence that the expansion is electrostatic. Even an expanded chain is locally crowded: the protein concentration inside the volume it sweeps out is tens of grams per litre.
= R_g = R_0 N^{ν} || Scaling of chain size
= ν = 0.6 \text{ good solvent}, 0.5 \text{ theta}, 0.33 \text{ globule} || The three regimes
= R_{ee} = \sqrt{6}R_g || End-to-end distance of a Gaussian chain
@ kohn2004 hofmann2012 muller2010 schuler2016 holehouse2018
? How large a disordered or unfolded chain is, and how charge and solvent change it.
+ The exponent responds to charge, salt and denaturant rather than being fixed.
+ Compares the unfolded size with the folded size for the same chain.
- A single scaling exponent cannot describe a chain with both compact and expanded parts.
- Sequence patterning, which matters for charged chains, enters only through the net charge.
#coupled-folding-and-binding
Many disordered regions fold only when they meet their partner, and the folding is paid for out of the binding energy. Two or three kilocalories per mole turns a nanomolar interaction into a micromolar one without changing the interface at all, which is how the same short motif can be read specifically and still let go in seconds. That combination, high specificity with low affinity, is what signalling needs and what a preformed rigid interface cannot easily give. Whether the chain folds before or after it binds changes the on rate rather than the affinity, and fly-casting makes the disordered route the faster one.
= K_d^{obs} = K_d^{folded}exp(\frac{ΔG_{fold}}{RT}) || Affinity reduced by the price of folding
= k_{off} = k_{on}K_d || Lifetime from the two rates
= ΔG_{bind} = RT ln K_d || Binding free energy
@ shoemaker2000 dyson2005 wright2009 sugase2007 dogan2014
? The affinity and lifetime of a complex that requires a disordered region to fold as it binds.
+ Separates the intrinsic interface affinity from the price of folding.
+ Compares the two mechanisms through their association rates.
- The folding penalty is one number rather than a landscape.
- Fly-casting is represented by a single capture factor.
#effective-concentration
Tie two binding partners to the same chain and they meet as though they were present at a concentration no beaker could hold. For a flexible linker the effective concentration is the probability density of the two ends being at the right separation, which for twenty to fifty residues comes to a tenth to ten millimolar. That is why multidomain proteins can use interactions far too weak to work in trans, why bivalent antibodies bind so much more tightly than their arms, and why PROTACs and other induced-proximity drugs work at all. Too short a linker cannot reach and too long a one dilutes the end, so there is always an optimum.
= P(r) = (\frac{3}{2π⟨r^2⟩})^{3/2}exp(-\frac{3r^2}{2⟨r^2⟩}) || End-to-end distribution of a chain
= C_{\text{eff}} = \frac{P(r)}{N_A} || Effective concentration from that density
= ⟨r^2⟩ = b^2N^{2ν} || Mean square end separation
@ zhou2001b krishnamurthy2007 vanvalen2009 sorensen2019 dyla2020
? The effective concentration a tether creates, and how it depends on linker length and the distance to be bridged.
+ Computes the full distribution rather than quoting a typical value.
+ Finds the optimal linker length for a given separation.
- A Gaussian chain ignores excluded volume except through the exponent.
- The linker is assumed not to interact with either domain.
#multisite-phosphorylation
A disordered tail with a dozen phosphorylation sites is not a dozen switches. If the downstream event needs several of them, the response goes as a high power of kinase activity and the tail becomes one sharp, tunable decision. Sic1 in yeast must take six phosphates before it is recognised and destroyed, and the resulting switch is far sharper than any single site could give. Distributive kinases, which let go of the substrate between phosphates, are what make the counting possible; a processive kinase would put all the phosphates on in one encounter and destroy the effect.
= P(k) = \frac{n!}{k!(n-k)!}r^k(1-r)^{n-k} || Binomial distribution over sites
= P_{\text{fire}} = \sum_{k≥t}P(k) || Chance of passing the threshold
= n_H = \frac{ln 81}{ln(x_{90}/x_{10})} || Effective Hill coefficient
@ nash2001 klein2003 salazar2009 gunawardena2005 borg2007
? How sharp a switch a multiply phosphorylated tail makes, and how long it takes to be set.
+ The sharpness is computed as a Hill coefficient from the simulated response.
+ Processive and distributive mechanisms give different timing.
- Sites are treated as independent and equivalent.
- The charge added is reported but its structural effect is not modelled.
#glycosylation-and-stability
A sugar attached to a surface asparagine stabilises a protein by a few tenths of a kilocalorie per mole without touching the core. The effect is mostly on the unfolded state, which the bulky glycan restricts, and it is largest when the attachment point is in a turn. Its bigger consequence is kinetic: glycans keep proteases and other proteins away, which is why secreted and serum proteins are so heavily glycosylated and why therapeutic proteins are made in cells that can glycosylate. The same shielding slows aggregation, so a glycan can rescue a protein that would otherwise be cleared.
= ΔΔG = nΔG_{\text{glycan}} || Stability added by n glycans
= k_{\text{obs}} = k_0(1-s)^n || Shielding of protease or aggregation
= ΔT_m = \frac{ΔΔG}{ΔS_m} || Rise in melting temperature
@ shental2008 sola2009 hanson2009 wormald1999 solaagard2011
? How much a glycan adds to stability, and how much it protects a protein from attack.
+ Separates the thermodynamic from the kinetic effect, which are often confused.
+ Converts the stability gain into a melting temperature shift.
- Glycans are treated as equivalent and independent.
- Specific effects of glycan composition and branching are not modelled.
#core-repacking
Designing the interior of a protein is a combinatorial problem: choose a residue and a rotamer at every buried position so that the volumes add up and nothing clashes. With a dozen positions, six residues each and five rotamers apiece, that is more than ten to the seventeenth possibilities, far too many to enumerate, which is why the field was built around dead-end elimination, which provably removes rotamers that cannot appear in the best answer, and around simulated annealing. Dahiyat and Mayo designed a complete zinc-finger fold this way in 1997, and the lesson since has been that cores designed by packing alone come out too tight.
= N = (n_{\text{aa}}n_{\text{rot}})^{\,n_{\text{pos}}} || Size of the search space
= \text{DEE: } E(i_r)+\sum_j min_s E(i_r,j_s) > E(i_t)+\sum_j max_s E(i_t,j_s) || Dead-end elimination criterion
= V_{\text{core}} = \sum_i V_i || Volume that must be matched
@ dahiyatmayo1997 desmet1992 kuhlman2003 ponder1987 huang2016
? How large the search is when a protein core is designed, and how many solutions would fit the available volume.
+ Counts the search space explicitly and compares it with a brute-force rate.
+ Volume matching and clashes are both required of a solution.
- A volume criterion is a crude substitute for a packing calculation.
- Backbone flexibility, which real design now includes, is ignored.
#helical-bundle-design
A coiled coil is the one piece of protein structure that can be written down as geometry. Crick worked it out in 1953: because an α helix has three and a half residues per turn rather than exactly three or four, a stripe of hydrophobic residues winds slowly around it, and the helices must supercoil gently to keep that stripe facing inwards. The heptad repeat follows, with positions a and d buried. Harbury showed that the residues at those two positions alone decide whether a designed peptide is a dimer, a trimer or a tetramer, which made coiled coils the first piece of protein structure that could be designed to order.
= x(t) = R_0 cos(ω_0t+φ) || Crick parameterisation of the superhelix
= tan α = \frac{2πR_0}{P} || Superhelical angle from radius and pitch
= \text{heptad } (abcdefg)_n || The repeat that makes the stripe
@ crick1953 harbury1993 lupas2017 woolfson2005 grigoryan2011
? The geometry of a designed helical bundle and whether its radius matches the number of helices.
+ Uses the Crick parameters, so the geometry is the real one.
+ Checks the radius against the oligomer state, which is the usual design failure.
- Only the ideal geometry is treated, with no local irregularity.
- The burial energy is estimated from areas rather than from a packing calculation.
#limited-proteolysis
A protease can only cut a chain that reaches its active site stretched out, so adding a little of one to a folded protein finds the loops, the tails and anything that has come loose. Cutting at a structured site requires a local or global unfolding first, so the rate is the product of the equilibrium constant for opening and the intrinsic rate, exactly as in hydrogen exchange. Pulse proteolysis turns this into a stability measurement: a short, hard burst of protease destroys everything that was unfolded at that moment, so the protein left is the folded fraction, and no spectroscopic signal is needed at all.
= k_{\text{obs}} = K_{op}k_{\text{int}}[\text{P}] || Cutting through a transient opening
= K_{op} = exp(-\frac{ΔG_{op}}{RT}) || Equilibrium constant for opening
= f_{\text{folded}} = \frac{\text{protein left}}{\text{protein at the start}} || What pulse proteolysis measures
@ hubbard1998 parkmarqusee2005 fontana2004 kim2009 na2009
? How fast a protease cuts the flexible and the structured parts of a protein, and what that says about stability.
+ Flexible and structured sites are treated with the same rate law and different opening constants.
+ Local and global unfolding can be compared directly.
- Sequence specificity of the protease is not modelled.
- Autolysis and secondary cuts of the fragments are ignored.
`);

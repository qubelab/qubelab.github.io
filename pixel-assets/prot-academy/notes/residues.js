/* Theory, equations and reference keys: amino acids and side chains. */
QSeq.notes(String.raw`
#side-chain-inventory
Twenty side chains have to do everything a protein does, and they differ by nearly fourfold in volume, by nine units on the Kyte and Doolittle scale and by two units of charge. Those three axes account for most of what happens when one residue is swapped for another: a change in volume leaves a hole or a clash in a packed core, a change in polarity moves a residue between inside and outside, and a change in charge rearranges the electrostatics of the whole surface. The classification into hydrophobic, polar, acidic, basic, aromatic and special is a summary of those axes rather than a chemical taxonomy, and the special cases, glycine, proline and cysteine, are special because they act on the backbone rather than through their side chains.
= V_{\text{res}} = \frac{M}{ρN_A} || Residue volume from mass and density
= ⟨H⟩ = \frac{1}{n}\sum_i h_i || Mean hydrophobicity of a sequence
= A_{\text{rel}} = \frac{A}{A_{max}} || Relative accessible area
@ zamyatnin1972 kytedoolittle1982 wimleywhite1996 tien2013 creighton1993
? The size, charge, water-hating and maximum exposed area of each of the twenty side chains.
+ Uses measured volumes and areas rather than a schematic classification.
+ Shows directly how much of the variation is size and how much is polarity.
- A single number per residue hides the conformational freedom of the longer side chains.
- The hydrophobicity scales disagree with each other by a good deal for the polar residues.
#transfer-free-energy
The energy that folds a protein is mostly the energy of taking oily surface out of water, and to a good approximation it is proportional to the area buried, at about twenty-five calories per mole per square ångström. The side chain of a leucine, buried to ninety per cent, is therefore worth about two kilocalories per mole, and a small protein that buries four thousand square ångströms earns a hundred. Almost all of that is paid back in the conformational entropy that the folded chain gives up, which is why the measured stability of a protein is only five to fifteen kilocalories per mole: a small difference between two large numbers, and the reason stability is so hard to predict from first principles.
= ΔG_{\text{tr}} = -γΔA || Transfer energy from buried area
= K = exp(-\frac{ΔG}{RT}) || Equilibrium constant for burial
= ΔG_{\text{fold}} = ΔG_{\text{tr}} + TΔS_{\text{conf}} || The balance that gives marginal stability
@ nozakitanford1971 chothia1974 sharp1991 wimleywhite1996 fersht1999
? The free energy gained by burying a side chain, and how it scales with the area hidden from water.
+ Separates the area buried from the energy per unit area, so either can be varied.
+ Makes the near-cancellation that leaves proteins marginally stable explicit.
- The constant of proportionality is still argued over, between twenty and fifty calories per mole per square ångström.
- Treats polar and non-polar area with one coefficient.
#rotamers-and-entropy
A side chain in solution rattles between a few staggered rotations about each of its bonds, and folding usually pins it in one. The entropy lost is the logarithm of the number of rotamers given up, which comes to between half and one and a half calories per mole per kelvin for most residues, or a few tenths of a kilocalorie per mole at room temperature. Multiplied over the dozens of side chains that a core immobilises, it becomes twenty kilocalories per mole or more, and it is the main entropic term opposing folding besides the backbone. It is also why mutations that trim a long side chain back sometimes cost less than the lost contacts suggest: the shorter residue had less to give up.
= S = -R\sum_i p_i ln p_i || Entropy of a rotamer distribution
= p_i = \frac{exp(-E_i/RT)}{\sum_j exp(-E_j/RT)} || Boltzmann populations of the rotamers
= ΔG_{\text{conf}} = -TΔS_{\text{side}} || Cost of fixing a side chain
@ janin1978 pickett1993 doigsternberg1995 creamer1992 dunbrack2002
? The populations of the rotamers of a side chain and the entropy that folding costs when one is chosen.
+ Computes the entropy from the populations rather than counting rotamers equally.
+ Scales the result up to a whole core so the size of the term is clear.
- Rotamers are treated as independent, which they are not along a long side chain.
- The folded state is assumed to allow a fixed number of rotamers everywhere.
#peptide-bond-and-proline
The peptide bond has partial double-bond character, so the six atoms around it are coplanar and the chain is left with only two free angles per residue. Rotation about that bond is hindered by about twenty kilocalories per mole, which at room temperature means tens of seconds. For every residue but proline the trans form is favoured by two or three kilocalories per mole and the cis form is a rarity; for proline the two are close in energy, so between five and thirty per cent of unfolded X-Pro bonds sit cis. Each one has to be put right before the protein can fold, which is where the slow phase in refolding comes from.
= K_{\text{cis/trans}} = exp(-\frac{ΔG}{RT}) || Equilibrium between the two forms
= k = A exp(-\frac{E_a}{RT}) || Rate of isomerisation over the barrier
= E_{ω} = \frac{1}{2}k_{ω}(ω-ω_0)^2 || Energy of twisting the peptide bond
@ pauling1951 ramachandran1963 brandts1975 grathwohl1981 fischer1984
? The fraction of cis peptide bonds and how long isomerisation takes at a given barrier.
+ Treats proline and the other residues with the same model and different parameters.
+ Connects the equilibrium to the rate through one barrier.
- The preceding residue is handled with a single empirical shift.
- Ignores the dependence of the barrier on solvent and on neighbouring charges.
#helix-propensities
Put each residue in turn into the middle of a helical host peptide and measure how much helix is left, and the twenty answers span about a kilocalorie per mole: alanine is best, glycine costs around a kilocalorie and proline more than three. The differences come mostly from how much backbone entropy a residue loses when the chain is constrained, with side-chain contacts and the helix dipole adding corrections. Helix formation itself is cooperative, because starting a helix costs about three kilocalories per mole, as much as a dozen alanines give back, and the Zimm and Bragg treatment captures that with one nucleation parameter and one propagation constant per residue.
= Z = \mathbf{v}_0 \prod_i \mathbf{M}_i \mathbf{v}_1 || Partition function as a product of matrices
= Z_n = (1+s)Z_{n-1} - s(1-σ)Z_{n-2} || Recursion for the partition function, from the transfer matrix
= θ = \frac{1}{n}\frac{d ln Z}{d ln s} || Helix content from the partition function
@ zimmbragg1959 lifsonroig1961 pacescholtz1998 chakrabartty1994 marqusee1989
? The helix content of a short peptide and how much each residue contributes to it.
+ Uses a transfer matrix, so nucleation and propagation are handled exactly.
+ The propensities are the measured host-peptide values.
- Side-chain interactions along the helix and capping are only roughly represented.
- A two-state description of each residue ignores partly helical conformations.
#aromatic-and-cation-pi
The face of an aromatic ring carries a region of negative electrostatic potential, so it attracts cations and stacks with other rings. A cation over a tryptophan face is worth two to five kilocalories per mole in a protein interior, which is comparable with a buried salt bridge, and unlike a salt bridge it costs the cation little desolvation, because the ring covers only one of its sides. Stacking between rings is weaker, one to three kilocalories per mole, and prefers an offset or edge-to-face geometry rather than a direct overlap, because the quadrupoles repel face to face.
= U(r) = U_0\frac{r_0^n}{r^n} || Distance dependence of the contact
= U_{\text{cat-π}} ∝ \frac{q}{εr^3} || Charge and quadrupole interaction
= K = exp(-\frac{ΔG}{RT}) || Equilibrium constant from the energy
@ dougherty1996 gallivan1999 burleypetsko1985 ma1997 hunter1990
? The energy of a cation–π or stacking contact as a function of distance, angle and screening.
+ The three geometries are given their own distance and angle dependence.
+ Screening is included, so the contrast between surface and interior is visible.
- The multipole treatment is approximate and no polarisability is included.
- Real geometries are rarely as symmetric as the model assumes.
#disulfide-bonds
A disulfide stabilises a protein mainly by punishing the unfolded state. Closing a loop of n residues removes most of the conformations an open chain could take, and Flory's estimate makes the entropy lost grow with the logarithm of the loop length. The result is two to four kilocalories per mole for a loop of a few dozen residues, growing only slowly with size. Whether the bond forms at all is a redox question: the cytoplasm is held near minus two hundred and eighty millivolts by glutathione and thioredoxin and keeps cysteines reduced, while the endoplasmic reticulum sits a hundred millivolts higher and lets them pair.
= ΔS = -2.1-\frac{3}{2}R ln n || Entropy of closing a loop in cal/(mol K), with the constant fitted by Pace
= ΔG_{\text{stab}} = -TΔS || Stability gained from the cross-link
= E = E^0 - \frac{RT}{2F} ln\frac{[\text{GSH}]^2}{[\text{GSSG}]} || Redox potential of the glutathione pool
@ flory1956 thornton1981 creighton1988 hwang1992 wedemeyer2000
? The stability a disulfide adds and whether it would be oxidised in a given redox environment.
+ The entropic and redox parts are computed separately and combined.
+ Uses the Nernst equation for the real glutathione couple rather than a fixed potential.
- Flory's expression is an estimate that ignores the stiffness of the real chain.
- Strain in the folded state, which can cancel much of the gain, is not modelled.
#metal-sites
A third of proteins bind a metal, and the chemistry of which metal is largely out of the protein's hands: the Irving and Williams series puts copper above zinc above nickel above cobalt above iron above manganese at essentially any site. Proteins therefore sort metals by controlling availability rather than affinity, keeping free copper below one atom per cell and delivering metals by chaperones. What the protein does control is geometry and ligand type: four cysteines make a tight structural site, three histidines and a water make a catalytic one, and carboxylates make the weak, fast sites that calcium signalling needs.
= K = \frac{[\text{ML}]}{[\text{M}][\text{L}]} || Binding constant of the site
= ΔG = -RT ln K || Free energy of metal binding
= θ = \frac{[\text{M}]}{[\text{M}]+K_d} || Occupancy at a given free metal
@ irvingwilliams1948 waldron2009 outten2001 dudev2014 maret2013
? The affinity of a metal site and whether it would be filled at the free metal concentration of a cell.
+ The Irving and Williams order is built in, so competition between metals is visible.
+ Ligand type and number both change the affinity.
- Affinities are taken from an empirical series rather than computed.
- Geometry is represented only by the number and kind of ligands.
#residue-burial
Fold a protein and the oily residues go in while the charged ones stay out, and the completeness of that sorting is one of the oldest tests of a structure. On average a leucine or an isoleucine hides almost nine tenths of its surface when a globular protein folds and a lysine only about half, with the polar residues spread between. The total area buried grows nearly linearly with chain length, at about ninety square ångströms per residue, because a protein is a compact object whose surface grows as the two-thirds power while its interior grows as the whole.
= A_{\text{buried}} = A_{\text{unfolded}} - 4πR^2 || Area hidden on folding
= R_g = R_0 n^{0.38} || Size of a folded protein
= p_{\text{buried}}(h) = \frac{1}{1+exp(-βh)} || Burial as a function of hydrophobicity
@ leerichards1971 chothia1976 millerjanin1987 rose1985 tien2013
? How completely a sequence sorts its residues between inside and outside when it folds.
+ Compares the sorting of hydrophobic and charged residues directly.
+ The total area buried is computed from the sequence and the folded radius.
- Burial is assigned statistically rather than from a structure.
- A single sphere is a poor model for an elongated or multi-domain protein.
#composition-and-cost
Amino acids differ sixfold in what they cost a cell to make, from about twelve high-energy phosphate bonds for alanine to seventy-four for tryptophan, and each peptide bond adds four more. For a protein made in a million copies the total is a measurable share of a cell's energy budget, and selection notices: in fast-growing bacteria and yeast the most abundant proteins are measurably poorer in tryptophan, phenylalanine and the other expensive residues than the proteome as a whole. The effect is small per residue and unmistakable in aggregate, which makes it one of the clearest examples of selection acting on a physical cost.
= C_{\text{protein}} = \sum_i c_i + n c_{\text{bond}} || Total cost of one molecule
= ⟨c⟩ = \frac{C}{n} || Cost per residue
= f_i = \frac{n_i}{n} || Composition of the sequence
@ akashigojobori2002 craig1998 barton2010 wagner2005 milo2015
? What a protein costs a cell in high-energy phosphate bonds, and how its composition compares with the average.
+ Uses published per-residue costs rather than a proxy such as molecular mass.
+ Scales the answer to the number of copies a cell actually makes.
- Costs depend on the organism and on whether it is growing aerobically.
- Recycling of degraded protein, which lowers the real cost, is not included.
`);

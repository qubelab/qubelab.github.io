/* Learning path; the format is described in core.js. Answers are checked by self-test.js against the experiments. */
QPath.add('proteins',`
T Proteins: From Side Chains to the Cell
L Beginner to intermediate
I Why a chain of amino acids folds, how stable the result is, how its structure is found and how far a predicted model can be trusted. The last step puts a membrane around it.
B School biology and chemistry.
G Explain the forces that fold a protein, with numbers.
G Estimate what a mutation costs.
G Judge the quality of a structure or a predicted model.
@ prot_residues#side-chain-inventory | Twenty building blocks
W All proteins use the same twenty side chains. Their size, charge and dislike of water explain most of what follows.
D Sort them by volume, then by hydrophobicity. Find the ones that are both large and water-avoiding.
Q Where would you expect leucine and valine in a folded, water-soluble protein?
+ Mostly in the core, away from water
- Only at the surface
- Only at the two ends of the chain
- Always next to a metal ion
X They avoid water. Charged side chains such as lysine prefer the surface.
Q Why is it hard to replace glycine by tryptophan inside a tightly packed core?
+ Tryptophan is almost four times larger and does not fit.
- Tryptophan is negatively charged.
- Glycine is the only side chain that can fold.
- Tryptophan cannot form a peptide bond.
X Packing leaves almost no free room, so size matters as much as chemistry.
K Size, charge and hydrophobicity: three numbers per side chain explain a great deal.
@ prot_electrostatics#titratable-groups | Charges that switch
W A few side chains gain or lose a proton near the pH of life. This switches charges, activity and binding.
D Compare aspartate, histidine and lysine at pH 5 and at pH 7. Find the one that changes its charge in between.
Q Why is histidine so common in active sites?
+ Its pKa is close to the pH of the cell, so it can both take and give protons.
- It is the largest side chain.
- It is always positively charged.
- It cannot be mutated.
X A group must be able to change its state at the working pH.
N What share of a normal glutamate is protonated at pH 5? || g:Group := Glu; p:pH := 5 || Protonated fraction (%) || 13.681 || 3
X It is {a} %. One pH unit further up it would be almost completely charged.
K At pH = pKa a group is half protonated. One unit away it is about 90 : 10.
@ prot_stability#hydrophobic-effect | Oil hides from water
W The strongest drive for folding is not an attraction between oily groups. It is the water that gains when they hide.
D Compare the enthalpy and entropy parts at 25 °C and at 100 °C.
Q At room temperature, what makes it unfavourable to put an oily molecule into water?
+ The water around it becomes more ordered: a loss of entropy
- Strong repulsion between oil and water molecules
- A large cost in enthalpy
- The higher weight of the oil
X At 25 °C the enthalpy is nearly zero. The balance changes when it becomes hot.
N The solute has twice the surface, 400 Å². What does its transfer into water cost? || a:Surface of the solute (Å²) := 400 || Free energy of transfer into water (kcal/mol) || 14.42 || 2
X It costs {a} kcal/mol, twice as much. The cost follows the surface.
K Burying oily surface drives folding, mainly by freeing water.
@ prot_stability#gibbs-helmholtz | Only just stable
W Large forces nearly cancel in a protein. What is left is small: a few hydrogen bonds’ worth.
D Find the temperature of greatest stability. Then raise the heat capacity change and look for cold denaturation.
Q How stable is a typical protein in total?
+ Only about 5 to 15 kcal/mol, the sum of large terms that nearly cancel
- About 1000 kcal/mol, like many covalent bonds
- About 5 to 15 kcal/mol for each residue
- Exactly zero
X This is why a single mutation or a few degrees can unfold a protein.
N The heat capacity change is 2.5 kcal per mol per K. How stable is the protein at 25 °C? || c:Heat capacity change (kcal per mol per K) := 2.5 || Stability at this temperature (kcal/mol) || 5.7395 || 2
X It is {a} kcal/mol. A stronger curvature lowers the stability away from the maximum.
K Proteins are marginally stable. Both heat and cold can unfold them.
@ prot_kinetics#chevron-plot | How fast does it fold?
W Folding takes from microseconds to minutes. Mixing with a denaturant shows the folding and the unfolding rate in one plot.
D Follow the V from 0 to 8 mol/L. Which arm belongs to folding?
Q What does the right arm of the chevron plot show?
+ Unfolding, which becomes faster with more denaturant
- Folding, which becomes faster with more denaturant
- The aggregation of the protein
- The rate of protein synthesis
X On the left folding dominates. At the bottom of the V both rates are about equal.
N The denaturant concentration is 7 mol/L. What is the observed rate? || c:Denaturant (mol/L) := 7 || Observed rate at 7 mol/L (per s) || 3.3389 || 3
X It is {a} per second, almost only unfolding.
K The observed rate is the sum of folding and unfolding. Their ratio gives the stability.
@ prot_mutations#cavity-mutations | The price of a hole
W Mutations show what each side chain contributes. Cutting back a buried one leaves a hole.
D Cut leucine back to alanine. Then lower the buried fraction and see the cost fall.
Q Which mutation is likely to cost the most stability?
+ A buried phenylalanine to alanine
- A lysine at the surface to arginine
- A buried valine to isoleucine that fits
- A serine at the surface to threonine
X The loss follows the buried volume and surface. Exchanges at the surface often cost little.
N Phenylalanine is replaced by alanine in the core. What is the total loss of stability? || f:Residue removed := Phe || Total destabilisation (kcal/mol) || 4.3381 || 2
X It is {a} kcal/mol, a large part of the whole stability of many proteins.
K A large-to-small mutation in the core costs several kcal/mol.
@ stat_binding#ligand-binding | Holding on to a partner
W Proteins work by binding. One constant describes how tightly, if the experiment is designed well.
D Raise the ligand and watch the sites fill. Then raise the protein far above the dissociation constant.
Q The free ligand concentration equals the dissociation constant. How many sites are occupied?
+ Half of them
- All of them
- None
- 10 %
X This is the definition of the dissociation constant for simple binding.
N Very little protein is used, 0.01 µM. Which share of the sites has a ligand? || P:Protein sites (µM) := 0.01 || Sites with ligand (%) || 71.399 || 1
X It is {a} %, the same as the simple formula. It works when there is little protein.
K For a good measurement of K, keep the protein below K.
@ struct_crystals#bragg-and-resolution | Seeing atoms with X-rays
W Most known structures come from crystals. The resolution tells how much detail the data hold.
D Move the detector closer and further away. Watch the best resolution at the edge.
Q Two structures have resolutions of 1.5 Å and 3.5 Å. Which shows more detail?
+ 1.5 Å, because a smaller number means finer detail
- 3.5 Å, because a larger number is better
- Both show the same
- It depends on the size of the protein only
X At 1.5 Å single atoms are visible. At 3.5 Å only the chain and larger side chains can be placed safely.
N The detector stands at 400 mm. What is the best resolution at its edge? || D:Detector distance (mm) := 400 || Best resolution at the corner-free edge (Å) || 2.0459 || 2
X It is {a} Å. High resolution needs large angles, so a close detector or a short wavelength.
K Resolution is a distance: the smaller, the better.
@ struct_nmr#noe-buildup | Structures in solution
W NMR needs no crystal. It collects many short distances between protons.
D Change the distance and watch the build-up. Then add more protons on the relay path.
Q Why are NOE distances mostly used as upper limits?
+ Motion and relays through other protons change the peak, so exact values are not safe.
- The NOE gives only the direction.
- Protons have no fixed distance in any protein.
- The peaks are always too weak to integrate.
X Hundreds of loose limits together still define a fold well.
N The distance is 4 Å. What is the cross-relaxation rate? Mind the sign. || r:Distance (Å) := 4 || Cross-relaxation rate (1/s) || -0.087381 || 3
X It is {a} per second. Going from 3 to 4 Å divides it by 5.6.
K Many short, rough distances can fix a whole fold.
@ struct_cryoem#resolution-and-particles | Structures from frozen particles
W Cryo-electron microscopy averages many noisy pictures of single particles. More detail costs many more pictures.
D Ask for 4 Å, then for 2.5 Å. Compare the number of images.
Q Which change usually helps most when the resolution no longer improves?
+ A better sample and better pictures, which lower the B factor
- Twice as many pictures
- A smaller protein
- A brighter computer screen
X The number of images enters only through its logarithm, but the B factor acts directly.
N The B factor is lowered to 50 Å². Which resolution can now be reached? || B:B factor of the data (Å²) := 50 || Resolution reachable (Å) || 1.9717 || 2
X It is {a} Å with the same pictures, compared with 2.8 Å before.
K In cryo-EM, quality beats quantity.
@ struct_prediction#prediction-confidence | Trusting a prediction
W Programs now predict most folds from the sequence. They also say how sure they are, and this matters as much as the model.
D Lower the confidence of a residue and watch the expected error. Then raise the error between the domains.
Q A model has a high confidence within two domains, but a large expected error between them. What can you trust?
+ Each domain, but not how they are placed relative to each other
- Everything
- Nothing
- Only the placement of the domains
X The confidence of a residue is local. The pair error tells about the arrangement.
N A residue has a confidence of 60. How large is the expected error of its main chain? || c:Confidence of the residue (0–100) := 60 || Expected error of the main chain (Å) || 4.6139 || 3
X It is {a} Å in this model. This is too much for work on an active site.
K Read the confidence before the model. Low confidence often means a flexible region.
@ cell_membranes#nernst-potential | Back into the cell
W Many proteins sit in membranes and work with ion gradients. The Nernst potential says what each gradient is worth.
D Compare potassium, sodium and calcium. Then change the potassium outside.
Q A membrane lets only potassium pass. Which voltage does it reach?
+ The Nernst potential of potassium
- Zero
- The Nernst potential of sodium
- The mean of all ions
X Potassium flows out until the voltage holds it back.
N Potassium outside rises to 20 mmol/L. What is its equilibrium potential? || K:Potassium outside (mmol/L) := 20 || Potassium equilibrium potential (mV) || -52.008 || 2
X It is {a} mV instead of −89 mV. This is why too much potassium in the blood is dangerous for the heart.
K A tenfold gradient of a single charge is worth about 61 mV at body temperature.
= FINAL
Q A protein unfolds at 40 °C. Which mutation is the best first idea to stabilize it?
+ Fill a cavity in the core with a slightly larger oily side chain that fits
- Put a charged side chain into the core
- Replace a buried leucine by glycine
- Remove all surface charges at once
X It adds contacts and buries more oily surface. A charge in the core usually costs a lot.
Q An enzyme is active at pH 7 but not at pH 5. Which side chain is a likely reason?
+ A histidine that must be uncharged
- A valine in the core
- A phenylalanine at the surface
- A glycine in a loop
X Histidine with a pKa of about 6 to 7 changes its charge exactly in this range.
Q You want to study a flexible protein in solution at atomic detail, without a crystal. Which method fits a protein of 15 kDa?
+ NMR
- X-ray crystallography
- Cryo-EM of single particles
- A light microscope
X Small, flexible proteins are ideal for NMR and still too small for routine single-particle cryo-EM.
Q Why can a protein that is stable by only 8 kcal/mol still be more than 99.99 % folded?
+ The populations depend exponentially on the free energy.
- Because the unfolded state is destroyed at once
- Because folding is irreversible
- Because water cannot enter the core
X At 25 °C each 1.36 kcal/mol gives a factor of ten.
Q A predicted model has long regions of very low confidence. What is the best first reading?
+ These regions may be disordered; do not interpret their shape.
- The whole model is wrong.
- These regions are the active site.
- The protein does not exist.
X Many proteins have flexible parts without a single structure.
`);

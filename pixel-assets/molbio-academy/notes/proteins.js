/* Theory, equations and reference keys: proteins. */
QSeq.notes(String.raw`
#sequence-properties
A great deal follows from the sequence alone: the mass from the sum of the residues, the charge from the pKa values of the side chains, the absorption at 280 nm from tryptophan, tyrosine and disulfides, and a first guess at which parts avoid water. These numbers are used every day to plan a purification or to check a mass spectrum.
= M = \sum_i m_i+18.015 || Mass of the chain
= ε_{280} = 5500 n_W+1490 n_Y+125 n_{SS} || Absorption coefficient
= A = ε c l || Absorbance of a solution
@ paceeps kytedoolittle wilkinsexpasy edelhoch
? Mass, charge, isoelectric point and absorption of a protein, from its sequence alone.
+ The absorption rule is accurate to a few percent for folded proteins.
+ Works for any sequence without an experiment.
- pKa values of free side chains ignore the structure, which can shift them by units.
- Modifications and bound cofactors are not counted.
#charge-and-pi
The net charge of a protein changes with pH and is zero at its isoelectric point. Changing residues or adding phosphate groups shifts that point, which is why modified forms appear as a row of spots in a focusing gel. The direction and speed in an electric field follow from the charge and the size.
= q(pH) = \sum_{\text{basic}}\frac{1}{1+10^{pH-pK}}-\sum_{\text{acidic}}\frac{1}{1+10^{pK-pH}} || Net charge
= q(pI) = 0 || Definition of the isoelectric point
= μ = \frac{q}{6πηR} || Mobility in a field
@ righetti ofarrell klose garfin
? The net charge against pH, the isoelectric point and where a protein stops in a pH gradient.
+ Shows directly how modifications shift a spot on a two-dimensional gel.
+ Includes the effect of changing single residues.
- Buried residues and salt bridges shift real pKa values.
- The Stokes radius is estimated from the mass alone.
#membrane-helices
A stretch of about twenty residues that avoid water is long enough to cross a lipid bilayer as a helix. Averaging a hydropathy scale over a window finds those stretches, and the rule that loops inside the cell carry more lysine and arginine fixes which way the protein sits in the membrane.
= H(i) = \frac{1}{w}\sum_{j=i-w/2}^{i+w/2}h_j || Hydropathy averaged over a window
= n ≈ \frac{d}{0.15\text{ nm}} || Residues needed to cross a membrane of thickness d
@ kytedoolittle vonheijne engelman krogh
? Which parts of a chain cross the membrane and which side the ends are on.
+ Finds the known helices of a membrane protein from the sequence alone.
+ Checks the positive-inside rule at the same time.
- Short or charged helices are missed, and signal peptides look like helices.
- Beta barrels in outer membranes are not found this way.
#helical-wheel
Drawing a helix end-on shows how the side chains are arranged around it. With one hundred degrees per residue, a helix can have one face that avoids water and one that likes it. The hydrophobic moment measures that one-sidedness and tells a surface helix from one that crosses a membrane.
= μ_H = \frac{1}{n}|\sum_i h_i e^{iδ i}|,\quad δ = 100° || Hydrophobic moment
= \text{residues per turn} = \frac{360°}{δ} || Geometry of the helix
@ schiffer eisenberg kaiser segrest
? How strongly one side of a helix avoids water, and in which direction that side points.
+ Separates surface helices and coiled coils from membrane helices.
+ The angle per residue can be varied to test strands as well.
- The helix is assumed to be perfectly regular.
- Only the sequence is used; the real structure may differ.
#thermal-denaturation
Small proteins unfold in one step, so only the folded and the unfolded state are present. The curve gives the melting temperature and the heat taken up there, and the change in heat capacity between the two states bends the stability curve, which is why proteins also unfold when cooled far enough.
= ΔG(T) = ΔH_m(1-\frac{T}{T_m})-ΔC_p[(T_m-T)+T\text{ ln}\frac{T}{T_m}] || Gibbs–Helmholtz equation
= f_U = \frac{1}{1+e^{ΔG/R T}} || Share unfolded
= C_p^{\text{app}} = f(1-f)\frac{ΔH^2}{R T^2}+ΔC_p f || Heat capacity measured
@ privalov beckerkneliz schellman makhatadze
? The melting temperature, the heat of unfolding and the stability at any temperature.
+ The heat capacity curve is directly comparable with calorimetry.
+ Shows cold denaturation, which the simple model misses.
- Only two states; intermediates and aggregation are not treated.
- Unfolding is assumed to be reversible.
#chemical-denaturation
Urea and guanidinium weaken a protein in proportion to their concentration, so the stability falls on a straight line. The slope grows with the surface that becomes exposed on unfolding and therefore with the size of the protein. The rates of folding and unfolding form a V shape, which shows how far the transition state is along the path.
= ΔG = ΔG_{H_2O}-m[\text{denaturant}] || Linear extrapolation
= [D]_{1/2} = \frac{ΔG_{H_2O}}{m} || Midpoint
= \text{ln}k_{\text{obs}} = \text{ln}(k_fe^{-m_f[D]/R T}+k_ue^{m_u[D]/R T}) || Chevron plot
@ pacedenat myers tanford jackson
? The stability of a protein in water, taken from measurements in urea.
+ Gives the stability without heating, which many proteins do not survive.
+ The m-value is a measure of the buried surface.
- The straight line is an assumption that fails for some proteins.
- Aggregation above the midpoint can be mistaken for unfolding.
#protein-binding
A titration measures a binding constant only when the protein is not far more concentrated than that constant. The useful window is described by the c value: too low and the curve is a straight line, too high and it only counts molecules. Calorimetry works best between about five and five hundred.
= c = \frac{n[P]}{K_D} || Shape of the titration
= [PL] = \frac{(L+nP+K_D)-\sqrt{(L+nP+K_D)^2-4LnP}}{2} || Bound complex
= ΔG = -R T\text{ ln}K_A || Free energy of binding
@ wisemanitc turnbull velazquez freire
? The strength of a binding reaction and the number of sites per molecule.
+ Makes clear why a titration can fail at a fixed concentration.
+ Shows the free partner as well as the bound one.
- Only one kind of site is treated.
- Heat of dilution and mixing, which a real experiment must subtract, are ignored.
#dimerization
Whether a protein works alone or in pairs depends on its concentration, so dilution during a measurement can take the pairs apart. A pair falls apart steeply with dilution, while an open chain shortens smoothly, which is one way to tell the two cases apart.
= K_D = \frac{[M]^2}{[D]} || Pair in equilibrium
= [M] = \frac{-K_D+\sqrt{K_D^2+8K_Dc}}{4} || Free monomer
= \bar n = \frac{1}{1-[M]/K_D} || Mean length of an open chain
@ wyman vanholde zhoudimer oosawaasakura
? The share of protein that is paired, and how that changes with dilution.
+ Warns that a weak pair may be gone before it is measured.
+ Compares pairs with open chains in one place.
- Only one equilibrium constant is used for every step of a chain.
- Rings and closed oligomers are not treated.
#phosphorylation-switch
A kinase adds a phosphate group and a phosphatase removes it. When both enzymes work near saturation, the share of modified protein answers almost like a step, far more sharply than any single binding event. This zero-order ultrasensitivity needs the Michaelis constants to be small against the amount of substrate.
= v_1\frac{1-x}{K_1+1-x} = v_2\frac{x}{K_2+x} || Steady state of the two enzymes
= n_H = \frac{\text{ln}81}{\text{ln}(S_{90}/S_{10})} || Sharpness of the answer
@ goldbeterkoshland ferrell huangferrell gunawardena
? How sharply the modified share answers to a change in the activity of the kinase.
+ Produces a switch without any cooperative binding.
+ The sharpness can be followed as the enzymes are made more saturated.
- Substrate sequestration by the enzymes is neglected.
- Only one site is modified.
#protein-turnover
Proteins are made and removed all the time. In a growing cell most stable proteins vanish by dilution rather than by degradation, and a share of newly made chains is destroyed at once because they never fold. Pulse and chase labelling separates these contributions.
= \frac{\text{d}p}{\text{d}t} = k_s-(k_d+μ)p || Making, degrading and dilution
= t_{1/2}^{\text{eff}} = \frac{\text{ln}2}{k_d+μ} || Effective half-life
= k_s = p(k_d+μ) || Synthesis needed to hold the level
@ schoenheimer schwanhausser princiotta goldberg
? How long a protein stays in the cell and how much must be made to hold its level.
+ Separates degradation from dilution by growth.
+ Includes the share destroyed right after synthesis.
- Degradation is treated as one first-order process.
- The energy estimate uses a fixed cost per peptide bond.
#aggregation
Misfolded proteins can grow into long fibres. Growth happens at the ends, and because fibres break into pieces every break makes two new ends. The number of fibres therefore grows by itself, which gives the long quiet lag followed by a sudden change, and explains why a small seed removes the lag.
= \frac{\text{d}M}{\text{d}t} = 2k_+m(t)P(t) || Growth at the ends
= \frac{\text{d}P}{\text{d}t} = k_n m^{n_c}+k_-M || New fibres from nucleation and breaking
= κ = \sqrt{2k_+k_-m_0} || Rate constant for the growth in the number of ends
@ oosawaasakura knowlesscience ferronegrowth cohenmechanism
? The time course of fibre formation and how the lag depends on the concentration.
+ Shows why breaking of fibres, not new clumps, usually sets the speed.
+ The effect of a seed can be tested directly.
- Fibres are treated as one kind, without different shapes.
- Depletion of free protein is the only feedback included.
`);

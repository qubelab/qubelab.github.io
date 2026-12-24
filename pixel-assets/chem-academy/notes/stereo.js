/* Theory, equations and reference keys: shape and stereochemistry. */
QSeq.notes(String.raw`
#newman-projections
Looking along a bond shows how the groups on the two atoms are turned against each other. In staggered shapes the bonds of one atom sit between those of the other and the energy is lowest. In butane the two methyl groups can be opposite (anti) or side by side (gauche), which costs 3.5 to 4 kJ/mol. The energy is described by a short series of cosine terms, and the populations follow the Boltzmann distribution.
= E(φ) = \frac{V_1}{2}(1+cosφ)+\frac{V_2}{2}(1-cos2φ)+\frac{V_3}{2}(1+cos3φ) || Torsion energy
= p(φ) = \frac{exp(-E/RT)}{∫exp(-E/RT)dφ} || Population of each angle
= k ≈ \frac{k_BT}{h}exp(-\frac{E_{max}}{RT}) || Hops over a barrier
@ newman1955 jorgensen1996 pitzer1951 mo2007
? The energy of rotation about one bond and the share of each shape.
+ The drawing turns with the energy curve, so shape and cost are seen together.
+ Uses the same torsion terms as molecular simulation.
- An isolated molecule is described; solvents shift the balance a little.
- Other angles and bond lengths are held fixed.
#cyclohexane-chair
Cyclohexane escapes strain by folding into a chair in which every bond is staggered. Each carbon has one upright (axial) and one outward (equatorial) position, and a ring flip exchanges them. An upright group bumps into two upright hydrogens on the same side. The free energy difference is called the A value. Flips are fast at room temperature and can be frozen below about −60 °C, where NMR shows two sets of lines.
= K = \frac{[eq]}{[ax]} = exp(\frac{A}{RT}) || Balance between the chairs
= k_c = \frac{πΔν}{\sqrt{2}} || Rate at which two equal NMR lines merge
= k = \frac{k_BT}{h}exp(-\frac{ΔG^‡}{RT}) || Rate of the ring flip
@ barton1950 winstein1955 hirsch1967 jensen1960 anet1967
? The preferred chair of a substituted ring and the speed of the flip.
+ A single measured number per group is enough.
+ Shows when NMR sees one average and when it sees two forms.
- A values change slightly with solvent and temperature.
- Boat and twisted forms are left out.
#disubstituted-rings
With two groups the relation between them decides what is possible. Trans-1,2, cis-1,3 and trans-1,4 rings can hold both groups outward in one chair. In the other three one group must stand upright, and the ring chooses the smaller. Two neighbours that touch add a small cost and two upright groups on the same side a large one. Energies are estimated by adding these contributions.
= G = \sum A_{ax}+G_{gauche}+G_{1,3} || Strain as a sum of contributions
= \frac{n_1}{n_2} = exp(\frac{G_2-G_1}{RT}) || Ratio of the two chairs
= ⟨G⟩ = -RT ln(e^{-G_1/RT}+e^{-G_2/RT}) || Free energy of the mixture
@ beckett1947 hirsch1967 eliel1994 allinger1989
? The energies of both chairs and which one a ring prefers.
+ Explains the order of stability of cis and trans isomers.
+ Works for any pair of groups with known A values.
- The cost of touching neighbours is that of two methyl groups.
- A ring with two tert-butyl groups may leave the chair altogether.
#ring-strain
Baeyer pointed out that small rings must bend the natural angle between bonds. The heat of combustion shows the effect: per CH₂ group a strain-free chain gives 157.4 kcal/mol and small rings give more. Rings of eight to eleven atoms are strained for another reason, because hydrogens crowd across the ring and bonds are eclipsed. Rings of six and those above about twelve are almost free of strain.
= E_{strain} = n(\frac{ΔH_c}{n}-157.4) || Strain from the heat of combustion (kcal/mol)
= θ_{flat} = 180°-\frac{360°}{n} || Angle in a flat ring
@ baeyer1885 wiberg1986 skinner1950 dudev1998
? The energy stored in rings of three to fourteen carbons.
+ Rests on calorimetry rather than on a model.
+ Separates bent angles from crowding by looking at the trend.
- The flat angle means little beyond four atoms.
- Values for medium rings are uncertain by about one kcal/mol.
#r-or-s
Cahn, Ingold and Prelog gave rules that name the handedness of a centre without ambiguity. The four groups are ranked by atomic number, one shell of atoms at a time. The molecule is viewed with the lowest rank pointing away. If the ranks one, two, three run clockwise the centre is R, otherwise S. Mathematically the name is the sign of a small volume spanned by three bonds, which changes when any two groups are swapped.
= V = \mathbf{a}·(\mathbf{b}×\mathbf{c}) || Signed volume of the first three groups
= V<0 → R,\quad V>0 → S || Name from the sign, with the groups placed as drawn
@ cahn1966 prelog1982 eliel1994 iupac2013
? The label R or S for four groups placed around a carbon atom.
+ The drawing and the ranks change together, so the rule can be practised.
+ The sign of the volume gives the same answer without turning the picture.
- Only a list of common groups is offered.
- The label does not tell the direction in which light is rotated.
#stereoisomer-counting
Each stereocentre can be R or S, so n centres give two to the power n combinations. When the two ends of a chain are the same, some combinations describe the same molecule read from the other end. For an even number of centres, some forms have a mirror plane in the middle. These meso forms are identical with their mirror image and do not rotate light, as Pasteur found with tartaric acid.
= N = 2^n || Different ends
= N = 2^{n-1}+2^{n/2-1} || Same ends, even number of centres
= N = 2^{n-1} || Same ends, odd number of centres
@ pasteur1848 vanthoff1874 polya1937 eliel1994
? The number of stereoisomers, mirror-image pairs and meso forms of a chain.
+ Simple formulas that can be checked by drawing.
+ Shows why three forms of tartaric acid exist and not four.
- Holds for open chains with one centre next to another.
- Double bonds, rings and axes of chirality need separate treatment.
#enantiomeric-excess
The two mirror images rotate polarized light by equal amounts in opposite directions. The angle is proportional to the path and to the concentration, and in a mixture to the difference between the two hands. That difference, as a share of the whole, is the enantiomeric excess. Small excesses and weakly rotating compounds are measured better by chromatography on a chiral column.
= ee = \frac{|[R]-[S]|}{[R]+[S]} || Enantiomeric excess
= α = [α] l c·ee || Observed rotation, with l in dm and c in g/mL
= δee = \frac{δα}{[α] l c} || Uncertainty of the result
@ horeau1969 eliel1994 gawley2006 pasteur1848
? The rotation of light and the purity that follows from it.
+ Fast, and the sample is not used up.
+ Shows how the error depends on the concentration and the tube.
- A coloured or impure sample can falsify the angle.
- Molecules that pair up in solution can break the proportion.
#kinetic-resolution
A chiral catalyst or enzyme converts one hand of a racemic mixture faster. As the fast hand runs out, what remains becomes purer in the slow hand. The ratio of the two rates, s, links purity and conversion. The remaining material can always reach any purity by going further, but the product is spoiled as soon as the slow hand begins to react. The yield cannot exceed one half unless the hands interconvert.
= s = \frac{k_{fast}}{k_{slow}} = \frac{ln[(1-c)(1-ee_s)]}{ln[(1-c)(1+ee_s)]} || Kagan relation, ee of what remains
= c = \frac{ee_s}{ee_s+ee_p} || Conversion from the two purities
= ΔΔG^‡ = RT ln s || Difference of the barriers
@ kagan1988 chen1982 martin1981 keith2001
? The purity of the remaining material and of the product during the reaction.
+ Shows exactly when to stop for a wanted purity.
+ The same equations are used to measure s in the laboratory.
- Assumes first order in the substrate and no interaction between hands.
- Large values of s are hard to measure because small errors grow.
#racemisation-dating
Proteins are built from L-amino acids. The hydrogen on the central carbon is slightly acidic, and when it comes off and returns the hand may change. Aspartic acid is the fastest of the common ones. In a tooth, whose temperature is constant, the ratio of D to L gives the age of a person within a few years. In fossils the rate depends steeply on temperature, so the climate must be known.
= ln\frac{1+D/L}{1-D/L} = 2kt+C || Reversible first-order racemization
= k(T) = k_{37}exp[-\frac{E_a}{R}(\frac{1}{T}-\frac{1}{310})] || Effect of temperature
= \frac{D}{L} = tanh(kt+\frac{C}{2}) || Ratio over time
@ helfman1975 bada1985 ohtani1991 collins1999
? The age of a sample from its ratio of D to L aspartic acid.
+ Needs very little material.
+ Shows how strongly the result depends on temperature.
- In real proteins the rate changes as the chain breaks down.
- Contamination by modern protein makes samples look younger.
#mutarotation
In water the ring of glucose opens to an aldehyde and closes again from either side, giving two forms that differ at one carbon. The β form has all its large groups outward and makes up about 64 %. Starting from one pure form the rotation drifts with a single rate constant, the sum of both directions. Acid and base each add a term, so the rate has a minimum near pH 4 to 5.
= α(t) = α_{∞}+(α_0-α_{∞})e^{-(k_1+k_{-1})t} || Drift of the rotation
= f_α = \frac{α_{∞}-α_β}{α_α-α_β} || Share of the α form at equilibrium
= k = k_0+k_H[\text{H}^+]+k_{OH}[\text{OH}^-] || Hudson's rate law
@ hudson1907 pigman1968 angyal1969 capon1969
? The rotation of a glucose solution as its two ring forms reach balance.
+ A classic experiment that needs only a polarimeter.
+ Shows acid and base catalysis in one curve.
- Five-membered rings and the open form are left out.
- Constants are for 18 °C; the reaction is about 2.5 times faster for each 10 °C.
`);

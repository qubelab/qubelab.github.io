/* Theory, equations and reference keys: reading a structure. */
QSeq.notes(String.raw`
#secondary-structure
Secondary structure is not written in a coordinate file; it is worked out from the geometry, and the definition of Kabsch and Sander does it by finding the backbone hydrogen bonds with a simple electrostatic energy. The two main patterns have fixed dimensions: an alpha helix rises 1.5 ångström per residue, turns once every 3.6 residues and so has a pitch of 5.4 ångström, while an extended strand rises 3.3 ångström per residue. Distances from one alpha carbon to the second and third along the chain separate the two at a glance, which is why they are used by simplified assignment methods.
= E = 0.084(\frac{1}{r_{ON}}+\frac{1}{r_{CH}}-\frac{1}{r_{OH}}-\frac{1}{r_{CN}}) · 332\text{ kcal/mol} || Hydrogen bond energy of Kabsch and Sander
= \text{helix: } d_{i,i+2} ≈ 5.4\text{ Å},\quad d_{i,i+3} ≈ 5.0\text{ Å} || Signature distances
= \text{pitch} = 3.6 × 1.5 = 5.4\text{ Å} || Geometry of the alpha helix
@ paulingcorey1951 kabschsander1983 frishman1995 richardson1981
? Which pattern a stretch of backbone belongs to, from its geometry alone.
+ Recovers the textbook dimensions from coordinates rather than quoting them.
+ Shows how noise in the coordinates confuses the assignment.
- Only idealised chains are generated, not real protein backbones.
- Hydrogen bonds are evaluated for a typical geometry rather than atom by atom.
#hydrogen-bonds-geometry
A hydrogen bond is a distance and an angle together, and both must be reasonable. Energy falls steeply with distance about an optimum near 2.85 ångström between the heavy atoms, and roughly as the square of the cosine of the angle at the hydrogen, so a bond bent by fifty degrees is worth less than half a straight one. Because the cut-offs are a choice rather than a law, published counts of hydrogen bonds in the same structure differ, and loosening the limits a little can change the number by a third.
= E ≈ -E_0 e^{-((r-r_0)/σ)^2}cos^2(180°-θ) || Distance and angle together
= r_0 ≈ 2.85\text{ Å between the heavy atoms} || Optimum distance
= \text{typical cut-offs: } r < 3.5\text{ Å},\quad θ > 120° || A convention, not a law
@ baker1984 mcdonaldthornton1994 jeffrey1997 steiner2002
? Whether a given geometry counts as a hydrogen bond, and how many bonds a structure appears to have.
+ Makes the dependence on the chosen cut-offs explicit.
+ Distance and angle are treated together, as they must be.
- The energy function is a simple empirical form, not a quantum calculation.
- Bifurcated bonds and water-mediated bridges are not treated.
#packing-and-voids
The inside of a protein is packed about as tightly as a crystal of small organic molecules, with a packing density of some 0.72 to 0.75, which is close to the best that spheres can do and is why protein interiors behave as solids rather than as oil drops. The packing is not perfect: small cavities remain, found by rolling a probe of a chosen radius over the surface, and they matter for stability and for movement. Replacing a large buried side chain with a small one leaves a cavity and costs about two kilocalories per mole plus another for every forty cubic ångström of the hole.
= \text{packing density} = \frac{\sum V_{\text{atom}}}{V_{\text{molecule}}} || How tightly the atoms fill the volume
= \text{close packing of equal spheres gives } 0.74 || The comparison
= ΔΔG ≈ -(1.9+0.024 ΔV_{\text{cavity}})\text{ kcal/mol} || Cost of leaving a cavity, volume in Å³
@ richards1974 matthews1995 eriksson1992 liang1998
? The packing density, the cavity volume found with a given probe, and the cost of a cavity-creating mutation.
+ Compares the protein with close packing of spheres, which is the right reference.
+ The probe radius changes what is found, as it does with real algorithms.
- Cavities are put in by hand rather than detected in a real structure.
- Surfaces are computed for a sphere, not by rolling a probe over atoms.
#binding-pockets
Most small molecules bind in the largest and most enclosed pocket on a protein, and pockets are found by rolling probes over the surface and keeping the places where a probe sits in a hollow. A pocket likely to bind a drug-like molecule is typically a few hundred cubic ångström, mostly enclosed and mostly greasy; very shallow or very large ones, such as the flat surfaces where two proteins meet, are much harder to block. Ranking pockets by volume and buriedness picks the known site first surprisingly often.
= V_{\text{pocket}} \text{ from probes that fit inside but not outside} || How pockets are found
= \text{buriedness} = 1-\frac{A_{\text{mouth}}}{A_{\text{total}}} || How enclosed a pocket is
= \text{drug-like pockets: about 300 to 1000 Å}^3 || Rule of thumb
@ laskowski1995 hendlich1997 lerijkers2009 halgren2009
? The volume and buriedness of a pocket, its rank on the surface and whether it is likely to bind a drug.
+ Uses the volume and enclosure criteria that pocket-finding programs apply.
+ Shows why probe size decides which pockets are found.
- The pocket is an idealised cylinder rather than a real surface feature.
- Chemistry enters only as a hydrophobic fraction.
#interfaces-and-assemblies
A crystal is full of contacts between neighbouring molecules and most of them mean nothing. Real interfaces are larger, with half of all crystal contacts burying less than four hundred square ångström on each side, and they are also different in character: greasy in the middle with polar interactions around the rim, better packed, and made of residues conserved across the family. Because a real interface is stabilised by burying hydrophobic surface, the free energy of association scales roughly with that area, at about twenty-five calories per square ångström.
= ΔG ≈ -γ A_{\text{hydrophobic}}-n_{\text{HB}} ΔG_{\text{HB}}+ΔG_{\text{entropy}} || Energy of association
= K_d = e^{ΔG/RT} || Strength from the energy
= \text{half of crystal contacts bury less than 400 Å}^2 || Why size discriminates
@ jones1996 janinchothia1990 krissinelhenrick2007 ponstothornton2003
? The size and chemistry of an interface, the strength it implies, and whether it is likely to be real.
+ Puts the distinction between real interfaces and crystal contacts on numbers.
+ The energy follows the measured scaling with buried hydrophobic surface.
- Conservation and packing quality enter as single parameters.
- The geometry of the interface is not modelled at all.
#surface-electrostatics
Charges on a protein are screened by the ions around it, and the Debye length says how far their field reaches: about eight ångström at the salt concentration of a cell, so electrostatic steering works only over a short distance. Even so, enzymes such as superoxide dismutase use exactly that to pull a substrate in faster than diffusion alone would allow. Inside the protein the dielectric constant is low, so burying a charge without a partner costs several kilocalories per mole, and that is why buried ionisable groups have pKa values shifted by units from their values in water.
= κ^{-1} = \sqrt{\frac{ε ε_0 k_B T}{2 N_A e^2 I}} || Debye screening length
= φ(r) = φ_0 \frac{R}{r} e^{-(r-R)/κ^{-1}} || Screened potential outside a sphere
= ΔG_{\text{Born}} = \frac{q^2}{2}(\frac{1}{ε_{\text{in}}}-\frac{1}{ε_{\text{water}}})\frac{1}{a} || Cost of burying a charge
= ΔpK_a = \frac{ΔG}{2.303 R T} || The shift that follows
@ debyehuckel1923 getzoff1983 warshel1984 bashfordkarplus1990
? How far the field of a charged protein reaches, and what burying a charge costs.
+ Uses the real screening length and the Born expression, with temperature and salt.
+ Connects the electrostatics to a measurable pKa shift.
- The protein is a uniform sphere, not a shaped low-dielectric body.
- Specific ion binding and the detail of the Poisson-Boltzmann treatment are left out.
#docking-scoring
Docking has two parts that fail in different ways. The search may never produce a pose close to the truth, or it may produce one and bury it among better scoring wrong ones. A good scoring function falls as the pose approaches the correct one, giving a funnel, and the usual test is whether a pose within two ångström appears among the top few. In virtual screening the measure is enrichment, the factor by which actives are concentrated at the top of the ranked list, and in practice that factor is a few to a few tens rather than the thousandfold that would be needed to replace experiment.
= \text{score} ∝ -\text{funnel depth}+\text{noise} || What a scoring function must do
= \text{success: a pose within 2 Å among the top ranked} || Standard criterion
= \text{enrichment} = \frac{\text{actives in the top } x\%}{x\% \text{ of all actives}} || Measure for screening
@ kuntz1982 warren2006 wang2016dock scior2012
? Whether the right pose is produced and whether the score can pick it out, and the enrichment in a screen.
+ Separates sampling failure from scoring failure, which is the key distinction.
+ Enrichment is reported as the modest factor it really is.
- Poses and scores are generated from a model funnel rather than by docking.
- Solvation and protein flexibility, the usual reasons scoring fails, are not modelled.
#conformational-change
Comparing two states of the same molecule is not a superposition problem, because the answer depends on what is superposed: superposing on the whole molecule spreads a domain rotation across every residue and hides where the movement is. The difference distance matrix avoids the question entirely, since distances within a rigid domain do not change however the domain moves, so blocks on the diagonal stay near zero while blocks off the diagonal do not. That pattern locates hinges directly, and the deviation measured within each domain confirms them.
= D_{ij} = |\mathbf{r}_i-\mathbf{r}_j|_{B}-|\mathbf{r}_i-\mathbf{r}_j|_{A} || Difference distance matrix
= \text{no superposition is needed} || Why it is used
= \text{r.m.s.d. depends on the atoms chosen for superposition} || The pitfall it avoids
@ nishikawa1972 schneider2000 gerstein1998 hayward1998
? Where a molecule changed between two states, and whether the change is a hinge or a general breathing.
+ Computes the difference distance matrix, which needs no superposition.
+ Compares superpositions on the whole molecule and on each domain.
- The two states are made by rotating a model chain rather than taken from real structures.
- Side-chain and loop rearrangements are not included.
#structural-alignment
Structures are conserved far longer than sequences, so comparing shapes finds relatives that sequence searching misses entirely. An alignment is scored by how many residues can be matched and how closely, and the length-normalised score of Zhang and Skolnick is constructed so that the same value means the same thing whatever the size of the protein: above about 0.5 the fold is the same. Below twenty-five percent sequence identity, the twilight zone where sequence comparison becomes unreliable, is exactly where structural comparison earns its keep.
= \text{TM} = \frac{1}{N}\sum_i \frac{1}{1+(d_i/d_0)^2} || Length-normalised score
= d_0 = 1.24(N-15)^{1/3}-1.8 || The normalising distance
= \text{same fold when TM} > 0.5 || Criterion
@ holmsander1993 shindyalov1998 zhangskolnick2005 rost1999
? How much of two structures can be matched, how closely, and whether they share a fold.
+ The criterion for the same fold is the published, length-independent one.
+ Shows the twilight zone where only structure can decide.
- The alignment itself is not computed; its outcome is parameterised.
- Only the backbone is considered.
#point-group-assemblies
Identical subunits that bind each other in the same way must produce a symmetric assembly, and closed assemblies of identical subunits can only have the cyclic, dihedral and cubic point symmetries. That is why almost every complex in the databases falls into that short list, and why a reported assembly with an impossible symmetry is usually a mistake. Because several interfaces form at once, assembly switches on steeply with concentration, so a complex can be fully formed at one concentration and absent at a tenth of it.
= \text{closed symmetries: } C_n,\ D_n,\ T,\ O,\ I || What is possible
= n_{\text{contacts}} = n_{\text{subunits}} \text{ around an axis of order three or more, } \frac{n_{\text{subunits}}}{2} \text{ across a twofold axis} || Contacts of each kind
= f = \frac{1}{1+(K_d/c)^h} || Assembly against concentration
@ monod1965 goodsellolson2000 levy2008 ahnert2015
? The composition, buried area and assembly energy of a symmetric complex, and how much is assembled at a given concentration.
+ Lists the symmetries that closed assemblies can actually have.
+ Shows why assembly is steep in concentration.
- Assembly is treated as a single cooperative step rather than a pathway.
- Interface energies are estimated from area alone.
`);

/* Theory, equations and reference keys: charge, pKa and electrostatics. */
QSeq.notes(String.raw`
#titratable-groups
Seven kinds of group change their charge over the range of pH that life uses: the two termini and the side chains of aspartate, glutamate, histidine, cysteine, tyrosine, lysine and arginine. Each follows the Henderson and Hasselbalch relation about its own pKa, and because that relation is a logistic curve, a group is essentially fully charged two units past its pKa and essentially neutral two units before it. Histidine is the only side chain whose model pKa sits inside the physiological range, which is why it does most of the proton chemistry in enzymes and most of the pH sensing in proteins. Buffering is largest where a group is half ionised, and it is the derivative of the titration curve rather than the curve itself.
= pH = pK_a + log\frac{[\text{A}^-]}{[\text{HA}]} || Henderson and Hasselbalch
= f_{\text{HA}} = \frac{1}{1+10^{pH-pK_a}} || Fraction still protonated
= β = ln(10)\, f(1-f)\, n || Buffering capacity of n such groups
@ tanford1957 nozakitanford1967 thurlkill2006 grimsley2009 edgcomb2002
? The charge and buffering of a titratable group as the pH is changed.
+ Uses measured model-compound pKa values for each group.
+ Buffering is computed as the derivative rather than quoted.
- Treats every group as independent, which is wrong once they are close together.
- Model pKa values vary by a tenth or two between the published sets.
#pka-shifts
Moving a charge from water into the interior of a protein costs Born desolvation energy, and because the interior has an effective dielectric constant of perhaps four to twenty rather than eighty, the cost runs to several kilocalories per mole. The consequence is that a buried acid holds its proton far longer than it would in solution and a buried base gives one up early: shifts of three to five units are routine in catalytic sites, and the record holders in engineered staphylococcal nuclease exceed five. Neighbouring charges and hydrogen bonds to the ionised form push the pKa back the other way, so a real site is the sum of a large desolvation term and several interaction terms that partly cancel.
= ΔG_{\text{Born}} = \frac{332 z^2}{2a}(\frac{1}{ε_{in}}-\frac{1}{ε_{w}}) || Desolvation of a buried charge
= U_{ij} = \frac{332 z_i z_j}{εr}exp(-\frac{r}{λ_D}) || Screened interaction with a neighbour
= ΔpK_a = \frac{ΔG}{2.303RT} || Shift in pKa from the energy
@ tanford1972 bashfordkarplus1990 garciamoreno1997 harms2009 isom2011
? The pKa of a group inside a protein, built from desolvation, neighbouring charges and hydrogen bonding.
+ Keeps the desolvation and interaction terms separate so their sizes can be compared.
+ Uses an effective dielectric constant that the user can vary, as the literature requires.
- A single effective dielectric constant is a crude stand-in for a Poisson and Boltzmann calculation.
- Conformational relaxation around the charge is not modelled.
#protein-titration-curve
Titrating a whole protein measures every group at once, and the result is the net charge as a function of pH, its zero crossing at the isoelectric point, and the buffering capacity along the way. Calculated from model pKa values the isoelectric point is usually within half a unit of the measured one, and the discrepancy is itself the sum of all the shifts the structure imposes. Linderstrøm-Lang's treatment of a protein as a uniformly charged sphere was the first attempt to do better, and it already captured the main effect: charging a protein makes it harder to charge further, so real titration curves are broader than the sum of independent groups.
= Z(pH) = \sum_i \frac{z_i}{1+10^{z_i(pH-pK_i)}} || Net charge from all the groups
= Z(pI) = 0 || Definition of the isoelectric point
= β = -\frac{dZ}{d pH} || Buffering capacity of the protein
@ linderstromlang1924 tanfordkirkwood1957 nozakitanford1967 kozlowski2016 pace2009
? The net charge, isoelectric point and buffering of a whole sequence as a function of pH.
+ Computed from the real composition of the chosen sequence.
+ Allows a uniform shift of the acids and bases to mimic the effect of a structure.
- Groups are independent, so the curve is slightly too steep.
- The isoelectric point of a folded protein differs from the sequence value by a few tenths.
#ph-rate-profile
An enzyme that needs one group ionised and another protonated has a rate that rises on one side and falls on the other, giving a bell whose limbs are set by the two pKa values. Reading them off is the oldest way to identify catalytic residues, and chymotrypsin's limbs near six and nine, for the catalytic histidine and the buried amino terminus, are the textbook case. The method assumes that the ionisations are independent of each other and that only catalysis, not binding, changes with pH; when substrate binding is also pH-dependent the profile reports a mixture, which is why the experiment is done at saturating substrate wherever possible.
= k(pH) = \frac{k_{max}}{(1+10^{pK_1-pH})(1+10^{pH-pK_2})} || Bell-shaped profile
= k_{max} \text{ at } pH = \frac{pK_1+pK_2}{2} || Where the rate peaks
= \frac{k}{k_{max}} = f_1 f_2 || Product of the two ionisation states
@ dixonwebb1979 fersht1999 bender1964 knowles1976 cleland1977
? The pH dependence of an enzyme rate and the pKa values of the groups responsible.
+ The two limbs can be switched on separately to see what each contributes.
+ The width at half height is computed, which is the diagnostic for two groups.
- Assumes the ionisations are independent and that the enzyme does not unfold.
- Gives apparent pKa values, which need not be those of any single residue.
#proton-linked-binding
If a ligand binds better to the protonated form of a protein, then the affinity depends on pH and binding takes protons out of solution. Wyman's linkage relations make this exact: the number of protons taken up on binding equals the derivative of the logarithm of the binding constant with pH, and the total shift in affinity is set by the change in pKa. Haemoglobin is the classic example, where oxygen binding releases protons and gives the Bohr effect, but the same arithmetic applies to every drug that titrates near neutrality, and it is why affinities measured in different buffers can differ by an order of magnitude.
= \frac{d log K}{d pH} = -Δν_{\text{H}} || Wyman linkage relation
= K_d(pH) = K_d^0\frac{1+10^{pH-pK_{free}}}{1+10^{pH-pK_{bound}}} || Affinity from the two pKa values
= ΔG = RT ln K_d || Free energy of binding
@ wyman1964 wyman1990 baldwin1980 schellman1975 onufriev2001
? How the affinity of a complex depends on pH and how many protons are taken up when it forms.
+ Uses the exact linkage relation rather than an empirical fit.
+ Shows the proton uptake and the affinity on the same model.
- One ionisable group is assumed unless several are set to be identical.
- Conformational changes that accompany binding are not treated separately.
#ph-and-stability
A protein is most stable at the pH where its charges are best arranged and unfolds at both extremes. Acid denaturation is the easier of the two to understand: below pH three every carboxylate has taken its proton, so the folded state must hold twenty or thirty like charges in a small volume. The repulsion is relieved in the open chain, so the unfolded state wins. The test is to add salt: if the protein refolds at low pH when the ionic strength is raised, the denaturation was electrostatic, and that experiment is how the A state of apomyoglobin and the molten globules of the nineteen eighties were characterised.
= ΔG(pH) = ΔG_{max} - \frac{(pH-pH_{opt})^2}{w^2} || Stability curve against pH
= ΔG_{\text{el}} = -κ Z^2 || Repulsion from net charge
= f_{\text{folded}} = \frac{1}{1+exp(-ΔG/RT)} || Folded fraction
@ pace1990 goto1990 whitten2000 tanford1970 privalov1986
? How the stability and folded fraction of a protein change with pH, and where it unfolds.
+ The charge repulsion is computed from the real sequence at each pH.
+ Both acid and alkaline limbs come out of the same expression.
- The quadratic form of the stability curve is empirical.
- Specific ion binding, which matters at low pH, is not included.
#salt-and-screening
Ions in solution gather around a charge and hide it beyond the Debye length, which is about eight ångströms at the ionic strength of a cell and under four at the ionic strength of sea water. That is only two or three residues, so charges on a protein surface barely feel each other under physiological conditions, and only buried or paired charges keep their full strength because water and salt cannot reach them. The same screening is why salt weakens electrostatic steering, why acid denaturation is salt-reversible, and why an experiment done in ten millimolar buffer can disagree with one done in a hundred and fifty.
= λ_D = \frac{3.04}{\sqrt{I}} \text{ Å} || Debye length in water at 25 °C
= U(r) = \frac{332 z_1 z_2}{εr}exp(-\frac{r}{λ_D}) || Screened Coulomb energy
= I = \frac{1}{2}\sum_i c_i z_i^2 || Ionic strength of the solution
@ debyehuckel1923 record1978 anderson1995 honignicholls1995 israelachvili2011
? How strongly salt screens an interaction between two charges at a given separation.
+ The valency of the salt is handled through the ionic strength, as it should be.
+ Reports the shift in pKa the interaction would cause, which makes its size concrete.
- Debye and Hückel theory assumes point ions and a uniform dielectric.
- Specific ion effects, the Hofmeister series, are outside the model.
#electrostatic-steering
Two proteins whose interfaces carry opposite charges find each other faster than diffusion alone would allow, because the long-range attraction funnels approaches that would otherwise miss. Barnase and barstar associate at close to ten to the ninth per molar per second at low salt, some three orders of magnitude above an uncharged pair of the same size, and the rate falls by two orders when the salt is raised to half a molar. The charges change the rate of approach and, through it, the affinity, and there is a clean experimental signature: the on rate depends strongly on salt and the off rate hardly at all.
= k_{on} = k_0 exp(-\frac{U}{RT}) || Rate enhanced by the interaction energy
= k_{\text{diff}} = 4πDR N_A || Smoluchowski limit for two spheres
= \frac{1}{k_{on}} = \frac{1}{k_0 exp(-U/RT)}+\frac{1}{k_{\text{diff}}} || Reaching the partner and reacting, one after the other
= U(R) = \frac{332 z_1 z_2}{εR}exp(-\frac{R}{λ_D}) || Energy at closest approach
@ schreiberfersht1996 schreiber2009 janin1997 zhou2001 vijayakumar1998
? How much an attraction between two charged proteins speeds up their association, and how salt removes it.
+ The rate can never pass the diffusion limit, which is itself raised by the attraction.
+ The salt dependence is the measurable that distinguishes steering from everything else.
- A single effective charge product stands in for the real charge distributions.
- Rotational steering, which sets the uncharged baseline rate, is a parameter rather than a calculation.
#salt-bridges
An ion pair looks like an obvious way to hold a protein together, and measurement keeps saying it is worth less than it looks. Both partners must shed their hydration before they can approach, and the desolvation nearly cancels the Coulomb attraction, leaving a few tenths of a kilocalorie per mole for a typical surface pair and sometimes nothing at all. Buried and networked bridges are different: the desolvation is paid once for the whole network, so each additional partner is nearly free, and the ion-pair networks that stitch together proteins from hot springs are worth several kilocalories each. That is why thermophilic proteins have more and larger networks rather than more individual pairs.
= ΔG_{\text{net}} = U_{\text{Coul}} + ΔG_{\text{desolv}} - TΔS || What a salt bridge is worth
= ΔG_{\text{desolv}} = 2ΔG_{\text{Born}}f_{\text{buried}} || Both partners pay
= ΔΔG_{\text{int}} = ΔG_{\text{WT}} + ΔG_{\text{double}} - ΔG_{\text{1}} - ΔG_{\text{2}} || Coupling measured in a cycle
@ hendsch1994 waldburger1995 makhatadze2003 kumarnussinov2002 schueler1995
? The net worth of an ion pair once desolvation and the entropy of fixing it are subtracted.
+ Adds the three competing terms explicitly instead of quoting a single number.
+ Shows why burial helps a network and hurts an isolated pair.
- Uses a Born estimate of desolvation rather than a numerical solution.
- The entropy cost is an empirical constant per pair.
#charge-and-solubility
A protein at its isoelectric point carries no net charge and nothing keeps its neighbours away, so its solubility passes through a minimum there. Away from that point, charge repulsion raises solubility, and salt first helps by screening attraction between opposite patches and then hurts by competing for water: salting in followed by salting out, with the turning point at a few tenths molar. Cohn's equation makes the salting-out part a straight line of the logarithm of solubility against salt concentration, and ammonium sulfate is the classic precipitant because it salts out hard without denaturing. Crystallographers work on the edge of that line, usually within half a unit of the isoelectric point.
= log S = log S_0 + \frac{AZ^2\sqrt{I}}{1+\sqrt{I}} - K_s I || Salting in and salting out
= S_{min} \text{ at } pH = pI || Solubility minimum at the isoelectric point
= K_s = \text{constant of the salt} || Cohn constant
@ cohn1943 arakawa1985 ries1989 kramer2012 trevino2008
? The solubility of a protein as a function of pH and salt, and where it will precipitate.
+ Salting in and salting out are separate terms, so the optimum is found rather than assumed.
+ The net charge comes from the real sequence at the chosen pH.
- The coefficients are empirical and protein-specific in reality.
- Aggregation kinetics, which decide what actually comes out of solution, are not modelled.
`);

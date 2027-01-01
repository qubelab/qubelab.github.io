/* Theory, equations and reference keys: structures from NMR. */
QSeq.notes(String.raw`
#noe-buildup
Two protons close together exchange magnetisation through space, and the rate of that exchange falls as the inverse sixth power of their separation. The steepness is what makes the effect a ruler and also what limits it: a factor of two in the measured peak volume is only twelve percent in distance, so volumes are usually turned into loose upper limits rather than exact distances. Beyond about six ångström nothing is seen. Magnetisation passed on through a third proton, called spin diffusion, makes peaks stronger than they should be and distances shorter, which is why short mixing times or full relaxation matrix treatments are used.
= σ = \frac{1}{10}(\frac{μ_0}{4π})^2 \frac{γ^4 ħ^2}{r^6}(\frac{6τ_c}{1+4ω^2τ_c^2}-τ_c) || Cross-relaxation rate
= \frac{r_1}{r_2} = (\frac{V_2}{V_1})^{1/6} || Distance from a reference pair
= \frac{Δr}{r} = \frac{1}{6}\frac{ΔV}{V} || Why volumes need not be accurate
@ overhauser1953 solomon1955 wuthrich1986 keeplerclore1989
? The build-up of a cross peak with mixing time, and the distance that the peak volume implies.
+ The rate is computed from the real expression, not a scaled guess.
+ Shows how spin diffusion shortens apparent distances.
- Spin diffusion is added as a simple second-order term rather than a relaxation matrix.
- Internal motion of the two protons is not included.
#chemical-shift-index
Backbone chemical shifts depend on the local conformation in a way that is now well calibrated: a helix moves the alpha carbon downfield by about three parts per million and the beta carbon upfield, while a strand does the opposite. Taking the difference of several nuclei sharpens the signal, and smoothing along the sequence turns it into an assignment of helices and strands. This is the first thing done with a new set of assignments, because it needs no distances at all, and modern programs use the same shifts to predict backbone angles directly.
= Δδ = δ_{\text{obs}}-δ_{\text{coil}} || Secondary chemical shift
= \text{CSI} = Δδ(C_α)-Δδ(C_β)+Δδ(C') || A consensus index
= \text{helix: } Δδ(C_α) ≈ +3\text{ ppm} || Calibration
@ wishartsykes1994 spera1991 shen2009 wishartcoil1995
? Which residues are in helices and which in strands, from the shifts alone.
+ Uses the measured secondary shifts of three backbone nuclei.
+ Shows how noise and smoothing limit the detection of short elements.
- Random-coil values are taken as sequence-independent, which is an approximation.
- Proline and the residue before it, which behave differently, are not treated separately.
#scalar-coupling-angles
A coupling through three bonds depends on the dihedral angle between them according to the relation Karplus derived, a cosine squared with two further terms. One coupling therefore restrains the backbone, but usually to two or four possible angles, and the curve is flat near zero and a hundred and eighty degrees where it says almost nothing. A helix at about minus sixty degrees happens to sit where the curve is steep, which is why the restraint is useful there. Motion about the angle always averages the coupling towards the middle of its range.
= ^3J(θ) = Acos^2θ+Bcosθ+C || Karplus relation
= θ = φ-60° || For the amide to alpha proton coupling
= ⟨J⟩ = \int J(θ) p(θ) dθ || Averaging over motion
@ karplus1959 karplus1963 pardi1984 vuister1993
? The coupling expected for a given angle, and which angles a measured coupling allows.
+ Shows the ambiguity honestly: several angles fit one coupling.
+ Motional averaging is computed rather than mentioned.
- The parameters are fixed for each curve and not refined against the data.
- Only the backbone angle is treated, not the side-chain dihedrals.
#residual-dipolar-couplings
In an isotropic solution dipolar couplings average to zero. Dissolve the molecule in a dilute liquid crystal or stretched gel so that it is aligned by a fraction of a percent, and they do not: each coupling then reports the angle of that bond to the alignment frame of the whole molecule. Because the reference is global rather than local, these couplings fix the relative orientation of domains that no short distance can reach. One alignment leaves an ambiguity, so two or more different media are used, and agreement is reported as a quality factor.
= D(θ,φ) = D_a(3cos^2θ-1+\frac{3}{2}Rsin^2θcos 2φ) || Coupling in the alignment frame
= Q = \frac{\text{r.m.s.}(D_{\text{obs}}-D_{\text{calc}})}{\text{r.m.s.}(D_{\text{obs}})} || Quality factor
= D_a ∝ \text{degree of alignment} || Why a dilute medium suffices
@ tolman1995 tjandrabax1997 cornilescu1998 bax2003
? The couplings expected from a structure and how well they agree with those measured.
+ Shows the global nature of the restraint by turning one domain.
+ The quality factor is the one used in the literature.
- Bond vectors are drawn at random rather than taken from a real structure.
- Only one alignment medium is simulated at a time.
#backbone-dynamics
Three measurements on each amide nitrogen, the two relaxation rates and the Overhauser enhancement, can be turned into one amplitude and one time for the local motion, which is the model-free treatment of Lipari and Szabo. The amplitude, the square of the order parameter, runs from near one in the rigid core to below a half in loops and tails. Motion on the microsecond scale adds only to the transverse rate, so it shows up as an unusually large ratio of the two rates and must be separated before that ratio is read as a size.
= J(ω) = \frac{2}{5}(\frac{S^2 τ_c}{1+ω^2τ_c^2}+\frac{(1-S^2)τ}{1+ω^2τ^2}) || Model-free spectral density
= R_1 = \frac{d^2}{4}(J(ω_H-ω_N)+3J(ω_N)+6J(ω_H+ω_N))+c^2 J(ω_N) || Longitudinal rate
= R_2 = \frac{d^2}{8}(4J(0)+J(ω_H-ω_N)+3J(ω_N)+6J(ω_H)+6J(ω_H+ω_N))+\frac{c^2}{6}(4J(0)+3J(ω_N)) || Transverse rate
= S^2 = (\frac{cosθ_0(1+cosθ_0)}{2})^2 || A bond that moves freely inside a cone of half-angle θ₀
@ lipariszabo1982 kaybax1989 palmer2004 mandel1995
? The relaxation rates and enhancement of an amide group, and the amplitude of its local motion.
+ The rates are computed from the full expressions with dipolar and anisotropy terms.
+ Chemical exchange can be added, and its effect on the ratio is visible.
- One bond is treated at a time, with isotropic tumbling of the molecule.
- Motion on the microsecond scale is added as a constant rather than modelled.
#restrained-calculation
A structure is produced by starting from an extended or random chain and letting the restraints, together with the chemistry, pull it into shape, usually by simulated annealing. What decides success is not the total number of restraints but how many of them are long-range, meaning between residues far apart in the sequence: those fix the fold, while short-range ones mostly repeat what the secondary structure already says. Below about one long-range restraint per residue the fold is usually not determined, and surveys of deposited structures show accuracy improving steeply with that number.
= E = E_{\text{chem}}+\sum_{\text{restraints}} k (r-r_0)^2_{>} || Target function
= \text{accuracy} \text{ improves with long-range restraints per residue} || What matters
= \text{violations} < 0.5\text{ Å expected in a good structure} || Practical check
@ nilges1988 cloregronenborn1998 brunger1986 doreleijers1999
? How accurate and how precise a structure can be for a given number of restraints.
+ Separates long-range from local restraints, which is the distinction that matters.
+ Convergence is reported as the share of calculations that succeed, as in practice.
- The relation between restraints and accuracy is a calibration from surveys, not a real calculation.
- Restraint violations are summarised rather than listed.
#structure-bundles
An NMR structure is published as a bundle of models that all satisfy the data, and the spread of the bundle is a statement about how much freedom the restraints leave, not about how correct they are. A restraint that is slightly wrong in the same way in every calculation gives a tight bundle in the wrong place. Tails and loops are usually loose because no restraints reach them, which inflates the overall spread even when the core is well defined, so the core is reported separately.
= \text{precision} = ⟨\text{r.m.s.d. to the mean}⟩ || Spread of the bundle
= \text{accuracy} = \text{r.m.s.d. of the mean to the truth} || A different quantity
= \text{report the core separately from the tails} || Standard practice
@ cloregronenborn1998 spronk2003 nabuurs2006 kleywegt2007
? The spread of the bundle, the accuracy of its mean and how the two differ.
+ Shows that a tight bundle can be systematically wrong.
+ The core and the tails are treated separately, as they should be.
- Models are made by adding noise to one structure rather than by calculation.
- Only backbone positions are considered.
#paramagnetic-restraints
An unpaired electron broadens nearby signals and, if it is anisotropic, shifts those further away. The broadening follows the same inverse sixth power as the Overhauser effect, but the electron magnetic moment is some six hundred times that of a proton, so the same rate is reached much further out, and restraints to about thirty-five ångström become available. Lanthanides add pseudocontact shifts, which carry direction as well as distance, and nitroxide tags give broadening alone. The price is a tag that must be attached and may perturb the structure.
= Γ_2 = \frac{1}{15}(\frac{μ_0}{4π})^2 \frac{γ_H^2 g^2 μ_B^2 S(S+1)}{r^6}(4τ_c+\frac{3τ_c}{1+ω_H^2τ_c^2}) || Solomon-Bloembergen broadening
= δ_{\text{pcs}} = \frac{1}{12π r^3}(Δχ_{ax}(3cos^2θ-1)+\frac{3}{2}Δχ_{rh}sin^2θcos 2φ) || Pseudocontact shift
= r ∝ Γ_2^{-1/6} || Distance from the rate
@ solomon1955 battiste2000 clore2009 otting2010
? The broadening and shift expected at a given distance, and how far the method reaches.
+ Different centres are compared with their real electron spins.
+ Shows that the reach depends on which centre is used, not on the method.
- The tag is treated as a point, while real tags move on a tether.
- Correlation times are set by hand rather than measured.
#chemical-shift-perturbation
Adding a partner a little at a time and watching which signals move is the simplest NMR experiment on binding. The pattern of shifts gives the surface involved, and the shape of the curve gives the strength, provided the dissociation constant is comparable with the protein concentration. Much tighter than that and the titration becomes two straight lines whose crossing gives the stoichiometry but not the strength. Peaks that broaden and disappear usually mean exchange on the intermediate timescale, which is itself informative.
= Δδ_{\text{obs}} = Δδ_{\text{max}} \frac{[PL]}{[P]_{\text{tot}}} || Shift follows the bound fraction
= [PL] = \frac{(P+L+K_d)-\sqrt{(P+L+K_d)^2-4P L}}{2} || Bound concentration
= Δδ = \sqrt{Δδ_H^2+(0.14 Δδ_N)^2} || Combined shift of the two nuclei
@ williamson2011 fielding2007 zuiderwegcsp2002 pellecchia2008
? The titration curve, the dissociation constant fitted from it, and which part of the molecule binds.
+ Shows the limit set by the protein concentration, which is often forgotten.
+ The bound fraction is computed from the exact quadratic, not an approximation.
- Only one binding site is modelled, with no cooperativity.
- Peaks lost to intermediate exchange are discussed but not simulated.
#size-limit-in-nmr
Transverse relaxation grows almost in proportion to the mass, so lines broaden as a molecule tumbles more slowly, and every magnetisation transfer in an experiment costs signal at that rate. That is the size limit of the method. Replacing most protons with deuterium removes much of the relaxation, and the TROSY method of Pervushin and co-workers keeps the narrow component of the amide doublet, where the dipolar and anisotropy mechanisms partly cancel; that cancellation is most complete near a gigahertz, which is why the highest fields matter most for large assemblies. Labelling only methyl groups extends the range further.
= R_2 ∝ τ_c ∝ M || Why lines broaden with size
= \text{signal} = e^{-R_2 t_{\text{transfer}}} || Cost of each transfer step
= \text{TROSY: the dipolar and anisotropy terms cancel in one component} || How the limit is pushed
@ pervushin1997 tugarinovkay2003 wider2003 fiaux2002
? The linewidth and the signal left after a transfer, for a given size, field and labelling.
+ The nitrogen rate comes from the same spectral density used for dynamics; the proton adds 4 per second per nanosecond of tumbling.
+ Shows that the benefit of TROSY depends on the field.
- The gain from TROSY is a calibrated factor rather than a two-spin calculation.
- Methyl labelling is included only as an overall scaling.
`);

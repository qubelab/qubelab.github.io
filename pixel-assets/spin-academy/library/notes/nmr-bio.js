/* Theory, equations and reference keys: biomolecular NMR. */
QSeq.notes(String.raw`
#hnco
Successive INEPT steps carry magnetization from the amide proton to ¹⁵N and to the carbonyl of the preceding residue, and back. Large one-bond couplings make this the most sensitive triple-resonance experiment.
= ^1H^N → ^{15}N → ^{13}C'(t_1) → ^{15}N(t_2) → ^1H^N(t_3) || Out-and-back pathway
= A = sin^2(2π\,^1J_{NC'} T) || Transfer efficiency for constant time 2T (¹J_NC′ ≈ 15 Hz)
@ kay1990 ikura1990
? Correlation of each amide with the carbonyl carbon of the preceding residue.
+ Most sensitive and best resolved triple-resonance experiment.
- Only sequential information.
- Needs ¹³C and ¹⁵N labelling.
#hncaco
The carbonyl is reached through Cα, so both the residue itself and the preceding one appear. Combined with HNCO it links neighbouring residues through C′.
= N_i → Cα_{i}, Cα_{i-1} → C'_{i}, C'_{i-1} || Correlations obtained
= A_i ∝ sin(2πJ_{NCα}T) cos(2π\,^2J_{NCα}T) || Intraresidue transfer with ¹J ≈ 11 Hz and ²J ≈ 7 Hz
@ clubb1992
? Correlation of each amide with the carbonyls of its own and the preceding residue.
+ Together with HNCO it links residues through carbonyl shifts.
- Low sensitivity because Cα relaxes fast.
- Poor for large proteins without deuteration.
#hnca
Amide nitrogen couples to its own Cα and, more weakly, to the preceding Cα. Each amide therefore shows two peaks that connect the sequence.
= A_i ∝ sin(2π\,^1JT) cos(2π\,^2JT), \quad A_{i-1} ∝ cos(2π\,^1JT) sin(2π\,^2JT) || Transfer amplitudes for the two pathways
@ kay1990 ikura1990
? Correlation of each amide with its own Cα and that of the preceding residue.
+ Sensitive way to walk along the backbone.
- Cα shifts overlap for many residue types.
- Needs HN(CO)CA to tell the two peaks apart.
#hncoca
Transfer through the carbonyl selects only the preceding residue. Comparison with HNCA tells the two Cα peaks apart.
= ^1H^N_i → ^{15}N_i → ^{13}C'_{i-1} → ^{13}Cα_{i-1} || Pathway
@ bax1991
? Correlation of each amide with the preceding Cα only.
+ Removes the ambiguity in HNCA.
- No intraresidue peak, so it is of little use alone.
#hncacb
Cα and Cβ shifts of the residue and its predecessor are recorded with opposite signs. The pair of shifts identifies the residue type and position.
= Cα: cos^2(2πJ_{CC}T_{C}), \quad Cβ: -sin^2(2πJ_{CC}T_{C}) || Amplitudes after Cα–Cβ mixing of length 2T_C (J ≈ 35 Hz)
@ wittekind1993
? Correlation of each amide with the Cα and Cβ of its own and the preceding residue.
+ Cβ shifts identify residue types.
+ One experiment can give most assignments.
- Less sensitive than HNCA.
- Needs deuteration above about 20–25 kDa.
#cbcaconh
Magnetization starts on side-chain protons and passes through Cβ and Cα to the carbonyl and the next amide. Only the preceding residue appears.
= Hβ,Hα → Cβ,Cα → Cα → C' → N → H^N || Transfer pathway
@ grzesiek1992
? Correlation of each amide with the preceding Cα and Cβ.
+ Clean partner of HNCACB with good sensitivity for small proteins.
- Starts on side-chain protons, so it fails for deuterated proteins.
- Sequential peaks only.
#ccconh
Isotropic ¹³C mixing spreads side-chain magnetization to Cα before transfer to the next amide. All aliphatic carbons of the preceding residue are observed.
= H_{sc} → C_{sc} → (TOCSY) → Cα → C' → N → H^N || Transfer pathway
@ montelione1992 grzesiek1993
? All aliphatic side-chain carbon shifts of the preceding residue.
+ Assigns side chains directly from well-resolved amides.
- Long carbon mixing loses signal.
- Limited to small proteins.
- Stops at prolines.
#trosy
Dipolar and shift-anisotropy relaxation interfere. For one of the four ¹H–¹⁵N multiplet components they nearly cancel at high field, which keeps large proteins visible.
= R_2 = (p^2 + δ_N^2 ∓ 2C pδ_N)·4J(0) + … || Relaxation of the two ¹⁵N components with cross-correlation factor C = (3cos²Θ − 1)/2
= p = \frac{μ_0 γ_Hγ_Nħ}{8π\sqrt{2} r^3}, \quad δ_N = \frac{γ_N B_0 Δσ_N}{3\sqrt{2}} || Dipolar and shift-anisotropy terms
@ pervushin1997
? The narrowest of the four N–H multiplet components.
+ Opens solution NMR to complexes of 100 kDa and more.
+ Works best near 1 GHz.
- Discards part of the signal.
- No advantage for small proteins.
- Needs deuteration and high field.
#ipap-rdc
In-phase and antiphase spectra are added and subtracted so that each doublet component appears alone. Splittings measured in an aligning medium contain the residual dipolar coupling.
= D(θ,φ) = D_a [(3cos^2θ - 1) + \frac{3}{2} R sin^2θ cos2φ] || Dependence on bond orientation in the alignment frame
= ^1J_{obs} = ^1J + ^1D || Observed splitting
@ ottiger1998 tjandra1997
? Change of the N–H splitting in a weakly aligned sample, which gives residual dipolar couplings.
+ Long-range information on bond orientation, complementary to NOE distances.
- Needs an alignment medium that does not bind the protein.
- Several orientations fit one value.
#hnha
The ratio of cross to diagonal intensity gives the three-bond coupling between amide and α protons. The Karplus relation converts it to the backbone angle φ.
= \frac{S_{cross}}{S_{diag}} = -tan^2(2π\,^3J_{HNHα} ζ) || Quantitative J correlation with delay ζ
= ^3J = A cos^2(φ - 60°) + B cos(φ - 60°) + C || Karplus relation
@ vuister1993 karplus1959
? ³J(HN,Hα) of each residue, which gives the φ backbone angle.
+ Quantitative from one ratio of peak intensities.
- Up to four φ angles match one coupling.
- Relaxation makes values too small in larger proteins.
#noesy-hsqc
NOE cross peaks are spread into a third dimension by the ¹⁵N shift. Sequential amide distances separate helices from strands.
= I_{NOE} ∝ \frac{τ_c τ_m}{r^6} || Initial build-up for slowly tumbling molecules
@ marion1989
? Protons near each amide, separated by the ¹⁵N shift.
+ Resolves NOE overlap in proteins.
+ Shows helices and strands at a glance.
- Long 3D experiment.
- The second proton remains unassigned.
- Spin diffusion.
#hdx-nmr
Amide protons are replaced by deuterium when the protein is dissolved in D₂O. Slow exchange shows that a site is hydrogen bonded or buried.
= I(t) = I_0 e^{-k_{ex}t} || Peak decay
= PF = \frac{k_{int}}{k_{ex}}, \quad ΔG = RT ln PF || Protection factor and opening free energy in the EX2 limit
@ bai1993
? Rate at which each amide proton exchanges with solvent, which reports protection by hydrogen bonds.
+ Residue-level stability and rare opening events under native conditions.
- Slow kinetics can take days.
- The exchange regime (EX1 or EX2) must be known.
- PH matters.
#titration
In fast exchange peaks move with the bound fraction. Fitting the shift against ligand concentration gives the dissociation constant.
= Δδ_{obs} = Δδ_{max} \frac{(P + L + K_D) - \sqrt{(P + L + K_D)^2 - 4P L}}{2P} || Single-site binding with total concentrations P and L
= Δδ = \sqrt{Δδ_H^2 + (αΔδ_N)^2} || Combined shift change, α ≈ 0.14–0.2
@ williamson2013
? Shift of protein peaks during ligand addition, which gives Kd and the binding site.
+ Detects even very weak binding and maps the surface at once.
- Tight binding gives no reliable Kd.
- Shifts can come from remote structural changes.
`);

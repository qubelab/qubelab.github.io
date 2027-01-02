/* Theory, equations and reference keys: phases, maps and refinement. */
QSeq.notes(String.raw`
#phase-problem
A detector counts photons, so it measures the square of each structure factor and loses the phase. That loss matters more than it sounds: a map built from the amplitudes of one structure and the phases of another shows the structure that supplied the phases. Solving a structure therefore means finding phases, by a heavy atom, by absorption, by a known model or by direct methods on small structures. The same fact explains model bias: once phases come from a model, the map tends to agree with that model whether or not it is right.
= ρ(\mathbf{r}) = \frac{1}{V}\sum_{hkl} |F(hkl)| e^{iφ(hkl)} e^{-2πi \mathbf{q}·\mathbf{r}} || The map, built from amplitudes and phases
= I = |F|^2 || What is measured; the phase is lost
= ⟨Δφ^2⟩ \text{ decides the map, not } ⟨ΔF^2⟩ || Why phases dominate
@ hauptman1986 ramasrinivasan1970 taylor2003 rupp
? How much of a map comes from the amplitudes and how much from the phases, measured as a correlation.
+ The swap is done by real Fourier transforms, so the result is not an assertion.
+ Shows in one picture why phasing, not measurement, is the hard part.
- The structures are two-dimensional collections of points rather than molecules.
- Errors are added to the amplitudes only, not to the phases, except where asked.
#patterson-map
The transform of the intensities needs no phases at all, and Patterson showed what it gives: a map of every vector between pairs of atoms, with a peak height proportional to the product of their atomic numbers. For n atoms it has n(n−1) peaks away from the origin, which is hopeless for a protein but easy for a few heavy atoms, because their peaks are far stronger than everything else. This is how heavy-atom positions are still found today, usually through a difference Patterson map between the derivative and the native data.
= P(\mathbf{u}) = \frac{1}{V}\sum_{hkl} |F(hkl)|^2 e^{-2πi \mathbf{q}·\mathbf{u}} || Patterson function
= P(\mathbf{u}) = \int ρ(\mathbf{r}) ρ(\mathbf{r}+\mathbf{u}) d\mathbf{r} || It is the self-convolution of the density
= \text{peak height} ∝ Z_i Z_j || Why heavy atoms dominate
@ patterson1934 patterson1935 rossmannblow1962 rupp
? The vector map computed from intensities alone, and whether the heavy-atom vectors can be picked out of it.
+ Needs no phases, so it is the one map available at the very start.
+ Shows directly why only a few heavy atoms can be unravelled by hand.
- The calculation is two-dimensional and uses points rather than real atoms.
- Harker sections, which is how the symmetry is actually used, are not shown separately.
#isomorphous-replacement
Soaking a heavy atom into a crystal changes every amplitude a little, and the pattern of those changes gives the phase of each reflection. Crick and Magdoff worked out how large the change should be: it grows with the square root of the ratio of heavy-atom to protein scattering, so one mercury atom changes the amplitudes by about twenty percent on a small protein and by only two on a ribosome. The method's weakness is not the measurement but the assumption that soaking changed nothing else; non-isomorphism, meaning a small change of the cell or the structure, usually limits what can be achieved.
= \frac{⟨ΔF⟩}{⟨F_P⟩} ≈ \frac{1}{\sqrt{2}}\frac{\sqrt{N_H} Z_H}{\sqrt{N_P} Z_{\text{eff}}} || Rule of Crick and Magdoff for amplitudes; intensities change twice as much
= F_{PH} = F_P+F_H || Vector sum that gives the phase
= m = ⟨cos Δφ⟩ || Figure of merit of the phases
@ crickmagdoff1956 greeningrambleyperutz1954 blow1959 taylor2003
? The expected change in the amplitudes, the noise it must beat, and the phase error that follows.
+ Puts a number on whether a derivative is worth collecting.
+ Treats non-isomorphism as noise, which is how it behaves.
- Phases are summarised by one figure of merit; with a single derivative two phases fit equally well, which caps it at 0.64.
- Only the overall signal is modelled, not reflection-by-reflection phasing.
#anomalous-scattering
Close to an absorption edge an atom scatters partly out of step with the others, and the scattering factor gains a real and an imaginary correction. The imaginary part breaks Friedel's law, so a reflection and its opposite differ by a small amount that carries phase information, and the real part changes the amplitudes between wavelengths. Selenium placed in methionine is the usual choice, giving a few percent difference at the peak wavelength, and because the difference is so small the data must be measured many times and from the same crystal. The same method with sulfur alone, at long wavelength, works for well ordered crystals.
= f = f_0+f'+i f'' || Scattering factor near an edge
= \frac{⟨ΔF_{\text{ano}}⟩}{⟨F⟩} ≈ \sqrt{2}\frac{\sqrt{N_A} f''}{\sqrt{N_P} Z_{\text{eff}}} || Expected Bijvoet difference
= \frac{I}{σ} ∝ \sqrt{n} || Why multiplicity matters so much here
@ hendricksonmad1991 hendrickson1991sel karle1980 dauter2002
? The anomalous and dispersive differences, the noise after averaging, and whether phasing from one wavelength will work.
+ Uses real edge energies and published values of the corrections.
+ Shows that the answer depends on multiplicity as much as on the atom.
- The corrections are scaled by a simple factor for each wavelength choice rather than from a measured spectrum.
- Absorption and radiation damage, which limit such experiments in practice, are not included.
#molecular-replacement
If a structure of a relative is known, it can be placed in the new cell by searching for its orientation and then its position. Whether that works depends on how closely the model matches, and Chothia and Lesk measured the relation: the backbone deviation grows roughly exponentially as sequence identity falls, passing one ångström near fifty percent, and the part of the fold that is still alike shrinks to about half at twenty percent. The quality of a model is summarised by σA, which weights the model's contribution to each structure factor, and the search is scored by a log-likelihood gain or a Z score. Predicted models changed this field completely, because they often reach the accuracy of a close homologue when no relative is known at all.
= \text{r.m.s.d.} ≈ 0.4 e^{1.87(1-I)} || Chothia and Lesk, with I the fractional identity
= σ_A = \sqrt{\frac{Σ_P}{Σ_N}} e^{-2π^2 Δ^2 s^2/3} || Quality of a model with coordinate error Δ
= \text{LLG} ≈ \frac{1}{2}\sum_{hkl} σ_A^4 || Expected log-likelihood gain over all reflections
= Z = \frac{\text{TF}-⟨\text{TF}⟩}{σ} ≈ \sqrt{\text{LLG}} || Score of the translation search
@ chothialesk1986 rossmannblow1962 read2001 mccoy2007
? The expected accuracy of the model, its σA, and the score the search should give.
+ The relation between identity and accuracy is the measured one.
+ Shows why predicted models have replaced distant homologues.
- Rotation and translation searches are summarised by scores rather than actually run.
- Packing checks and clashes between symmetry mates are not considered.
#density-modification
A map always contains information that was not used in making it: the solvent region must be featureless, copies of the molecule in the cell must be the same, and density cannot be strongly negative. Pushing a map towards those facts and transforming back gives new phases, and repeating the cycle improves them. Flattening the solvent works because half a protein crystal is disordered water; averaging over several copies is stronger still, since each copy is an independent measurement of the same density, and together these methods can rescue phases that start out almost random.
= ρ_{\text{mod}}(\mathbf{r}) = ρ(\mathbf{r}) \text{ inside, } ⟨ρ⟩ \text{ in the solvent} || Solvent flattening
= ρ_{\text{av}}(\mathbf{r}) = \frac{1}{N}\sum_i ρ(\mathbf{R}_i\mathbf{r}+\mathbf{t}_i) || Averaging over N copies
= φ_{\text{new}} = \text{arg} F(ρ_{\text{mod}}) || New phases from the modified map
@ wang1985 bricognecowtan1993 rossmannblow1963 terwilliger2000
? The phase error through the cycles, and how far it falls for a given solvent content and number of copies.
+ Shows that averaging over copies is worth more than flattening alone.
+ The improvement saturates, as it does in practice, rather than running to zero.
- Phase improvement is modelled by a rate law, not by running the cycles on a real map.
- The mask that separates protein from solvent is assumed to be known.
#map-quality
Resolution is a cut in reciprocal space, so a map is the true density blurred by a function of about that width, further broadened by the temperature factor. That sets what can be seen: at four ångström the path of the backbone, at three the shape of large side chains, at two ordered water, and below about 1.2 ångström separate atoms and holes in aromatic rings. Phase errors act differently from amplitude errors; beyond roughly sixty degrees the map deteriorates badly even when every amplitude is perfect.
= ρ_{\text{obs}} = ρ ∗ g_d ∗ g_B || Density blurred by resolution and movement
= w ≈ 0.42 d+\sqrt{\frac{B}{8π^2}} || Approximate width of a peak
= ⟨ρ⟩ ∝ cos(Δφ) || How a phase error weakens the density
@ ramasrinivasan1970 readsigmaa1986 kleywegt2007 rupp
? What a map looks like at a chosen resolution and temperature factor, and whether two nearby atoms are separated.
+ The map is computed by transform, so the blurring is real rather than drawn.
+ Includes phase error, which is usually the thing that ruins a map.
- The calculation is two-dimensional, with atoms represented as Gaussian peaks.
- Solvent and series-termination ripples are not modelled.
#r-factors
A model can always be made to fit the data better by adding parameters, so the agreement between model and data is only meaningful if some data were never used. Brünger's free set, usually five to ten percent of the reflections, is left out of refinement and used only for testing, and it hardly falls when parameters are added for their own sake. A gap of a few percent between the two is normal; a large gap means the model is being fitted to noise. Whether there is room for a given model depends on the number of reflections per parameter, with chemical restraints counting as extra observations.
= \text{R} = \frac{\sum ||F_{\text{obs}}|-|F_{\text{calc}}||}{\sum |F_{\text{obs}}|} || Crystallographic R factor
= \text{R}_{\text{free}} \text{ uses only the reflections left out} || The honest test
= \frac{N_{\text{refl}}+N_{\text{restraints}}}{N_{\text{parameters}}} || Effective data-to-parameter ratio
@ brunger1992 brungerfree1993 tickle1998 kleywegt2007
? R, R-free, the gap between them, and the ratio of data to parameters.
+ Makes overfitting visible as a number rather than a warning.
+ Counts restraints as observations, which is how refinement actually works.
- R and R-free follow a calibrated relation to the coordinate error rather than a real refinement.
- Bulk solvent and scaling, which affect R at low resolution, are left out.
#refinement
Refinement moves atoms to fit the density while chemical restraints hold bond lengths and angles near their known values. The weight between the two is the whole art: at high resolution the data can carry the model almost alone, while at low resolution the chemistry must do most of the work or the model will fit noise and the geometry will drift. A practical rule is that the weight should be chosen so that bond lengths deviate by about 0.01 ångström from their ideal values, and that R-free, not R, should decide whether a change is an improvement.
= \text{minimise } \sum w_{\text{data}}(|F_o|-|F_c|)^2+\sum w_{\text{geom}}(x-x_{\text{ideal}})^2 || What refinement does
= ⟨Δ x^2⟩ ∝ \frac{1}{w_{\text{data}}+w_{\text{geom}}} || Why the weight sets the outcome
= σ_{\text{bond}} ≈ 0.01\text{ Å for a well refined structure} || Practical target
@ engelhuber1991 murshudov1997 afonine2012 tronrud2004
? The coordinate error, the geometry and the R factors as refinement proceeds, and the weight that works best.
+ Shows the compromise between data and chemistry as a curve with a minimum.
+ Uses the geometry target that refinement programs actually aim at.
- Refinement is modelled as a convergence law, not by least squares on real data.
- Temperature factors and solvent, refined alongside coordinates in practice, are fixed here.
#model-bias
Phases from a model pull the map towards that model, so a wrongly placed side chain can keep its density through many cycles. Weighted maps reduce the effect: the combination with coefficients 2mFo − DFc shows the structure while suppressing some of the model's contribution, and a difference map shows what is missing or extra. Leaving a region out of the calculation removes some bias, and shaking the rest of the model with simulated annealing removes most of what remains. A difference peak above about three sigma is the usual threshold for believing a change.
= ρ_{2\text{Fo-Fc}} \text{ shows structure plus residual bias} || Weighted map
= ρ_{\text{Fo-Fc}} \text{ shows what is missing or extra} || Difference map
= \text{peak height in } σ = \frac{Δρ}{σ(ρ)} || How a difference peak is judged
@ readsigmaa1986 hodel1992 brungerannealing1987 terwilliger2008
? How strongly a wrong model still appears in each kind of map, and how large a difference peak it leaves.
+ Compares the four maps that are actually used, on the same wrong model.
+ Gives the threshold at which a difference peak is usually believed.
- The strength of the bias is taken from published behaviour rather than computed from maps.
- The map itself is not shown, only the numbers that describe it.
`);

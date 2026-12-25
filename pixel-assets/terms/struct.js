/* Terms of the Structural Biology Academy for the index of terms. */
QTerms.add('struct',"Structural Biology","struct_academy.html",String.raw`
Anomalous scattering|struct_phasing.html#anomalous-scattering|The change of scattering near an absorption edge, which breaks Friedel's law and provides phases.
B factor|struct_crystals.html#temperature-factors|The temperature factor, which describes how much an atom moves or is disordered and blurs its density.
Bragg's law|struct_crystals.html#bragg-and-resolution|nλ = 2d sin θ, the condition that fixes where each diffraction spot appears.
Chemical shift perturbation|struct_nmr.html#chemical-shift-perturbation|The movement of NMR peaks on titration, which maps a binding site onto a structure.
Clash score|struct_prediction.html#clash-score|A validation measure counting atoms closer than their van der Waals radii allow.
Coevolution|struct_prediction.html#coevolution-signal|Correlated changes between two positions in a protein family, which indicate that they touch.
Contrast matching|struct_scattering.html#contrast-matching|Matching the scattering density of the solvent to one component, so only the other is seen.
Contrast transfer function|struct_cryoem.html#contrast-transfer|The oscillating transfer of contrast in an electron microscope, which depends on defocus and must be corrected.
Density modification|struct_phasing.html#density-modification|Improving a map with known facts such as solvent flatness and non-crystallographic symmetry.
Electron dose|struct_cryoem.html#electron-dose|The number of electrons per unit area; too few leaves noise, too many destroys the specimen.
Fourier shell correlation|struct_cryoem.html#fourier-shell-correlation|The correlation between two half-maps against spatial frequency, from which resolution is quoted.
Form factor|struct_scattering.html#form-factors|The scattering curve of a single particle shape, which determines how intensity falls with angle.
Guinier analysis|struct_scattering.html#guinier-analysis|The low-angle fit that gives the radius of gyration and the forward intensity.
Isomorphous replacement|struct_phasing.html#isomorphous-replacement|Phasing from the intensity differences caused by a heavy atom soaked into the crystal.
Kratky plot|struct_scattering.html#kratky-plot|A plot that distinguishes folded from unfolded and flexible molecules by its shape at high angle.
Molecular replacement|struct_phasing.html#molecular-replacement|Phasing by placing a known similar structure in the unit cell by rotation and translation searches.
Model bias|struct_phasing.html#model-bias|The tendency of a map to show whatever was put into the phases, countered by omit maps and cross-validation.
NOE|struct_nmr.html#noe-buildup|The nuclear Overhauser effect, whose build-up gives distances below about 5 Å.
Pair distance distribution|struct_scattering.html#pair-distance-distribution|P(r), the histogram of all distances within a particle, obtained from the scattering curve.
Patterson map|struct_phasing.html#patterson-map|A map of interatomic vectors that needs no phases, used to find heavy atoms.
Phase problem|struct_phasing.html#phase-problem|Diffraction records intensities but not phases, and the phases carry most of the information.
Point group assembly|struct_analysis.html#point-group-assemblies|The symmetry of a closed oligomer, which restricts how its subunits can be arranged.
Preferred orientation|struct_cryoem.html#preferred-orientation|Particles lying the same way up in the ice, which leaves directions of the map poorly determined.
R-free|struct_phasing.html#r-factors|An R factor computed from reflections left out of refinement, the standard guard against overfitting.
Radiation damage|struct_crystals.html#crystal-radiation-damage|The progressive destruction of a sample by the beam, which limits how much data one crystal gives.
Ramachandran outlier|struct_prediction.html#ramachandran-validation|A residue with backbone angles that are almost never seen, a sign of an error in the model.
Residual dipolar coupling|struct_nmr.html#residual-dipolar-couplings|A coupling that survives weak alignment and gives the orientation of a bond relative to the molecule.
Resolution|struct_phasing.html#map-quality|The finest spacing present in the data, which decides whether side chains, backbone or only shape can be seen.
Rietveld-style powder pattern|struct_crystals.html#powder-pattern|The ring pattern of a powder, in which all orientations are averaged and reflections overlap.
Structure factor|struct_crystals.html#structure-factors|The sum of waves scattered by every atom, whose amplitude is measured and whose phase is not.
Subtomogram averaging|struct_cryoem.html#subtomogram-averaging|Averaging repeated objects picked from tomograms to reach a higher resolution inside cells.
Systematic absence|struct_crystals.html#systematic-absences|A class of reflections missing from the data, which reveals screw axes and glide planes.
TROSY|struct_nmr.html#size-limit-in-nmr|The NMR technique that selects the slowly relaxing component, extending the method to large molecules.
Twinning|struct_crystals.html#twinning|Two orientations of a crystal in one sample, which superimposes reflections and complicates refinement.
Unit cell|struct_crystals.html#unit-cells|The repeating box of a crystal, whose dimensions and symmetry define the lattice.
`);

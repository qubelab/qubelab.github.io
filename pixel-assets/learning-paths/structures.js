/* Learning path; the format is described in core.js. Answers are checked by self-test.js against the experiments. */
QPath.add('structures',`
T How a Structure Is Determined
L Intermediate
I Crystals, cryo-electron microscopy, scattering, NMR and prediction, judged the way a referee judges them: what the data support, what the model adds, and how each method fails. Eleven steps.
B Some chemistry and the idea of a Fourier transform.
G Say what resolution, B factor and R-free actually mean.
G Judge a map, a scattering curve and a predicted model before trusting them.
G Choose a method for a given sample and question.
@ struct_crystals#bragg-and-resolution | Where the spots land
W Each set of lattice planes reflects at one angle. The wavelength and the detector distance decide the resolution that reaches the detector at all.
D Ask for 1.5 Å and find the detector distance that puts that spot on the edge.
Q Why does moving the detector closer improve the resolution limit?
+ A larger scattering angle still lands on the detector, and the angle is what sets the resolution.
- The beam becomes more intense.
- The spots become sharper.
- The crystal is less damaged.
X The cost is that neighbouring spots crowd together and may overlap.
N Move the detector to 120 mm. What is the best resolution at the edge, in Å? || D:Detector distance (mm) := 120 || Best resolution at the corner-free edge (Å) || 0.97574 || 3
X {a} Å, against 1.24 Å at 200 mm. Geometry, not the crystal, is the limit here.
K Resolution is an angle. Wavelength, distance and detector size decide which angles you collect.
@ struct_crystals#temperature-factors | Movement blurs the picture
W Atoms vibrate and parts of a molecule move. Both spread the density and weaken the high-angle data, and both are reported as one temperature factor.
D Raise the B factor and watch the intensity at 2 Å collapse.
Q A structure has an average B factor of 80 Å². What follows?
+ The high-resolution data are very weak, and side chains will be poorly defined.
- The crystal was cooled badly.
- The resolution is 80 Å.
- The model has too many parameters.
X B and resolution are tied: a high B means the data fade long before the detector edge.
N Raise the temperature factor to 60 Å². What percentage of the intensity is left at 2 Å? || B:Temperature factor B (Å²) := 60 || Intensity left at 2 Å (%) || 0.055308 || 4
X {a} per cent, against 4.4 per cent at B = 25. Disorder removes the very data that carry the detail.
K The temperature factor is the honest part of a model: it says how much the atom is not where you drew it.
@ struct_phasing#phase-problem | The half that is not measured
W A detector measures how strong each wave is, not when it arrives. Mixing the amplitudes of one structure with the phases of another shows which half carries the picture.
D Take all the phases from the second structure, then take only half of them.
Q Amplitudes from one molecule are combined with phases from another. Which structure does the map show?
+ The one that supplied the phases.
- The one that supplied the amplitudes.
- A mixture of the two in equal parts.
- Neither; the map is noise.
X That is why model bias is the central danger of crystallography.
N Take 50 per cent of the phases from the second structure. What is the correlation of the map with the first structure? || f:Phases taken from the other structure (%) := 50 || Map against the first structure (correlation) || 0.47171 || 5
X {a}, against −0.05 when every phase is borrowed: half the correct phases already bring the map halfway back to the structure that supplied the amplitudes.
K Phases carry the information. Every phasing method exists to get them from somewhere trustworthy.
@ struct_phasing#r-factors | What R-free is for
W A model can always be made to fit better by adding parameters. The only honest test is a set of reflections that were never used in refinement.
D Raise the parameters per atom until the gap between R and R-free opens.
Q Why must the free reflections be chosen before refinement and never used?
+ Once a reflection influences the model, it can no longer test it.
- Because they would be refined twice.
- To save computer time.
- They may be used if the gap is small.
X Five per cent of the data, chosen at random, costs almost nothing and catches overfitting.
N Lower the resolution to 3 Å. What is the gap between R and R-free, in per cent? || d:Resolution (Å) := 3 || Gap between them (%) || 4.4647 || 4
X {a} per cent. With fewer reflections per parameter, the model can follow the noise and the gap widens.
K Count the reflections per parameter before believing a refinement, and read R-free, not R.
@ struct_cryoem#contrast-transfer | Defocus and the missing frequencies
W An electron microscope gets its contrast from defocus, and the price is an oscillating transfer function with zeros. Several defocus values are collected so that the zeros of one are filled by another.
D Change the defocus and watch the first zero move.
Q Why are images taken at several defocus values?
+ Each defocus has zeros where no information is transferred, and they differ between images.
- To find the best focus.
- To correct for drift.
- To reduce radiation damage.
X The correction afterwards restores the amplitudes but cannot invent what a zero destroyed.
N Set the defocus to 3 µm. Where is the first zero of the transfer function, in Å? || z:Defocus (µm, underfocus is positive) := 3 || First zero of the transfer function (Å) || 24.394 || 4
X {a} Å, against 17.3 Å at 1.5 µm: more defocus means more contrast at low resolution and zeros that move to lower resolution with it.
K Contrast and information fight each other through the defocus. That is why a data set spans a range.
@ struct_cryoem#resolution-and-particles | What the next ångström costs
W The number of particles needed grows very steeply with resolution. The scaling law turns that into a number of hours before the microscope is booked.
D Raise the symmetry of the particle and watch the number of images fall.
Q Why does higher symmetry make a structure so much cheaper?
+ Each particle gives as many independent views as it has symmetry operations.
- Symmetric particles are larger.
- Symmetric particles are more stable.
- It does not; symmetry has to be broken first.
X An icosahedral virus needs sixty times fewer particles than an asymmetric complex of the same mass.
N Set the symmetry to 6. What resolution is reachable in the booked time, in Å? || c:Symmetry := 6 || Resolution reachable (Å) || 2.4659 || 4
X {a} Å, against 2.79 Å with no symmetry, for exactly the same microscope time.
K Mass, symmetry and the B factor of the data decide the cost. Work it out before collecting.
@ struct_cryoem#fourier-shell-correlation | Is the resolution honest
W The correlation between two half-maps gives the resolution, provided that nothing has let the two halves see each other. A tight mask is the usual way that goes wrong.
D Switch to a tight mask with overfitting and compare the raw number with the phase-randomised one.
Q What does a tight mask do to a Fourier shell correlation curve?
+ It can correlate the noise in the two half-maps and so overstate the resolution.
- It lowers the resolution.
- It has no effect if the mask is the same for both.
- It removes the need for the 0.143 criterion.
X The phase-randomisation test exists exactly to measure that effect and correct for it.
N Use a tight mask with 40 per cent overfitting. By what factor is the resolution overstated? || m:Masking := Tight mask; o:Overfitting from a tight mask (%) := 40 || Overestimate from the mask (times) || 1.0875 || 4
X A factor of {a}. The corrected curve is the one to quote.
K Two half-maps, a soft mask and a phase-randomisation test. Anything else can flatter the map.
@ struct_scattering#guinier-analysis | A size from the smallest angles
W The lowest angles of a scattering curve give the radius of gyration and the forward intensity, which is the mass. Aggregation attacks exactly that region.
D Add one per cent of a tenfold larger species and watch the fitted radius grow.
Q Why does a little aggregation ruin a Guinier fit?
+ Large particles scatter enormously at small angles, which is where the fit is made.
- Because the sample becomes turbid.
- Because the concentration changes.
- It does not; aggregates scatter at high angle.
X Scattering at zero angle goes with the square of the mass, so one per cent of a tenfold aggregate adds about ten per cent to the intensity.
N Add 2 per cent of the tenfold larger species. What radius of gyration comes out of the fit, in Å? || a:Aggregation (% of a 10× larger species) := 2 || From the Guinier fit (Å) || 26.615 || 4
X {a} Å instead of 25 Å. Always check the sample for aggregation before the curve.
K Guinier gives size and mass from the first few points, and those points are the most fragile.
@ struct_nmr#noe-buildup | A distance from a sixth power
W The nuclear Overhauser effect falls as the inverse sixth power of the distance, which makes it a short ruler and a forgiving one: a large error in the volume is a small error in the distance.
D Raise the noise on the peak volume and see how little the distance moves.
Q An NOE volume is wrong by a factor of two. How wrong is the distance?
+ By about twelve per cent.
- By a factor of two.
- By about fifty per cent.
- The distance cannot be obtained at all.
X The sixth root of two is 1.12, which is why NOE distances are quoted as upper limits with wide bins.
N Set the distance to 4 Å. What distance comes out of the peak volume, in Å? || r:Distance (Å) := 4 || Distance from the peak volume (Å) || 4.1649 || 4
X {a} Å. Beyond about 6 Å the effect is too weak to measure at all, which is the real limit of the method.
K A sixth power is a blunt instrument and a robust one. Use many short distances, not a few long ones.
@ struct_prediction#prediction-confidence | Reading a predicted model
W A predicted model comes with a confidence for every residue and, separately, with an expected error between domains. The two answer different questions.
D Change the task from molecular replacement to docking a small molecule and watch the verdict change.
Q A model has high per-residue confidence but a large predicted error between its two domains. What can it be used for?
+ Each domain separately, for example as two search models in molecular replacement.
- The whole model, as it stands, for docking.
- Nothing; it is unreliable.
- Measuring the distance between the domains.
X Confidence within a domain says nothing about how the domains are arranged.
N Lower the confidence of the residue to 70. What is the expected error of the main chain, in Å? || c:Confidence of the residue (0–100) := 70 || Expected error of the main chain (Å) || 2.6472 || 4
X {a} Å, against 0.87 Å at a confidence of 90. That is already too large for work on an active site.
K A prediction is a hypothesis with an error bar. Match the error bar to the question.
@ struct_analysis#interfaces-and-assemblies | Real interface or crystal contact
W Every crystal contains contacts that exist only because the molecules were packed together. Area, chemistry, symmetry and conservation together say which contact is biological.
D Shrink the buried area to 300 Å² and watch the verdict change.
Q Which single number is the best first test of a biological interface?
+ The area buried on each side; below about 400 Å² a contact is usually crystallographic.
- The number of hydrogen bonds.
- The symmetry of the crystal.
- The resolution of the structure.
X Area is the first filter, and conservation of the residues involved is the best second one.
N Shrink the area buried on each side to 350 Å². What is the probability that it looks like a crystal contact? || a:Area buried on each side (Å²) := 350 || Looks like a crystal contact (probability) || 0.51227 || 4
X {a}, about even odds: a patch that small cannot be called biological without conservation or a measurement in solution.
K Ask what holds the assembly together in solution, not in the crystal.
= FINAL
Q What does a resolution of 3.5 Å allow you to see?
+ The backbone and the shape of large side chains, but not individual water molecules.
- Individual atoms.
- Only the overall shape.
- Hydrogen atoms.
X Below about 1.2 Å atoms are separated; above 4 Å side chains are guesswork.
Q R is 18 per cent and R-free is 32 per cent. What does that gap say?
+ The model is overfitted.
- The data are of high quality.
- The resolution is too low to refine.
- Nothing; a gap of that size is normal.
X A gap of more than about five per cent calls for fewer parameters or more restraints.
Q Which statement about cryo-EM resolution is right?
+ A tight mask can make a half-map correlation overstate the resolution, and a phase-randomisation test checks for it.
- The 0.143 criterion is arbitrary and can be replaced by 0.5.
- Resolution is limited only by the detector.
- More particles always give better resolution without limit.
X The B factor of the data sets a ceiling that no number of particles can pass.
Q A SAXS curve gives a radius of gyration twenty per cent larger than expected. What is the first thing to check?
+ Aggregation, by measuring a dilution series.
- The wavelength calibration.
- The detector distance.
- The buffer subtraction only.
X Aggregation shows itself as a concentration dependence of the fitted size.
Q When is a predicted model good enough for molecular replacement?
+ When the expected main-chain error is below about 1.5 Å over a substantial part of the structure.
- Whenever the confidence is above 50.
- Only when an experimental structure of a relative exists.
- Never; predicted models cannot be used for phasing.
X Predicted models now solve a large share of new crystal structures.
`);

/* Theory, equations and reference keys: crystals and diffraction. */
QSeq.notes(String.raw`
#unit-cells
A crystal is one box, the unit cell, repeated in three directions. The box is described by three edges and three angles, and its volume follows from them. How much protein can be inside is fixed once the mass of the molecule and the number of copies are known, and the rest of the box is water. Matthews noticed that the volume per dalton of protein in a crystal is almost always between 1.9 and 3.5 cubic ångström, which corresponds to between thirty-five and sixty-five percent water. That water is held loosely, which is why protein crystals are soft, fragile and able to let substrates diffuse in.
= V = a b c \sqrt{1-cos^2α-cos^2β-cos^2γ+2cosαcosβcosγ} || Volume of a triclinic cell
= V_M = \frac{V}{n z M} || Matthews coefficient, in Å³ per dalton
= f_{\text{solvent}} = 1-\frac{1.23}{V_M} || Water content from the Matthews coefficient
= N(d) ≈ \frac{4π}{3 d^3}\frac{V}{2 n} || Unique reflections to a resolution d
@ matthews1968 kantardjieff2003 bernalcrowfoot rupp
? The cell dimensions and symmetry, and from them how much protein and how much water the crystal holds.
? It also gives how many reflections must be measured for a wanted resolution.
+ One number, the Matthews coefficient, tells you at once whether a proposed content is sensible.
+ The count of reflections sets the experiment before any data are collected.
- Cells with unusually high solvent content do occur and look wrong by this test.
- The simple count of reflections ignores the shape of the detector and the blind region.
#bragg-and-resolution
Each family of lattice planes reflects the beam at one angle, where the path difference between successive planes is a whole number of wavelengths. Closely spaced planes, which carry the fine detail, reflect at large angles, so resolution is a question of how far out the detector reaches. The spacing of the planes follows from the cell, and the position of a spot on the detector follows from the angle and the distance. Moving the detector closer reaches higher resolution but crowds the spots together, which is the trade made on every beamline.
= nλ = 2 d sinθ || Bragg's law
= \frac{1}{d^2} = \frac{h^2}{a^2}+\frac{k^2}{b^2}+\frac{l^2}{c^2} || Plane spacing in an orthorhombic cell
= r = D tan 2θ || Where the spot lands, at detector distance D
= d_{\text{min}} = \frac{λ}{2sin(\frac{1}{2}arctan\frac{s}{D})} || Best resolution at the edge of the detector
@ bragg1913 ewald1921 dauter1997 rupp
? The angle at which each set of planes reflects, and therefore the resolution reached at the edge of the detector.
+ Turns a geometry question into one equation with no free parameters.
+ Shows directly how wavelength and detector distance trade against each other.
- Treats the detector as flat and square, ignoring its corners and its gaps.
- The spots are drawn as points, so overlap between neighbouring reflections is not shown.
#systematic-absences
Symmetry inside the cell makes whole classes of reflections vanish. A centred lattice removes a fixed fraction of all reflections, because waves from the extra lattice point cancel those from the corner. A screw axis removes only reflections along one line in reciprocal space, since the cancellation works along the axis alone. Reading which reflections are missing is how a space group is chosen, and because a screw axis touches only a handful of reflections, those few must be measured carefully. A weak measurement where the intensity should be exactly zero is the usual cause of a wrong space group.
= F(hkl) = \sum_j f_j e^{2πi(h x_j+k y_j+l z_j)} || Structure factor of the cell
= F = 0 \text{ when } h+k+l \text{ is odd} || Body-centred lattice
= F(00l) = 0 \text{ when } l \text{ is odd} || Two-fold screw along c
@ intertables friedel1913 rupp giacovazzo
? Which reflections are absent, and from that the lattice centring and the screw axes of the space group.
+ The absences follow from symmetry alone and need no model of the structure.
+ Shows why centring is easy to see and a screw axis is not.
- Only a few common space groups are offered, not the sixty-five that proteins can take.
- Absences from special positions of atoms are not included.
#structure-factors
Every atom scatters a wave whose strength falls with angle, described by its scattering factor, and whose phase is set by its position in the cell. The structure factor is the sum of all those waves for one reflection, and the detector measures the square of its length. When atoms are spread at random through the cell, as they effectively are in a protein crystal, the amplitudes follow the distribution worked out by Wilson, and the logarithm of the mean intensity against the square of the scattering vector falls on a straight line whose slope gives the overall temperature factor. That line is the first thing computed from any new data set, because it needs no knowledge of the structure at all.
= F(hkl) = \sum_j f_j e^{-B s^2} e^{2πi(h x_j+k y_j+l z_j)} || Structure factor with a temperature factor
= I = |F|^2 || What the detector measures
= P(|E|) = 2|E| e^{-|E|^2} || Distribution of amplitudes for acentric reflections
= \text{ln}\frac{⟨I⟩}{\sum_j f_j^2} = \text{ln} k-2 B s^2 || Wilson plot, with s = sinθ/λ
@ wilson1942 wilson1949 cromermann1968 rupp
? The amplitude and phase of each reflection, the distribution of intensities, and the overall temperature factor from the Wilson plot.
+ The structure factors are computed from real scattering factors, not a toy model.
+ The Wilson plot recovers the temperature factor that was put in, which is a genuine test.
- The cell holds one asymmetric unit with no crystal symmetry applied.
- Solvent scattering, which matters below about 5 Å, is left out.
#temperature-factors
Atoms vibrate about their positions and parts of a molecule occupy slightly different places in different cells. Both spread the electron density, and both are described by the temperature factor, which cannot tell them apart from one data set. The effect on the data is a smooth loss of intensity that grows with angle, so a mobile structure gives weak high-resolution data however good the crystal. In the map, the same factor sets how wide each peak is, and two atoms blur into one when the peak width approaches their separation.
= f_{\text{eff}} = f_0 e^{-B s^2} || Loss of scattering power with angle
= B = 8π^2 ⟨u^2⟩ || Temperature factor and the mean square displacement
= ⟨u^2⟩^{1/2} = \sqrt{\frac{B}{8π^2}} || Typical movement of the atom
= I(d) = I_0 e^{-B/(2 d^2)} || Intensity left at resolution d
@ debye1913 waller1923 trueblood1996 rupp
? How much the atoms move, and what that does to the data at high angle and to the width of the peaks in the map.
+ Links one number to three things at once: the data, the map and the movement.
+ Separating two atoms is shown as a real calculation, not an assertion.
- Movement is treated as the same in all directions, while real atoms move anisotropically.
- Static disorder between cells and genuine vibration are deliberately not separated.
#data-completeness
A data set is judged by three numbers: how much of the unique data was measured, how often each reflection was measured, and how strong the weakest shell still is. Symmetry decides how much of reciprocal space must be covered, so a cubic crystal needs a few tens of degrees of rotation and a triclinic one a full half turn. Measuring each reflection several times averages away errors and allows outliers to be found, which is why multiplicity is collected deliberately rather than by accident. The usual cut is where the signal of the outer shell falls to about one or two, though correlation between half data sets is now preferred to that.
= \text{R}_{\text{merge}} = \frac{\sum_h\sum_i |I_i(h)-⟨I(h)⟩|}{\sum_h\sum_i I_i(h)} || Agreement between repeated measurements
= \text{R}_{\text{pim}} = \text{R}_{\text{merge}}\sqrt{\frac{1}{n-1}} || The same, corrected for multiplicity
= \frac{I}{σ} ∝ \sqrt{n} || Gain from measuring each reflection n times
@ evans2013 karplusdiederichs2012 weiss2001 dauter1997
? Completeness, multiplicity, the signal in each resolution shell, and where the data should be cut.
+ Puts the three numbers that judge a data set side by side.
+ Shows why R-merge gets worse as the data get better.
- The signal in each shell comes from a simple model of the exposure, not from a real detector.
- Overloads, ice rings and detector gaps are not simulated.
#crystal-radiation-damage
X-rays destroy a crystal while measuring it. Most of the damage comes from photoelectrons released by absorbed photons, which break disulfides and decarboxylate acidic side chains long before the lattice itself falls apart. Henderson estimated that about twenty megagrays at a hundred kelvin halves the intensities. Owen and co-workers later measured about forty-three megagrays for frozen protein crystals, and advised stopping at thirty. At room temperature the tolerance is roughly a hundred times lower, which is why almost all data are now collected frozen, and why large data sets are often spread over several crystals.
= D = \frac{E_{\text{abs}}}{m} || Dose, in grays
= I(D) = I_0 e^{-\text{ln}2 \frac{D}{D_{1/2}}} || Decay of the high-resolution signal
= D_{1/2} ≈ 20\text{ MGy at }100\text{ K} || Henderson's estimate of the half-dose
@ hendersonlimit1990 owen2006 garman2010 ravelli2000
? The dose a crystal receives, how much high-resolution signal is left, and how many crystals a full data set needs.
+ Uses Henderson's half-dose of 20 MGy, which is on the safe side of the measured value.
+ Makes the choice between one crystal and many an arithmetic question.
- Absorption is treated with one average coefficient instead of a full calculation.
- Specific damage to particular side chains appears only as a general loss of signal.
#diffraction-image
A diffraction pattern contains two things at once. The crystal lattice decides where the spots can be, with a spacing of one over the cell edge and a width of one over the size of the crystal. The molecule in the cell decides how strong each spot is, through the continuous transform of a single copy, which is why the pattern fades at high angle and shows broad features. Disorder in the lattice moves intensity out of the spots and into a smooth background, so the sharpness of a pattern is a direct statement about how well the molecules are arranged.
= I(\mathbf{q}) = |F_{\text{mol}}(\mathbf{q})|^2 · |L(\mathbf{q})|^2 || Molecular transform times the lattice function
= Δq = \frac{1}{a} || Spacing of the spots
= δq = \frac{1}{N a} || Width of a spot from a crystal N cells across
= I_{\text{diffuse}} ∝ 1-e^{-4π^2 q^2 ⟨u^2⟩} || Intensity lost to disorder
@ ewald1921 bragg1913 welberry2004 rupp
? Where the spots fall, how strong they are, and how much intensity sits in a diffuse background.
+ The pattern is computed by Fourier transform of real atoms, not drawn by hand.
+ Shows lattice and molecule as separate causes of what is seen.
- The calculation is two-dimensional, so it is a projection rather than a true pattern.
- The grid limits the resolution, and only a small crystal can be simulated.
#laue-symmetry
A diffraction pattern always has a centre of symmetry, because the intensity of a reflection and of its opposite are equal when nothing absorbs; this is Friedel's law. The crystal adds its own rotational symmetry, and the two together give the Laue class, which says what fraction of reciprocal space has to be measured. Averaging symmetry-related measurements improves the data, but R-merge grows with multiplicity even as the merged data get better, which is why the corrected version and the correlation between half data sets are now reported instead.
= I(hkl) = I(\bar{h}\bar{k}\bar{l}) || Friedel's law
= n_{\text{Laue}} = 2 n_{\text{rot}} || Multiplicity including the centre of symmetry
= \text{CC}_{1/2} = \frac{σ^2_{\text{signal}}}{σ^2_{\text{signal}}+σ^2_{\text{noise}}} || Correlation between half data sets
@ friedel1913 karplusdiederichs2012 evans2013 intertables
? The Laue class, the fraction of reciprocal space that must be measured, and the expected merging statistics.
+ Connects symmetry to the practical question of how long to collect.
+ Shows why anomalous data must not be merged across Friedel pairs.
- The merging statistics come from one error model rather than a real experiment.
- Space groups within a Laue class cannot be separated here; that needs the absences.
#powder-pattern
Many small crystals in random orientations turn every spot into a ring, because every orientation of each plane is present. The positions of the rings still give the cell, and their relative heights depend on how many symmetry-equivalent planes share the same spacing. The width of a ring carries the size of the crystals through Scherrer's equation, which is useful below about a hundred nanometres, and centred lattices remove whole rings, which is the quickest way to tell the cubic lattices apart.
= λ = 2 d sinθ || Bragg's law again, now for rings
= \frac{1}{d^2} = \frac{h^2+k^2+l^2}{a^2} || Cubic cell
= β = \frac{K λ}{L cosθ} || Scherrer equation for the width
@ scherrer1918 debyescherrer1916 rupp intertables
? The positions, heights and widths of the rings, and from them the cell, the lattice type and the size of the crystals.
+ Shows the whole pattern, including which rings a centred lattice removes.
+ Scherrer broadening and extra instrumental width are added properly in quadrature.
- Preferred orientation of the crystals, common in practice, is not simulated.
- Strain broadening is lumped into one extra width rather than modelled.
#twinning
A twinned crystal looks like one crystal but the data are a sum from two orientations, so each measurement contains two reflections. That mixing removes the very weak reflections, because a weak one is almost always paired with a stronger one, and the statistics of the intensities give it away before any structure is solved. The ratio of the mean square intensity to the square of the mean falls from two towards 1.5, and the test of Padilla and Yeates on neighbouring pairs shows the same thing without needing the twin law. Pseudo-symmetry in the real structure can hide both signatures, because it makes the two overlapping reflections alike, so a normal ratio does not rule a twin out.
= I_{\text{obs}}(h_1) = (1-α) I(h_1)+α I(h_2) || Twinning with fraction α
= \frac{⟨I^2⟩}{⟨I⟩^2} = 2 \text{ (untwinned), } 1.5 \text{ (perfect twin)} || Intensity statistics
= L = \frac{|I_1-I_2|}{I_1+I_2} || Statistic of Padilla and Yeates
= ⟨|L|⟩ = 0.5 \text{ (untwinned), } 0.375 \text{ (perfect twin)} || Expected values
@ yeates1997 padillayeates2003 rees1980 parsons2003
? The distribution of intensities and the L statistic, and from them whether the crystal is twinned and by how much.
+ Both standard tests are computed from the same simulated data.
+ Shows how pseudo-symmetry hides twinning, which is the real difficulty.
- Only twinning by merohedry is treated, not the partial overlap of non-merohedral twins.
- Intensities are drawn from the ideal distribution rather than measured with errors.
`);

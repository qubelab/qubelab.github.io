/* Theory, equations and reference keys: scattering in solution. */
QSeq.notes(String.raw`
#form-factors
A dilute solution of identical particles scatters a curve that depends only on the shape of one particle, averaged over all orientations. Spheres give a curve with clear minima whose position gives the radius directly, rods fall as one over q in the middle range, flat objects as one over q squared, and flexible chains follow the function Debye worked out for a random walk. At high angle Porod showed that a particle with a smooth surface falls as the fourth power of q, so the slope in that region is the quickest test of whether an object is compact or extended.
= P(q) = ⟨|F(\mathbf{q})|^2⟩_{\text{orientation}} || What a solution measures
= F_{\text{sphere}}(q) = \frac{3(sin qR-qRcos qR)}{(qR)^3} || Sphere of radius R
= P_{\text{Debye}}(x) = \frac{2(e^{-x}-1+x)}{x^2},\quad x = q^2 R_g^2 || Gaussian chain
= I(q) ∝ q^{-4} \text{ at high } q || Porod's law for a smooth surface
@ guinier1939 porod1951 debye1947 svergutkoch2003
? The whole scattering curve of a chosen shape, the position of its first minimum and its slope at high angle.
+ The curves come from exact form factors, including a proper cylinder average.
+ The slope is measured in a stated range, not asserted.
- Only a few idealised shapes are offered, with no internal structure.
- Interparticle interference and polydispersity are left to other experiments.
#guinier-analysis
At the smallest angles every shape looks the same, and the logarithm of the intensity falls as the square of q with a slope set by the radius of gyration. Guinier's approximation holds while q times that radius stays below about 1.3, and to about 1.0 for elongated particles, so the useful range is narrow and the beamstop removes part of it. A rise at the smallest angles almost always means aggregation, and because a small amount of large material scatters very strongly it inflates the apparent size badly. The intercept gives the forward scattering, from which mass follows.
= I(q) = I(0) e^{-q^2 R_g^2/3} || Guinier approximation
= \text{ln} I = \text{ln} I(0)-\frac{q^2 R_g^2}{3} || The straight line that is fitted
= q R_g < 1.3 || Where the approximation holds
@ guinier1939 guinierfournet1955 jacques2010 trewhella2017
? The radius of gyration and the forward scattering, with the range over which the fit is valid.
+ Shows what happens when the fit range is pushed too far.
+ Aggregation can be added, so its effect on the fitted size is visible.
- The aggregate is a single larger species rather than a distribution.
- Smearing by the beam and detector, which matters on laboratory sources, is not included.
#kratky-plot
Multiplying the intensity by the square of q turns the difference between a compact and a flexible particle into something visible at a glance. A compact particle gives a clear peak, which for a sphere sits near q times the radius of gyration of 1.73, and then falls away; a random chain gives a plateau that never comes down. Plotting against the dimensionless product makes curves of different sizes comparable, which is how partly unfolded states and molecules with ordered domains joined by flexible linkers are recognised.
= K(q) = q^2 I(q) || Kratky plot
= K_{\text{dim}} = (q R_g)^2 \frac{I(q)}{I(0)} || Dimensionless form
= \text{peak at } q R_g = \sqrt{3} \text{ for a compact particle} || Where the peak falls
@ kratkyporod1949 durand2006 rambotainer2011 receveur2012
? Whether a particle is compact, flexible, or a mixture of ordered and disordered parts.
+ The dimensionless form lets any two molecules be compared directly.
+ Mixtures of folded and unfolded states can be made and read.
- The unfolded state is an ideal Gaussian chain with no excluded volume.
- Shapes are limited to a sphere and a chain, so no internal detail appears.
#pair-distance-distribution
Transforming the curve back to real space gives a histogram of distances between pairs of points inside the particle. Its end point is the longest distance in the molecule, its peak is the most common distance, and its shape says a great deal: a sphere gives a smooth bell, a dumbbell gives a shoulder at the distance between the centres, and a rod gives a long tail. The transform is ill-conditioned, so it is done with regularisation and with an assumed largest distance; choosing that too small truncates the tail and shrinks the molecule, too large adds ripples.
= P(r) = \frac{r^2}{2π^2}\int I(q) q^2 \frac{sin qr}{qr} dq || Distance distribution from the curve
= I(q) = 4π\int P(r)\frac{sin qr}{qr} dr || And back again
= R_g^2 = \frac{\int P(r) r^2 dr}{2\int P(r) dr} || Radius of gyration from P(r)
@ glatter1977 svergun1992 svergutkoch2003 franke2017
? The distribution of distances inside the particle, its largest distance and its radius of gyration.
+ The transform both ways is computed numerically, so the recovery can be checked.
+ Shows what a wrong largest distance does to the result.
- Regularisation is replaced by a direct transform, so real data would be noisier.
- Only a few shapes are available, each with uniform density.
#mass-from-scattering
The intensity extrapolated to zero angle is proportional to the mass of the particle times its concentration times the square of the contrast, so one calibrated measurement gives the mass in solution and therefore the number of subunits. The accuracy is limited by the concentration, which is rarely known to better than five or ten percent, and an error there goes straight into the mass. Methods that use the shape of the curve instead, such as the volume of correlation of Rambo and Tainer, avoid the concentration altogether and are now the usual choice.
= I(0) = c M (Δρ \bar{v})^2 K || Forward scattering against mass and concentration
= M = \frac{I(0)/c}{(I(0)/c)_{\text{standard}}} M_{\text{standard}} || Mass against a standard
= V_c = \frac{I(0)}{\int q I(q) dq} || Volume of correlation
@ orthaber2000 mylonas2007 rambotainer2013 trewhella2017
? The mass of the particle from the forward scattering, and how the error in concentration propagates.
+ Compares the concentration-based route with one that avoids concentration.
+ Uses the real dependence on contrast, which is squared.
- The calibration against each standard is a stated accuracy rather than a simulation.
- Partial specific volume and hydration are treated as single numbers.
#contrast-matching
Neutrons are scattered very differently by hydrogen and by deuterium, so changing the proportion of heavy water in the buffer changes how visible each component of a complex is. Protein matches the solvent at about forty percent heavy water and nucleic acid at about seventy, which means a protein bound to DNA can be studied one component at a time. Deuterating one protein in an all-protein complex moves its match point beyond a hundred percent, giving the same trick where the natural contrasts are identical.
= ρ_{\text{solvent}}(x) = ρ_{H_2O}+(ρ_{D_2O}-ρ_{H_2O}) x || Solvent scattering length density
= I(0) ∝ (ρ-ρ_{\text{solvent}})^2 V^2 || Contrast squared
= \text{match point: } ρ = ρ_{\text{solvent}} || Where a component disappears
@ jacrot1976 whitten2008 heller2010 mahieu2018
? The match point of each component and how much of the signal each contributes in a chosen buffer.
+ Uses the standard scattering length densities and the exchange of labile hydrogens.
+ Shows that deuteration moves a match point out of reach of ordinary water mixtures.
- Incoherent background from hydrogen, a real limit in neutron work, is not included.
- Each component is treated as uniform, ignoring internal contrast variation.
#flexible-molecules
A flexible molecule gives the average of every shape it visits, weighted by the square of its mass, and it averages the square of the radius of gyration, so the apparent size of an ensemble is larger than the simple average of the sizes. Worse, a single rigid shape fitted to such a curve can fit it excellently and still be wrong, because an average of many curves is smooth. That is why flexible systems are described by ensembles chosen to reproduce the data, and why the dimensionless Kratky plot and the Porod slope are reported alongside any fit.
= I(q) = \sum_i w_i I_i(q) || The curve is a weighted average
= R_{g,\text{app}}^2 = \frac{\sum_i w_i M_i^2 R_{g,i}^2}{\sum_i w_i M_i^2} || Mass-squared weighting
= I(q) ∝ q^{-2} \text{ for a flexible chain} || Porod slope of a coil
@ bernado2007 tria2015 pelikan2009 rambotainer2011
? The curve of an ensemble, the size it appears to have, and whether one shape can fit it.
+ Shows that an excellent single-shape fit can be entirely misleading.
+ The weighting by mass squared is the correct one for scattering.
- Conformers are described only by a radius of gyration, not by coordinates.
- No real ensemble selection is performed.
#concentration-effects
At high concentration particles see each other, and the measured curve is the form factor of one particle multiplied by a structure factor that describes their arrangement. Repulsion between charged particles suppresses the smallest angles and makes the molecule look smaller; attraction does the opposite and can look like aggregation. Both grow with the volume fraction, so the standard practice is to measure three or more concentrations and extrapolate the curve to zero concentration before anything is interpreted.
= I(q) = n P(q) S(q) || Form factor times structure factor
= S(0) ≈ \frac{1}{1+8φ} \text{ for dilute hard spheres} || Suppression of the forward scattering
= R_{g,\text{app}}(c) = R_g (1-k c) || Linear extrapolation to zero concentration
@ zimm1948 kotlarchyk1983 jacques2010 receveur2012
? The apparent size and forward scattering against concentration, and the structure factor that causes the change.
+ Separates the interaction from the shape, which is the whole point of the dilution series.
+ Repulsion and attraction are shown to shift the size in opposite directions.
- The structure factor is a hard-sphere expression with an adjustable strength, not a real potential.
- Aggregation is added as one fixed larger species.
#light-scattering-sizing
Small particles diffuse quickly, so the light they scatter flickers quickly, and timing that flicker gives the diffusion coefficient and from it the hydrodynamic radius through the Stokes-Einstein relation. The decay of the correlation function is exponential for a uniform sample, and its curvature gives a polydispersity index. Because the intensity scattered by a particle goes with the sixth power of its radius, a trace of dust or a few percent of aggregate dominates the signal, which makes the method an excellent warning of aggregation and a poor measure of a mixture.
= D = \frac{k_B T}{6π η R_h} || Stokes-Einstein relation
= g_1(τ) = e^{-D q^2 τ} || Field correlation function
= g_2(τ)-1 = β |g_1(τ)|^2 || What the instrument measures
= \text{PDI} = \frac{μ_2}{Γ^2} || Polydispersity from the second cumulant
@ berneandpecora1976 murphy1997 stetefeld2016 einstein1905diff
? The correlation function, the hydrodynamic radius and how uniform the sample is.
+ Uses the real relation between size and diffusion, with temperature and viscosity.
+ Shows how strongly a small amount of dimer biases the result.
- The cumulant fit is applied to the ideal correlation function rather than to counted photons.
- Number and volume distributions, which instruments also report, are not derived.
#scattering-with-separation
Running the sample down a sizing column straight into the beam separates aggregates and complexes, so each slice of the eluting peak is a single species. A size that stays flat across the top of a peak is the sign of one species; a size that falls as the peak elutes means a larger species is still coming through. The price is dilution, so the method needs a bright source and good background subtraction, and the buffer that flows between peaks is the best background a solution experiment can have.
= I_{\text{slice}}(q) = \sum_i c_i(t) M_i P_i(q) || Each slice is a weighted sum
= R_{g,\text{app}}(t) \text{ flat across a peak for one species} || The test of purity
= \text{background from the buffer between peaks} || Why separation helps twice
@ david2009 mathew2004 brennich2016 graewert2015
? The elution profile, the size across the peak, and whether the peak is one species.
+ Shows the diagnostic that is actually used: a flat size across the peak.
+ Overlapping species can be set up and their effect seen directly.
- Chromatography is modelled by two Gaussian peaks rather than a real column.
- Radiation damage during the run, a real problem, is not included.
`);

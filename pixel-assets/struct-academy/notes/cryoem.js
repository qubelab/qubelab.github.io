/* Theory, equations and reference keys: cryo-electron microscopy. */
QSeq.notes(String.raw`
#contrast-transfer
An electron microscope does not record contrast directly, because a thin biological specimen barely absorbs electrons; it shifts their phase. Defocusing converts that phase shift into intensity, but the conversion oscillates with angle, so the transfer function crosses zero again and again and the sign of the information flips between bands. Far from focus the low-resolution contrast is strong and the zeros are close together; near focus the bands are wide but the particles are nearly invisible. Data are therefore collected over a range of defocus so that the zeros fall in different places, and the transfer function is estimated from the Thon rings of each picture and corrected before averaging.
= χ(q) = π λ q^2 (Δz-\frac{1}{2} C_s λ^2 q^2) || Phase shift from defocus and spherical aberration
= \text{CTF}(q) = -(\sqrt{1-w^2}sin χ+w cos χ) e^{-B q^2/4} || Transfer function with amplitude contrast w
= λ = \frac{12.2639}{\sqrt{V(1+0.978×10^{-6} V)}}\text{ Å} || Electron wavelength at accelerating voltage V
= Δz_{\text{Scherzer}} = \sqrt{1.5 C_s λ} || Defocus that gives the widest first band
@ thon1966 erickson1971 mindell2003 rohou2015
? The transfer function against spatial frequency, where its zeros fall, and the pattern of Thon rings.
+ Computed from the real expression, including amplitude contrast and the envelope.
+ Astigmatism is included, which is what makes the rings elliptical in practice.
- The envelope is a single B factor rather than the several physical envelopes.
- Phase plates, which remove the need for defocus, are not treated.
#electron-dose
Electrons destroy the specimen while imaging it, and high-resolution information goes first. Grant and Grigorieff measured how the critical dose grows with resolution, roughly as the resolution to the power 1.67, so three ångström information is gone after a few electrons per square ångström while the outline of a particle survives a hundred. Because movies are recorded frame by frame, each frame can be weighted by how much signal it still holds at each frequency, which recovers much of what a flat sum throws away. Thicker ice makes everything worse, because electrons scattered more than once carry no usable information.
= N_c(d) = N_0 (\frac{d}{3})^{1.665} || Critical dose against resolution
= S(D) = e^{-D/(2 N_c)} || Signal left after accumulated dose D
= w_i ∝ S(D_i) || Optimal weight of each frame
@ grantgrigorieff2015 baker2010 hayward1979 scheres2014
? The signal left in each frame, the best total dose for a wanted resolution, and the gain from weighting.
+ Uses the measured dependence of critical dose on resolution.
+ Shows that the optimal weight is simply the remaining signal.
- Beam-induced motion, which also degrades early frames, is not included.
- The treatment of ice thickness is a single exponential for multiple scattering.
#particle-picking
A cryo-EM picture is mostly noise, and finding particles in it is a detection problem. The signal of one particle grows with the square root of the number of electrons that pass through its projected area, so small particles are harder in a way that no software can fix, and the usual guide is that below about fifty kilodaltons single particles are very hard to see and to align. The threshold set for picking trades missed particles against junk: a low threshold collects ice contamination and empty background, a high one throws away genuine views, and because preferred orientations differ in contrast the threshold also biases which views are kept.
= \text{SNR} ∝ C\sqrt{D A} || Signal of one particle, with dose D and area A
= P_{\text{found}} = 1-Φ(T-\text{SNR}) || Chance of picking a particle at threshold T
= P_{\text{false}} ∝ 1-Φ(T) || False picks per picture
@ scheres2015 wagner2019 bepler2019 henderson1995
? How many particles are found and how pure the set is for a given threshold.
+ Treats picking as detection with a matched filter, which is what the programs do.
+ Shows the trade between completeness and purity as one curve.
- The contrast of a particle is estimated from its area with one empirical constant.
- Two-dimensional classification, which cleans a set after picking, is not simulated.
#particle-averaging
One particle is invisible and a hundred thousand give an atomic model, because the signal adds in proportion to the number of images and the noise only as its square root. Every extra ångström of resolution therefore costs a large multiple in data. Alignment errors act like an extra temperature factor, damping high resolution exactly as movement does, and particles that are aligned wrongly contribute noise rather than signal. Symmetry helps directly: each particle then provides several independent views of the same asymmetric unit.
= \text{SNR}_{\text{av}} = \text{SNR}_1 \sqrt{N} || Gain from averaging N images
= D(q) = e^{-2π^2 δ^2 q^2/3} || Damping from an alignment error δ
= N_{\text{eff}} = N f_{\text{aligned}} c_{\text{symmetry}} || Images that actually contribute
@ frank2006 henderson1995 rosenthalhenderson2003 scheres2012
? The signal after averaging, how many images are needed, and how much alignment error costs.
+ Separates three causes of failure: too few images, bad alignment, and lost particles.
+ Symmetry appears as a straight multiplier, which is how it works.
- The signal of one particle is a parameter rather than computed from the specimen.
- Alignment error is treated as isotropic and the same for every particle.
#resolution-and-particles
Rosenthal and Henderson turned the cost of resolution into a law: the number of images needed grows as the exponential of a B factor divided by twice the square of the resolution. That B factor collects everything that blurs the average, from beam-induced motion and specimen movement to residual alignment error, and it is the single most useful number for judging a project. Because it sits in an exponential, halving the B factor by better sample preparation is worth far more than weeks of extra microscope time, and symmetry reduces the requirement directly.
= N(d) ∝ \frac{e^{B/(2 d^2)}}{M^{3/2} c} || Images needed at resolution d; the mass term is an empirical allowance for small particles being harder to align
= \text{ln} N = \text{ln} N_0+\frac{B}{2 d^2} || The law as a straight line
= B \text{ from the slope of a Guinier plot of the map} || How B is measured
@ rosenthalhenderson2003 henderson1995 glaeser2016 naydenova2019
? The number of images needed for a wanted resolution, and the microscope time that implies.
+ Uses the published scaling law with a constant set to realistic numbers.
+ Makes the value of reducing the B factor obvious.
- The constant is a calibration, so absolute numbers are indicative rather than exact.
- Orientation distribution and particle heterogeneity enter only through the usable fraction.
#fourier-shell-correlation
Resolution of a reconstruction is measured by splitting the data in two, building two maps independently and correlating them shell by shell in reciprocal space. The threshold of 0.143 was chosen so that the map carries about the same information as a crystal structure quoted at that resolution. The trap is masking: a tight mask correlates the noise in the two half maps and pushes the curve outwards, so the calculation is repeated with the phases randomised beyond a chosen frequency and the result used to correct the curve. Keeping the two halves separate from the very first alignment is what makes the number honest.
= \text{FSC}(q) = \frac{\sum F_1 F_2^*}{\sqrt{\sum|F_1|^2 \sum|F_2|^2}} || Correlation shell by shell
= \text{FSC} = \frac{\text{SNR}}{1+\text{SNR}} || Relation to the signal in the shell
= \text{FSC}_{\text{corrected}} = \frac{\text{FSC}-\text{FSC}_{\text{rand}}}{1-\text{FSC}_{\text{rand}}} || Correction for the mask
@ harauzvanheel1986 rosenthalhenderson2003 chen2013 scheres2012gold
? The correlation curve between half maps and the resolution at the 0.143 and 0.5 thresholds.
+ Shows mask inflation and the randomisation test that detects it.
+ The relation between correlation and signal is the standard one.
- Shell signal comes from a model of the data rather than from two real reconstructions.
- Local resolution variation across a map is not treated here.
#preferred-orientation
Particles that always lie the same way up leave part of reciprocal space poorly measured, and the map is then sharp across the preferred view and smeared along it. The evenness of the coverage can be put in one number, and below about half of perfect the stretching is plainly visible. The cures are physical rather than computational: tilting the stage adds the missing directions, and changing the support, adding a detergent or using a thin carbon or graphene film alters how the particle meets the air-water interface, which is usually what causes the problem.
= p(θ) ∝ g(θ)sinθ || Distribution of views on the sphere
= E = e^{-\sum p \text{ ln}(p/u)} || Efficiency against even coverage u
= d_{\text{along}} ≈ \frac{d_{\text{across}}}{\sqrt{E}} || Resolution along the preferred direction
@ naydenovarusso2017 tan2017 noble2018 glaeser2016
? How evenly the views cover the sphere and how anisotropic the resolution becomes.
+ Efficiency is defined so that even coverage gives exactly one.
+ Shows that tilting the stage recovers coverage, as it does in practice.
- The distribution is a single peak rather than a measured orientation histogram.
- Anisotropy of the map is summarised by two resolutions rather than a full ellipsoid.
#map-sharpening
A reconstruction is blurred by everything that the averaging could not correct, and the amount is read from a Guinier plot of the map: the logarithm of the amplitude against the square of the spatial frequency falls on a straight line whose slope gives the B factor. Multiplying the transform by the opposite exponential restores the high-resolution amplitudes, but it lifts the noise with them, so sharpening must be followed by a filter at the resolution the correlation curve supports. Over-sharpening produces a grainy map that looks detailed and is not.
= F_{\text{sharp}}(q) = F(q) e^{-B_{\text{sharp}} q^2/4} || Sharpening with a negative B
= \text{ln}|F(q)| = \text{ln}|F_0|-\frac{B q^2}{4} || Guinier plot of the map
= \text{filter at } q_{\text{FSC}} || Where sharpening must stop
@ rosenthalhenderson2003 jakobi2017 terwilliger2018 ramirezaportela2020
? The B factor of the map from its Guinier plot, and where signal and noise cross after sharpening.
+ Measures the blurring rather than guessing a sharpening value.
+ Shows the noise rising together with the signal.
- The map is represented by a radial amplitude profile, not a real three-dimensional map.
- Local sharpening, now common, is not treated.
#tomography-missing-wedge
A specimen can only be tilted so far before it becomes too thick for electrons, so a wedge of directions is never measured and every tomogram is stretched along the beam. Crowther's sampling condition says the resolution of a tomogram is the thickness times pi divided by the number of views in half a turn, so a thick specimen needs small tilt steps and each of the many images gets very few electrons. The elongation that the missing wedge causes was quantified by Radermacher, and dual-axis collection reduces the gap from a wedge to a pyramid but cannot remove it.
= d = \frac{π D}{N} = D\,Δθ || Crowther's limit for thickness D, with N = 180°/Δθ views in half a turn
= e_{xz} = \sqrt{\frac{α+sinαcosα}{α-sinαcosα}} || Elongation for a tilt range of ±α
= t(α) = \frac{t_0}{cosα} || Thickness seen at tilt α
@ crowther1970 radermacher1988 lucic2013 turonova2017
? The number of images, the dose each receives, the missing wedge and the elongation it causes.
+ Shows the wedge in reciprocal space and the elongation it produces.
+ The thickness at high tilt explains why thin specimens matter so much.
- The reconstruction itself is not computed; only the sampling is shown.
- Beam-induced motion and sample charging during a tilt series are ignored.
#subtomogram-averaging
Many copies of the same object inside a cell can be picked out of tomograms and averaged, and because they sit in different orientations the missing wedge of one fills the gap of another. The averaging then follows the same arithmetic as single particles, with a larger B factor because the dose per tomogram is low and the alignment harder. Ribosomes and other large assemblies in cells have reached better than three ångström this way, which turned tomography from a method for shapes into a method for structures.
= \text{coverage} = 1-w e^{-θ/θ_0} || How orientations fill the wedge
= \text{SNR} ∝ \sqrt{N · \text{coverage}} e^{-B/(4 d^2)} || Signal after averaging
= N(d) ∝ e^{B/(2 d^2)} || The same law as for single particles
@ briggs2013 wan2016 tegunov2021 schur2016
? The coverage of reciprocal space and how many subtomograms a wanted resolution needs.
+ Shows that orientation spread, not the wedge itself, is what limits the result.
+ Uses the same scaling law as single-particle work, which is the honest comparison.
- Alignment of subtomograms is summarised by a success fraction.
- Variability between copies inside a cell, often the real limit, is not modelled.
`);

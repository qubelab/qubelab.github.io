/* Theory, equations and reference keys: volumes, registration and reproducibility. */
QSeq.notes(String.raw`
#z-stacks-and-sampling
The axial width of the spot is two to four times the lateral one, so a stack must be stepped finely in depth even though structures look coarser there. The Nyquist step is the wavelength over twice the index times one minus the cosine of the half angle, a little under three hundred nanometres for a good oil lens in widefield and half of that in a confocal microscope; a step of half a micrometre under-samples badly and makes every object look taller and smoother than it is. Voxels are rarely cubes.
= Δz ≤ \frac{λ}{2n(1 - \text{cos}α)} \quad \text{sin}α = \frac{\text{NA}}{n} || Axial Nyquist step in widefield; half of this in a confocal microscope
= d_z ≈ \frac{1.77nλ}{\text{NA}^2} || Axial width of the spot
= \frac{d_z}{d_{xy}} ≈ \frac{3.5n}{\text{NA}} || Why depth is the weak direction
@ pawley2006 heintzmann2006 shannon1949 jonkman2020
? The shape of an object along the axis against the step used to record it.
+ The limit follows from the optics and can be worked out in advance.
+ Shows the cost of a coarse step in a measurable way.
- A Gaussian stand-in for the axial point spread function.
- No treatment of the index mismatch that stretches the axis in a real sample.
#axial-resolution
The axial width goes as the index times the wavelength over the square of the numerical aperture, while the lateral width goes as the wavelength over the aperture, so the ratio grows as the aperture falls: a dry lens of aperture 0.6 is five or six times worse along the axis than across it. Two objects half a micrometre apart in depth merge where the same pair side by side are clearly separate, so any claim about one structure lying above another needs the axial limit.
= d_{xy} ≈ \frac{0.51λ}{\text{NA}} || Across
= d_z ≈ \frac{1.77nλ}{\text{NA}^2} || Along the axis
= \text{DOF} ≈ \frac{nλ}{\text{NA}^2} || Depth of field
@ born1999 pawley2006 wilson2011 cole2011
? The dip between two objects against their distance, in each direction.
+ The same pair of objects is measured both ways, so the ratio is direct.
+ The Rayleigh criterion can be applied to the measured dip.
- The axial response is modelled as Gaussian, not as the true field.
- Aberrations, which worsen the axis most, are absent.
#out-of-focus-light
A widefield objective collects light from the whole thickness of the sample, so each slice carries a haze from every other plane; in a thick sample the haze can outweigh the object. A confocal pinhole rejects it, and the thickness of the section it keeps grows with the pinhole, roughly in proportion above one Airy unit. Closing the pinhole below one Airy unit removes little extra haze and throws away photons, which is why one Airy unit is the usual compromise.
= I_{\text{wide}}(x) = \int h(x, z)f(x, z)\,dz || Every plane contributes
= d_z^{\text{conf}} = \sqrt{(\frac{0.88λ}{n - \sqrt{n^2 - \text{NA}^2}})^2 + (\frac{\sqrt{2}nD}{\text{NA}})^2} || Section thickness with a pinhole of diameter D
= T_{\text{pinhole}} = 1 - J_0^2(v) - J_1^2(v), \quad v = 3.83\frac{D}{d_{\text{Airy}}} || Light passed by the pinhole
@ wilson2011 conchello2005 pawley2006 zucker2001
? The share of the brightness at an object that comes from the object itself.
+ Puts the pinhole's two effects, haze and photons, on one plot.
+ Explains the usual choice of one Airy unit.
- The haze is modelled by a depth weighting rather than the full blur.
- Scattering in thick tissue, which dominates beyond a hundred micrometres, is absent.
#three-dimensional-deconvolution
A three dimensional restoration uses the whole stack at once, so light spread into neighbouring planes is returned to its plane rather than merely sharpened within each slice. That is why a stack deconvolved slice by slice barely improves and a proper three dimensional restoration can halve the axial width. It needs the stack sampled finely enough in depth and the point spread function of the actual lens, immersion and depth.
= g(x, z) = (h * f)(x, z) + n || Blur in three dimensions
= f^{(k+1)} = f^{(k)}(h^{*} * \frac{g}{h * f^{(k)}}) || Richardson–Lucy, unchanged in form
= \text{gain} \quad \text{largest along} \quad z || Where the improvement is
@ agard1989 mcnally1999 sibarita2005 verveer1999
? The axial width of an object before and after restoring the stack.
+ Shows the improvement where it is largest, along the axis.
+ The total number of counts is conserved, so amounts survive.
- A separable Gaussian stands in for the true three dimensional function.
- No depth-dependent aberration, which a real restoration must handle.
#projections
A sum projection adds every slice, so the total brightness of an object is kept and quantity can be measured from it, at the price of the noise and haze of every empty slice. A maximum projection keeps only the brightest voxel in each column, which hides the noise and makes a clear picture, but what it reports depends on the brightest point rather than the amount, and two objects above one another merge into one.
= P_{\text{sum}}(x) = \sum_z f(x, z) || Sum projection
= P_{\text{max}}(x) = \text{max}_z f(x, z) || Maximum projection
= σ_{\text{sum}} = σ\sqrt{N_z} || Noise added by summing
@ pawley2006 waters2009 schmied2024 wallace2001
? What each projection reports against the true amount in each object.
+ The two projections are compared on the same stack against a known truth.
+ Shows which may be used for a figure and which for a measurement.
- Objects are well separated in the plane, so merging is rare.
- No account of the haze a widefield stack would add to the sum.
#volumes-and-surfaces
A volume is a count of voxels, so it is robust: the only large error comes from the threshold, which moves the boundary by a fraction of the blur and changes the volume by three times that fraction. A surface area counted from the faces of voxels is about half as large again as the truth for a smooth object, because a staircase is longer than the diagonal it follows, and the error does not shrink as the voxels get smaller. Surfaces need a fitted mesh.
= V = N_{\text{voxels}}\,Δx\,Δy\,Δz || Volume from a count
= \frac{δV}{V} = 3\frac{δr}{r} || Error from a moved boundary
= S_{\text{faces}} ≈ \frac{3}{2}S_{\text{true}} || The staircase overestimates
@ lindblad2005 windreich2003 russ2017 howard2004
? The measured volume and surface of a sphere of known size, against the voxel size.
+ Shows that a volume converges and a counted surface does not.
+ The correction factor for the staircase can be checked.
- A single sphere, so curvature is uniform.
- No marching cubes mesh, which is what should be used in practice.
#segmentation-in-three-dimensions
A labelling in three dimensions joins voxels that touch across the slices as well as within them, so a sphere spanning ten slices is one object; labelling slice by slice and matching afterwards reports as many objects as there are slices through them. The same holds for filters and for the watershed: a three dimensional structuring element and a three dimensional distance transform are needed, and the distance along the axis must be scaled by the ratio of step to pixel.
= \text{connectivity} \quad 6, 18 \quad \text{or} \quad 26 || Neighbours in three dimensions
= D_{\text{aniso}} = \sqrt{(Δx\,δi)^2 + (Δy\,δj)^2 + (Δz\,δk)^2} || Distance with non-cubic voxels
= \text{pieces} = N_{\text{slices through the object}} || What slice-wise labelling gives
@ ollion2013 legland2016 soille2003 stringer2021
? The number of objects found, labelling in the volume and labelling slice by slice.
+ The failure of slice-wise labelling is shown rather than asserted.
+ The anisotropy of the voxel is handled explicitly.
- Spheres of one size; real objects touch in more awkward ways.
- Only connected-component labelling, not a three dimensional watershed.
#registration-rigid
Rigid registration finds a shift, and sometimes a rotation, that lines one picture up with another. The phase correlation of the two Fourier transforms gives the whole-pixel shift in one step and is insensitive to differences in brightness, after which a small search over sub-pixel offsets brings the error well below a pixel. For two colour channels the shift is a property of the optics and should be measured once on beads visible in both.
= \hat{s} = \text{argmax}\ \text{F}^{-1}(\frac{F_1F_2^{*}}{|F_1F_2^{*}|}) || Phase correlation
= \text{NCC}(s) = \frac{\sum(f_1 - \bar f_1)(f_2(x + s) - \bar f_2)}{\sqrt{\sum(f_1 - \bar f_1)^2\sum(f_2 - \bar f_2)^2}} || Normalised correlation
= \text{chromatic shift} \quad \text{is an instrument property} || Why beads, not biology
@ guizarsicairos2008 thevenaz1998 kozubek2000 crum2004
? The error of the shift found against a shift put in, with noisy and partly different channels.
+ Sub-pixel accuracy from a method with no parameters.
+ Shows that brightness differences do not disturb the phase correlation.
- Translation only; rotation is put in but not solved for.
- Assumes the two pictures share most of their structure.
#registration-elastic
An elastic registration has as many free parameters as control points, so with enough of them the correlation between two pictures can always be made high, whether or not the structures correspond. Two safeguards are needed: stiffness, which keeps neighbouring control points moving together and prevents folds, and a test on landmarks not used in the fit. The correlation itself must never be the measure of success, since it is what was maximised.
= E = E_{\text{similarity}} + λE_{\text{bending}} || The two terms
= E_{\text{bending}} = \int (u_{xx}^2 + 2u_{xy}^2 + u_{yy}^2)\,dx || Penalty on folding
= \text{error at held-out landmarks} || The honest test
@ rueckert1999 klein2010 sorzano2005 crum2004
? The error at landmarks not used in the fit, against the stiffness.
+ Separates a warp that lines things up from one that merely looks aligned.
+ The failure of the correlation as a measure is shown directly.
- A smooth warp estimated on a regular grid, not a full free-form model.
- No test for folds, which should also be checked for.
#stitching-tiles
Ten per cent overlap is the usual choice: enough structure in the strip for the shift to be found, and only a fifth of the area imaged twice in a square grid. A narrow strip is matched by a normalised correlation over whole-pixel shifts rather than by a Fourier phase correlation, which is drawn towards no shift at all when most of the transformed square is empty. The shifts must then be solved together rather than chained, since chaining adds the error of each seam and the mosaic drifts across the field. Uneven illumination appears as a grid of seams, so a flat-field correction must come before the blend, and the blend should fade rather than cut.
= \text{shift} \quad \text{from the overlap, by normalised correlation} || How each seam is measured
= \text{argmin} \sum_{\text{pairs}} \|t_i - t_j - s_{ij}\|^2 || Solving all seams together
= \text{drift} ≈ σ_s\sqrt{K} \quad \text{if chained} || The cost of chaining
@ preibisch2009 chalfoun2017 emmenlauer2009 bria2012
? The error left at the seams against the overlap and the error of the stage.
+ Shows why a little overlap is needed and why more is waste.
+ The failure mode, a seam that cannot be measured, appears on its own.
- Seams are measured pair by pair here, not solved globally.
- The blend itself is not simulated, only the geometry and the shading.
#batches-and-blinding
If one group is imaged on one day and the other on another, the difference between days is inseparable from the difference between groups and no statistics can undo it: every group must appear in every batch and the analysis must be paired within the batch. Choosing fields by eye is the other large effect, since anyone who knows which dish is which will choose, without meaning to, the fields that agree with the expectation.
= \text{measured} = \text{effect} + \text{batch} \quad \text{inseparable if confounded} || Why the design matters
= \text{paired}: \frac{1}{K}\sum_k (\bar y_{1k} - \bar y_{0k}) || Pairing within each batch
= \text{blind}: \text{codes, and fields chosen on another channel} || The two remedies
@ hurlbert1984 holman2015 lord2020 jambor2021
? The error of the measured difference under a confounded and a mixed design.
+ The confounded design's error is shown to persist however many cells are measured.
+ The effect of choosing fields by eye is included and separable.
- A simple multiplicative model of batch effects.
- Selection by eye is modelled as a fixed rule rather than a human habit.
#a-pipeline-that-can-be-run-again
Every step of an image analysis has settings, and a pipeline of six or eight steps multiplies small differences into large ones. Three things make a result reproducible: settings written down by the software rather than by hand, the version of every program recorded, and the raw data kept unchanged alongside them. Scripts do all three for free. Data should be stored in an open format carrying its own metadata, since a proprietary file no current program can read is a lost experiment.
= \text{spread} ≈ \sqrt{\sum_s (δ_s^2 + v_s^2)} || Differences accumulate over steps
= \text{recorded settings} → δ_s = 0 || What recording removes
= \text{same version} → v_s = 0 || What a version number removes
@ linkert2010 sarkans2021 moore2021 miura2021
? The spread of the same analysis repeated, against what was recorded.
+ Quantifies the value of recording settings and versions.
+ Shows that the spread grows with the number of steps.
- A generic model of a pipeline, not any particular software.
- Takes no account of changes in the data themselves between attempts.
`);

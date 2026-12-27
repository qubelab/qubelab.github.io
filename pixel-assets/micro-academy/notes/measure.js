/* Theory, equations and reference keys: measuring what you see. */
QSeq.notes(String.raw`
#counting-objects
A count is settled by three rules that must all be stated: the smallest object kept, which removes debris and also real small objects; what is done with objects cut by the border, where counting all over-counts and dropping all under-counts, so counting half of them is the simple correction; and whether touching objects were separated at all, which in a crowded field is the largest effect. A density per unit area travels between experiments where a bare count does not.
= N_{\text{corrected}} = N_{\text{inside}} + \frac{N_{\text{border}}}{2} || The half-border rule
= ρ = \frac{N}{A_{\text{field}}} || Density, which can be compared
= N(a_{\text{min}}) \quad \text{falls with the size filter} || Why the filter must be stated
@ abercrombie1946 gundersen1988 russ2017 schmied2024
? The count reported against the truth, under each of the three rules.
+ Each rule's effect is separated and measured.
+ Shows that splitting touching objects matters more than any filter.
- Round objects of one size; real debris overlaps the real size distribution.
- The half-border rule is exact only for objects small against the field.
#size-distributions
A measured size distribution is the true one convolved with the microscope's blur, truncated at the resolution limit and trimmed by every filter applied. Blur adds a roughly fixed width in quadrature, so the small end is affected most and anything below the spot is measured as the spot. The size filter cuts the small tail and dropping border objects removes large ones preferentially, since large objects touch the border more often.
= d_{\text{meas}}^2 ≈ d_{\text{true}}^2 + d_{\text{psf}}^2 || Blur adds in quadrature
= d_{\text{min}} = 2\sqrt{\frac{a_{\text{min}}}{π}} || Smallest diameter the filter allows
= p(\text{border}) ∝ \frac{d}{L} || Large objects are lost at the border
@ waters2009 russ2017 howard2004 abercrombie1946
? The measured distribution of diameters against the true one.
+ Shows the floor at the resolution limit and the trimmed tails together.
+ Suggests the remedy, marking the resolution limit on every such plot.
- Spheres of a log-normal distribution; real shapes are more varied.
- Quadrature subtraction of the blur is an approximation, not a deconvolution.
#shape-descriptors
Circularity, four pi times the area over the squared perimeter, is the least reliable common descriptor, because a perimeter measured on a pixel grid is too long for a smooth curve and too short for a rough one, and the error does not vanish as pixels shrink. It falls steadily with the size of the object, so shapes may only be compared at similar size and sampling. Elongation from the second moments and solidity against the convex hull are far steadier.
= C = \frac{4πA}{P^2} || Circularity
= P ≈ \frac{π}{4}P_{\text{crack}} || A perimeter corrected for the pixel grid
= \text{aspect} = \sqrt{\frac{λ_1}{λ_2}} \quad \text{solidity} = \frac{A}{A_{\text{hull}}} || Two steadier measures
@ russ2017 legland2016 lindblad2005
? Each shape number for the same shape at a range of sizes in pixels.
+ Shows which descriptors are stable and which are artefacts of the grid.
+ The corrected perimeter matches the true one, which can be checked.
- Simple ellipses with optional bumps; real outlines are rougher.
- Solidity depends on how the convex hull is filled on a grid.
#calibration-and-units
A calibration is a multiplication, so its error enters the result raised to the power of the length in the quantity: once for a diameter, twice for an area, three times for a volume, and minus twice for a density per unit area. Nothing in the analysis can detect it, because every object is wrong by the same factor. The only protection is to measure it for each objective and camera pairing and to store it with the data.
= Q = k\,Δx^{\,n} || A quantity with n powers of length
= \frac{δQ}{Q} = n\frac{δΔx}{Δx} || How the error grows
= V = \frac{4}{3}π(\frac{d}{2})^3 || Three powers, so three times the error
@ waters2009 north2006 jonkman2020 schmied2024
? The error of a reported quantity against the error of the calibration.
+ The relationship is exact and shows which quantities are most at risk.
+ Makes a case for recording the calibration in the file.
- Assumes a uniform magnification across the field.
- Says nothing about errors in the depth step, which are usually larger.
#intensity-and-background
A sum over an object counts molecules and grows with the size of the object; a mean is a concentration and should not depend on size. If it does, either the background has not been removed or the mask is wrong. Growing a mask adds background pixels, which lowers the mean and leaves the background-subtracted sum unchanged, so the sum is the more forgiving measure. The background must be taken from a ring around each object.
= S = \sum_{x ∈ M}(f(x) - \bar B) || Background-corrected total
= \bar I = \frac{S}{|M|} || The mean, a concentration
= \frac{∂\bar I}{∂A} = 0 \quad \text{if the background is right} || A useful check
@ waters2009 wolf2007 jonkman2020
? The total and the mean brightness of objects against their size and their true amount.
+ Gives a test that reveals a background left behind.
+ Shows that the sum survives a mask that is a little wrong.
- Objects are well separated, so no light is shared between them.
- A single background value per ring, with no gradient inside the object.
#saturation-and-linearity
Brightness is proportional to the amount of dye only between the noise floor and the top of the well. A pixel at the ceiling reports a lower limit, not a value, and any mean over an object containing such pixels is biased downwards by an unknown amount, so those objects must be found and excluded or re-imaged. At the other end an object near the read noise is biased upwards, because any mask finds its brighter pixels preferentially.
= S = \text{min}(g^{-1}λ + O,\ N_{\text{full}}) || What a saturating pixel records
= \text{bias} < 0 \quad \text{when any pixel is at the ceiling} || Always downwards
= \text{linearity: check with a dilution series} || How it is demonstrated
@ janesick2007 waters2009 jonkman2020 niederlein2009
? The measured brightness against the true brightness over a wide range.
+ Finds the range where the camera is proportional and shows both biases.
+ Saturated pixels can be mapped and counted.
- One ceiling for all pixels; real sensors saturate unevenly.
- Nonlinearity below the ceiling is not modelled.
#ratio-imaging
A ratio divides out everything two channels share: thickness, illumination, exposure, and bleaching if both are measured at once. It does not divide out anything they do not share. A background left in both channels pulls the ratio towards one in dim cells and leaves bright cells almost untouched, creating a false dependence on brightness. Bleed-through adds a fixed share of the donor and must be measured on singly stained samples and subtracted before any ratio is formed.
= R = \frac{I_2 - B_2}{I_1 - B_1} || Ratio, after both backgrounds
= I_2^{\text{obs}} = I_2 + βI_1 || Bleed-through of a share β
= R → 1 \quad \text{as} \quad B → ∞ || What a left background does
@ grynkiewicz1985 bolte2006 zal2004 tsien1990
? The ratio measured in cells of different thickness, with and without the corrections.
+ Shows the ratio's strength, independence of thickness, directly.
+ Both corrections can be applied and their effect measured.
- Two channels with the same point spread function; real ones differ.
- No account of the dye's own behaviour, such as a shift of spectrum with binding.
#colocalisation
The Pearson coefficient measures whether two brightnesses rise and fall together and is pulled towards zero by background and by regions where one channel is dark. The Manders coefficients ask instead what share of each channel sits where the other is present, which answers the biological question more directly but depends on two thresholds. Neither means anything without a control: Costes' method shuffles one channel in blocks and gives the correlation the same textures produce by chance.
= r = \frac{\sum(a - \bar a)(b - \bar b)}{\sqrt{\sum(a - \bar a)^2\sum(b - \bar b)^2}} || Pearson
= M_1 = \frac{\sum_{b > t_b}a}{\sum a} || Manders, one of two
= r_{\text{random}} \quad \text{from shuffled blocks} || The control
@ manders1993 costes2004 dunn2011 bolte2006
? Each coefficient against the true share of molecules that share a place.
+ Puts correlation and overlap side by side on the same data.
+ Includes the randomised control that makes the numbers interpretable.
- Thresholds for the Manders coefficients are chosen, not derived.
- Two channels of equal quality; in practice one is usually much dimmer.
#colocalisation-pitfalls
Two signals are called colocalised when their spots overlap, and spots are two or three hundred nanometres wide, so the statement means only that the molecules are within that distance: it is as much about the microscope as the sample. The chance of accidental overlap rises with density, and at a few spots per square micrometre a large share of an unrelated stain appears colocalised. Real proximity needs energy transfer, super-resolution or electron microscopy.
= p_{\text{chance}} ≈ ρ\,π r_{\text{psf}}^2 || Accidental overlap with density
= d_{\text{resolved}} ≈ \frac{0.51λ}{\text{NA}} || What overlap actually means
= \text{FRET} \quad \text{for} \quad d < 10 \text{ nm} || The alternative at molecular range
@ dunn2011 adler2010 aaron2018 lachmanovich2003
? The share of spots with a partner nearby, for true partners and for an independent stain.
+ Measures the chance rate directly, at the density of the experiment.
+ Shows that the result depends on density as much as on biology.
- Point-like spots only; extended structures behave differently.
- The simulation has no chromatic shift, which in practice adds a systematic offset.
#line-profiles
A profile across a thin structure gives the width of the structure and the spot together, roughly in quadrature, so the spot must be known and taken off before any number is quoted. A line that does not cross at a right angle stretches the profile by one over the sine of the angle. Reading the width at half height from a few noisy pixels is much less precise than fitting the whole profile, and averaging parallel lines helps further.
= w_{\text{meas}}^2 = w_{\text{true}}^2 + w_{\text{psf}}^2 || What the profile measures
= \text{step} = \frac{Δx}{\text{sin}θ} || An oblique line stretches it
= \text{FWHM} = 2\sqrt{2\text{ln}2}\;σ || From a fitted Gaussian
@ waters2009 pawley2006 cole2011 jonkman2020
? The width recovered from a profile against the true width of the structure.
+ Fitting and reading off can be compared on the same data.
+ Shows the floor below which the width is unknowable.
- A straight band of uniform brightness, not a real filament.
- Assumes the point spread function is known exactly.
#counting-in-a-section
A section of thickness t catches an object of diameter d whenever their ranges overlap, which happens in proportion to t plus d, so large objects are over-represented by exactly that ratio. The Abercrombie correction divides by it but needs the sizes and assumes spheres. The modern answer counts objects rather than profiles: a pair of neighbouring sections lets each object be counted only where it first appears, and an unbiased counting frame removes the bias at the sides.
= N_{\text{true}} = N_{\text{seen}}\frac{t}{t + d} || Abercrombie's correction
= N_V = \frac{\sum Q^{-}}{\sum A\,h} || The disector, counting objects not profiles
= \text{frame with two excluding edges} || The unbiased counting frame
@ abercrombie1946 sterio1984 gundersen1988 west1991
? The counted density of large and small objects against the thickness of the section.
+ Shows the bias and both remedies in the same simulation.
+ The expected ratio can be checked against the formula.
- Spheres of two sizes in a uniform block.
- No account of lost caps, where a thin object at the edge of a section is missed.
#replicates-and-statistics
Cells in the same dish share their medium, their passage and their day, so they are not independent: the dish, or better the day, is what was repeated. Counting cells shrinks the error bar by the square root of their number and reports differences that will not appear again, which is the commonest statistical fault in imaging papers. The remedy is to average within each dish, work with those averages, show them over the bar and state how many independent experiments they come from.
= \text{SE} = \frac{σ}{\sqrt{n_{\text{independent}}}} || Only independent units count
= σ_{\text{total}}^2 = σ_{\text{cell}}^2 + σ_{\text{dish}}^2 + σ_{\text{day}}^2 || The variance has layers
= \text{ICC} = \frac{σ_{\text{dish}}^2}{σ_{\text{total}}^2} || How much clustering there is
@ hurlbert1984 lord2020 aarts2014 krzywinski2014
? How often a difference is declared when none exists, counting cells and counting days.
+ Shows the inflation of false positives directly, by repetition.
+ The hierarchical model matches how experiments are actually done.
- A simple three-level model with Gaussian spreads.
- Does not cover the mixed models that handle unbalanced designs.
`);

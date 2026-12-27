/* Theory, equations and reference keys: finding the objects. */
QSeq.notes(String.raw`
#global-threshold
The simplest segmentation keeps every pixel above one brightness. Otsu's rule chooses that brightness automatically, as the one that splits the histogram into two groups with the smallest spread within them, which is the same as the largest spread between them. It works when the histogram really has two peaks and fails when the objects cover a small share of the field, because then the object peak is invisible beside the background peak.
= σ_w^2(t) = ω_0(t)σ_0^2(t) + ω_1(t)σ_1^2(t) || Spread within the two groups
= σ_b^2(t) = ω_0ω_1(μ_1 - μ_0)^2 || Spread between them
= t^{*} = \text{argmax}\quad σ_b^2(t) || Otsu's choice
@ otsu1979 sezgin2004 ridler1978
? The overlap of the mask found with the true mask, against the threshold.
+ Automatic, fast and reproducible.
+ Needs no parameters beyond the histogram itself.
- Fails when objects are a small share of the picture or the background is uneven.
- A single number for the whole field, however the illumination varies.
#local-threshold
Where the background varies across the field, a threshold computed in a window around each pixel follows it. Niblack's rule uses the local mean plus a multiple of the local standard deviation; Sauvola's correction keeps it from finding objects in empty regions, where the standard deviation is only noise. The window must be larger than the objects and smaller than the variation of the background, which is not always possible.
= t(x) = μ_W(x) + kσ_W(x) || Niblack
= t(x) = μ_W(x)(1 + k(\frac{σ_W(x)}{R} - 1)) || Sauvola
= W > d_{\text{object}} || The condition on the window
@ sauvola2000 bradley2007 sezgin2004
? The overlap with the truth across a field whose background has a gradient.
+ Follows illumination that no single threshold can.
+ The window size has a clear meaning and can be chosen from the object size.
- Finds structure in empty regions unless the correction is used.
- Expensive on large pictures, and the answer depends on the window.
#threshold-bias
Every threshold sits on the slope of a blurred edge, so moving it moves the boundary. For a Gaussian edge the area changes by about the perimeter times the shift of the boundary, which makes a small change in threshold a large change in area for small objects, and almost none for large ones. Since the slope depends on brightness, a threshold fixed in counts measures dim objects as smaller than bright ones of the same size.
= A(t) ≈ A_0 - P\,δr(t) || Area against the shift of the boundary
= δr ≈ -\sqrt{2π}σ_{\text{blur}}\frac{t - t_{1/2}}{I_{\text{peak}}} || How far the boundary moves
= \frac{δA}{A} ≈ \frac{2δr}{r} || The relative error for a disc
@ waters2009 sezgin2004 russ2017 niederlein2009
? The measured area of objects of known size against the threshold and their brightness.
+ Shows that a size measured by thresholding depends on brightness.
+ Suggests the remedy, a threshold set at a fixed share of each object's peak.
- Only round, well separated objects.
- Takes no account of the point spread function's rings.
#morphological-cleanup
After thresholding, erosion removes pixels at the boundary and dilation adds them. An opening, an erosion followed by a dilation, removes specks smaller than the structuring element and leaves everything else nearly as it was; a closing does the reverse and fills small gaps. Holes inside objects are filled by flooding the background from the border and keeping what the flood cannot reach. Every one of these changes the area, and the change must be allowed for or undone.
= ε_B(X) = \{x : B_x ⊆ X\} || Erosion
= δ_B(X) = \{x : B_x ∩ X ≠ ∅\} || Dilation
= γ_B = δ_B ε_B \quad φ_B = ε_B δ_B || Opening and closing
@ soille2003 haralick1987 russ2017
? The number of specks removed and the change in area, against the size of the element.
+ Four operations cover almost all cleaning of masks.
+ Opening and closing are idempotent, so repeating them changes nothing further.
- Each operation alters the area and the perimeter of real objects too.
- A square element and a round one give visibly different answers.
#distance-transform
The distance transform replaces each pixel of an object by its distance to the nearest background pixel. Its maxima are the centres of the objects and their values are the radii, which makes it the standard way to find seeds inside a mask. The exact Euclidean transform can be computed in time proportional to the number of pixels, and nothing less than exact should be used, since the chamfer approximations distort the maxima.
= D(x) = \text{min}|x - y| \quad y ∉ X || Distance to the background
= D(\text{centre of a disc}) = r || Its value at the centre
= \text{maxima} → \quad \text{one seed per object} || What it is used for
@ felzenszwalb2012 maurer2003 borgefors1986 rosenfeld1966
? The value of the transform at the centre of discs of known radius.
+ Exact, fast and parameter free.
+ Gives both the position and the size of each object.
- A rough boundary creates spurious maxima; the transform must be smoothed first.
- For non-convex objects the maxima do not correspond to objects at all.
#watershed-splitting
Touching objects are separated by treating the negative distance transform as a landscape and flooding it from its minima: where two floods meet, a line is drawn. The method splits any blob into as many pieces as there are minima, which is why the maxima of the distance transform must be cleaned first, by smoothing or by requiring a minimum separation. Too many seeds cut single objects; too few leave pairs joined.
= \text{flood} \quad -D(x) \quad \text{from its minima} || The landscape
= \text{pieces} = \text{number of minima} || Why seeds decide everything
= h\text{-maxima}: \text{keep peaks taller than } h || The usual cleaning
@ vincent1991 meyer1994 soille2003 beucher1993
? The number of objects recovered against the number of seeds.
+ Splits touching objects where no threshold can.
+ The boundary it draws is where the two objects meet, by construction.
- Over-segments whenever the surface has extra minima.
- Assumes round objects of similar size; elongated ones carry several maxima.
#seeded-watershed
Given one seed per object from any source, a nucleus channel or a click of the mouse, the watershed grows each seed over the picture's own gradient and stops where two regions meet. This is the most reliable segmentation available for objects whose centres are known, since the hard part, deciding how many objects there are, has been answered elsewhere. It also makes the common two-channel experiment straightforward: nuclei give the seeds and the cell stain gives the boundaries.
= \text{seeds} \quad \text{from a second channel} || Where the markers come from
= \text{flood} \quad |∇f| \quad \text{from the seeds} || Growing on the gradient
= \text{one region per seed, always} || What it guarantees
@ meyer1990 beucher1993 carpenter2006 stringer2021
? The overlap with the truth, against the quality of the seeds.
+ Removes the hardest decision from the segmentation.
+ Follows the real boundary rather than a fixed shape.
- Entirely dependent on the seeds; a missing seed merges two cells for good.
- Needs a boundary the gradient can see.
#pixel-classification
Rather than a single threshold, a small classifier can be trained on a handful of pixels marked by hand, using local features such as brightness, smoothed brightness, gradient and texture at several scales. A few strokes are enough because every pixel in them is a training point, and the result handles uneven illumination and textured backgrounds that defeat thresholds. The classifier learns the labeller's habits as well, so training data drawn from one condition may not transfer.
= x_i = (f, g_σ * f, |∇f|_σ, \text{texture}_σ) || Features of a pixel
= p(\text{object}|x) \quad \text{from a random forest} || The classifier
= \text{labels} ≪ \text{pixels} || Why a few strokes suffice
@ sommer2011 berg2019 arganda2017 breiman2001
? The overlap with the truth, against the number of pixels marked by hand.
+ Copes with backgrounds that no threshold can handle.
+ Needs only minutes of marking, not a labelled data set.
- Learns the marker's bias, and must be retrained for new conditions.
- Gives a probability per pixel, not objects; those still need splitting.
#active-contour
A closed curve is let go near the object and moves under two forces: one from the picture, which pulls it towards edges or towards the boundary between bright and dark regions, and one from itself, which keeps it short and smooth. The stiffness lets it bridge a gap where the edge is missing, which is its chief advantage over thresholding, and makes it collapse if set too high. The region-based form of Chan and Vese needs no edges at all.
= E = \int (α|c'(s)|^2 + β|c''(s)|^2)\,ds - \int |∇f(c(s))|\,ds || Energy of the curve
= F = (f(x) - \frac{μ_{\text{in}} + μ_{\text{out}}}{2}) || Region force
= \text{stiffness} \quad \text{bridges a missing edge} || What it buys
@ kass1988 chan2001 caselles1997 xu1998
? The overlap with the truth where part of the boundary is missing.
+ Gives a closed, smooth boundary by construction.
+ Can follow a boundary across a gap that a threshold cannot.
- Needs an initial curve near the answer, and finds a local optimum.
- Too much stiffness shrinks the curve; too little lets it leak.
#flow-based-instances
A network can be trained to predict, for every pixel, the direction towards the centre of the cell it belongs to. Following those directions carries each pixel to its own centre, and pixels arriving at the same place form one cell. Because the field is learned rather than derived from a distance transform, the method handles elongated and crowded cells where a watershed on the distance map cuts them into pieces, and a cell boundary need never be visible.
= v(x) = ∇ \text{(heat flow to the centre)} || The learned field
= x_{k+1} = x_k + v(x_k) || Following it
= \text{cells} = \text{pixels sharing a destination} || How instances are formed
@ stringer2021 schmidt2018 pachitariu2022 weigert2020
? The share of cells recovered whole, against how elongated and crowded they are.
+ No assumption that cells are round or of similar size.
+ Works from a model trained on many data sets, so often needs no retraining.
- A learned method: it can fail silently on a sample unlike its training data.
- The number of pieces still depends on a threshold on the predicted field.
#validation-measures
A segmentation is judged by comparing it with a truth drawn by hand. The intersection over union and the Dice coefficient both measure overlap and carry the same information; for counting objects, precision and recall at a chosen overlap, usually one half, say what share of objects were found and what share of those found were real. Average precision over several overlap thresholds is the standard summary. The truth itself has an uncertainty, which should be measured by having two people draw it.
= \text{IoU} = \frac{|A ∩ B|}{|A ∪ B|} || Intersection over union
= \text{Dice} = \frac{2|A ∩ B|}{|A| + |B|} = \frac{2\text{IoU}}{1 + \text{IoU}} || Dice, and its relation to IoU
= \text{AP} = \frac{\text{TP}}{\text{TP} + \text{FP} + \text{FN}} || Average precision at one threshold
@ caicedo2019 taha2015 maierhein2024 everingham2010
? The agreement between a segmentation and a truth, by several measures at once.
+ Makes different methods comparable on the same data.
+ Separates errors of outline from errors of counting.
- Overlap measures are insensitive to small objects, where a pixel matters most.
- The hand-drawn truth is itself uncertain and rarely reported with error bars.
#errors-reach-the-answer
A segmentation error does not stay in the mask. A boundary a little too wide adds background pixels, which lowers every mean brightness and raises every area; two cells merged average their values together; a missed dim cell removes one tail of the distribution. These errors are usually systematic rather than random, so they do not shrink with more cells, and they move the final numbers by more than the differences being looked for.
= \bar I_{\text{meas}} = \frac{I_{\text{true}}A + B\,δA}{A + δA} || A mask too wide dilutes the mean
= \text{merge}: \bar I = \frac{I_1A_1 + I_2A_2}{A_1 + A_2} || Two cells averaged
= \text{bias does not fall as} \quad \frac{1}{\sqrt{n}} || Why more cells do not help
@ waters2009 caicedo2019 lord2020 schmied2024
? The measured brightness and size of cells against the truth, under several segmentation faults.
+ Connects the segmentation to the number that is finally reported.
+ Shows which faults bias upwards and which downwards.
- Uses simple faults, not the correlated errors a real method makes.
- Assumes the truth is known, which in practice it is not.
`);

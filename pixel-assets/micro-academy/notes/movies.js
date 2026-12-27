/* Theory, equations and reference keys: movies, tracking and dynamics. */
QSeq.notes(String.raw`
#spot-detection
The usual spot finder smooths at the scale of the point spread function, with a Laplacian of Gaussian or a difference of Gaussians, then keeps the local maxima above a threshold. Too high a threshold loses the faint spots, which are often the interesting ones; too low fills the list with noise that later looks like short tracks. The threshold should be set once, from a control sample or from the noise of an empty region, and reported with the number found.
= r(x) = (∇^2 g_σ * f)(x) || Response of the filter
= σ ≈ \frac{d_{\text{psf}}}{2\sqrt{2}} || Scale matched to the spot
= \text{precision} = \frac{\text{TP}}{\text{TP} + \text{FP}} \quad \text{recall} = \frac{\text{TP}}{\text{TP} + \text{FN}} || How it is judged
@ sage2005 smal2010 chenouard2014 marr1980
? The share of true spots found and the share of findings that are real, over thresholds.
+ Both kinds of error are measured against a known truth.
+ The best threshold can be found rather than guessed.
- Spots of equal brightness; real ones vary over orders of magnitude.
- A single scale, so objects of other sizes are missed.
#localisation-precision
The centre of a spot made of N photons can be found to about the width of the spot over the square root of N, with two corrections: the pixel adds its own size squared over twelve to the effective width, and background photons add a term that grows as the square of the photon count in the denominator. This is the Thompson formula, and it is the basis of single molecule localisation microscopy: a hundred photons give about ten nanometres from a spot two hundred and fifty wide, and a few thousand give about two.
= σ_a^2 = σ^2 + \frac{a^2}{12} || The pixel widens the spot
= σ_{\text{loc}}^2 = \frac{σ_a^2}{N} + \frac{8πσ_a^4 b^2}{a^2N^2} || Thompson, Larson and Webb
= σ_{\text{loc}} ∝ \frac{1}{\sqrt{N}} || The photon limit
@ thompson2002 mortensen2010 rieger2014 ober2004
? The spread of repeated position estimates against the number of photons.
+ The measured precision can be set against the formula exactly.
+ Shows why a brighter dye beats a better lens for position.
- A symmetric, aberration-free spot with a known width.
- Takes no account of the molecule moving during the exposure.
#linking-frame-to-frame
Linking is an assignment problem: the usual solution matches each spot to its nearest free partner within a maximum step, which the linear assignment method solves globally rather than greedily. Both work while the typical step is much smaller than the distance between molecules; as that ratio approaches one, tracks swap partners and no algorithm can tell which is which. The answer is to dilute, to image faster, or to accept shorter tracks.
= \text{argmin} \sum_{ij} c_{ij}x_{ij} \quad \text{with} \quad \sum_j x_{ij} ≤ 1 || The assignment problem
= s = \sqrt{2DΔt} || Typical step between frames
= \frac{s}{\bar d} ≪ 1 || The condition for correct linking
@ crocker1996 jaqaman2008 chenouard2014 tinevez2017
? The share of links that join the same molecule, against the largest step allowed.
+ The error is measured against known identities.
+ Gives the dimensionless ratio that decides whether tracking is possible.
- Nearest-partner linking, not the global solution, so the result is pessimistic.
- All molecules diffuse at one rate.
#gap-closing
Blinking, a molecule going briefly out of focus and a faint frame missed by the detector all look the same to a tracker. Allowing a gap of one or two frames recovers most of the track length, and the search radius must grow as the square root of the gap because the molecule has had longer to move. Beyond that the chance of joining the wrong molecule rises quickly, which shows as unusually long tracks with a jump in them.
= r_{\text{search}}(k) = r_1\sqrt{k} || Radius for a gap of k frames
= p(\text{track reaches} \quad L) = (1 - p_{\text{miss}})^{L} || Length without gap closing
= \text{a hard cut at the gap setting is a warning} || What to look for
@ jaqaman2008 chenouard2014 tinevez2017 sbalzarini2005
? The length and the purity of tracks against the gap allowed.
+ Both the gain and the risk of gap closing are measured together.
+ Reproduces the distribution of track lengths that real data show.
- Missing frames are independent here; real blinking is correlated in time.
- No account of a molecule leaving the field or bleaching for good.
#mean-squared-displacement
For free diffusion in a plane the mean squared displacement is four times the diffusion coefficient times the lag, so the slope over four is the answer. Only the first few lags should be fitted: long lags average over few independent intervals, so they scatter and, worse, their errors are strongly correlated, which fools the eye into seeing curvature. A single track of fifty frames gives the coefficient to only tens of per cent.
= \text{MSD}(τ) = 4Dτ || Free diffusion in two dimensions
= \text{MSD}(τ) = 2dDτ || In d dimensions
= \frac{σ_D}{D} ≈ \sqrt{\frac{2p}{3(N - p)}} || Scatter of a single-track estimate
@ saxton1997 qian1991 michalet2010 ernst2013
? The diffusion coefficient recovered from tracks of known rate.
+ The fit can be compared with the known answer and with the expected scatter.
+ Shows why only the first lags should be used.
- Pure Brownian motion in a plane, with no confinement or flow.
- The simulation has no motion out of the focal plane.
#localisation-error-in-msd
A position measured with an error of sigma adds twice its square per axis to every displacement, lifting the whole curve by four sigma squared, which makes a single lag over-estimate the diffusion. Against that, a camera averages the motion over its exposure, pulling the measured displacement in by four thirds of D times the exposure. Both appear in the intercept of the fit, and only the slope is clean.
= \text{MSD}(τ) = 4Dτ + 4σ_{\text{loc}}^2 - \frac{4DΔt_{E}}{3} || Static and dynamic error
= \text{intercept} = 4σ_{\text{loc}}^2 - \frac{4DΔt_E}{3} || What the intercept holds
= D_{\text{apparent}} = D + \frac{σ_{\text{loc}}^2}{Δt} || Error of a single lag
@ michalet2010 berglund2010 savin2005 vestergaard2014
? The intercept and the slope of the curve against photon count and exposure.
+ Two opposite errors are separated and both can be checked against theory.
+ The localisation error can be read from the intercept when it is unknown.
- Only diffusion; directed motion has its own blur correction.
- The exposure is modelled by averaging a few sub-steps.
#confined-and-directed
Over a long enough time, free diffusion gives a straight line, a corral gives a plateau at about the squared size of the corral, and a steady flow gives a parabola, since distance grows with time and its square as time squared. Crowded motion in a cell often gives a power law with an exponent below one, which over a short range of lags looks like weak confinement. Telling these apart needs tracks much longer than the time scale of interest.
= \text{MSD}(τ) = 4Dτ + v^2τ^2 || Diffusion with a flow
= \text{MSD}(τ) → \frac{L^2}{3} || Plateau in a corral of size L
= \text{MSD}(τ) = 4D_ατ^{α} || Anomalous diffusion
@ saxton1997 kusumi1993 metzler2014 manzo2015
? The shape of the curve and the exponent, for each kind of motion.
+ The three behaviours appear in one plot and one exponent.
+ The corral size recovered from the plateau can be checked.
- The anomalous case is generated by a simple rule, not a physical model.
- Short tracks cannot distinguish these, as the simulation makes plain.
#cell-tracking-divisions
Division is what makes cell tracking harder than particle tracking: a track must end and two must begin, and the daughters start a fraction of a cell apart, well inside any sensible search radius. A tracker without splitting links the parent to one daughter and starts a new track for the other, which loses the relationship and biases every per-lineage measurement. Division also has a visible signature, a rounding up and a rise in the brightness of the chromatin.
= N(t) = N_0 2^{t/T_d} || Growth with a doubling time
= \text{one track in, two out} || What a splitting tracker must allow
= p_{\text{div}} \quad \text{per frame} = \frac{Δt\,\text{ln}2}{T_d} || Chance of a division in one frame
@ meijering2012 ulman2017 maska2014 held2010
? The share of divisions found, with and without splitting allowed.
+ The lineage truth is known, so every error can be attributed.
+ Shows that a tracker without splitting fails in a specific, predictable way.
- Cells move as random walkers and never die or leave.
- No segmentation step: positions are given, so only the linking is tested.
#intensity-steps
A spot holding three fluorophores goes dark in three steps, so finding the steps counts the molecules. It works while a single step stands clearly above the noise, which needs the photons per molecule per frame to be a few times the square root of the total brightness: in practice up to four or five molecules, rarely more. Two molecules bleaching in the same frame look like one large step, which biases the count downwards.
= I(t) = n(t)I_1 || Brightness in units of one molecule
= \frac{I_1}{σ} = \frac{I_1}{\sqrt{nI_1 + σ_{\text{read}}^2}} || Step over noise
= n ≈ \frac{I_{\text{total}}}{I_1} || The alternative, dividing by one molecule
@ ulbrich2007 das2007 mcguire2012 hines2013
? The number of fluorophores counted against the number put in.
+ Two independent estimates, from steps and from total brightness, side by side.
+ The downward bias at larger numbers is visible.
- All fluorophores equally bright and none bleached before the first frame.
- Blinking, which breaks step counting in practice, is not modelled.
#drift-correction
Drift adds the same vector to every object, so in a mean squared displacement it appears as a term growing with the square of time, which looks exactly like directed motion and inflates any coefficient measured over long lags. Fixed markers such as gold beads give the shift directly; without them it can be found from the correlation of each frame with the first, which works whenever the field has enough fixed structure. The correction should always be plotted.
= \text{MSD}(τ) = 4Dτ + (v_{\text{drift}}τ)^2 || Drift masquerading as motion
= \hat{s} = \text{argmax}\ (f_1 ⋆ f_t)(s) || Shift from the correlation
= \frac{F_1F_t^{*}}{|F_1F_t^{*}|} || Phase correlation
@ mlodzianoski2011 wang2014 geisler2012 elmokadem2015
? The diffusion coefficient recovered with and without the drift removed.
+ Two methods of correction can be compared against a known drift.
+ Shows the signature of drift in the displacement curve.
- The drift here is linear in time; real drift wanders.
- Markers are assumed perfectly fixed.
#recovery-after-bleaching
For a circular bleached spot the half time of recovery is about 0.22 times the squared radius over the diffusion coefficient, so the coefficient follows from the radius and the half time alone. Two requirements decide whether the number means anything: the frame rate must catch several points before the half time, and the bleach must be brief compared with it, or molecules move during the bleach and the spot is larger and softer than assumed. The plateau gives the mobile share.
= τ_{1/2} = \frac{0.224\,w^2}{D} || Half time for a circular spot
= D = \frac{0.224\,w^2}{τ_{1/2}} || The coefficient
= f_{\text{mobile}} = \frac{F_{∞} - F_0}{F_{\text{pre}} - F_0} || The mobile share
@ axelrod1976 soumpasis1983 sprague2004 reits2001
? The diffusion coefficient and the mobile share recovered from a recovery curve.
+ Both numbers follow from a fit that can be checked against the input.
+ Shows how fast the frame rate must be for the fit to mean anything.
- Pure diffusion with no binding; a bound fraction changes the curve's shape.
- The recovery is modelled by a single exponential rather than the exact solution.
`);

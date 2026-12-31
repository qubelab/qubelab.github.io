/* Theory, equations and reference keys: cell mechanics. */
QSeq.notes(String.raw`
#membrane-tension
A bilayer costs little to bend and a great deal to stretch. The bending modulus is around twenty times the thermal energy, so a vesicle of any size costs the same modest amount to make, which is why they form so readily; stretching by even one percent takes a tension of more than two millinewtons per metre, so a membrane tears after a few percent of stretch. Pulling a tube out of a membrane needs a force set by the geometric mean of bending and tension, tens of piconewtons, and the tube finds a radius at which those two balance.
= E = \frac{κ}{2}\int(c_1+c_2-c_0)^2 dA+σA || Helfrich energy
= f_{\text{tether}} = 2π\sqrt{2κσ} || Force to hold a tube
= r_{\text{tether}} = \sqrt{\frac{κ}{2σ}} || Radius of the tube
@ helfrich1973 evansrawicz1990 hochmuth1996 derenyi2002
? The force needed to pull a membrane tube and the strain a given tension produces.
+ Bending and stretching are kept as separate moduli with their own consequences.
+ The thermal area reserve hidden in undulations is computed.
- The membrane is a single uniform sheet with no protein or composition asymmetry.
- Only the two simplest geometries, sphere and tube, are treated.
#micropipette-aspiration
Apply a suction to a cell with a glass pipette and the law of Laplace, applied to the two radii, gives the tension in the surface directly, with no model of the inside needed. How far the surface flows in then measures the area expansion modulus, and raising the suction until the cell bursts measures the lysis tension, a few millinewtons per metre. Red cells enter smoothly because their membrane has an area reserve; a cell with a stiff cortex resists until the cortex yields.
= ΔP = 2τ(\frac{1}{R_p}-\frac{1}{R_c}) || Law of Laplace with two radii
= α = \frac{τ}{K_a} || Areal strain
= ΔA = 2πR_pL(1-\frac{R_p}{R_c}) || Area taken up by the aspirated tongue
@ evansrawicz1990 hochmuth2000 rawicz2000 evansyeung1989
? The tension and area expansion modulus of a cell surface, and the suction that bursts it.
+ The tension comes from geometry alone, so it needs no constitutive model.
+ The aspirated length follows from the area taken into the pipette.
- The cell is treated as a liquid drop with a tense surface.
- Viscous flow into the pipette, which sets the time course, is not simulated.
#cortical-tension
A thin layer of actin and myosin under the membrane pulls the surface tight, so a cell in suspension behaves as a drop with a pressure inside it. Half a millinewton per metre across a cell of eight micrometres radius is just over a hundred pascals, a centimetre of water, and that is what rounds a cell up as it enters mitosis. Whether it spreads on a surface instead is the same competition a drop faces, between the energy gained by adhering and the tension that resists the deformation.
= ΔP = \frac{2σ}{R} || Laplace pressure of a cell
= σ_{\text{cortex}} = \frac{τ}{h} || Stress in the cortical layer
= cos θ = \frac{W_{\text{adh}}}{σ}-1 || Young and Dupré contact angle, 180° for a cell that only touches the surface
@ bray1988 tinevez2009 clark2014 chugh2018
? The pressure inside a rounded cell and the contact it makes with a surface.
+ Tension, thickness and stress are related explicitly.
+ Spreading is treated as a wetting problem, which it is.
- The cortex is a uniform contractile layer with no turnover.
- Volume is held constant, so blebbing is not represented.
#bond-rupture
A bond under force does not have a strength; it has a lifetime, and that lifetime shortens exponentially with force over a scale set by the width of the energy barrier. Pull at a constant rate and the most likely rupture force therefore grows as the logarithm of the loading rate, which is what dynamic force spectroscopy measures and how the landscape is mapped. Catch bonds reverse the trend over a range of forces, so a cell can hold on more tightly as flow increases.
= k_{\text{off}}(F) = k_0exp(\frac{Fx^‡}{k_BT}) || Bell's relation
= f^* = \frac{k_BT}{x^‡}ln\frac{rx^‡}{k_BTk_0} || Most likely rupture force
= r = \frac{k_0k_BT}{x^‡}(\sum_{n=1}^{N}\frac{1}{n^2}exp(-\frac{f^*x^‡}{nk_BT}))^{-1} || N bonds that share the load, solved for the force
= \frac{df^*}{dlog r} = 2.303\frac{k_BT}{x^‡} || Slope per decade
@ bell1978 evansritchie1997 merkel1999 marshall2003
? The lifetime of a bond under load and the force at which it is most likely to break.
+ The loading-rate dependence is computed, not assumed.
+ A catch bond can be selected and its lifetime maximum found.
- The barrier is a single sharp one, so multiple barriers appear only as a change of slope.
- Rebinding during the pull is not included.
#adhesion-in-flow
A white cell in a vessel is pulled by the flow with a force that Goldman worked out for a sphere near a wall, about thirty-two times the wall shear stress and the square of the radius, which at a tenth of a pascal is around fifty piconewtons. That is shared between a handful of bonds, each carrying about ten piconewtons and living for a fraction of a second. Rolling is that cycle repeated: bonds at the leading edge form as fast as bonds at the trailing edge break, and whether the cell rolls, sticks or is swept away is the ratio of those two rates.
= F = 32τ_wa^2 || Drag on a sphere at a wall
= \frac{k_{\text{on}}}{k_{\text{off}}(F/N)} || Balance that decides the outcome
= v_{\text{roll}} ≈ \frac{d_{\text{bond}}}{t_{\text{bond}}} || Rolling velocity
@ goldman1967 springer1994 alon1995 chang2000
? Whether a cell in flow rolls, adheres firmly or detaches, and the force each bond carries.
+ The hydrodynamic force uses the near-wall result, not free-stream Stokes drag.
+ The bond lifetime under that load is computed with the Bell relation.
- The cell is rigid; real leukocytes deform and increase their contact area.
- Receptor and ligand densities are summarised by one on rate.
#traction-forces
A cell on a soft gel dimples it, and because the gel is a linear elastic half-space the displacement at a distance from a point force follows from Boussinesq's solution. A single focal adhesion pulling with tens of nanonewtons moves the surface of a ten-kilopascal gel by one or two hundred nanometres a few micrometres away, which is why tracking embedded beads works at all. Cells read stiffness over roughly the range from brain tissue at a kilopascal to muscle at ten, and they spread, pull and differentiate differently across it.
= u(r) = \frac{F(1+ν)}{πEr} || Displacement from a point force
= σ_{\text{traction}} = \frac{\sum F}{A_{\text{cell}}} || Mean traction stress
= F_{\text{min}} ∝ Eδ_{\text{track}} || Force resolution from the tracking precision
@ dembo1999 butler2002 engler2006 styleKhan2014
? The force a cell exerts on its substrate, inferred from how far the substrate moves.
+ The displacement and the tracking resolution are compared, which sets what is detectable.
+ The stiffness dependence makes the choice of gel explicit.
- The substrate is a linear, semi-infinite elastic solid.
- The inverse problem is not regularised, as it must be with real data.
#cell-rheology
Push on a cell and it keeps creeping, with no relaxation time anywhere. Over five decades of frequency the modulus rises as a weak power law, with an exponent near 0.2, so the cell is much closer to a solid than to a liquid but cannot be described by any arrangement of springs and dashpots. The exponent rises towards one as the cytoskeleton is loosened and falls as it is stiffened, so a single number summarises the whole spectrum, which is the signature of soft glassy matter.
= J(t) = At^β || Power-law creep
= |G^*(ω)| = \frac{1}{A}\frac{ω^β}{Γ(1+β)} || Size of the modulus from the compliance
= \frac{G''}{G'} = tan(\frac{πβ}{2}) || Loss over storage
@ fabry2001 sollich1998 kollmannsberger2011 hoffman2006
? The stiffness and the loss of a cell as functions of frequency, and the exponent behind them.
+ Creep and frequency response are computed from the same two parameters.
+ The phase angle follows from the exponent, as the power law requires.
- The power law is taken as perfect over all frequencies, with no high-frequency rollover.
- Active, non-equilibrium fluctuations of the cytoskeleton are not represented.
#cell-migration
A crawling cell keeps its direction for a while and then forgets it, so its mean square displacement rises as the square of time at short lags and becomes linear at long ones, with the crossover at the persistence time. That single description, due to Fürth and used by Dunn, summarises a track with two numbers: a speed and a memory. A weak chemical gradient does not stop the wandering; it only tilts it, which is why chemotaxis needs many cells or long observation to demonstrate.
= ⟨ d^2 ⟩ = 2S^2P(t-P(1-exp(-\frac{t}{P}))) || Persistent random walk
= μ = \frac{S^2P}{2} || Random motility coefficient
= \text{straightness} = \frac{d_{\text{net}}}{S t} || Directness of a track
@ furth1920 dunn1987 stokes1991 potdar2010
? The speed, persistence and effective diffusion of migrating cells from their tracks.
+ The simulated displacement matches the analytic persistent-walk expression.
+ Tracking error and a gradient bias can both be added.
- Cells are independent and do not interact or follow trails.
- The persistence time is fixed, whereas real cells switch between modes.
#turgor-and-wall
A plant or bacterial cell is a pressure vessel. A few hundred milliosmolar of extra solute is several atmospheres, more than a car tyre, and because the wall is thin the hoop stress in it is tens of megapascals, an order of magnitude more than the pressure itself. That is what makes a plant rigid, what drives growth when the wall is loosened, and why removing the wall leaves a cell that bursts in water within seconds unless it is given osmotic support.
= Π = iRTΔc || Turgor from the solute difference
= σ_{\text{hoop}} = \frac{Pr}{2h} || Stress in a thin-walled sphere
= P_{\text{burst}} = \frac{2σ_{max}h}{r} || Pressure the wall can hold
@ vantHoff1887 cosgrove1993 rojasHuang2018 deng2011
? The pressure inside a walled cell and the stress that pressure puts on the wall.
+ The thin-wall multiplication of pressure into stress is made explicit.
+ A safety factor against the measured wall strength is reported.
- The wall is an isotropic thin shell, not a fibre composite.
- Growth, which needs the wall to yield, is not modelled.
#mechanosensing
A protein senses force by being pulled into a different shape, so whether it responds depends on the work the force does compared with the free energy difference between the two states. A channel whose area grows by twenty square nanometres on opening is gated over a range of a few millinewtons per metre, a sizeable fraction of what bursts a bilayer, which is why such channels act as safety valves. A protein domain that gains ten nanometres on unfolding is half unfolded at five to ten piconewtons, which is one motor's worth of force.
= p_{\text{open}} = \frac{1}{1+exp(\frac{ΔG_0-σΔA}{k_BT})} || Tension gating
= σ_{1/2} = \frac{ΔG_0}{ΔA} || Tension for half activation
= F_{1/2} = \frac{ΔG_{\text{unfold}}}{Δx} || Force for half unfolding
@ sukharev1999 sachs2010 yao2014 delmas2011
? The tension or force at which a mechanosensitive protein switches state.
+ Channel gating and domain unfolding are treated with the same energy argument.
+ The gating tension is compared with the lysis tension of a bilayer.
- Two states only, with no intermediate or inactivated state.
- The area change is taken as independent of tension.
`);

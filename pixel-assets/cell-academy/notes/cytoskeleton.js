/* Theory, equations and reference keys: filaments and motors. */
QSeq.notes(String.raw`
#filament-polymerisation
A filament grows when subunits arrive faster than they leave, and the concentration at which those two rates are equal is the critical concentration, the ratio of the off rate to the on rate. Both ends of actin and of a microtubule obey that rule but with different constants, so the barbed end of actin has a critical concentration five times lower than the pointed end. Above it, added subunits all end up in polymer and the free concentration settles between the two critical values, which makes the monomer pool self-buffering.
= \frac{dn}{dt} = k_{\text{on}}c-k_{\text{off}} || Net rate of addition
= c_{\text{crit}} = \frac{k_{\text{off}}}{k_{\text{on}}} || Critical concentration
= c_{\text{polymer}} = c_{\text{total}}-\frac{k_{\text{off}}^++k_{\text{off}}^-}{k_{\text{on}}^++k_{\text{on}}^-} || Partition between monomer and polymer with both ends free
@ oosawa1975 pollard1986 wegner1976 pollardborisy2003
? The growth rate of each end of a filament and the concentration at which growth stops.
+ The two ends are treated with their own measured constants.
+ Shows that the free monomer concentration is buffered between the two critical values.
- Nucleation, which gives the lag before growth, is not simulated.
- Capping and severing proteins are absent.
#dynamic-instability
A microtubule does not settle at a length. It grows steadily, switches without warning to rapid shrinkage, and may be rescued or may vanish, so the population is described by four rate constants rather than by one growth rate. If shrinking wins on average the lengths settle into an exponential distribution with a mean set by those four numbers; if not, the microtubules grow without bound. The arrangement lets a cell search its whole volume within minutes and capture a chromosome or a cortical site when it finds one.
= v_{\text{net}} = \frac{v_gf_r-v_sf_c}{f_c+f_r} || Mean growth rate
= ⟨ L ⟩ = \frac{v_gv_s}{v_sf_c-v_gf_r} || Mean length when bounded
= ⟨ t_{\text{growth}} ⟩ = \frac{1}{f_c} || Time to a catastrophe
@ mitchisonkirschner1984 dogteromleibler1993 walker1988 desaimitchison1997
? The distribution of microtubule lengths produced by growth, catastrophe, shrinkage and rescue.
+ The simulated mean agrees with the analytic prediction for the bounded case.
+ The boundary between bounded and unbounded growth is shown directly.
- Nucleation at a centrosome is replaced by renucleating from zero length.
- The GTP cap is implicit in the rate constants rather than modelled.
#treadmilling
If the two ends of a filament have different critical concentrations, there is a range between them in which one end gains subunits while the other loses them, and the filament keeps its length while material flows through it from end to end. The energy comes from hydrolysis after the subunit has been added, which makes the two ends chemically different; without it the second law would forbid the flux. The rate is slow, under a subunit a second or about a tenth of a micrometre a minute. The networks of a lamellipodium move ten times faster or more because cofilin, profilin and other proteins speed up the cycle.
= c_{\text{ss}} = \frac{k_{\text{off}}^++k_{\text{off}}^-}{k_{\text{on}}^++k_{\text{on}}^-} || Steady-state concentration
= J = k_{\text{on}}^+c_{\text{ss}}-k_{\text{off}}^+ || Treadmilling flux
= t_{\text{transit}} = \frac{L}{Jd} || Time for a subunit to pass through
@ wegner1976 neuhaus1983 pollardborisy2003 bugyi2010
? The flux of subunits through a filament that is holding its length.
+ The steady-state concentration between the two critical values is computed.
+ The transit time of a subunit is reported, which is what photobleaching measures.
- Hydrolysis is represented only through the different rate constants.
- Accessory proteins that accelerate treadmilling many-fold are not included.
#polymerisation-force
A filament can push without a motor. Thermal motion of the membrane occasionally opens a gap large enough for a subunit, the subunit goes in, and the gap cannot close again: a Brownian ratchet. The stall force follows from the free energy of adding one subunit divided by the length it adds, and for actin at a few micromolar that is five to nine piconewtons per filament. A lamellipodium pushes with hundreds of filaments, far more than is needed to deform a membrane.
= v(F) = d(k_{\text{on}}cexp(-\frac{Fd}{k_BT})-k_{\text{off}}) || Growth under load
= F_{\text{stall}} = \frac{k_BT}{d}ln\frac{k_{\text{on}}c}{k_{\text{off}}} || Stall force
= W = Fd || Work per subunit
@ peskin1993 mogilneroster1996 footer2007 dogterom1997
? The force a growing filament can exert and how its growth slows under load.
+ The stall force is derived from the on and off rates, not assumed.
+ Reports what fraction of the available free energy the load takes.
- The elastic Brownian ratchet, in which the filament itself bends, is not treated.
- Attachment of the filament tip to the membrane is ignored.
#motor-force-velocity
A motor steps fastest with nothing to pull and stops at its stall force, and the shape between those limits says how the chemistry and the mechanics are coupled. Kinesin stalls near six piconewtons and takes eight-nanometre steps, so one step at half stall does about twenty-five piconewton-nanometres of work, a quarter of what a molecule of ATP provides. The speed saturates with ATP exactly as an enzyme does, with a Michaelis constant near fifty micromolar, well below the millimolar concentration in a cell.
= v(F) = v_0(1-\frac{F}{F_{\text{stall}}}) || Linear force and velocity relation
= v([\text{ATP}]) = v_{max}\frac{[\text{ATP}]}{K_m+[\text{ATP}]} || Michaelis dependence
= P = Fv || Mechanical power
@ svoboda1994 visscher1999 carter2005 howard2001
? The speed of a motor against load and against ATP concentration, and the power it delivers.
+ Load and ATP dependence are separate, as in an optical trap experiment.
+ The work per step is compared with the free energy of ATP.
- The force and velocity relation is taken as linear, which is an approximation for kinesin.
- Back-stepping above the stall force is not included.
#motor-stepping
A single motor moves in jumps of a fixed size at random times, and the scatter of those times carries information about the cycle: the variance of the dwell over its mean squared, the randomness parameter, is one for a single rate-limiting step and falls as one over the number of hidden steps. That is how the number of chemical transitions in a motor cycle was counted long before any structure showed them. The run length, a micrometre for kinesin, is set by how often the motor lets go.
= r = \frac{σ_t^2}{⟨ t ⟩^2} = \frac{1}{N_{\text{steps}}} || Randomness parameter
= ⟨ x ⟩ = Nd || Distance from the step count
= L_{\text{run}} = \frac{v}{k_{\text{off}}} || Run length
@ svoboda1994 schnitzerblock1997 blockgoldstein1990 yildiz2004
? The step size, dwell-time distribution and run length of a single motor.
+ The number of hidden steps is recovered from the simulated dwell times.
+ Back-steps and localisation noise can be added and their effect seen.
- The cycle is a chain of identical steps rather than a real kinetic scheme.
- Load is not applied, so the stepping is at zero force.
#many-motors
Motors share a load, and because detachment is exponential in force, sharing between two motors does more than halve the force on each. A motor that has let go can also bind again while the others hold on, so each extra motor lengthens the run several-fold. A cargo with motors of both polarities does not average their velocities but argues, moving rapidly one way then the other, and small changes in the number engaged on each side flip its direction. That tug of war is how bidirectional transport is thought to be regulated.
= F_{\text{per motor}} = \frac{F}{N} || Equal sharing
= k_{\text{off}}(F) = k_0exp(\frac{F}{F_d}) || Force-dependent detachment
= L_N = \frac{v}{Nk_{\text{on}}}((1+\frac{k_{\text{on}}}{k_{\text{off}}})^N-1) || Run length of a team without load, starting from one bound motor
@ klumppLipowsky2005 mullerklumpp2008 hendricks2010 welte2004
? The velocity and run length of a cargo carried by several motors, and the outcome of a tug of war.
+ Run length is summed over the states with different numbers attached.
+ Opposing teams are balanced to find the cargo velocity.
- Motors are identical and share the load equally, which real geometry does not guarantee.
- Elastic coupling between motor and cargo is not modelled.
#muscle-contraction
Muscle force comes from the overlap of two sets of filaments, and the length-tension curve is a direct picture of that geometry: a plateau where every crossbridge can reach, a fall at long lengths as overlap is lost and another at short lengths as the thin filaments collide. Hill's hyperbola describes the force-velocity relation with one shape parameter, and its maximum power falls at about a third of the isometric force, which is close to where muscle is normally worked.
= (P+a)(v+b) = (P_0+a)b || Hill's equation
= \frac{a}{P_0} ≈ 0.25 || Shape of the hyperbola
= P_{\text{out}} = Pv || Mechanical power
@ hill1938 gordonhuxley1966 huxley1957 huxleysimmons1971
? The force a sarcomere can make at a given length and the speed at which it shortens under load.
+ The overlap curve uses real filament lengths.
+ Power is computed from the Hill curve and its maximum located.
- Crossbridge kinetics are summarised by the hyperbola rather than modelled.
- Series elasticity and activation dynamics are not included.
#cilia-and-swimming
At the scale of a cell, inertia means nothing: the Reynolds number is a hundred-thousandth, and a bacterium that stops swimming coasts less than the width of an atom. Purcell's scallop theorem follows, that a stroke which looks the same run backwards produces no net motion, which is why flagella rotate or beat with a travelling wave. The power needed is minute, a few tens of attowatts, far less than the cell spends running the motor.
= \text{Re} = \frac{ρvL}{η} || Reynolds number
= F = 6πηav || Stokes drag on a sphere
= t_{\text{coast}} = \frac{2ρa^2}{9η} || Time to stop
@ purcell1977 berg1993 lauga2009 brennen1977
? The drag, power and Reynolds number of a swimming cell, and how far it coasts.
+ The coasting distance is computed and shows why reciprocal strokes fail.
+ The mechanical power is compared with the cost in ATP.
- The swimmer is a sphere towing a straight thin rod; the turning of the flagellum is not resolved.
- Wall effects and interactions between swimmers are ignored.
#spindle-forces
A chromosome moving a micrometre a minute needs only a fraction of a piconewton to overcome the drag of the cytoplasm, while a kinetochore with twenty microtubules can make tens of piconewtons. The speed is therefore set by the chemistry of depolymerisation, not by viscosity, and the spare force is what holds attached chromosomes under tension until the last one is captured, which is what the checkpoint senses.
= F_{\text{drag}} = 6πηav || Drag on a chromosome
= F_{\text{available}} = N_{\text{MT}}f_{\text{MT}} || Force at a kinetochore
= Δx = \frac{F}{k_{\text{spindle}}} || Stretch of the spindle
@ nicklas1983 grishchuk2005 inoue1995 mcintosh2010
? The force needed to move a chromosome and the force a kinetochore can supply.
+ Drag and available force are compared directly, which settles what limits the speed.
+ Reports the work done in units of thermal energy.
- The chromosome is treated as a sphere in a uniform fluid.
- Poleward flux and the forces within the spindle itself are not modelled.
`);

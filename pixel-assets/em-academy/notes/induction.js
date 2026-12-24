/* Theory, equations and reference keys: induction. */
QSeq.notes(String.raw`
#falling-magnet
A magnet that falls through a coil changes the flux through all turns. The voltage is the rate of this change. It has one sign on the way in and the other on the way out. A current in the coil makes a field that acts back on the magnet and brakes it, as energy must be conserved.
= Φ(z) = \frac{μ_0N m a^2}{2(a^2+z^2)^{3/2}} || Flux of a dipole through a coil
= U = -\frac{dΦ}{dt} = -\frac{dΦ}{dz}v || Induced voltage
= \int U dt = -ΔΦ || Area of a pulse
@ faraday1832 lenz1834 kingman2002
? The voltage of the coil against time while a magnet falls through it.
+ The area of a pulse gives the magnetic moment.
+ Shows induction, braking and energy balance in one experiment.
- The magnet is treated as a point, which fails if it nearly fills the coil.
- The inductance of the coil is left out.
#magnet-in-pipe
Each ring of the pipe feels a changing flux and carries a current. The current pulls and pushes the magnet back. The drag is proportional to the speed, so the magnet reaches a constant speed at which its weight is balanced. All the energy of the fall becomes heat in the pipe.
= k = \frac{45μ_0^2m^2w}{1024ρa^4} || Drag per speed for a dipole in a thin pipe
= v_∞ = \frac{M g}{k}, \quad τ = \frac{M}{k} || Final speed and time to reach it
= F = -k v || Drag
@ maclatchy1993 saslow1992 levin2006
? The time a magnet needs to fall through a pipe of known length.
+ Gives the resistivity of the metal without contacts.
+ Brakes without friction or wear.
- At high speed the currents lag and the drag grows less.
- The formula needs a magnet much smaller than the pipe.
#sliding-rod
Charges in a moving rod feel a magnetic force along the rod. This acts like a battery with a voltage of field times length times speed. The current that flows feels a force of its own, against the motion of a pushed rod or along it if a battery drives the current.
= U = B l v || Voltage of the moving rod
= F = B I l || Force on the rod
= m\frac{dv}{dt} = F_{\text{ext}}+\frac{B l(V-B l v)}{R} || Equation of motion
= τ = \frac{m R}{(B l)^2} || Time constant
@ jackson1999 griffiths2017 faraday1832
? The speed of the rod and the current in the circuit.
+ The simplest model of both motor and generator.
+ Energy can be followed step by step.
- Friction and contact resistance are left out.
- The field of the current itself is neglected.
#faraday-disc
Every electron in a turning disc moves through the field and feels a force along the radius. The voltage between axle and edge grows with the square of the radius. It does not matter whether the magnet turns with the disc. The flux rule must be used with care, as the current path in the metal is not fixed.
= U = \frac{B ω}{2}(R^2-a^2) || Voltage
= R_d = \frac{ρ}{2πd}\,ln\frac{R}{a} || Resistance of the disc, contacts all around
= M = \frac{I B}{2}(R^2-a^2) || Braking torque
@ faraday1832 montgomery1999 munley2004
? The voltage between two sliding contacts on a turning metal disc.
+ Gives a perfectly smooth direct current.
+ Links voltage and turning speed with one area, used in standards.
- The voltage is very low.
- Sliding contacts lose much of the power.
#mutual-inductance
The flux of a current in one coil through a second coil is proportional to the current. The factor depends only on shape, distance and turns and is the same both ways. For two circles on one axis Maxwell gave it with elliptic integrals. For shifted coils the double integral of Neumann is added up numerically.
= M = \frac{μ_0}{4π}\int\int\frac{d\vec l_1 · d\vec l_2}{r_{12}} || Formula of Neumann
= M = μ_0\sqrt{a b}((\frac{2}{k}-k)K-\frac{2}{k}E), \quad k^2 = \frac{4a b}{(a+b)^2+d^2} || Circles on one axis
= κ = \frac{M}{\sqrt{L_1L_2}} || Coupling factor
@ neumann1846 maxwell1873 grover1946 roemer1990
? The voltage in one coil for a known alternating current in the other.
+ Depends on geometry only and can be calculated exactly.
+ Shows at which overlap coils ignore each other.
- Coils are taken as thin rings at one place.
- Metal nearby changes the result.
#wireless-power
Two tuned circuits exchange energy through their common flux. The load seen through the coupling adds a resistance to the first circuit. If the coupling is stronger than the losses, the energy swings back and forth and the resonance splits. The best efficiency depends on coupling and quality only.
= Z_{\text{in}} = Z_1+\frac{(ω M)^2}{Z_2} || Impedance seen by the source
= U = κ\sqrt{Q_1Q_2} || Figure of merit
= η_{\text{max}} = \frac{U^2}{(1+\sqrt{1+U^2})^2} || Best efficiency
@ kurs2007 tesla1892 kurs2010
? The power in the load and at the source, for several distances and frequencies.
+ Charges devices without contacts.
+ One number tells how good a pair of coils can be.
- The best load changes with the distance.
- Metal objects between the coils heat up.
#transformer
Both windings share almost the same flux, so their voltages are in the ratio of the turns. A load current in the second winding is balanced by an extra current in the first. A small current remains that magnetizes the iron. Too much voltage per turn drives the iron into saturation.
= \frac{U_2}{U_1} ≈ \frac{N_2}{N_1}, \quad \frac{I_2}{I_1} ≈ \frac{N_1}{N_2} || Ideal transformer
= B_{\text{max}} = \frac{\sqrt 2U_1}{2πf N_1A} || Flux density in the core
= L_1 = \frac{μ_0μ_rN_1^2A}{l} || Inductance of the primary winding
@ mclyman2004 steinmetz1984 uppenborn1889
? Voltages, currents and powers on both sides under different loads.
+ Changes voltages with an efficiency of up to 99 per cent.
+ Separates two circuits for safety.
- Works with changing currents only.
- Losses in the iron are left out in this model.
#energy-in-coils
Building up a current needs work against the induced voltage. This work is stored in the magnetic field and returned when the current falls. The energy density grows with the square of the field. For a short coil the exact inductance of a thin winding is used, for a ring the exact integral over a round tube.
= W = \frac{1}{2}L I^2 = \int\frac{B^2}{2μ_0}dV || Stored energy
= L = \frac{μ_0N^2πR^2}{l}K_L || Coil, with the correction for its length
= L = μ_0N^2(R-\sqrt{R^2-a^2}) || Ring with round tube
= τ = \frac{L}{R_Ω} || Time constant
@ lorenz1879 nagaoka1909 grover1946 jackson1999
? The rise of the current after switching on, or the resonance with a known capacitor.
+ Magnetic fields store far more energy than electric fields in air.
+ The formulas are accurate to a fraction of a per cent for thin windings.
- Interrupting the current causes a dangerous voltage.
- Iron cores saturate and have losses.
#rotating-field
Three coils at 120 degrees carry currents shifted by a third of a period. Their fields add up to one of constant size that turns with the current. In a metal cage that turns more slowly the field induces currents, and the force on them drags the cage along. Torque needs a difference of speed, the slip.
= n_s = \frac{f}{p}, \quad s = \frac{n_s-n}{n_s} || Speed of the field and slip
= M = \frac{3V^2R/s}{ω_s((r+R/s)^2+X^2)} || Torque
= s_m = \frac{R}{\sqrt{r^2+X^2}} || Slip at the largest torque
@ tesla1888 umans2013 ferraris1888
? Torque, speed and current of the motor under different loads.
+ No contacts to the turning part, so little wear.
+ Starts by itself.
- Draws a large current when starting.
- Speed depends on the frequency of the supply.
#displacement-current
A changing electric field makes a magnetic field, just as a current does. In a capacitor the changing field takes the place of the current in the wire. At high frequency the magnetic field changes too and induces an electric field of its own, so the field between the plates is no longer even.
= ∇ × \vec B = μ_0\vec J+μ_0ε_0\frac{∂\vec E}{∂t} || Law of Ampère and Maxwell
= B = \frac{μ_0I r}{2πR^2} \quad (r < R) || Slow change
= E ∝ J_0(k r), \quad B ∝ J_1(k r) || Exact, k = ω/c
@ maxwell1865 bartlett1985 jackson1999
? The tiny magnetic field between the plates of a capacitor with alternating voltage.
+ Makes the laws consistent with the conservation of charge.
+ Leads directly to electromagnetic waves.
- Very small and hard to measure at low frequency.
- Fringe fields at the edge are left out.
#metal-detector
An alternating field induces currents in a metal ball. They make a dipole field that a coil can pick up. At low frequency the currents are limited by the resistance and lag behind. At high frequency they shield the inside completely. A magnetic ball adds a moment in step with the field.
= \vec m = 4πR^3\vec H\,α || Moment of the ball, with α as the relative answer
= α → -\frac{1}{2} || Conductor without resistance, field expelled
= δ = \sqrt{\frac{2}{ω μ σ}} || Skin depth
@ wait1951 jackson1999
? The voltage in a receiving coil, both in step and a quarter period late.
+ Tells iron from other metals.
+ The phase gives size and conductivity.
- The signal falls with the sixth power of the depth.
- Salty or magnetic soil gives false signals.
#jumping-ring
The field in the core induces a voltage in the ring. With resistance alone the current would be a quarter period behind the field, and the force would average to zero. The inductance of the ring shifts the current further, so that it is mostly opposite to the field. The ring is then pushed away.
= I = \frac{ω B πa^2}{\sqrt{R^2+(ω L)^2}} || Current in the ring
= F = \frac{1}{2}I B_r 2πa\frac{ω L}{\sqrt{R^2+(ω L)^2}} || Mean force
@ thomson1887 tjossem2000 hall1997
? The height of the jump, or the force on a held ring with a balance.
+ Shows the role of the phase in a striking way.
+ Cooling proves the role of the resistance.
- The field falls quickly above the core and is not calculated here.
- The iron adds losses and changes the inductance.
`);

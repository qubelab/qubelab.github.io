/* Theory, equations and reference keys: charges. */
QSeq.notes(String.raw`
#coulomb-field
Two charges act on each other along the line between them, with a force that falls with the square of the distance. The field is the force per charge. Fields of several charges add as arrows. The potential is the work per charge needed to come from far away, and the field points down its slope.
= \vec E = \sum_i\frac{q_i}{4πε_0}\frac{\vec r-\vec r_i}{|\vec r-\vec r_i|^3} || Field of point charges
= V = \sum_i\frac{q_i}{4πε_0|\vec r-\vec r_i|}, \quad \vec E = -∇V || Potential
= U = \frac{q_1q_2}{4πε_0d} || Energy of two charges
@ coulomb1785 jackson1999 williams1971
? The force on a small test charge, or the voltage of a probe, at many points in space.
+ Exact for charges at rest in empty space.
+ Field lines show at a glance where forces are strong.
- Drawn lines lie in a plane, so their density shows the strength only roughly.
- Fast charges need the full theory with delayed fields.
#gauss-law
The number of field lines that leave a closed surface is proportional to the charge inside. This follows from the exact inverse square law. For a ball, a wire or a plate the symmetry fixes the direction of the field, so the law gives its strength at once.
= \int \vec E · d\vec A = \frac{Q}{ε_0} || Closed surface
= E = \frac{Q}{4πε_0r^2}, \quad E = \frac{λ}{2πε_0r}, \quad E = \frac{σ}{2ε_0} || Ball, wire and plate, outside
= E = \frac{Qr}{4πε_0R^3} || Inside a solid ball
@ jackson1999 griffiths2017 plimpton1936 williams1971
? The electric flux through closed surfaces, or the absence of a field inside a closed metal box.
+ Tests the inverse square law with extreme precision.
+ Gives the field without any integral if the symmetry is high.
- Always true, but useless for the field if there is no symmetry.
- The field on the surface depends on outside charges too, only the flux does not.
#multipole-expansion
Far from a group of charges the potential can be sorted by powers of the distance. The first term is the total charge, the second the dipole moment, the third the quadrupole moment. Each term has its own dependence on the angle. The series works only outside the smallest sphere that holds all charges.
= V(r,θ) = \frac{1}{4πε_0}\sum_l\frac{M_l}{r^{l+1}}P_l(cos θ) || Charges on one axis
= M_l = \sum_iq_iz_i^l || Moments
= V_{\text{dipole}} = \frac{p\,cos θ}{4πε_0r^2} || Dipole term
@ jackson1999 stone2013 buckingham1959
? Moments of molecules from the way they align or attract each other in electric fields.
+ A few numbers replace a complicated charge distribution.
+ Shows which force dominates at long distance.
- Fails close to the charges.
- Higher moments depend on the choice of the origin.
#image-charge
Charges in a metal move until the surface has the same potential everywhere. Outside, the field is then the same as if a charge of opposite sign sat behind the surface at equal distance. In a dielectric the image is weaker. The force pulls the charge towards the surface.
= q' = -q\frac{ε-1}{ε+1} || Image in a dielectric
= F = \frac{q q'}{4πε_0(2h)^2}, \quad U = \frac{q q'}{16πε_0h} || Force and energy
= σ(r) = \frac{q'h}{2π(r^2+h^2)^{3/2}} || Charge on the surface
@ thomson1845 jackson1999 grimes1976
? The force on a charge or a charged tip above a surface, and energies of electrons bound to it.
+ Solves a hard problem with a simple trick.
+ Agrees with bound electrons above liquid helium.
- Only simple shapes have simple images.
- A real surface is not sharp on the scale of atoms.
#sphere-in-field
Inside a ball the polarisation is uniform and makes a uniform field of its own against the applied one. Outside, the ball acts like a dipole. If the applied field changes in space, the dipole is pulled along the slope of the squared field, towards strong or weak field depending on which medium polarizes more.
= E_{\text{in}} = \frac{3ε_o}{ε_i+2ε_o}E_0 || Field inside
= p = 4πε_0ε_oR^3\frac{ε_i-ε_o}{ε_i+2ε_o}E_0 || Dipole moment
= F = 2πε_0ε_oR^3\frac{ε_i-ε_o}{ε_i+2ε_o}∇E^2 || Dielectrophoretic force
@ jackson1999 pohl1951 jones1995
? The motion of small balls, drops or cells in an uneven electric field.
+ Moves neutral particles without touching them.
+ The sign of the force tells materials apart.
- Neighbouring balls disturb each other's field.
- In water, ions and heating complicate the picture.
#finite-capacitor
The plates are divided into small squares, each with an unknown charge. The potential of every square is the sum over all charges and must equal the voltage of its plate. This gives a set of linear equations. The result shows the crowding of charge at the edges and the extra capacitance of the fringe field.
= C_0 = \frac{ε_0εL^2}{d} || Endless plates
= V_i = \sum_jP_{ij}Q_j, \quad C = \frac{\sum_jQ_j}{V} || Method of moments
= W = \frac{1}{2}C V^2 || Stored energy
@ reitan1959 harrington1968 jackson1999
? The charge on the plates for a given voltage, or the capacitance with a bridge.
+ Works for conductors of any shape.
+ The sum converges quickly to about one per cent.
- The density at the edge depends on the size of the squares.
- The filling is taken to fill all space, not only the gap.
#dielectric-force
A liquid that polarizes lowers the field energy at a given charge. It is therefore pulled into the space between charged plates. The electric pressure balances the weight of the column. With a fixed voltage the stored energy rises, but the source delivers twice as much.
= p_e = \frac{ε_0(ε-1)}{2}E^2 || Electric pressure
= h = \frac{ε_0(ε-1)V^2}{2ρg d^2} || Height of the liquid
= F = \frac{V^2}{2}\frac{dC}{dx} || Force at fixed voltage
@ pellat1896 jones2002 jackson1999
? The height of a liquid between two vertical plates against the voltage.
+ Measures a permittivity with a ruler.
+ Shows that fields carry real mechanical stress.
- High fields cause discharges and heating.
- Conducting liquids need fast alternating voltage.
#polar-liquids
A molecule in a liquid feels the field of its neighbours in addition to the applied one. The formula of Clausius, Mossotti and Debye counts all neighbours as an even medium and works for gases and non-polar liquids. Onsager separated the part of the field that the molecule causes itself. Kirkwood added a factor for the order of close neighbours.
= \frac{ε-1}{ε+2} = \frac{N}{3ε_0}(α+\frac{μ^2}{3k_BT}) || Clausius, Mossotti and Debye
= \frac{(ε-ε_∞)(2ε+ε_∞)}{ε(ε_∞+2)^2} = \frac{N g μ^2}{9ε_0k_BT} || Onsager, with the factor g of Kirkwood and Fröhlich
@ debye1929 onsager1936 kirkwood1939 malmberg1956
? The capacitance of a cell filled with the liquid, at several temperatures.
+ Links a bulk property to a single molecule.
+ The deviation from g = 1 reveals the order of neighbours.
- The cavity around a molecule is an idealisation.
- Dipole moments in a liquid are larger than in the gas.
#field-at-a-tip
On a conductor the charge collects where the surface bends most. For a half ellipsoid on flat ground the field at the tip is known exactly and grows with height divided by tip radius. If the field reaches billions of volts per metre, electrons tunnel out of the metal. In air a spark starts earlier, if the strong field reaches far enough.
= γ = \frac{E_{\text{tip}}}{E_0} = \frac{1}{N}, \quad N = \frac{1-e^2}{e^2}(\frac{arctanh\,e}{e}-1) || Enhancement of a half ellipsoid
= e^2 = 1-\frac{r}{h} || Shape, tip radius r and height h
= J = \frac{A E^2}{φ}\,exp(-\frac{B φ^{3/2}}{E}) || Field emission, Fowler and Nordheim
@ fowler1928 forbes2003 peek1929 moore2000
? The current from a tip, or the voltage at which a glow or spark begins.
+ Explains lightning rods and electron sources with one number.
+ The slope of the current curve gives the enhancement.
- Real tips are rough, and a single atom can change the current.
- Space charge in air shields the tip after the first discharge.
#paul-trap
A potential without charges inside cannot have a minimum, so resting fields cannot hold an ion. In an alternating quadrupole field the ion is shaken. As it moves, it feels the pushing field a little stronger than the pulling field on average. The equation of motion is that of Mathieu, and only some of its solutions stay small.
= \frac{d^2x}{dξ^2}+(a-2q\,cos 2ξ)x = 0, \quad ξ = \frac{Ω t}{2} || Mathieu equation
= q = \frac{4z e V}{m Ω^2r_0^2}, \quad a = \frac{8z e W}{m Ω^2r_0^2} || Parameters of the rods, for potentials of ± V and ± W on the pairs
= ω ≈ \frac{q Ω}{2\sqrt 2} || Slow motion for small q and a = 0
@ paul1990 leibfried2003 march1997
? Whether ions of a given mass stay in the trap or pass between the rods.
+ Holds single ions for months.
+ Selects masses without a magnet.
- The shaking heats clouds of many ions.
- Only charged particles can be held.
#millikan-drop
A falling drop soon reaches a constant speed, from which its radius follows. With a voltage on, the same drop rises, and the change of speed gives its charge. Very small drops slip between the air molecules, so the friction must be corrected. All charges are whole multiples of the elementary charge.
= v_f = \frac{2r^2ρg}{9η}(1+\frac{A λ}{r}) || Falling speed with correction
= q = \frac{6πηr}{1+A λ/r}\frac{(v_f+v_r)d}{V} || Charge from both speeds
= q = n e || Whole multiples
@ millikan1913 cunningham1910 perry2007
? The times that single oil drops need to fall and rise over a known distance.
+ Shows directly that charge comes in portions.
+ Needs only a microscope, a clock and a voltage.
- Drops with many charges blur the steps.
- Depends on an exact value for the friction of air.
#paschen-breakdown
A free electron gains energy in the field and frees more electrons when it hits atoms. Each of the ions left behind may release a new electron from the metal. When every avalanche replaces its own first electron, the current sustains itself. The number of collisions depends only on pressure times gap.
= α = A p\,exp(-\frac{B p}{E}) || Ionisations per length
= γ(e^{αd}-1) = 1 || Condition of Townsend
= V = \frac{B p d}{ln(A p d)-ln(ln(1+1/γ))} || Curve of Paschen
@ paschen1889 townsend1910 lieberman2005
? The voltage at which current suddenly flows between two flat electrodes.
+ One curve holds for all pressures and gaps.
+ Explains why both vacuum and high pressure insulate well.
- Not valid for gaps of a few micrometres.
- Long gaps break down by streamers instead.
`);

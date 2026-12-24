/* Theory, equations and reference keys: magnetism of solids. */
QSeq.notes(String.raw`
#antiferromagnet
If the energy is lower for opposite neighbours, the crystal splits into two magnetic sublattices that cancel. Each sublattice feels the field of the other and orders below the Néel temperature. Along the spins the susceptibility falls to zero on cooling, across them it stays constant. For a long time this order was only a theory; neutrons made it visible as extra reflections.
= M_A = M_0B_S(\frac{μ(λM_B+B)}{k_BT}) || Mean field of the other sublattice
= χ = \frac{C}{T+θ} || Above the ordering temperature
= χ_⊥ = \frac{1}{λ} || Across the spins, below it
@ neel1971 shull1949 coey2010
? Susceptibility along and across the axis, and magnetic neutron reflections.
+ Explains the kink and the difference of both directions.
+ The order parameter is calculated for any spin.
- Mean field theory predicts ordering temperatures that are too high.
- Quantum motion reduces the moments, most of all for small spins.
#band-ferromagnet
In iron the magnetic electrons are not bound to single atoms. Moving electrons from one spin band to the other costs kinetic energy, as higher states must be filled. It saves repulsion, because equal spins avoid each other. If the interaction times the density of states exceeds one, the magnetic state wins. Below this limit the metal is only a strong paramagnet, as palladium is.
= I g(E_F) > 1 || Stoner criterion
= χ = \frac{χ_0}{1-I g(E_F)} || Enhanced paramagnet
= ΔE = I m || Splitting of the two bands
@ stoner1938 janak1977 coey2010
? Magnetization, and the splitting of the bands by photoemission.
+ Decides with one number which metals are magnetic.
+ Explains moments that are not whole numbers.
- The predicted ordering temperature is far too high, as spin waves are missing.
- A free electron band is used instead of the real one.
#rkky-coupling
A magnetic atom polarizes the electrons around it. The response of a Fermi sea has a sharp edge in wavelength, so the polarisation swings with half the Fermi wavelength. In a stack of films the coupling between two magnetic layers changes sign with the thickness of the spacer. As the thickness grows only in atomic steps, the observed period is longer. This coupling made giant magnetoresistance possible.
= J(r) ∝ \frac{sin 2k_Fr-2k_Fr cos 2k_Fr}{(2k_Fr)^4} || Between two atoms, up to the sign
= J(d) = \frac{J_0}{d^2} sin(2k_Fd+φ)e^{-d/ℓ} || Between two films
= Λ = \frac{2π}{|2k_F-2πn/a|} || Period with whole atomic layers
@ ruderman1954 parkin1990 bruno1991
? The field needed to align the films against thickness of the spacer.
+ Shows why the period of films looks longer than the ripples.
+ Same mathematics as the coupling of nuclear spins in metals.
- Real Fermi surfaces give several periods.
- Rough interfaces weaken the short period.
#demagnetizing-field
The poles at the ends of a magnet create a field inside it that points against the magnetization. For an ellipsoid this field is uniform and is described by three factors that add up to one. A needle along its axis has a factor near zero, a plate at right angles a factor near one. The effect limits the response of soft magnets and gives small magnets a preferred direction.
= H_{in} = H-N M || Field inside
= N_a+N_b+N_c = 1 || Sum rule
= M = \frac{χ}{1+Nχ}H || Response of the body
= K_s = \frac{μ_0}{2}(N_b-N_a)M^2 || Anisotropy from the shape
@ osborn1945 aharoni1998 coey2010
? Magnetization against field for the same material in different shapes.
+ Exact for ellipsoids of any proportions.
+ Shows the largest possible gain of a soft core.
- Blocks and discs have fields that vary inside.
- Large bodies split into domains, which is not shown here.
#domain-walls
The exchange energy wants neighbouring spins parallel, so it prefers a wide wall. The anisotropy wants every spin along an easy axis, so it prefers a thin one. The best width is the square root of their ratio. Domains form because they reduce the field outside the crystal. The size of the domains grows with the square root of the thickness.
= θ(x) = 2 arctan \, e^{x/Δ}, \quad Δ = \sqrt{A/K} || Shape of the wall
= γ = 4\sqrt{A K} || Energy per area
= D = \sqrt{\frac{γt}{1.7μ_0M^2/(4π)}} || Width of stripes in a plate with strong anisotropy
@ bloch1932 landau1935 kittel1949
? Domains seen with polarized light, electrons or a magnetic tip.
+ Two material constants give width, energy and domain size.
+ Trial widths show that the best one is a minimum.
- The wall is infinitely large and flat.
- Defects that hold the walls are not included.
#hysteresis-loss
When the field rises, domain walls jump from obstacle to obstacle, and energy is lost to heat. The area of the loop is the loss for one cycle. At higher frequency eddy currents add a loss that grows with the square of the frequency and of the sheet thickness. This is why transformers are built from thin insulated sheets and why coils for radio waves use ferrites.
= W = ∮ H dB || Loss per volume and cycle
= P = W f+\frac{π^2B^2d^2f^2}{6ρ} || Hysteresis and eddy currents in sheets
= \frac{dM}{dH} = \frac{(1-c)(M_{an}-M)}{±(1-c)k-α(M_{an}-M)}+c\frac{dM_{an}}{dH} || Model of Jiles and Atherton
@ jiles1986 bertotti1988 steinmetz1892
? The loop from two coils: one drives the core, the other picks up the change.
+ Loops of any height come from one set of parameters.
+ The two parts of the loss are shown separately.
- The parameters are fits, not properties of atoms.
- The skin effect and extra losses from moving walls are ignored.
#spin-waves
The lowest excitation of a magnet is not one reversed spin but a small tilt shared by all. It travels as a wave whose energy grows with the square of the wave vector in a ferromagnet and linearly in an antiferromagnet. Heat excites these waves, and each one reduces the total spin by one. The magnetization therefore falls with the power 3/2 of the temperature.
= ħω = 2J S(1-cos q a)+Δ || Ferromagnet, wave along an edge (energy −J S·S for each pair)
= ħω ≈ D q^2 || Long waves, D is the stiffness
= ΔM ∝ (\frac{k_BT}{D})^{3/2} || Law of Bloch in three dimensions
@ bloch1930 holstein1940 anderson1952
? Energy against wave vector, with inelastic neutron scattering.
+ Explains the fall of the magnetization at low temperature.
+ Shows the difference between both kinds of order.
- Waves are treated as independent, which fails near the ordering temperature.
- One exchange constant only.
#ferromagnetic-resonance
In a magnet the exchange locks all spins together, and they turn as one large moment. The demagnetizing field changes the frequency, so that a film in the plane needs a much lower field than a free electron. The width of the line grows linearly with the frequency. The slope is the damping, the axis section comes from defects.
= ω = γ\sqrt{B(B+μ_0M)} || Film, field in the plane
= ω = γ(B-μ_0M) || Film, field upright
= ΔB = ΔB_0+\frac{2αω}{γ} || Full width of the line
@ griffiths1946 kittel1948 gilbert2004
? Microwave absorption while the field is swept, at several frequencies.
+ Gives magnetization, g-factor and damping of very thin films.
+ Same equipment as for electron spin resonance.
- Needs a magnetized sample with a single domain.
- Standing spin waves in thick films add more lines.
#spin-flop
An antiferromagnet has almost no moment along its axis, so a field cannot gain energy there. If the spins stand across the field, they can lean over and gain a little. At a certain field this gain beats the anisotropy, and the spins jump by 90 degrees. With strong anisotropy they reverse directly. The two resonance modes shift apart linearly with the field, and the lower one reaches zero at the jump.
= B_{sf} = \sqrt{2B_EB_A-B_A^2} || Field of the jump
= B_{sat} = 2B_E-B_A || All spins parallel
= ω_± = γ(\sqrt{2B_EB_A+B_A^2}±B) || Resonance with field along the axis
@ jacobs1961 keffer1952 johnson1959
? Magnetization in pulsed fields, or resonance at hundreds of gigahertz.
+ Gives exchange and anisotropy field from two measurements.
+ Explains why antiferromagnets are so fast.
- Zero temperature and uniform sublattices are assumed.
- A small angle of the field makes the jump smooth.
#exchange-bias
If a magnet is cooled in contact with an antiferromagnet, the spins at the interface are coupled. They act like a constant field on the magnet, and its loop is shifted. As this is an effect of the interface, the shift falls with the thickness of the magnet. If the antiferromagnet is too thin, its spins turn along and the shift disappears.
= B_{eb} = \frac{J}{M t} || Shift of the loop
= K_{AF}t_{AF} > J || The antiferromagnet stays in place
= E = -M B t cos(θ-β)+K t sin^2 θ+K_{AF}t_{AF} sin^2 α-J cos(θ-α) || Energy per area
@ meiklejohn1957 nogues1999 coey2010
? The magnetization loop after cooling in a field.
+ Fixes the reference layer in read heads and memory cells.
+ The energy model gives the full loop.
- Perfect interfaces would give a shift many times larger than measured.
- Effects of grains and training are left out.
#skyrmions
In thin films on heavy metals a twist between neighbouring spins can lower the energy. A skyrmion is a small round region whose centre points down while the outside points up, with a wall of fixed sense of rotation. The map of the spins covers the sphere once, which gives a whole number. To remove the whirl one must pass a barrier. Its size follows from the energy of the wall and of its curvature.
= E(R) = 2πR t(4\sqrt{A K}-πD)+\frac{4πA t w}{R}+2πM B tR^2 || Energy of a whirl with wide core
= D_c = \frac{4}{π}\sqrt{A K} || Limit where the uniform state breaks down
= Q = \frac{1}{4π}\int\vec{m}·(∂_x\vec{m}×∂_y\vec{m})dx dy || Winding number
@ bogdanov1994 muhlbauer2009 fert2017 wang2018
? Images with a magnetic tip, X-rays or electrons.
+ Size and energy follow from four material constants.
+ The winding number is calculated from the spins.
- The stray field is only included through the effective anisotropy.
- Real films vary from place to place, which pins the whirls.
`);

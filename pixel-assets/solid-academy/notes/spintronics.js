/* Theory, equations and reference keys: spintronics. */
QSeq.notes(String.raw`
#giant-magnetoresistance
In a magnetic metal electrons with one spin direction are scattered more often than the others. If all layers point the same way, one kind of electron passes the whole stack easily. If the layers alternate, both kinds are slowed down in every second layer. The two kinds of electrons act like two resistors in parallel. The coupling through the spacer provides the alternating state without a field.
= A R_{AP} = N(ρ_F^*t_F+ρ_Nt_N+2A R^*) || Layers antiparallel
= A R_P = A R_{AP}-\frac{N^2(βρ_F^*t_F+2γA R^*)^2}{A R_{AP}} || Layers parallel
= \frac{ΔR}{R} = \frac{R_{AP}-R_P}{R_P} || Size of the effect
@ baibich1988 binasch1989 valet1993
? The resistance of the stack in a changing field.
+ Two simple formulas describe many experiments.
+ Shows whether the interfaces or the layers matter most.
- Spins must survive the whole stack.
- Current along the layers needs a different theory.
#tunnel-magnetoresistance
Electrons keep their spin when they tunnel. The current is proportional to the states of the same spin on both sides. It is large when the majority of one side meets the majority of the other. In magnesium oxide only waves of one symmetry pass easily, and in iron these belong to one spin direction. This makes the effect several times larger than the magnets alone would give.
= T M R = \frac{R_{AP}-R_P}{R_P} = \frac{2P_1P_2}{1-P_1P_2} || Rule of Jullière
= G(θ) = \frac{G_P+G_{AP}}{2}+\frac{G_P-G_{AP}}{2} cos θ || Any angle
= R A ∝ exp(\frac{2t\sqrt{2m φ}}{ħ}) || Thickness of the barrier
@ julliere1975 moodera1995 parkin2004 ikeda2008
? The resistance of a small pillar while a field turns one of the magnets.
+ Gives the size of the signal for reading a memory cell.
+ Connects thickness, resistance and area.
- The polarisation is an effective number that includes the barrier.
- The change with voltage and temperature is only a fit.
#spin-injection
A magnet carries a polarized current, but in a semiconductor both spins must first pile up to drive a polarized current onwards. The metal offers these spins an easy way back. What counts is the resistance over one spin diffusion length on each side. A barrier that depends on the spin and has a resistance similar to the semiconductor solves the problem. For a device with two contacts the barrier must not be too high either.
= r_N = ρ_Nℓ_N, \quad r_F = \frac{ρ_Fℓ_F}{1-β^2} || Spin resistances
= P = \frac{βr_F+γr_b}{r_F+r_b+r_N} || Polarisation of the injected current
= r_N\frac{t}{ℓ_N} < r_b < r_N\frac{ℓ_N}{t} || Window for a device
@ schmidt2000 rashba2000 fert2001
? Circular polarisation of emitted light, or the signal of a second magnet.
+ One formula explains why early experiments failed.
+ Shows the best barrier for a given channel.
- Holds for small currents, a strong field changes the balance.
- Real barriers contain defects that lose spins.
#nonlocal-spin-valve
The current flows only on one side of the injector, but spins diffuse to both sides. A second magnet, outside the current, measures a voltage that depends on its direction. Effects of the charge current are thus removed. The signal falls exponentially with the distance and gives the spin diffusion length. With clean contacts most spins flow back into the magnets.
= ΔR = P^2R_Ne^{-L/ℓ} || Tunnel contacts
= ΔR = \frac{4R_N(P q)^2e^{-L/ℓ}}{(1+2q)^2-e^{-2L/ℓ}}, \quad q = \frac{R_F}{R_N} || Clean contacts
= R_N = \frac{ρℓ}{A} || Spin resistance of the channel
@ johnson1985 jedema2001 takahashi2003
? The voltage at the second contact while a field switches the magnets one by one.
+ A clean proof of spin transport.
+ The length follows from a series of distances.
- The signals are small, often below a microvolt.
- Heating by the current can add a background.
#hanle-effect
A field at right angles to the spins makes them turn. In a diffusive channel the spins arrive after different times, so they have turned by different angles. Their sum shrinks with the field. The curve depends on the lifetime, the diffusion and the distance. If the contacts are close together, the curve is a Lorentzian-like peak whose width is the inverse lifetime.
= S(B) ∝ \int_0^∞\frac{e^{-L^2/4D t}}{\sqrt{4πD t}} cos(ω_Lt)e^{-t/τ}dt || Sum over arrival times
= ω_L = \frac{g μ_BB}{ħ} || Turning rate
= ℓ = \sqrt{Dτ} || Spin diffusion length
@ hanle1924 jedema2002 lou2007
? The signal of a spin valve while a field perpendicular to the spins is swept.
+ Gives the lifetime without fast electronics.
+ The accepted proof that a signal comes from spins.
- The g-factor must be known.
- Clean contacts make the lifetime appear too short.
#spin-relaxation-walk
In a crystal without mirror symmetry the spin feels an effective field that depends on the direction of motion. Each collision changes this field. The spin then makes a random walk on the sphere, and frequent collisions slow it down. In other crystals the spin is lost in the collisions themselves, as the states are a mixture of both spins. Then frequent collisions are bad. The two rules can be told apart by changing the purity.
= \frac{1}{τ_z} = Ω^2τ_p || Turning between collisions, in a layer
= \frac{1}{τ_s} = \frac{2w}{τ_p} || Flips with the chance w per collision
= Ωτ_p < 1 || Condition for the random walk
@ dyakonov1972 elliott1954 zutic2004
? Fading of the spin polarisation after a short pulse of polarized light.
+ Every electron is followed, so the limits of the formula can be seen.
+ Same idea as motional narrowing in magnetic resonance.
- One speed for all electrons is used.
- Holes and nuclear spins add further ways to lose spin.
#spin-hall-effect
In a heavy metal electrons are deflected to the side according to their spin. A charge current then creates a spin current at right angles. Without a magnet on top, spins collect at the surfaces until diffusion balances the flow. With a magnet they are absorbed and turn its magnetization. This torque writes data without a current through the tunnel barrier.
= J_s = θ_{SH}J_c || Definition of the spin Hall angle
= μ_s(\frac{d}{2}) = 2θ_{SH}eρJ_cℓ tanh\frac{d}{2ℓ} || Accumulation at the surface
= ξ = θ_{SH}(1-\frac{1}{cosh(d/ℓ)}) || Useful part in a film
= J_c = \frac{2e M t}{ħξ}\frac{B_K}{2} || Switching of an upright magnet
@ dyakonov1971 hirsch1999 liu2012 miron2011 sinova2015
? Rotation of light at the edges, or the torque on a thin magnet.
+ Gives the best thickness of the heavy metal.
+ Predicts field and switching current from few numbers.
- Interfaces add torques of another origin.
- Published spin Hall angles differ by large factors.
#spin-pumping
A magnet in resonance acts as a pump: it sends angular momentum into a neighbouring metal. The loss shows up as extra damping that is larger in thin magnets. In a heavy metal the spin current is turned into a charge current, and a voltage appears at the ends of the strip. This is the reverse of the spin Hall effect. It works also with magnets that are insulators.
= Δα = \frac{g μ_Bg_{↑↓}}{4πM t} || Extra damping
= j_s = \frac{ħg_{↑↓}}{8π}\frac{γ^2h^2(ω_M+\sqrt{ω_M^2+4ω^2})}{α^2(ω_M^2+4ω^2)} || Spin current at resonance, the frequency with index M is γμ₀M
= V ∝ θ_{SH}ℓ tanh\frac{d}{2ℓ} || Voltage in the heavy metal
@ tserkovnyak2002 saitoh2006 mosendz2010 ando2011
? Width of the resonance and a voltage across the sample at the same time.
+ Needs no electric contact between magnet and circuit.
+ Two independent signals from one experiment.
- Rectified microwaves give a voltage of similar shape.
- Spins that return from a thin metal are ignored.
#spin-transfer-torque
Polarized electrons that enter a magnet give up the part of their spin that does not fit. This acts as a torque. For one direction of the current it supports the damping, for the other it works against it. Above a critical current the motion grows until the magnet turns over. The energy barrier that keeps the bit and the critical current are linked, and good cells have a high ratio of the two.
= \frac{d\vec{m}}{dt} = -γ\vec{m}×\vec{B}+α\vec{m}×\frac{d\vec{m}}{dt}+γa_J\vec{m}×(\vec{m}×\vec{p}) || Motion with damping and torque
= a_J = \frac{ħηI}{2e M V} || Strength of the torque
= I_c = \frac{2e}{ħ}\frac{α}{η}M V B_{eff} || Critical current
= Δ = \frac{M V B_K}{2k_BT} || Energy barrier in thermal units
@ slonczewski1996 berger1996 sun2000 ikeda2010
? Resistance of a cell after current pulses of different height and length.
+ The full motion on the sphere is calculated.
+ Compares magnets in the plane with upright ones.
- The magnet turns as one piece, larger cells switch through walls.
- Random thermal motion during the pulse is left out.
#moving-walls
A wall is described by two numbers: its position and the angle of the magnetization inside. A field along the easy axis tries to turn this angle, and the anisotropy of the wall holds it back. The tilt pushes the wall forward. If the field is too strong, the angle turns round and round and the wall loses speed. Polarized electrons drive walls as well, and all in the same direction.
= (1+α^2)\frac{dφ}{dt} = γB-\frac{αγB_K}{2} sin 2φ+(β-α)\frac{u}{Δ} || Angle of the wall
= v = \frac{γΔ}{α}B, \quad B < B_W = \frac{αB_K}{2} || Steady motion and its limit
= u = \frac{g μ_BP j}{2e M} || Speed of the spins in the current
@ schryer1974 thiaville2005 parkin2008
? The distance a wall travels during a pulse of field or current.
+ Two equations contain steady motion and breakdown.
+ Field and current are treated together.
- The wall keeps its width and stays straight.
- Defects, which stop walls in slow motion, are missing.
#rashba-transistor
In an electric field a moving electron sees a magnetic field that is perpendicular to its motion. In a semiconductor layer this splits the band into two circles with opposite spins. A spin along the channel turns while it moves, and the angle depends on the length but not on the speed. A gate changes the electric field and thus the angle. A magnetic drain then passes or blocks the electron.
= H = α(σ_xk_y-σ_yk_x) || Rashba term
= Δk = \frac{2m α}{ħ^2} || Distance of the two circles
= θ = \frac{2m αL}{ħ^2} || Turning in the channel
= G ∝ \frac{1+P^2 cos θ}{2} || Transmission
@ datta1990 bychkov1984 nitta1997 koo2009
? Beats in the quantum oscillations, or the voltage of a spin valve with a gate.
+ Shows how an electric field controls a spin.
+ The length for half a turn follows from two numbers.
- Collisions, which shorten the spin life in this system, are not included.
- Injection from metal contacts is far from perfect in practice.
#anisotropic-magnetoresistance
The orbits of the electrons in a magnet are slightly tied to the direction of the spins. Collisions are therefore more frequent when the current runs along the magnetization. The resistance follows the square of a cosine and cannot tell north from south. With the current at 45 degrees the response becomes linear. The same effect gives a voltage across the strip, called the planar Hall effect.
= ρ(φ) = ρ_⊥+(ρ_∥-ρ_⊥) cos^2 φ || Angle between current and magnetization
= sin φ_M = \frac{B}{B_K} || Magnetization turned by a field across
= E_y = (ρ_∥-ρ_⊥)j sin φ cos φ || Planar Hall effect
@ thomson1857 mcguire1975 kuijk1975
? The resistance of a thin strip while the field changes or turns.
+ A single film is enough, no stack is needed.
+ Low noise, still used in compasses.
- The change is only a few per cent.
- Low frequency noise, which often limits sensors, is not included.
`);

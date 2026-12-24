/* Theory, equations and reference keys: induction, forces and body fields. */
QSeq.notes(String.raw`
#shark-induction
A conductor that moves through a magnetic field has an electric field in its own frame. For a shark at 1 m/s in the Earth’s field this is some hundred nanovolts per centimetre. Behavioural thresholds of a few nanovolts per centimetre are known. The vertical field depends on the heading, so the electric sense could serve as a compass.
= \mathbf{E} = \mathbf{v}×\mathbf{B} || Electric field in the frame of the animal
= E_{\text{up}} = vB_{\text{H}} sin h || Vertical part for the heading h from magnetic north
@ kalmijn paulin murray62
? The electric field at the skin and the choice of the direction by trained animals.
+ The sense organ is known, and its sensitivity has been measured.
+ The sign of the signal separates east from west.
- Water currents make fields of the same size.
- It has not been shown that sharks use this compass in the sea.
#canal-cable
The ampullae of Lorenzini are pores with a canal full of conducting jelly. The jelly takes over the voltage at the pore, and the wall insulates it from the body. At the end the sensor cells see the difference to the body. A canal of 10 cm collects ten times more voltage than one of 1 cm.
= V(L) = \frac{V_0}{cosh γL} || Share of the voltage at the closed end
= γ^2 = r_{\text{i}}(g_{\text{m}}+i2πf c_{\text{m}}) || Leak and capacitance of the wall
= λ = \sqrt{\frac{a R_{\text{m}}}{2ρ}} || Length constant for the radius a
@ waltman murray62 kalmijn
? The voltage at the sensor end for a slow alternating field of known strength.
+ Two material constants explain the size of the organ.
+ The heat noise of the canal can be calculated.
- The sensor cells add their own amplification and noise.
- The canal blocks fast signals, so only slow changes are seen.
#semicircular-canal
A closed ring of conducting fluid that turns in a magnetic field is a small generator. For the inner ear of a pigeon the electric field is some nanovolts per centimetre when it turns its head. Cells there contain a calcium channel similar to that of the electric organs of sharks. It is a third proposal for a magnetic sense, besides light and magnetite.
= U = πR^2Bω cos ωt || Voltage around the ring
= E = \frac{U}{2πR} = \frac{BωR}{2} || Largest electric field along the ring
= U_{\text{n}} = \sqrt{4k_{\text{B}}TR_{\text{ring}}Δf} || Heat noise
@ nimpf wudickman paulin
? The activity of brain regions or nerve cells while the field turns around the animal.
+ It works in darkness and without magnetic material.
+ A turning field at rest gives the same signal as a turning head.
- The signal exists only during motion.
- The signal is close to the threshold of the best known electric sense.
#blood-flow
Blood carries ions. In a magnetic field they are pushed to opposite sides of the vessel until the electric field balances the force. The voltage appears in the electrocardiogram of a patient in a scanner, on top of the T wave. Flow meters in surgery use the same principle.
= U = Bdv sin α || Voltage across a vessel with the diameter d
= Ha = B\frac{d}{2}\sqrt{\frac{σ}{η}} || Hartmann number, magnetic against viscous forces
@ tenforde togawa
? The voltage between electrodes at the skin or at the vessel during the heartbeat.
+ The voltage is strictly proportional to the flow speed.
+ It disappears at once when the patient leaves the magnet.
- It disturbs the electrocardiogram that should trigger the scanner.
- Only a small and unknown share of the voltage reaches the skin.
#induced-currents
A changing field drives electric fields in closed loops through the body. They grow with the frequency and the size of the loop. Limits for the public are set far below the threshold of nerves. Below a power line the induced field is more than ten thousand times weaker than needed to stimulate a nerve.
= E = πfrB || Electric field on a circle with the radius r in a uniform field
= j = σE || Current density
@ icnirp2010 tenforde adair
? The magnetic field with a coil or probe, from which the electric field in the body is calculated.
+ A simple formula gives the right order of magnitude.
+ The limits are based on effects that everybody can feel or see.
- Real bodies have organs with different conductivities.
- The formula says nothing about chemical effects of the field.
#nerve-stimulation
A coil with a current pulse of several kiloamperes makes a field of one to two tesla in 0.1 ms. The induced electric field below the coil moves the voltage of nerve membranes. If it lasts long enough, they fire. The method maps the motor areas of the brain and is used to treat depression.
= \mathbf{E} = -\frac{∂\mathbf{A}}{∂t} || Induced field of the coil
= E_{\text{th}} = E_{\text{r}}(1+\frac{t_{\text{c}}}{t}) || Threshold for the duration t: rheobase and chronaxie
@ barker85 roth
? The twitch of a muscle after a pulse above the matching area of the brain.
+ It passes the skull without pain, unlike electric stimulation.
+ The timing is precise to less than a millisecond.
- The field falls quickly with the depth and is never focused inside.
- The strong pulse makes a loud click and heats the coil.
#magnetic-levitation
All matter is at least weakly diamagnetic and is pushed out of strong fields. The force per volume grows with the field times its gradient. Water floats at about 1400 T²/m. A stable place exists because diamagnetic matter seeks a minimum of the field strength, which is allowed in free space, unlike a maximum.
= f = \frac{χ}{µ_0}B\frac{\text{d}B}{\text{d}z} || Force per volume
= B\frac{\text{d}B}{\text{d}z} = \frac{µ_0ρg}{|χ|} || Condition for floating
@ berrygeim beaugnon simongeim
? The position of a sample in the bore of a strong magnet.
+ Every part of the body is held, similar to weightlessness.
+ It allows a test of plants or crystals without a flight to space.
- The strong field itself may have effects, so a control in a uniform field is needed.
- The zone with zero net force is only some millimetres wide.
#field-alignment
Peptide bonds and rings have a slightly different susceptibility along different directions. In one molecule the magnetic energy is tiny, but in a fibre or a cell many ordered bonds add up. Above some tesla they turn as a whole. Collagen and fibrin gels made in a magnet become ordered.
= u = \frac{ΔχV B^2}{2µ_0k_{\text{B}}T} || Magnetic energy difference against heat
= S = \frac{\int_0^1\frac{1}{2}(3c^2-1)e^{uc^2}\text{d}c}{\int_0^1e^{uc^2}\text{d}c} || Order parameter, c is the cosine of the angle to the field
@ torbet maret pauling79 higashi
? The birefringence, the light scattering or the microscope image of a sample in a strong field.
+ No contact and no chemistry are needed to order the sample.
+ The field for half order gives the anisotropy of one object.
- It needs fields of several tesla.
- The Earth’s field is far too weak for this effect.
#heart-field
Currents in heart muscle and nerve cells make magnetic fields that leave the body almost without change. The heart gives up to 100 pT, the brain about 0.1 pT. They are found with superconducting sensors or with atomic vapour in a shielded room. The distance between the two extremes of the map gives the depth of the source.
= B_z = \frac{µ_0}{4π}\frac{Q y}{(x^2+y^2+d^2)^{3/2}} || Field at right angles to the surface for a dipole Q along x at the depth d
= Δy = \sqrt{2}d || Distance between the extremes
= \text{SNR} = \frac{B\sqrt{n}}{s\sqrt{Δf}} || Signal to noise after n events, s is the noise density
@ baule cohen sarvas
? The field at many points above the chest or head during a heartbeat or after a stimulus.
+ The skull and skin blur the field much less than the voltage.
+ No electrodes and no contact are needed.
- Sources that point towards the surface are invisible.
- The Earth’s field is a million times stronger, so a shielded room is needed.
`);

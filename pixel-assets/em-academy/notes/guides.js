/* Theory, equations and reference keys: guides. */
QSeq.notes(String.raw`
#line-and-load
A cable carries two waves, one towards the load and one back. Their ratio is the reflection. It turns by 360 degrees for each half wavelength of cable. The impedance seen at any place follows from the reflection there. The Smith chart draws the reflection in a plane with lines of constant resistance and reactance.
= Γ = \frac{Z_L-Z_0}{Z_L+Z_0} || Reflection of the load
= Γ(l) = Γ\,e^{-2(α+i β)l} || Seen through a cable
= Z(l) = Z_0\frac{1+Γ(l)}{1-Γ(l)}, \quad S = \frac{1+|Γ|}{1-|Γ|} || Impedance and standing wave ratio
@ smith1939 pozar2011 heaviside1893
? The reflected wave in size and phase with a network analyser.
+ One picture shows every length of cable.
+ Matching can be planned with a pencil.
- One chart holds for one impedance of the cable.
- Several frequencies need several points.
#impedance-matching
A load that does not fit sends power back. A quarter-wave section of the right impedance turns one resistance into another. A stub adds the opposite reactance at a place where the resistance already fits. A coil and a capacitor do the same in a small space. All of them are exact at one frequency only.
= Z_q = \sqrt{Z_0R} || Quarter-wave section
= Y(d) = \frac{1}{Z_0}+i B, \quad Y_{\text{stub}} = -i B || Stub
= Q = \sqrt{\frac{R_{\text{large}}}{R_{\text{small}}}-1} || Network of two parts
@ pozar2011 smith1939 bode1945 fano1950
? The reflection against frequency before and after matching.
+ Sends all power into the load.
+ Needs no lossy parts.
- The band narrows with a bad load, and a theorem sets the limit.
- Parts must be adjusted when the load changes.
#branch-line-coupler
Four lines of a quarter wavelength form a square. Because of the symmetry the problem splits into two simple ones, with equal and with opposite waves at two ports. Their sum and difference give all four outputs. Waves to the fourth port cancel.
= S_{21} = \frac{T_e+T_o}{2}, \quad S_{31} = \frac{T_e-T_o}{2} || Outputs from even and odd parts
= Z_1 = Z_0\sqrt{1-q}, \quad Z_2 = Z_0\sqrt{\frac{1-q}{q}} || Impedances for the share q
= |S_{11}|^2+|S_{21}|^2+|S_{31}|^2+|S_{41}|^2 = 1 || Without losses
@ reed1956 pozar2011
? The power and phase at the three outputs with a network analyser.
+ Splits power with a phase of exactly 90 degrees.
+ Simple flat structure without resistors.
- Works over about ten per cent of band width.
- Large at low frequency.
#coaxial-cable
Inductance and capacitance per length set the impedance and the speed. The current in the metal flows in a thin skin, which causes a loss that grows with the square root of the frequency. The filling adds a loss that grows in proportion. The best shapes for low loss, high voltage and high power are different.
= Z = \frac{Z_{\text{vac}}}{2π\sqrt ε}\,ln\frac{b}{a} || Impedance
= α_c = \frac{R_s}{4πZ}(\frac{1}{a}+\frac{1}{b}) || Loss in the metal
= α_d = \frac{πf\sqrt ε}{c}tan δ || Loss in the filling
= f_c ≈ \frac{c}{π(a+b)\sqrt ε} || Second mode
@ schelkunoff1934 espenschied1931 pozar2011
? The transmitted power against frequency for a cable of known length.
+ Shields the signal completely.
+ Works from direct current up to many gigahertz.
- Losses are high for long distances.
- Thick cables carry several modes at high frequency.
#microstrip-line
The potential between strip and ground is found on a grid. Its flux gives the charge and the capacitance. The same calculation without the board gives the speed. Impedance and effective permittivity follow from the two capacitances. A fitted formula serves as a check.
= Z = \frac{1}{c\sqrt{C C_{\text{air}}}}, \quad ε_{\text{eff}} = \frac{C}{C_{\text{air}}} || From two capacitances
= λ = \frac{c}{f\sqrt{ε_{\text{eff}}}} || Wavelength on the line
@ wheeler1965 hammerstad1980 pozar2011
? The impedance with short pulses, and the resonance of a line of known length.
+ Cheap and easy to combine with chips.
+ Open from above, so samples can be placed on it.
- Radiates at bends and open ends.
- Different speeds in board and air change signals at very high frequency.
#rectangular-waveguide
The electric field along a metal wall must vanish. Only certain patterns fit between the walls. Each has a lowest frequency, below which the wave dies out. Above it the wave travels with crests faster than light and energy slower than light.
= f_c = \frac{c}{2}\sqrt{(\frac{m}{a})^2+(\frac{n}{b})^2} || Lowest frequency of a mode
= λ_g = \frac{λ}{\sqrt{1-(f_c/f)^2}} || Wavelength in the pipe
= v_pv_g = c^2 || Crests and energy
= α = \frac{R_s}{b Z_{\text{vac}}\sqrt{1-x}}(1+\frac{2b}{a}x), \quad x = (\frac{f_c}{f})^2 || Loss of the lowest mode
@ rayleigh1897 southworth1936 pozar2011
? Wavelength and loss in the pipe with a slotted section and a detector.
+ Very low losses and high power.
+ Only one mode in the usual band.
- Bulky below a few gigahertz.
- Each band needs its own size.
#cavity-resonator
Waves that run to and fro between closed walls add up at certain frequencies. The quality factor compares stored energy with the loss per period. It is found from the currents in the walls and the skin depth. Field and power are linked by the quality factor and the volume.
= f = \frac{c}{2}\sqrt{\frac{1}{a^2}+\frac{4}{d^2}} || Rectangular cavity, TE102
= f = \frac{c}{2π}\sqrt{(\frac{3.832}{R})^2+(\frac{π}{d})^2} || Cylinder, TE011
= P = \frac{ω W}{Q}, \quad B_1 = \frac{μ_0H}{2} || Power and rotating field
@ hansen1938 poole1996 pozar2011 eaton2010
? The frequency and width of the dip in the reflected power.
+ Builds up strong fields from little power.
+ Separates electric and magnetic field in space.
- High quality means a narrow band and slow pulses.
- Must be tuned again for each sample.
#cavity-coupling
A hole connects the cavity to the waveguide. The wave that leaks out meets the wave reflected at the hole. If the loss through the hole equals the loss in the walls, both cancel. Extra absorption by spins upsets this balance and produces a signal.
= Γ = \frac{β-1-i x}{β+1+i x}, \quad x = \frac{2Q_0Δf}{f_0} || Reflection near resonance
= Q_L = \frac{Q_0}{1+β} || Quality factor with coupling
= τ = \frac{2Q_L}{ω_0} || Rise and ringing of the amplitude
= ΔΓ ≈ \frac{1}{2}χ''ηQ_0 || Signal at critical coupling
@ feher1957 poole1996 rinard1999 schweiger2001
? The reflected power while the frequency is swept, and its change at spin resonance.
+ A dark background makes small signals visible.
+ Coupling can be changed with one screw.
- Critical coupling rings too long for short pulses.
- Any drift of the frequency adds a false signal.
#loop-gap-resonator
The tube acts as a coil of one turn and the slit as a capacitor. The magnetic field fills the loop, the electric field stays in the gap. The field returns through the space around the tube, which lowers the inductance. Because the volume is small, little power gives a strong field.
= f = \frac{1}{2π}\sqrt{\frac{n}{L C}(1+\frac{r^2}{R^2-(r+W)^2})} || Frequency with a shield
= L = \frac{μ_0πr^2}{Z}, \quad C = \frac{ε_0ε W Z}{t} || Loop and gap, without fringe field
= B_1 = \sqrt{\frac{μ_0P Q}{2ωV}} || Field from power, V weighted with the field energy
@ hardy1981 froncisz1982 rinard2005
? The resonance frequency and the length of a 90 degree pulse for a known power.
+ Strong field for samples of a few microlitres.
+ A low quality factor allows short dead times.
- The frequency depends on fine details of the gap.
- Losses in the walls are only estimated here.
#sample-in-cavity
The sample lies where the electric field vanishes. The larger it is, the farther it reaches into regions with electric field. Water absorbs there, and the quality factor falls. The signal is the product of quality factor and the share of the magnetic field energy in the sample.
= \frac{1}{Q} = \frac{1}{Q_0}+ε''\frac{\int_sE^2dV}{\int_cE^2dV} || Loss in a thin sample
= \frac{Δf}{f} = -\frac{ε'-1}{2}\frac{\int_sE^2dV}{\int_cE^2dV} || Shift of the frequency
= S ∝ ηQ, \quad η = \frac{\int_sB_1^2dV}{\int_cB_1^2dV} || Signal and filling
@ stoodley1963 hyde1972 mett2003 poole1996
? The signal of a standard solution in tubes of different size.
+ Explains the size of capillaries and flat cells.
+ Shows how exactly a cell must be placed.
- Thick samples change the field pattern, which is not included.
- The best size depends on frequency and temperature.
#dielectric-slab-guide
Light in a plate with a larger refractive index is totally reflected at both faces. A mode forms if the wave repeats itself after one round trip. Outside the field falls off exponentially. If a second plate lies in this region, the light tunnels across and returns.
= u\,tan(u-\frac{jπ}{2}) = \sqrt{V^2-u^2} || Condition for mode j
= V = \frac{πd}{λ}\sqrt{n_1^2-n_2^2} || Thickness parameter
= L_c = \frac{π}{2κ} || Length for complete transfer
@ marcuse1974 marcatili1969 snyder1983
? The angles at which light can be coupled into the plate, one for each mode.
+ The basis of fibres and optical chips.
+ The field outside senses molecules at the surface.
- The other polarisation has slightly different modes.
- Real chips guide in two directions and need numerical models.
#periodic-line
Every capacitor reflects a little. If the cells are half a wavelength long, all reflections add up and no wave can pass. The matrix of one cell gives the phase per cell. Where its cosine would be larger than one, the wave dies out. A line of finite length is found by multiplying the matrices.
= cos φ = cos θ-\frac{b}{2}sin θ || Phase per cell
= M = M_1M_2 … M_N, \quad T = |\frac{2}{A+B+C+D}|^2 || Line of N cells
@ brillouin1946 collin1960 yablonovitch1987 john1987
? The transmitted power against frequency.
+ The same mathematics as for electrons in crystals.
+ Sharp filters from simple parts.
- Band edges ripple in short structures.
- Scatter in the parts fills the gaps.
`);

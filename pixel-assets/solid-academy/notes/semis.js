/* Theory, equations and reference keys: semiconductors and devices. */
QSeq.notes(String.raw`
#intrinsic-carriers
At finite temperature some electrons are lifted over the gap and leave holes behind. Without foreign atoms both numbers are equal. They depend exponentially on half the gap. The product of electrons and holes does not depend on the doping, which makes it so useful. The gap itself shrinks a little on warming.
= n p = n_i^2 = N_CN_V e^{-E_g/k_BT} || Law of mass action
= N_C = 2(\frac{m_ek_BT}{2πħ^2})^{3/2} || States at the band edge
= E_g(T) = E_0-\frac{αT^2}{T+β} || Gap by Varshni
@ varshni1967 sproul1991 sze2007
? Conductivity of a very pure crystal against temperature.
+ Explains why devices of silicon fail when they become hot.
+ Measured values are reached within a few per cent.
- Real crystals always contain some foreign atoms.
- Effective masses are taken as independent of temperature.
#doping
A phosphorus atom in silicon has one electron more than it needs for its bonds. This electron is held only weakly and is free at room temperature. At low temperature it returns to its atom, which is called freeze-out. At high temperature the crystal makes more carriers of its own than the donors supply. The condition that the crystal is neutral fixes the Fermi energy between these limits.
= n+N_A^- = p+N_D^+ || Neutral crystal
= N_D^+ = \frac{N_D}{1+2 exp((E_F-E_D)/k_BT)} || Donors without their electron
= n ≈ N_D-N_A || Useful range for n-type
@ sze2007 pearson1949 ashcroft1976
? Hall effect against temperature, which shows all three ranges.
+ One equation covers freeze-out, the useful range and the intrinsic range.
+ Compensation by the other type is included.
- Above about 10¹⁸ per cm³ the levels of the donors merge into a band, which is ignored.
- Deep levels need other energies and weights.
#carrier-mobility
The mobility is the drift speed for a field of one unit. Vibrations scatter carriers more on warming. Charged impurities scatter slow carriers most, so they matter in the cold. The two rates add up approximately. In a strong field the carriers heat up and lose energy to optical phonons, until the speed no longer rises.
= \frac{1}{μ} = \frac{1}{μ_L}+\frac{1}{μ_I} || Rule of Matthiessen
= μ_L ∝ T^{-2.3}, \quad μ_I ∝ \frac{T^{3/2}}{N_I} || Vibrations and impurities
= v = \frac{μE}{(1+(μE/v_s)^b)^{1/b}} || Speed in a strong field
@ caughey1967 arora1982 sze2007
? Hall effect together with the resistance, or the flight time of a pulse of carriers.
+ Uses formulas that were fitted to many measurements.
+ Shows ohmic and saturated motion in one plot.
- Valid for silicon only.
- Surfaces and interfaces reduce the mobility further.
#two-carrier-hall
In a magnetic field moving charges are pushed sideways until a voltage balances the force. Electrons and holes are pushed to the same side and their voltages partly cancel. The mobility enters squared, so a few fast electrons can hide many slow holes. The Hall voltage is then no longer linear in the field, and the resistance rises.
= R_H = \frac{p μ_h^2-n μ_e^2}{e(p μ_h+n μ_e)^2} || Weak field
= R_H(B→∞) = \frac{1}{e(p-n)} || Strong field
= U_H = \frac{R_HI B}{d} || Hall voltage
@ hall1879 vanderpauw1958 ashcroft1976
? Voltage along and across a sample while the field is swept.
+ The curved Hall voltage gives both densities and both mobilities.
+ Warns against reading the type from the sign alone.
- Each kind of carrier has a single mobility here.
- Magnetic materials add an extra Hall voltage.
#pn-junction
Where p-type and n-type material meet, electrons and holes recombine and leave charged atoms. Their field stops the flow, and a built-in voltage remains. The layer without carriers is wider on the side with less doping. A blocking voltage widens it further, so the junction is a capacitor that can be tuned. When the field becomes too strong, an avalanche starts.
= V_{bi} = \frac{k_BT}{e} ln\frac{N_AN_D}{n_i^2} || Built-in voltage
= W = \sqrt{\frac{2ε(V_{bi}-V)}{e}(\frac{1}{N_A}+\frac{1}{N_D})} || Width of the empty layer
= E_{max} = \frac{2(V_{bi}-V)}{W} || Largest field
@ shockley1949 sze2007
? Capacitance against voltage, which shows doping and built-in voltage.
+ Charge, field and potential are shown together.
+ The basis of diodes, solar cells and transistors.
- The edges of the empty layer are taken as sharp.
- The doping changes suddenly, real profiles are graded.
#diode-curve
A forward voltage lowers the barrier, and the number of carriers that cross grows exponentially. A blocking voltage leaves only a tiny current. The ideality factor is one if carriers diffuse and about two if they recombine inside the junction. In a rectifier the diode lets one half of the wave pass, and a capacitor smooths the result.
= I = I_s(e^{e(V-I R)/n k_BT}-1) || Diode with series resistance
= ΔV = \frac{n k_BT ln 10}{e} || Voltage for ten times the current
= I_s ∝ T^3e^{-E_g/k_BT} || Saturation current
@ shockley1949 sah1957 sze2007
? Current against voltage on a logarithmic scale.
+ Slope, bend and offset each belong to one parameter.
+ A complete rectifier circuit is calculated.
- Breakdown at high blocking voltage is not included.
- The self-heating of the diode is ignored.
#metal-contact
The barrier between a metal and a semiconductor should follow the work function of the metal. In practice states at the interface hold the Fermi energy nearly fixed. Carriers pass over the barrier by heat, as in a hot cathode. If the doping is very high, the barrier is only a few nanometres thick and electrons tunnel through. This is how good contacts are made.
= φ_B = s(φ_M-χ)+(1-s)φ_0 || Barrier with pinning
= J = A^*T^2e^{-φ_B/k_BT}(e^{e V/k_BT}-1) || Current over the barrier
= E_{00} = \frac{ħe}{2}\sqrt{\frac{N_D}{ε m}} || Compare with the thermal energy
@ schottky1939 cowley1965 tung2014 sze2007
? Current against voltage at several temperatures, or the capacitance.
+ Shows the change from a rectifier to a good contact.
+ Shift by the image force is included.
- The pinning is described by one number.
- Real contacts have barriers that vary from place to place.
#field-effect-transistor
The gate and the channel are the two plates of a capacitor. Above the threshold voltage a layer of electrons forms and connects source and drain. For a small drain voltage the channel is a resistor, for a large one it is pinched off and the current saturates. Below the threshold the current falls exponentially, at best by ten for 60 mV at room temperature. This limits how low the supply voltage can be.
= I_D = μC\frac{W}{L}((V_G-V_T)V_D-\frac{V_D^2}{2}) || Before pinch-off
= I_D = \frac{μC}{2}\frac{W}{L}(V_G-V_T)^2 || Saturated current
= S = n\frac{k_BT}{e} ln 10 || Gate voltage for ten times less current
@ enz1995 dennard1974 sze2007
? Drain current against gate voltage and drain voltage.
+ One smooth formula covers all ranges.
+ The limit of 60 mV per decade comes out by itself.
- Effects of very short channels are not included.
- The leakage through a very thin oxide is ignored.
#electron-layer
Donors in a wide-gap layer give their electrons to the neighbouring material with the smaller gap. The electrons are trapped at the interface in a triangular well and move freely only along it. As the donors stay behind, they hardly scatter the electrons. The free path can reach a tenth of a millimetre at low temperature. The quantum Hall effect and many quantum dots start from such layers.
= E_i ≈ (\frac{ħ^2}{2m})^{1/3}(\frac{9πe F}{8}(i+\frac{3}{4}))^{2/3} || Levels, estimate for a triangular well
= n = \frac{m}{πħ^2}\sum_i(E_F-E_i) || Electrons in the levels
= ℓ = \frac{ħk_F}{e}μ, \quad k_F = \sqrt{2πn} || Free path
@ dingle1978 ando1982 davies1997
? Density and mobility from the Hall effect at low temperature.
+ Charge and potential are solved together until they agree.
+ Shows levels, wave functions and free path.
- Electrons see each other only through their mean field.
- The change of the material at the interface is taken as sharp.
#quantum-hall-effect
In a strong field the electrons of a layer sit in Landau levels. Disorder widens the levels, and only states near the centre of each level carry current through the sample. While the Fermi energy lies between them, the Hall resistance stays exactly constant and the resistance along the sample vanishes. The whole number counts the filled levels. It is a topological quantity and does not depend on the shape or purity.
= R_{xy} = \frac{h}{ν e^2} || Plateau for a whole number
= ν = \frac{n h}{e B} || Filled levels
= \frac{h}{e^2} = 25812.807 \text{ Ω} || Von Klitzing constant
@ vonklitzing1980 laughlin1981 thouless1982
? Voltages along and across the layer in a slowly rising field.
+ Realizes the unit of resistance all over the world.
+ Precision of one part in a billion.
- Needs low temperature and several tesla.
- Fractional plateaus come from interaction and are not in this model.
#coulomb-blockade
Charging a small island with one electron costs the energy e²/C. If this is larger than the thermal energy, no current flows at small voltage. The gate shifts the energy, and at certain voltages two charges cost the same. There one electron after the other passes. The result is a row of equal peaks, and in the plane of both voltages a row of diamonds.
= E_{add} = \frac{e^2}{C}, \quad C = C_S+C_D+C_G || Energy to add one electron
= ΔV_G = \frac{e}{C_G} || Distance of the peaks
= Γ = \frac{ΔE}{e^2R}\frac{1}{e^{ΔE/k_BT}-1} || Rate through a junction
@ fulton1987 beenakker1991 kastner1992
? Conductance against gate voltage and source voltage.
+ The most sensitive meter of charge.
+ All capacitances can be read from the diamonds.
- Junctions must have a resistance far above 26 kΩ.
- The levels of a quantum dot, which add to the energy, are left out.
#thermoelectric
Electrons that diffuse from the hot to the cold end leave a voltage behind. It is large when the carriers have energies far from the Fermi energy, but then there are few of them. The best compromise lies near the band edge. Heat conducted by the lattice is a pure loss. The figure of merit combines all three quantities and fixes the efficiency.
= S = \frac{k_B}{e}(\frac{2F_1(η)}{F_0(η)}-η) || Seebeck coefficient, acoustic phonons
= z T = \frac{S^2σT}{κ_e+κ_L} || Figure of merit
= η_{max} = \frac{T_h-T_c}{T_h}\frac{\sqrt{1+z T}-1}{\sqrt{1+z T}+T_c/T_h} || Efficiency
@ ioffe1957 snyder2008 goldsmid2010
? Voltage, resistance and heat flow for a small temperature difference.
+ Shows why doped semiconductors are better than metals.
+ One quality factor compares materials.
- One band with one kind of scattering.
- Contacts lose a good part of the power in real devices.
`);

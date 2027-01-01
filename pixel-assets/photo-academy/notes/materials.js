/* Theory, equations and reference keys: materials, devices and photobiology. */
QSeq.notes(String.raw`
#quantum-dot
In a crystal smaller than the exciton, the electron and the hole behave like particles in a sphere. The confinement energy grows as one over the radius squared, and the attraction lowers it a little. For small gaps the bands are not parabolic, and the energy grows more slowly.
= E = E_g+\frac{h^2}{8μR^2}-\frac{1.786e^2}{4πε_0ε_rR} || Brus equation
= E = \sqrt{E_g^2+2E_g\frac{h^2}{8μR^2}}-\frac{1.786e^2}{4πε_0ε_rR} || Non-parabolic bands
= a_B = a_0\frac{ε_r}{μ/m_e} || Exciton Bohr radius
@ brus wang
? The colour of semiconductor crystals of different size.
+ One material gives many colours.
+ Spectra give the size without a microscope.
- The energy is too high for the smallest dots.
- Surface defects quench the light.
#tauc-plot
The absorption near the gap follows a power law that depends on the type of transition. With the right exponent the data form a straight line. Below the gap, disorder gives an exponential tail, the Urbach tail.
= (αhν)^{1/m} = B(hν-E_g) || Tauc law, m = 1/2 direct, m = 2 indirect
= α = \frac{2.303A}{d} || Absorption coefficient of a film
= α ∝ e^{(hν-E_0)/E_U} || Urbach tail
@ tauc makula
? The absorption edge of a semiconductor.
+ Needs only an absorption or reflection spectrum.
+ Distinguishes direct and indirect gaps.
- The straight part is a matter of choice.
- Not valid for molecules or strong excitons.
#carrier-recombination
One carrier alone can be lost in a trap, two carriers give light, and three take part in the Auger process. The three rates grow with the first, second and third power of the density. The best quantum yield lies between the trap region and the Auger region.
= -\frac{dn}{dt} = An+Bn^2+Cn^3 || Rate equation without doping
= η = \frac{Bn^2}{An+Bn^2+Cn^3} || Internal quantum yield
= n_{max} = \sqrt{\frac{A}{C}} || Density with the best yield
@ shockleyread johnston
? The decay of light and its yield at several carrier densities.
+ Separates the three loss paths.
+ Valid for LEDs, lasers and solar materials.
- Excitons need another model.
- Diffusion changes the density.
#detailed-balance
A cell that absorbs all light above its gap must also emit light, because absorption and emission are linked. This emission is the smallest possible loss and sets the voltage. A small gap gives a high current but a low voltage, so there is a best gap.
= J_s = q\int_{E_g}^{∞}φ_{sun}(E)dE || Highest current
= J_0 = \frac{2πq}{h^3c^2}\int_{E_g}^{∞}\frac{E^2dE}{e^{E/k_BT}-1} || Emission current of the dark cell
= V_{oc} = \frac{k_BT}{q}ln(\frac{J_s}{J_0}+1) || Open-circuit voltage
@ sq ruhle
? The highest possible efficiency for each band gap.
+ Depends on physics only and not on the design.
+ Shows where the energy is lost.
- One junction and no light concentration.
- Does not include reflection or resistance.
#solar-cell-curve
The one-diode model joins a current source, a diode and two resistances. The series resistance flattens the curve near the open-circuit voltage; a low shunt resistance tilts it near short circuit. The best point is where the product of current and voltage is largest.
= J = J_L-J_0[e^{q(V+J R_s)/nk_BT}-1]-\frac{V+JR_s}{R_p} || One-diode equation
= FF = \frac{J_mV_m}{J_{sc}V_{oc}}, \quad η = \frac{J_{sc}V_{oc}FF}{P_{in}} || Fill factor and efficiency
@ sq johnston
? Current against voltage in light and in the dark.
+ The standard test of every solar cell.
+ The shape shows the kind of loss.
- Slow ions can cause hysteresis.
- The lamp must match the sun.
#water-splitting
Water splitting stores 237 kJ/mol, or 1.23 V. The electrodes need extra voltage that grows with the logarithm of the current. A light absorber must supply the sum of both, so a single material needs a rather large gap.
= 2\text{H}_2\text{O} → 2\text{H}_2+\text{O}_2, \quad E^0 = 1.23\text{ V} || Reaction
= V = 1.23+b_alog\frac{J}{J_{0a}}+b_clog\frac{J}{J_{0c}}+JR || Voltage needed
= η_{STH} = \frac{1.23\text{ V}·J}{P_{in}} || Solar-to-hydrogen efficiency
@ fujishima walter
? The hydrogen that a lit device makes without a battery.
+ Stores sunlight as a fuel.
+ The load line shows the weak part.
- Good materials corrode in water.
- Oxygen formation is slow.
#organic-led
Electrons and holes meet with random spins, so one of four excitons is a singlet. Simple dyes use only these. Heavy-metal complexes emit from the triplet state, and other materials turn triplets back into singlets.
= EQE = γη_{ST}Φ_{PL}η_{out} || Charge balance, spin share, yield and out-coupling
= η_{ST} = 0.25+0.75×0.5 = 0.625 || Limit with triplet fusion
@ tang baldo baldo2 uoyama
? Photons per electron of a light-emitting diode.
+ Four factors can be improved one by one.
+ Thin, flexible and with good colours.
- About 80 percent of the light stays inside without special optics.
- Efficiency falls at high current.
#singlet-fission
If the triplet energy is about half of the singlet energy, an excited molecule can share its energy with a neighbour. The first product is a pair of triplets with total spin zero, so the step is spin-allowed and very fast. The pair then separates.
= S_1+S_0 ⇌ {^1}(TT) → T_1+T_1 || Mechanism
= E(S_1) ≥ 2E(T_1) || Energy condition
= Φ_T = 2\frac{k_f}{k_f+k_s}·\frac{k_d}{k_d+k_a} || Triplet yield if the first step cannot go back
@ smith hanna
? The triplet yield, which can reach 200 percent.
+ Could raise the limit of solar cells.
+ Fast enough to beat other losses.
- Only few molecules have the right energies.
- Dark triplets are hard to harvest.
#exciton-splitting
In organic solids light makes bound excitons and not free charges. They must reach an interface between donor and acceptor within their lifetime. A mixture of both on the scale of 10 nm solves this, while thin layers alone absorb too little light.
= Φ = \frac{2L}{d}tanh\frac{d}{2L} || Share that reaches the walls of a layer of thickness d
= L = \sqrt{Dτ} || Diffusion length
= EQE = η_{abs}η_{diff}η_{sep}η_{coll} || Product of the steps
@ yu mikhnenko
? The current yield of films with different domain size.
+ Explains the success of mixed films.
+ Gives a clear target for the structure.
- Real domains are not layers.
- The escape of charges is only an empirical term.
#nanoparticle-plasmon
Conduction electrons of a small metal sphere oscillate against the ions. The response is largest where the real part of the metal permittivity equals minus two times that of the surroundings. The strong near field excites a dye better, but at very short distance the metal takes the energy.
= α = 4πR^3\frac{ε-ε_m}{ε+2ε_m} || Polarizability of a small sphere
= C_{abs} = k\text{ Im} α, \quad C_{sca} = \frac{k^4}{6π}|α|^2 || Cross-sections
= \frac{γ_{abs}}{γ_0} = \frac{3}{2k^3}\sum_l(l+1)^2\text{ Im}(\frac{l(ε-ε_m)}{lε+(l+1)ε_m})\frac{R^{2l+1}}{r^{2l+4}} || Energy loss of a radial dipole to the metal
@ johnson anger
? Colour of metal particles and brightness of nearby dyes.
+ Very strong colours, used in rapid tests.
+ Makes weak emitters brighter.
- Contact with the metal quenches the dye.
- Large particles need the full Mie theory.
#lanthanide-antenna
Transitions inside the 4f shell are forbidden and very sharp. An organic ligand absorbs the light, crosses to its triplet state and transfers the energy to the ion. O–H vibrations of water molecules on the ion take energy away, and the lifetime in H₂O and D₂O counts them.
= Φ = Φ_{isc}η_{ET}\frac{k_r}{k_r+k_{nr}} || Total quantum yield
= q = A(\frac{1}{τ_{H_2O}}-\frac{1}{τ_{D_2O}}-B) || Number of bound water molecules
@ beeby bunzli
? Long-lived, sharp emission lines of metal ions.
+ Delayed detection removes all background.
+ Colours do not depend on the surroundings.
- Needs a stable ligand cage.
- A triplet level that is too low lets energy return.
#photosynthesis-curve
At low light the rate is proportional to the absorbed photons. At high light the enzymes limit it. A curved hyperbola joins both regions. In a canopy the lower leaves are in the shade, so the whole stand saturates later than one leaf.
= θP^2-(ΦI+P_{max})P+ΦIP_{max} = 0 || Non-rectangular hyperbola
= P_{net} = P-R_d || Net uptake
= I(l) = I_0e^{-kl} || Light under a leaf area l
@ marshall farquhar
? The CO₂ uptake of a leaf at different light levels.
+ Four numbers describe a leaf.
+ The first slope is the quantum yield.
- Temperature and CO₂ change the curve.
- The curvature has no direct meaning.
#chlorophyll-fluorescence
A dark-adapted leaf has open reaction centres and glows weakly. A saturating flash closes them all, and the fluorescence rises to its maximum. The relative rise is the highest quantum yield of photosystem II. In steady light heat protection lowers the maximum.
= \frac{F_v}{F_m} = \frac{F_m-F_0}{F_m} || Highest yield in the dark
= Φ_{II} = \frac{F_m'-F_s}{F_m'} || Yield in the light
= NPQ = \frac{F_m-F_m'}{F_m'} || Heat protection
@ genty maxwell
? The fluorescence of a leaf during flashes of strong light.
+ Fast and does not harm the plant.
+ Shows stress before it can be seen.
- Sees only photosystem II.
- The electron rate depends on an assumed absorption.
#vision
Rhodopsin carries retinal, which changes from cis to trans within 200 fs with a quantum yield of 0.67. Hecht and co-workers showed that a few photons in different rods are enough for seeing. The random number of absorbed photons explains most of the uncertainty.
= P = \sum_{n≥θ}\frac{e^{-m}m^n}{n!} || Chance of at least θ events with a mean m
= S(λ) = \frac{1}{e^{A(a-x)}+e^{B(b-x)}+e^{C(c-x)}+D}, \quad x = \frac{λ_{max}}{λ} || Visual pigment template
@ hecht govardovskii schoenlein
? How often a person sees a weak flash.
+ Measures single-photon events with a simple test.
+ The slope gives the number of photons needed.
- Observers differ in their honesty and attention.
- Losses in the eye must be estimated.
#fluorescent-protein
Three amino acids of the green fluorescent protein form the dye without any helper except oxygen. The dye glows only in its basic form. In the wild type light excites the acid form, which gives its proton to the protein within picoseconds and then emits green light.
= B = εΦ || Molecular brightness
= f = \frac{1}{1+10^{pK_a-pH}} || Glowing share
= m = \frac{k_m}{k_m+k_{div}} || Ripe share in dividing cells
@ tsien chattoraj
? Colour, brightness and ripening of a genetic label.
+ Living cells make the label themselves.
+ Many colours are available.
- Ripening takes minutes to hours.
- The barrel is large and can disturb a small protein.
#photodynamic-therapy
A dye in the tissue is excited and makes singlet oxygen, which kills cells close by. Red light goes deepest because blood absorbs it least. If the light is too strong, oxygen is used faster than the blood brings it.
= φ(z) = φ_0ke^{-μ_{eff}z}, \quad μ_{eff} = \sqrt{3μ_a(μ_a+μ_s')} || Light in tissue
= \frac{d[^1\text{O}_2]}{dt} = Φ_Δ\frac{μ_{dye}φ}{hν}\frac{[\text{O}_2]}{[\text{O}_2]+K} || Production of singlet oxygen
@ dolmans jacques schweitzer
? The dose of singlet oxygen at each depth of the tissue.
+ Acts only where light and dye meet.
+ Can be repeated many times.
- Reaches only about one centimetre.
- Tumours without oxygen resist.
#sunscreen
The sun protection factor compares the time to sunburn with and without the film. The sunburn spectrum is very steep, so the factor mostly shows protection against UVB. The critical wavelength tells how far the protection extends into the UVA.
= SPF = \frac{\int E(λ)S(λ)dλ}{\int E(λ)S(λ)T(λ)dλ} || Sun protection factor
= \int_{290}^{λ_c}A(λ)dλ = 0.9\int_{290}^{400}A(λ)dλ || Critical wavelength
@ mckinlay herzog
? The transmission of a thin film of sunscreen.
+ Laboratory tests avoid tests on people.
+ One number is easy to compare.
- People use much less cream than the test does.
- An uneven film protects far less.
`);

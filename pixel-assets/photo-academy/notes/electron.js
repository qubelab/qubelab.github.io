/* Theory, equations and reference keys: electron and proton transfer. */
QSeq.notes(String.raw`
#rehm-weller
An excited molecule is easier to oxidize and to reduce than its ground state. The driving force follows from two electrode potentials, the excitation energy and the attraction of the ions. Rehm and Weller found that the quenching rate rises to the diffusion limit and then stays there.
= ΔG = e(E_{ox}-E_{red})-E_{00}-\frac{e^2}{4πε_0ε_rr} || Driving force
= k_q = \frac{2×10^{10}}{1+0.25[e^{ΔG^{‡}/R T}+e^{ΔG/R T}]} || Quenching constant in M⁻¹ s⁻¹
= ΔG^{‡} = \frac{ΔG}{2}+\sqrt{(\frac{ΔG}{2})^2+(\frac{λ}{4})^2} || Empirical barrier
@ rehm marcussutin
? Quenching constants for a series of donors or acceptors.
+ Predicts electron transfer from simple potentials.
+ A plot reveals the mechanism.
- Diffusion hides the inverted region.
- Potentials change with the solvent.
#marcus-theory
The solvent and the bonds must reach a shape in which the electron has the same energy on both sides. With equal parabolas this gives a barrier that is zero when the driving force equals the reorganization energy. Beyond this point the rate falls: this is the inverted region.
= k = \frac{2π}{ħ}V^2\frac{1}{\sqrt{4πλk_BT}}exp(-\frac{(ΔG+λ)^2}{4λk_BT}) || Non-adiabatic Marcus rate
= ΔG^{‡} = \frac{(λ+ΔG)^2}{4λ} || Activation energy
@ marcus56 closs marcussutin
? Rates of electron transfer against the driving force.
+ Three numbers describe the reaction.
+ Predicted the inverted region more than twenty years before the clear proof.
- The nuclei are treated classically.
- Valid only for weak coupling.
#marcus-jortner
Fast bond vibrations do not behave classically at room temperature. The product can be formed with n vibrational quanta, and each channel has its own driving force. In the inverted region these channels keep the reaction fast.
= k = \frac{2π}{ħ}\frac{V^2}{\sqrt{4πλ_sk_BT}}\sum_n e^{-S}\frac{S^n}{n!}exp(-\frac{(ΔG+λ_s+nħ ω)^2}{4λ_sk_BT}) || Marcus–Levich–Jortner rate
= S = \frac{λ_v}{ħ ω} || Huang–Rhys factor of the vibration
@ bixon closs
? Rates in the inverted region and their isotope effect.
+ Explains why charge recombination is faster than expected.
+ Uses the same factor S as optical spectra.
- One mean vibration stands for many.
- More parameters must be fitted.
#distance-decay
The electron tunnels through the medium between donor and acceptor. The rate falls exponentially with the distance, and the constant β depends on the medium. If thermal energy can put the charge on the bridge, it hops from unit to unit, which depends only weakly on length.
= k = k_0e^{-β(r-r_0)} || Tunnelling
= k_{hop} ∝ N^{-η}e^{-ΔE/k_BT}, \quad 1≤η≤2 || Hopping over N units
@ gray moser hopfield
? Rates for bridges or proteins of different length.
+ One number describes the medium.
+ Explains why cofactors in proteins are less than 1.4 nm apart.
- Distances are not always well known.
- The driving force must stay the same in the series.
#intervalence
In a mixed-valence compound two equal sites share one electron. Light can move it to the other site without motion of the nuclei. The energy of this band equals the reorganization energy, and its strength gives the coupling. If 2V reaches λ, the barrier is gone and the charge is shared.
= E_{op} = λ+ΔG || Band maximum for weak coupling
= Δ\bar ν_{1/2} = \sqrt{16ln2·λk_BT} || Band width
= V = \frac{0.0206}{r}\sqrt{ε_{max}\bar ν_{max}Δ\bar ν_{1/2}} || Hush equation, r in Å, others in cm⁻¹
@ hush robin
? The position, width and strength of a near-infrared band.
+ Gives λ and V without any kinetics.
+ Shows whether the charge is localized.
- Other bands can hide it.
- The effective distance is uncertain.
#low-temperature
DeVault and Chance found that an electron transfer in a bacterium keeps its rate from 100 K down to 4 K. Not only the electron but also the nuclei tunnel. The classical width of the energy distribution is replaced by a quantum width that stays finite at zero temperature.
= k = \frac{2π}{ħ}\frac{V^2}{\sqrt{2πσ^2}}exp(-\frac{(ΔG+λ)^2}{2σ^2}) || Semiclassical rate
= σ^2 = λħ ω coth\frac{ħ ω}{2k_BT} || Quantum width, equal to 2λk_BT when hot
@ devault hopfield
? Electron transfer rates down to a few kelvin.
+ Separates nuclear tunnelling from thermal activation.
+ The plateau gives the frequency of the coupled motion.
- Frozen samples may have another structure.
- One mean frequency is a simplification.
#reaction-centre
After excitation the electron moves over several cofactors across the membrane. Every forward step is at least a hundred times faster than the loss at that stage. The price is energy: each step goes downhill to prevent the return.
= Φ = \prod_i\frac{k_i}{k_i+l_i} || Yield of a chain with forward rates k and losses l
= \frac{d\vec P}{dt} = \mathbf K\vec P || Population of the states
@ deisenhofer hoff
? The appearance of each charge-separated state after a flash.
+ Quantum yield close to one.
+ A model for artificial photosynthesis.
- About two thirds of the energy is lost.
- Rates are complex in real proteins.
#photoredox
Light turns the catalyst into a strong oxidant and reductant for about a microsecond. It exchanges one electron with a substrate and later gets it back, so the cycle closes. The potentials of the excited state follow from those of the ground state and the excitation energy.
= E(PC^+/PC^*) = E(PC^+/PC)-E_{00} || Excited state as a reductant
= E(PC^*/PC^-) = E(PC/PC^-)+E_{00} || Excited state as an oxidant
= Φ_q = \frac{k_qτ[Q]}{1+k_qτ[Q]} || Quenching efficiency
@ prier romero rehm
? Whether an excited catalyst can react with a substrate, and how fast.
+ Mild conditions with visible light.
+ Potentials help to choose the catalyst.
- Back electron transfer lowers the yield.
- Quantum yields are often not reported.
#forster-cycle
Acid and base absorb at different wavelengths. The difference of the two excitation energies equals the change of the deprotonation energy after excitation. If the base absorbs at longer wavelength, the excited molecule is a stronger acid.
= pK_a^* = pK_a-\frac{hc(\bar ν_{HA}-\bar ν_{A^-})}{ln10·k_BT} || Förster cycle
@ ireland agmon
? The 0–0 energies of an acid and its base.
+ Needs only two spectra.
+ Also works for bases that become stronger.
- Assumes equal entropy changes.
- Errors of 1 nm change the result by about 0.2 units.
#proton-transfer
A photoacid gives its proton to water during its lifetime. The decay of the acid and the rise of the base have the same time constant. At low pH the proton comes back, and both forms share the excitation.
= [\text{ROH}^*] ⇌ [\text{RO}^{-*}]+\text{H}^+ || Excited-state reaction
= \frac{Φ'/Φ'_0}{Φ/Φ_0} = \frac{k_dτ}{1+k_rτ'[H^+]} || Ratio of base (′) and acid emission; k_d releases the proton, k_r brings it back
@ agmon ireland
? Time-resolved emission of the acid and base bands.
+ Starts a proton transfer with a laser pulse.
+ Measures how water moves protons.
- The proton can return to its own partner.
- Works only for a limited range of pKₐ.
#dual-fluorescence
Molecules such as DMABN show two emission bands in polar solvents. The second comes from a state in which one group has turned by 90 degrees and an electron has moved. The solvent lowers this state because of its large dipole.
= \text{LE}^* ⇌ TICT^* || Reaction in the excited state
= ΔE_{solv} = -\frac{μ^2}{4πε_0a^3}Δf || Stabilization by the solvent
= \frac{Φ_{TICT}}{Φ_{LE}} = \frac{k_{TICT}}{k_{LE}}\frac{k_1}{k_{-1}+1/τ_{TICT}} || Ratio of the bands
@ grabowski lippert
? The ratio of two emission bands in solvents of different polarity.
+ A very sensitive probe of polarity and viscosity.
+ Shows a reaction directly in the spectrum.
- The geometry of the second state was long debated.
- Hydrogen bonds quench the emission.
#dye-sensitized
A dye layer on nanocrystalline titanium dioxide absorbs the light. The excited dye injects an electron into the oxide, and an electrolyte gives the electron back to the dye. The external efficiency is the product of light harvesting, injection, regeneration and collection.
= IPCE = LHE·Φ_{inj}·Φ_{reg}·η_{coll} || Product of the four steps
= LHE = 1-10^{-A} || Absorbed fraction
= L = \sqrt{Dτ} || Diffusion length of the electrons
@ oregan sodergren
? Electrons per photon at each wavelength.
+ Works with cheap materials and in weak light.
+ Each step can be studied alone.
- Liquid electrolytes can leak.
- The voltage loss of regeneration is large.
`);

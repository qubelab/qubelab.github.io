/* Theory, equations and reference keys: fluorescence, phosphorescence and radiationless decay. */
QSeq.notes(String.raw`
#jablonski
The diagram shows singlet states on the left and the triplet state on the right. Every arrow has a rate constant. The lifetime is one over the sum of all rates that leave a state, and a quantum yield is one rate divided by this sum.
= τ_S = \frac{1}{k_r+k_{ic}+k_{isc}}, \quad Φ_F = k_rτ_S || Lifetime and fluorescence yield
= Φ_T = k_{isc}τ_S, \quad Φ_P = Φ_T\frac{k_p}{k_p+k_{nr}} || Triplet and phosphorescence yields
@ jablonski lewiskasha braslavsky
? Populations and quantum yields of the excited states of a molecule.
+ One picture holds the whole photophysics.
+ Yield and lifetime together give each rate.
- Real states also relax by vibration and solvent motion.
- The rates change with temperature and solvent.
#kasha-rule
States that lie close in energy exchange population by internal conversion within picoseconds. Emission needs nanoseconds, so it appears only from the lowest excited state. When the gap between the second and the first state is large, internal conversion is slow and the second state can emit.
= k_{ic} ≈ k_0e^{-αΔE} || Internal conversion falls with the gap
= Φ_{S2} = \frac{k_{r2}}{k_{r2}+k_{21}} || Yield of the upper state
@ kasha50 itoh
? Emission spectra after excitation of a higher state.
+ Explains why the emission does not depend on the excitation wavelength.
+ Exceptions such as azulene reveal large gaps.
- Traces of impurities look like an exception.
- The rate law is only approximate.
#energy-gap-law
Without light, the electronic energy must go into vibrations. The rate depends on the overlap of the lowest level with a very high vibrational level, and this overlap falls almost exponentially with the gap. Stretching modes of hydrogen take the largest share, so deuterium slows the decay.
= k_{nr} = \frac{2πC^2}{ħ}\frac{1}{\sqrt{2πħ ωΔE}}e^{-S}exp(-\frac{γΔE}{ħ ω}) || Weak-coupling limit
= γ = ln\frac{ΔE}{Sħ ω}-1 || Slope of the law
@ englman
? Non-radiative rates of related molecules with different gaps.
+ Explains why near-infrared emitters are weak.
+ Predicts the gain by deuteration.
- Valid only for small displacements.
- The coupling must be similar in the whole series.
#radiative-rate
Einstein showed that absorption and spontaneous emission share one transition moment. Strickler and Berg extended this to broad molecular bands. A measured lifetime much longer than the result shows that the emitting state is not the absorbing one.
= k_r = 2.88×10^{-9}n^2⟨\bar ν_f^{-3}⟩^{-1}\int \frac{ε}{\bar ν}d\bar ν || Strickler–Berg equation
= Φ_F = k_rτ || Quantum yield from the lifetime
@ strickler hilborn magde
? Absorption and emission spectra, which predict the radiative rate.
+ No quantum yield measurement is needed.
+ Finds hidden emitting states.
- Assumes the same geometry in both states.
- The first band must be separated from others.
#relative-yield
The integrated emission is proportional to the absorbed light and to the quantum yield. A standard with a known yield removes the unknown factors of the instrument. The refractive index enters because light leaves a cuvette at an angle that depends on it.
= Φ = Φ_R\frac{F}{F_R}\frac{1-10^{-A_R}}{1-10^{-A}}\frac{n^2}{n_R^2} || Yield relative to a standard R
@ wurth brouwer
? The integrated emission of a sample and of a standard.
+ Works with every fluorimeter.
+ Good standards are listed by IUPAC.
- The detector response must be corrected.
- High absorbance causes inner filter errors.
#tcspc
Only one photon per many laser pulses is counted, together with its arrival time. The histogram is the decay folded with the instrument response. A fit weighted with the counting noise gives lifetimes, and χ² tells whether the model is good enough.
= N(t) = \int_0^{∞} R(t-t')\sum_i a_ie^{-t'/τ_i}dt'+b || Decay folded with the response R
= χ^2 = \frac{1}{ν}\sum_i\frac{(N_i-F_i)^2}{N_i} || Reduced χ² with ν degrees of freedom
@ becker magde
? Arrival times of single photons after a laser pulse.
+ Very wide range of intensities.
+ The noise is known exactly.
- Count rates must be low, or early photons are favoured.
- Two close lifetimes are hard to separate.
#phase-modulation
With modulated light the emission is a wave of the same frequency but with a delay and a lower contrast. Both depend on the lifetime. With several lifetimes the two apparent values differ, and in the phasor plot the point lies inside the half circle.
= tan φ = ωτ, \quad m = \frac{1}{\sqrt{1+ω^2τ^2}} || Phase and modulation of one lifetime
= g = \sum_i\frac{f_i}{1+ω^2τ_i^2}, \quad s = \sum_i\frac{f_iωτ_i}{1+ω^2τ_i^2} || Phasor coordinates
@ spencer digman
? Phase shift and contrast of the emission in modulated light.
+ Fast, even in a microscope.
+ Two apparent lifetimes reveal a mixture at once.
- The frequency must fit the lifetime.
- Needs a reference with a known lifetime.
#fluorescence-anisotropy
Polarized light excites molecules whose dipole lies along the polarization. If they turn before they emit, the light loses its polarization. The rotational time is proportional to the volume and the viscosity.
= r = \frac{I_∥-I_⊥}{I_∥+2I_⊥} || Anisotropy
= r = \frac{r_0}{1+τ/θ}, \quad θ = \frac{ηV}{k_BT} || Perrin equation
= r_0 = \frac{2}{5}\frac{3cos^2β-1}{2} || Value without rotation
@ perrin lakowicz
? The polarization of the emission, which gives the speed of rotation.
+ Binding of a small ligand to a protein is seen directly.
+ Does not depend on the concentration.
- Energy transfer between dyes also lowers it.
- Works only if the rotation time is close to the lifetime.
#solvent-relaxation
Excitation changes the dipole of the molecule suddenly. The solvent needs time to turn, and during this time the emission moves to lower energy. The normalized shift C(t) describes the motion of the solvent.
= C(t) = \frac{\bar ν(t)-\bar ν(∞)}{\bar ν(0)-\bar ν(∞)} || Solvent response function
= ⟨\bar ν⟩ = \bar ν_∞+(\bar ν_0-\bar ν_∞)\frac{τ_s}{τ_s+τ} || Mean of the steady-state spectrum
@ bagchi jimenez
? Emission spectra at different times after a pulse.
+ Shows the motion of the solvent around one molecule.
+ Reports on viscosity inside membranes and proteins.
- Needs very good time resolution in water.
- Real responses have several time constants.
#intersystem-crossing
Spin–orbit coupling mixes singlet and triplet states. El-Sayed noticed that it is large when the orbital type changes, for example from nπ* to ππ*, because the change of orbital angular momentum balances the spin flip. Heavy atoms increase it further.
= k_{isc} = \frac{2π}{ħ}V^2\frac{1}{\sqrt{4πλk_BT}}exp(-\frac{(λ-ΔE_{ST})^2}{4λk_BT}) || Semiclassical rate
= Φ_T = \frac{k_{isc}}{k_{isc}+k_{other}} || Triplet yield
@ elsayed marian
? The rate of the change from singlet to triplet.
+ Explains the large triplet yields of ketones.
+ Shows how heavy atoms act.
- Several triplet states take part in real molecules.
- High-frequency vibrations are treated classically.
#phosphorescence
Emission from the triplet state is spin-forbidden and therefore slow. Any other decay wins easily: collisions with oxygen, thermal motion or reactions. Lewis and Kasha used frozen glasses to show that the long glow comes from the triplet state.
= \frac{1}{τ_T} = k_p+k_0+Ae^{-E_a/R T}+k_q[\text{O}_2] || Decay of the triplet state
= Φ_P = Φ_Tk_pτ_T || Phosphorescence yield
@ lewiskasha schweitzer
? Lifetime and intensity of the triplet emission at different temperatures.
+ Gives the energy of the triplet state directly.
+ A sensitive probe for oxygen.
- Often needs liquid nitrogen.
- Very weak in liquid solution.
#tadf
If the gap between singlet and triplet is only a few times the thermal energy, triplets can return to the singlet state. The molecule then emits twice: at once, and again after microseconds. A small gap needs little overlap between the two orbitals.
= k_{risc} = \frac{1}{3}k_{isc}e^{-ΔE_{ST}/k_BT} || Return rate at thermal equilibrium
= Φ = Φ_p\sum_n(Φ_{isc}Φ_{risc})^n = \frac{Φ_p}{1-Φ_{isc}Φ_{risc}} || Prompt and delayed emission together
@ uoyama marian
? Delayed emission and its dependence on temperature.
+ All electrical excitations can give light without heavy metals.
+ The temperature curve gives the gap.
- Oxygen quenches the delayed part.
- Long triplet lifetimes cause losses at high current.
#purcell
The rate of spontaneous emission depends on the number of light modes at the place of the emitter. A small resonator with low losses concentrates this density at one frequency. The emission becomes faster, and weak emitters gain quantum yield.
= F = \frac{3}{4π^2}(\frac{λ}{n})^3\frac{Q}{V} || Purcell factor
= k_r' = k_r(1+\frac{F}{1+4(Δ/κ)^2}) || Rate with a detuning Δ and line width κ
@ purcell vahala
? The lifetime of an emitter inside and outside a cavity.
+ Speeds up light sources.
+ Sends the light into one mode.
- The emitter must sit at the right place.
- The emission line must be narrow.
#inner-filter
Fluorimeters observe the middle of the cuvette. In a dark solution less light reaches this region, and part of the emission is absorbed on the way out. A simple factor corrects moderate cases; dilution is better.
= F_{obs} = \int_{x_1}^{x_2}I_0e^{-2.303A_{ex}x}dx·10^{-A_{em}l} || Signal from the observed region
= F_{corr} ≈ F_{obs}10^{(A_{ex}+A_{em})/2} || Usual correction for a 1 cm cell
@ kubista wurth
? The loss of fluorescence signal in an absorbing sample.
+ The correction needs only an absorption spectrum.
+ Shows when to dilute.
- Often mistaken for quenching.
- The correction fails at high absorbance.
`);

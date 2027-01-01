/* Theory, equations and reference keys: time-resolved spectroscopy and imaging. */
QSeq.notes(String.raw`
#flash-photolysis
Norrish and Porter used a strong flash to make many short-lived molecules at once and a second light to record them. The change of absorbance follows their concentration. Decay is first order for single molecules and second order when two of them meet.
= ΔA(t) = Δεl[X](t) || Signal
= \frac{d[X]}{dt} = -k_1[X]-2k_2[X]^2 || Mixed decay
= [X](t) = \frac{k_1[X]_0}{(k_1+2k_2[X]_0)e^{k_1t}-2k_2[X]_0} || Solution
@ norrishporter carmichael
? The absorption of triplets and radicals after a flash.
+ Detects states that do not emit.
+ Covers nanoseconds to seconds.
- Needs high pulse energies.
- Spectra of different species overlap.
#transient-absorption
The pump pulse changes the absorption of the sample. Missing ground-state molecules give a negative bleach, emission caused by the probe is also negative, and new species absorb and give positive signals. The colours of the white probe arrive at slightly different times, called chirp.
= ΔA(λ,t) = A_{pump}-A_{\text{no pump}} || Measured difference
= ΔA = \sum_i c_i(t)[ε_i(λ)-ε_0(λ)-σ_{SE,i}(λ)]l || Bleach, stimulated emission and new absorption
@ berera zewail
? Changes of the absorption spectrum from femtoseconds to nanoseconds.
+ Sees dark states and products.
+ The whole spectrum is recorded at once.
- Overlapping signals can cancel.
- Strong pump light causes annihilation.
#global-analysis
The data are a matrix of wavelengths and times. Its singular values show how many components stand above the noise. A fit with common lifetimes gives one amplitude spectrum per lifetime. With a kinetic scheme these turn into the spectra of the real species.
= D(λ,t) = \sum_i DAS_i(λ)e^{-t/τ_i} || Decay-associated spectra
= \mathbf D = \mathbf U\mathbf S\mathbf V^T || Singular value decomposition
= D(λ,t) = \sum_i c_i(t)SAS_i(λ) || Species-associated spectra for a chosen scheme
@ vanstokkum berera
? Lifetimes and spectra from a complete data set.
+ Uses all data at once and reduces the noise.
+ Gives spectra of species that never exist alone.
- The scheme is an assumption.
- Fails if spectra shift with time.
#fluorescence-upconversion
The fluorescence and a gate pulse meet in a crystal and give light at the sum of both frequencies. Only the light that is present during the gate is converted. Moving the gate in time records the decay with a resolution of about 100 fs.
= \frac{1}{λ_{sum}} = \frac{1}{λ_f}+\frac{1}{λ_g} || Sum frequency
= S(τ) = \int F(t)G(t-τ)dt || Signal at a delay τ
= Δt_{GVM} = d(\frac{1}{v_f}-\frac{1}{v_g}) || Broadening in a crystal of thickness d
@ shah jimenez
? Fluorescence decays on the femtosecond scale.
+ Sees only emission, so the signal is easy to read.
+ Much faster than any detector.
- Weak signal.
- Only a narrow range of colours at once.
#vibrational-wavepacket
A pulse shorter than a vibration excites several vibrational levels in phase. Together they form a wavepacket that swings like a classical particle. The emission energy follows its position, and the signal beats with the vibrational frequency.
= ⟨x⟩(t) = d[1-e^{-t/T_2}cos ωt] || Centre of the wavepacket
= E_{em}(t) = E_v-2Sħ ω[1-e^{-t/T_2}cos ωt] || Emission energy
= A ∝ e^{-ω^2σ_p^2/2} || Contrast for a pulse of width σ_p
@ pollard fragnito zewail
? Beats in the signal after a very short pulse.
+ Shows vibrations of the excited state in real time.
+ Works in liquids and proteins.
- Ground-state vibrations are excited too.
- Pulses must be short and clean.
#two-dimensional
Two pulses label the molecules by their excitation frequency, and a later pulse reads the emission frequency. The diagonal shows the usual spectrum. Peaks beside the diagonal show coupling at once and energy transfer after a delay. The shape of the diagonal peaks separates the two kinds of broadening.
= S(ω_1,T,ω_3) || Excitation axis, waiting time and detection axis
= E_{±} = \frac{E_1+E_2}{2}±\sqrt{(\frac{E_1-E_2}{2})^2+J^2} || Exciton states of a pair
= C(T) = e^{-T/τ_c} || Loss of frequency memory
@ jonas brixner
? A map of excitation against detection energy.
+ Shows directly which states exchange energy.
+ Separates broadening by disorder from fast dephasing.
- Needs very stable optics.
- Beats can come from vibrations and not from electronic states.
#transient-grating
Two crossed pulses interfere and excite the sample in stripes. The stripes diffract a third beam. The pattern fades because the excited states decay and because they diffuse from bright to dark stripes. Changing the angle separates the two effects.
= Λ = \frac{λ}{2sin(θ/2)} || Period of the grating
= \frac{1}{τ_g} = \frac{1}{τ}+\frac{4π^2D}{Λ^2} || Decay of the grating
= S ∝ e^{-2t/τ_g} || Diffracted signal
@ eichler mikhnenko
? The diffusion of excitons, charges or heat.
+ No contacts are needed.
+ No background, because the signal has its own direction.
- The sample must scatter very little.
- Several angles must be measured.
#integrating-sphere
A white sphere mixes all light, so the direction of the emission does not matter. The laser is recorded with an empty sphere, with the sample beside the beam and with the sample in the beam. The three spectra separate direct absorption from absorption of scattered light.
= A = 1-\frac{L_c}{L_b} || Absorbed fraction of the direct beam
= Φ = \frac{P_c-(1-A)P_b}{L_aA} || Method of de Mello
= Φ = \frac{Φ_{obs}}{1-a+aΦ_{obs}} || Correction for reabsorption of a fraction a
@ demello wurth
? Absorbed and emitted photons without a standard.
+ Works for films, powders and crystals.
+ Gives an absolute value.
- Samples with weak absorption give large errors.
- The sphere must be calibrated for all colours.
#excitation-emission-matrix
Emission spectra for many excitation wavelengths are joined to one map. A fluorophore gives an island that does not move. Rayleigh scattering lies on the diagonal and Raman scattering of water runs beside it.
= F(λ_x,λ_m) = \sum_i c_iε_i(λ_x)Φ_ie_i(λ_m) || Sum over the fluorophores
= \frac{1}{λ_R} = \frac{1}{λ_x}-3400\text{ cm}^{-1} || Raman line of water
@ coble kubista
? The full map of the fluorescence of a mixture.
+ A fingerprint for water quality and food.
+ Shows several components at once.
- Scattered light must be removed.
- Absorption by the sample distorts the map.
#frap
A short, strong pulse bleaches the dye in a small spot. Unbleached molecules move in, and the signal recovers. The half-time gives the diffusion coefficient, and the final level gives the share of molecules that can move.
= f(t) = e^{-2τ_D/t}[I_0(\frac{2τ_D}{t})+I_1(\frac{2τ_D}{t})] || Recovery for a round, uniform spot
= τ_D = \frac{w^2}{4D}, \quad D = 0.224\frac{w^2}{t_{1/2}} || Diffusion time
@ axelrod soumpasis
? The return of fluorescence into a bleached spot.
+ Works in living cells with a normal microscope.
+ Finds molecules that are fixed.
- The strong pulse can harm the cell.
- Bleaching during observation looks like an immobile part.
#flim
The lifetime of a dye does not depend on its amount, but it does depend on its surroundings. Each pixel is shown by its lifetime or by a point in the phasor plot. Mixtures lie on a straight line between the pure components.
= g = \frac{\sum_kcos ωt_k}{N}, \quad s = \frac{\sum_ksin ωt_k}{N} || Phasor from N photon times
= E = 1-\frac{τ_{DA}}{τ_D} || FRET efficiency
= \frac{σ_τ}{τ} ≥ \frac{1}{\sqrt N} || Best precision with N photons
@ digman becker
? The lifetime in every pixel of an image.
+ Does not depend on concentration or brightness.
+ Shows FRET without correction factors.
- Needs many photons per pixel.
- Slower than intensity imaging.
#single-molecule-blinking
A single molecule switches between bright and dark states, for example when it enters a triplet or radical state. The lengths of the periods are random with an exponential distribution. Bleaching happens in one step, which proves that only one molecule was seen.
= p(t_{on}) = \frac{1}{τ_{on}}e^{-t_{on}/τ_{on}} || Distribution of bright periods
= f_{on} = \frac{τ_{on}}{τ_{on}+τ_{off}} || Bright share of the time
@ moerner nirmal
? The light of one molecule against time.
+ Shows behaviour that averages hide.
+ Rates come directly from the trace.
- Bleaching limits the length of the trace.
- Quantum dots follow a power law and not an exponential.
#sted
A second beam with a dark centre forces excited molecules at the rim to emit before they fluoresce. Only the centre stays bright. The stronger the ring, the smaller the spot, without any fixed limit.
= d = \frac{λ}{2NA\sqrt{1+I/I_s}} || Resolution
= η(I) = 2^{-I/I_s} || Share that still fluoresces
= I_s = \frac{hν ln2}{σ_{SE}τ} || Saturation intensity
@ hell klar
? Images with a resolution below the diffraction limit.
+ Direct image without calculation.
+ Resolution is set by the laser power.
- Strong light bleaches the dye.
- The dark centre must be perfect.
#localization-microscopy
The image of one molecule is a wide spot, but its centre can be found precisely if there are enough photons. The molecules are switched on one after another and their centres are added to a picture. The resolution depends on the precision and on the density of the labels.
= σ^2 = \frac{s_a^2}{N}(\frac{16}{9}+\frac{8πs_a^2b^2}{N a^2}), \quad s_a^2 = s^2+\frac{a^2}{12} || Precision with N photons and background b² per pixel
= d ≈ \sqrt{(2.35σ)^2+(\frac{2}{ρ})^2} || Resolution with a label density ρ
@ betzig rust mortensen
? The positions of many single molecules.
+ Resolution of about 20 nm with a simple microscope.
+ Molecules can be counted.
- Thousands of images are needed.
- Motion of the sample blurs the result.
#photoacoustic-calorimetry
Heat expands the solvent and makes a pressure wave. A detector hears heat that is released quickly but misses heat that comes much later. Comparison with a reference that turns all light into heat gives the energy stored in a long-lived state.
= α_1E_{hν} = E_{hν}-Φ_FE_F-Φ_TE_T || Prompt heat
= S(t) = H(t)*[α_1δ(t)+\frac{α_2}{τ}e^{-t/τ}] || Signal is a convolution
@ braslavskyheibel
? The heat that a molecule releases after excitation.
+ Measures dark triplet states.
+ Also gives reaction volumes in water.
- A good reference is essential.
- Yields must be known from other methods.
#fluorescence-correlation
The number of molecules in a small spot changes by chance. The autocorrelation of the signal shows how long a molecule stays. The amplitude is one over the mean number, so fewer molecules give a larger signal.
= G(τ) = \frac{⟨δF(t)δF(t+τ)⟩}{⟨F⟩^2} || Definition
= G(τ) = \frac{1}{N}\frac{1+\frac{T}{1-T}e^{-τ/τ_T}}{(1+τ/τ_D)\sqrt{1+τ/(S^2τ_D)}} || Diffusion with a triplet state
= τ_D = \frac{w^2}{4D} || Diffusion time
@ magdefcs widengren
? The flicker of the light from a tiny volume.
+ Works at nanomolar concentration.
+ Gives number, speed and binding in one curve.
- Needs a calibrated volume.
- Aggregates and background disturb it.
`);

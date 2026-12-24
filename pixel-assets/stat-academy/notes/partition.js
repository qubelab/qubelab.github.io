/* Theory, equations and reference keys: partition functions. */
QSeq.notes(String.raw`
#counting-states
Two solids share a fixed number of energy packets. Every arrangement of the packets is equally likely, so the split with the most arrangements is seen most often. The logarithm of their number is the entropy. At the maximum both solids have the same slope of entropy against energy, and this slope defines the temperature. The scatter shrinks with the root of the size, so large bodies never leave the maximum.
= Ω(N,q) = \frac{(N+q-1)!}{q!(N-1)!} || Ways to place q packets on N oscillators
= S = k_B\text{ ln}Ω || Entropy from the number of states
= \frac{1}{T} = \frac{∂S}{∂E} || Definition of temperature
@ einstein1907 moore pathria
? The share of the energy in each solid, and how strongly it scatters around its most likely value.
+ Explains entropy and temperature with simple counting.
+ Shows directly why the second law holds only on average for small systems.
- All oscillators have the same step size, which real solids do not have.
- The exchange rule is only a model and says nothing about the real speed.
#level-populations
A system in contact with a heat bath occupies a level with a probability that falls exponentially with its energy. The sum of all these factors is the partition function. It counts how many levels are in use at the given temperature. Energy, entropy and heat capacity follow from it by simple derivatives.
= p_i = \frac{g_i e^{-E_i/k_B T}}{Z} || Population of a level with g equal states
= Z = \sum_i g_i e^{-E_i/k_B T} || Partition function
= U = -\frac{∂\text{ ln}Z}{∂β},\quad β = \frac{1}{k_B T} || Mean energy
@ boltzmann mcquarrie pathria
? The populations of energy levels, for example from the strengths of spectral lines, and the heat capacity.
+ One sum gives all equilibrium properties.
+ Works for any set of levels, whatever their origin.
- The energy levels must be known first.
- Holds only for systems in equilibrium with a bath.
#two-level-system
With only two levels the heat capacity is small when it is very cold, because nothing can be excited, and again when it is hot, because both levels are filled equally. Between them lies the Schottky peak. If more than half of the systems are in the upper level, adding energy lowers the entropy. The temperature is then negative. Nuclear spins and lasers reach this state for a short time.
= C = R(\frac{Δ}{k_B T})^2\frac{g e^{Δ/k_B T}}{(e^{Δ/k_B T}+g)^2} || Heat capacity with a gap Δ and weight ratio g
= \frac{p_2}{p_1} = g e^{-Δ/k_B T} || Ratio of the populations
= P = \text{tanh}\frac{Δ}{2k_B T} || Polarization for equal weights
@ schottky1922 purcellpound mcquarrie
? The population difference, for example of spins in a field, and the peak in the heat capacity at low temperature.
+ The position of the peak gives the size of the gap.
+ The exact starting point for NMR, EPR and lasers.
- Neighbouring levels or broad distributions of gaps smear the peak.
- The peak must be separated from the heat capacity of the lattice.
#heat-capacity-solid
Classical physics gives every solid the same heat capacity, 3R per mole of atoms. Einstein treated the atoms as quantum oscillators with one frequency and explained why it falls in the cold. Debye used sound waves with all frequencies up to a limit. This gives the T³ law that is seen in experiments. In metals the electrons add a part proportional to T, which is visible only near absolute zero.
= C = 9R(\frac{T}{Θ})^3\int_0^{Θ/T}\frac{x^4 e^x}{(e^x-1)^2}\text{ d}x || Debye heat capacity
= C ≈ \frac{12π^4}{5}R(\frac{T}{Θ})^3 || Low temperature
= \frac{C}{T} = γ+βT^2 || Metal at low temperature
@ einstein1907 debye1912 kittel
? The heat needed to warm a sample by one kelvin, from below 1 K up to its melting point.
+ One number, the Debye temperature, describes the whole curve quite well.
+ The plot of C/T against T² separates electrons from the lattice.
- Real vibration spectra have peaks that the Debye model lacks.
- Measured values at constant pressure also contain thermal expansion.
#molecular-entropy
The motions of a gas molecule are almost independent. The partition function is then a product of parts for translation, rotation, vibration and electrons, and the entropy is a sum. Masses, bond lengths and frequencies from spectra are sufficient. The results agree with entropies that were measured by heating the substance from absolute zero.
= q = q_t q_r q_v q_e || Independent motions
= q_r = \frac{k_B T}{σ B} || Rotation of a linear molecule when many levels are used
= S = R(\text{ln}\frac{q}{N}+1)+\frac{U}{T} || Entropy of the gas
@ mcquarrie giauque janaf
? Entropy and heat capacity of a gas, calculated from its spectrum and compared with heat measurements.
+ More accurate than most measurements for small molecules.
+ Gives values at temperatures where no experiment is possible.
- Floppy molecules with internal rotation need a better treatment.
- Rotation and vibration influence each other when it is very hot.
#ortho-para-hydrogen
The two protons of H₂ are identical fermions. The total wave function must change its sign when they are exchanged. Molecules with paired nuclear spins (para) can therefore have only even J, those with parallel spins (ortho) only odd J. Changing from one to the other is extremely slow without a catalyst. Hydrogen cooled over a catalyst becomes almost pure para hydrogen and stays so after warming.
= \frac{N_o}{N_p} = \frac{3\sum_{J \text{ odd}}(2J+1)e^{-J(J+1)Θ/T}}{\sum_{J \text{ even}}(2J+1)e^{-J(J+1)Θ/T}} || Balance of ortho and para hydrogen
= Θ = \frac{B}{k_B} || Rotational temperature, 85 K for H₂
= P = \frac{4x-1}{3} || Usable spin order at the para share x
@ dennison bonhoeffer bowers natterer
? The share of para hydrogen, from the heat conductivity, the Raman lines or the NMR signal of the ortho form.
+ Pure para hydrogen increases NMR signals up to several thousand times.
+ Clear proof that identical nuclei obey quantum statistics.
- Storage needs vessels without magnetic impurities.
- Liquid hydrogen evaporates by itself if it was not converted first.
#gas-equilibrium
The equilibrium constant compares the numbers of states that reactants and products can use at the same temperature. The energy difference of their lowest levels favours one side, and the number of accessible states favours the other. At high temperature the side with more particles and more loosely bound atoms wins. All data come from spectra.
= K = \prod_i(\frac{q_i}{N})^{ν_i}e^{-ΔE_0/R T} || Equilibrium constant from partition functions
= \frac{\text{d ln}K}{\text{d}T} = \frac{ΔH}{R T^2} || Equation of van ’t Hoff
= ΔG = -R T\text{ ln}K || Free energy of reaction
@ mcquarrie vanthoff haber janaf
? The composition of a gas mixture in equilibrium at different temperatures and pressures.
+ No reaction has to be carried out.
+ Explains at once how pressure and temperature shift the balance.
- The energy of reaction must be known very accurately.
- Real gases at high pressure need extra corrections.
#sackur-tetrode
A gas of atoms has as many states per atom as its volume holds cubes of the thermal wavelength. This contains Planck’s constant, although the gas behaves classically. Because identical atoms cannot be numbered, the count is divided by N!. Without this step, removing a wall between two equal gases would raise the entropy, which is the paradox of Gibbs.
= S = R(\frac{5}{2}+\text{ln}\frac{k_B T}{P λ^3}) || Equation of Sackur and Tetrode
= λ = \frac{h}{\sqrt{2πm k_B T}} || Thermal wavelength
= ΔS = -R\sum_i x_i\text{ ln}x_i || Entropy of mixing for one mole
@ sackur tetrode gibbs jaynesgibbs
? The absolute entropy of a monatomic gas, tested with the vapour pressure of mercury and with noble gases.
+ Agrees with experiments without any fitted number.
+ Shows that Planck’s constant matters even in a hot gas.
- Valid only while the atoms are far apart compared with the wavelength.
- Molecules need extra terms for rotation and vibration.
#quantum-statistics
Particles of one kind cannot be told apart. At most one fermion fits into a state, while bosons prefer states that are already occupied. The difference matters when there is about one particle in a cube of the thermal wavelength. Fermions then have more pressure than a classical gas, bosons less. Electrons in metals are always in the quantum range.
= ⟨n⟩ = \frac{1}{e^{(E-μ)/k_B T} ± 1} || Occupation: plus for fermions, minus for bosons
= ⟨n⟩ ≈ e^{-(E-μ)/k_B T} || Classical limit
= n λ^3 = 2.612 || Start of condensation for bosons
@ fermi dirac1926 bose pathria
? The occupation of states and the pressure of a dense or cold gas, compared with a classical gas.
+ One formula covers electrons, photons and cold atoms.
+ The chemical potential shows at a glance which regime applies.
- Forces between the particles are left out.
- Fails in very small systems, where the number of particles is fixed.
#bose-condensation
Bosons in a trap can fill the excited levels only up to a certain number. When the gas is cooled below the critical temperature, all further atoms must go into the lowest level. After the trap is switched off, the condensate shows as a narrow peak on the broad thermal cloud. The experiment succeeded first in 1995 with rubidium at 170 nK.
= k_B T_c = 0.941ħω N^{1/3} || Critical temperature in a round harmonic trap
= \frac{N_0}{N} = 1-(\frac{T}{T_c})^3 || Share of atoms in the lowest level
= \frac{δT_c}{T_c} = -0.73N^{-1/3} || Shift for a finite number of atoms
@ bose einstein1925 anderson davis
? The density of the atom cloud after a short flight, taken as a shadow picture with laser light.
+ Shows a quantum effect with the size of a tenth of a millimetre.
+ The wings of the cloud work as a thermometer.
- Repulsion between the atoms widens the real condensate and is not included here.
- Needs extreme cooling in ultrahigh vacuum, and each picture destroys the cloud.
#saha-ionization
In a hot gas atoms lose electrons, and ions catch them again. The free electron has an enormous number of states, so a thin gas is ionized long before kT reaches the ionization energy. Saha used this balance to explain why stars of different temperature show different spectral lines. The same formula tells when the early universe became transparent.
= \frac{n_i n_e}{n_a} = \frac{2g_i}{g_a}\frac{1}{λ_e^3}e^{-I/k_B T} || Equation of Saha
= λ_e = \frac{h}{\sqrt{2πm_e k_B T}} || Thermal wavelength of the electron
@ saha payne pathria
? The share of ionized atoms, for example from the strength of absorption lines of stars or from the current through a flame.
+ Makes the spectrum of a star a thermometer.
+ Needs only the ionization energy and the weights of the states.
- Excited states of the atom are left out here.
- Fails in dense plasmas, where neighbours lower the ionization energy.
#paramagnet
Each ion has a small magnet with 2J+1 directions. A field orders them against the heat motion. At weak field the magnetization follows Curie’s law, at strong field it saturates. Ordering lowers the entropy. If the field is then removed without heat exchange, the entropy of the spins stays the same, and the temperature must fall in proportion to the field.
= M = N g μ_B J B_J(x),\quad x = \frac{g μ_B J B}{k_B T} || Magnetization with the Brillouin function
= χ = \frac{μ_0 N g^2μ_B^2J(J+1)}{3k_B T} || Curie’s law
= T_f = T_i\frac{B_f}{B_i} || Cooling when the field is lowered
@ curie1895 brillouin henry giauquemac
? The magnetization of a salt against field and temperature, and the temperature after the field is removed.
+ The saturation value gives the spin of the ion directly.
+ Magnetic cooling reaches millikelvin without moving parts.
- Each run cools only once and then has to be repeated.
- Coupling between the ions sets a lower limit to the temperature.
`);

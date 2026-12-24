/* Theory, equations and reference keys: quanta, matter waves and measurement. */
QSeq.notes(String.raw`
#blackbody
A cavity contains standing light waves. If each wave could take any energy, its mean energy would be k_BT at every frequency and the total would be infinite. Planck assumed that a wave of frequency ν takes energy only in steps of hν. Steps much larger than k_BT are almost never excited, which cuts off the short wavelengths.
= B_λ = \frac{2hc^2}{λ^5}\frac{1}{e^{hc/(λ k T)}-1} || Planck's law for the spectral radiance
= \bar n = \frac{1}{e^{hν/(k T)}-1} || Mean number of photons in one mode
= λ_m T = 2.898 \text{ mm K} || Wien's displacement law
= P = σT^4 || Stefan–Boltzmann law, power per area
@ planck wien
? The brightness of a hot body at each wavelength.
+ One curve gives the temperature without contact.
+ Holds for ovens, stars and the cosmic background.
- Real surfaces emit less than an ideal black body.
- The emissivity must be known for an exact temperature.
#photoelectric-effect
Einstein explained that light gives its energy to electrons in single quanta hν. An electron needs at least the work function W to leave the metal; the rest is its kinetic energy. More light gives more electrons, but not faster ones. The slope of the stopping voltage against the frequency is h/e.
= E_k = hν - W || Highest kinetic energy of the electrons
= e V_0 = hν - W || Stopping voltage
= I = eη\frac{P}{hν} || Current for a light power P and a yield η per photon
@ einsteinphoto millikan
? The stopping voltage and the current of the electrons that light ejects from a metal.
+ Gives Planck's constant from a straight line.
+ Shows the work function of the surface directly.
- The work function changes with the surface and its dirt.
- Contact voltages shift the measured values.
#matter-waves
De Broglie assigned a wavelength to every particle. Davisson and Germer confirmed it when electrons scattered by a nickel crystal showed a sharp peak. Rows of atoms with the distance d act as a grating. The method now shows interference even for large molecules.
= λ = \frac{h}{p} || de Broglie wavelength
= p c = \sqrt{E(E+2m c^2)} || Momentum for a kinetic energy E, valid at all speeds
= d sin θ = nλ || Directions of the diffraction peaks
@ debroglie davisson arndt
? The angles at which a beam of particles is diffracted.
+ Low-energy electrons see only the top layers of a crystal.
+ Neutrons and electrons have wavelengths that fit atomic distances.
- Needs beams with a narrow energy spread.
- Heavy or fast particles have extremely short wavelengths.
#free-packet
A localized particle is a sum of plane waves with different momenta. Each wave moves with its own speed, so the packet spreads. The centre moves with the group velocity, which is the classical velocity; the ripples inside move at half this speed.
= σ(t) = σ_0\sqrt{1+(\frac{ħt}{2mσ_0^2})^2} || Width of a Gaussian packet
= v_g = \frac{ħk_0}{m} || Group velocity
= v_p = \frac{ħk_0}{2m} || Phase velocity
@ kennard schrodingerwave
? The position and the width of a free wavepacket after a given time.
+ Has an exact solution that is easy to check.
+ Connects the uncertainty relation with visible motion.
- Forces are not included.
- Light has no such spreading in vacuum, so the picture does not transfer to photons.
#uncertainty
The wavefunction in momentum space is the Fourier transform of the one in position space. A narrow function always needs a wide range of waves. The product of the widths has a lower limit, reached only by a Gaussian without chirp. The relation is a property of the state and not a fault of the instrument.
= Δx Δp ≥ \frac{ħ}{2} || Uncertainty relation
= φ(p) = \frac{1}{\sqrt{2πħ}}\int ψ(x)e^{-i p x/ħ}dx || Wavefunction in momentum space
= Δp^2 = ħ^2\int |\frac{dψ}{dx}|^2 dx || Momentum width of a state with zero mean momentum
@ heisenbergunc kennard
? The spread of position and momentum in many equal experiments.
+ Gives quick estimates of ground state energies.
+ Holds for every wavefunction.
- The product says nothing about the shape of the distributions.
- Standard deviations can be misleading for long tails.
#double-slit
The waves from both slits add up, so the intensity shows fringes. Each particle is still detected at one point. If a marker stores which slit was used, the fringes lose contrast. Path knowledge D and visibility V limit each other.
= P(θ) ∝ sinc^2(\frac{πa sin θ}{λ})[1+V cos(\frac{2πd sin θ}{λ})] || Pattern of two slits of width a and distance d
= Δy = \frac{λL}{d} || Distance of the fringes on the screen
= D^2+V^2 ≤ 1 || Limit for path knowledge and fringe visibility
@ tonomura englert
? The places where single particles hit a screen behind two slits.
+ Shows wave and particle behaviour in one experiment.
+ The fringe contrast measures the coherence of the source.
- Needs very small slits for electrons.
- Many particles are needed before the fringes appear.
#measurement-statistics
A quantum state gives probabilities, not single results. Measuring an observable yields one of its eigenvalues, and afterwards the state is the matching eigenstate. Observables that do not commute, such as S_{x} and S_{z}, cannot both have sharp values.
= P(a) = |⟨a|ψ⟩|^2 || Born rule
= P_{±} = \frac{1±\vec n·\vec r}{2} || Results along the axis n for a Bloch vector r
= σ_P = \sqrt{\frac{P(1-P)}{N}} || Statistical error of a share after N repetitions
@ born vonneumann
? The share of “up” results in many repetitions, and how a second measurement depends on the first.
+ The simplest model of every readout.
+ Shows how many repetitions a given precision needs.
- Single results cannot be predicted.
- Real detectors add errors that are not included.
#energy-time
A state with a finite lifetime is not an exact energy eigenstate. Its amplitude decays, and the Fourier transform of an exponential decay is a Lorentzian. If the observation ends before the decay, the observation time sets the width instead.
= Γ = \frac{ħ}{τ} || Full width at half height of the line
= I(E) ∝ \frac{1}{(E-E_0)^2+Γ^2/4} || Lorentzian line shape
= ΔE_{obs} ≈ 5.57\frac{ħ}{T} || Width set by an observation time T
@ weisskopf mandelstam
? The width of a spectral line and its relation to the decay time.
+ Gives very short lifetimes from a spectrum.
+ Works from nuclei to excited molecules.
- Other broadening is often much larger.
- Close levels merge into one line.
`);

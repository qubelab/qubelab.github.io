/* Theory, equations and reference keys: magnetite, magnetic bacteria and mechanical receptors. */
QSeq.notes(String.raw`
#domain-size
A magnetic crystal remembers its direction if the energy barrier for turning it over is much larger than the heat energy. The barrier grows with the volume. In large crystals the field outside costs so much energy that the magnetization curls or splits into domains. Bacteria build crystals between the two limits, where each one is a perfect small magnet.
= τ = τ_0e^{K V/k_{\text{B}}T} || Memory time of a crystal with the volume V
= K_{\text{shape}} = \frac{1}{2}µ_0M_{\text{s}}^2(N_⊥-N_∥) || Barrier from the shape, with the demagnetizing factors N
= l_{\text{ex}} = \sqrt{\frac{2A}{µ_0M_{\text{s}}^2}} || Exchange length, which sets the scale of the upper limit
@ butlerbanerjee muxworthy kirschvink81
? Size and shape of crystals in an electron microscope, compared with the calculated limits.
+ The size alone shows whether a crystal could serve as a compass needle.
+ The same limits hold for rocks, bacteria and magnetic tape.
- The upper limit is only an estimate here.
- Crystals in a chain support each other, and then larger ones stay uniform.
#stoner-wohlfarth
In a long uniform crystal the magnetization prefers the long axis. A field against it first tilts the magnetization and then lets it jump. The jump comes when the energy minimum disappears. Between 0° and 90° the needed field has its smallest value at 45°, half of the largest.
= \frac{E}{V} = K sin^2φ-M_{\text{s}}B cos(ψ-φ) || Energy for the angle φ of the magnetization, field at the angle ψ
= B_{\text{sw}} = B_K(cos^{2/3}ψ+ sin^{2/3}ψ)^{-3/2}\quad B_K = \frac{2K}{M_{\text{s}}} || Switching field
@ stonerw kirsch10
? The magnetization of one particle or of many equal ones while the field is swept up and down.
+ One curve gives the anisotropy and the magnetization.
+ It explains why the Earth’s field turns whole crystals, not the magnetization inside.
- Large or chained particles switch in more complicated ways.
- Heat lowers the switching field of small particles.
#superparamagnetism
A crystal of some nanometres turns its magnetization over many times per second by heat. It then behaves like a single giant spin without memory. Below the blocking temperature the flips become slower than the measurement and the direction seems frozen. Iron deposits in animals often consist of such tiny crystals.
= τ = τ_0e^{K V/k_{\text{B}}T} || Mean time between flips
= T_{\text{B}} = \frac{K V}{k_{\text{B}} ln(t_{\text{m}}/τ_0)} || Blocking temperature for the measuring time t_m
= χ = \frac{µ_0M_{\text{s}}^2V}{3k_{\text{B}}T} || Susceptibility above the blocking temperature
@ beanliv brown63 davila
? The magnetization in a weak field while the sample is warmed, after cooling without and with a field.
+ The split of the two curves gives the size of the crystals.
+ It works with unpurified tissue samples.
- A spread of the sizes smears out the peak.
- Contamination by iron dust is a serious danger and must be tested.
#langevin-magnetization
Particles that turn freely line up with a field, while heat mixes their directions. The balance gives the Langevin function. Its slope grows with the moment of one particle, so the curve is a scale for nanoparticles. In the Earth’s field a particle of 12 nm is practically not aligned.
= M = φM_{\text{s}}L(\frac{mB}{k_{\text{B}}T})\quad L(x) = coth x-\frac{1}{x} || Magnetization at the volume share φ
= L(x) ≈ \frac{x}{3} || Weak field
@ beanliv kirsch10
? The magnetization of a dilute suspension against the field.
+ Field and moment enter only as a product, so all curves fall on one line.
+ The curvature gives the particle size without a microscope.
- A spread of the sizes must be included in the fit.
- Particles that stick together look like fewer large ones.
#magnetosome-chain
Magnetic bacteria line up ten to thirty crystals. All moments point along the chain and add. The magnetic energy in the Earth’s field is then about ten times the heat energy, enough for a good compass. More crystals would hardly improve the alignment.
= ⟨ cos θ⟩ = L(\frac{N m B}{k_{\text{B}}T}) || Mean alignment of a chain with N crystals
= E_{\text{chain}} = \frac{µ_0m^2}{2πs^3}\sum_{i=1}^{N-1}\frac{N-i}{i^3} || Magnetic binding energy for the distance s
@ blakemore frankel dunin faivre
? Number and size of the crystals in an electron microscope, and the field of the chain by electron holography.
+ The best-understood magnetic sense of all living beings.
+ The alignment follows from the crystal sizes without free parameters.
- Bacteria are turned passively, which does not explain a sense with nerves.
- The chain needs protein threads, or it would collapse.
#magnetotaxis
A bacterium of a few micrometres swims, but heat turns it around in seconds. The field holds its axis, and the mean speed along the field is the swimming speed times the mean alignment. Away from the equator the inclined field lines lead down to the mud, and the search for the best oxygen level becomes one-dimensional.
= ⟨v_z⟩ = v L(\frac{M B}{k_{\text{B}}T}) || Mean speed along the field
= D_{\text{r}} = \frac{3k_{\text{B}}T(ln p-0.45)}{πηL^3} || Turning diffusion of a rod with length L and the ratio p of length to width
= τ_{\text{turn}} = \frac{1}{D_{\text{r}}}\frac{k_{\text{B}}T}{M B} || Time to turn into the field
@ blakemore frankel faivre
? Tracks of many cells under the microscope at different fields.
+ The speed against the field gives the moment of a living cell.
+ Turning the field makes the cells turn back at once, a clear proof.
- The walls of the chamber disturb the tracks.
- The simulated cells do not react to oxygen.
#torque-channel
In one proposal a chain of magnetite is tied to an ion channel. The Earth’s field turns the chain and pulls at the gate with less than a piconewton. A single channel reports almost nothing in this way, but the mean over thousands of channels could show the direction. No such receptor has been found so far.
= F = \frac{M B sin θ}{l} || Force at the lever arm l
= P_{\text{open}} = \frac{1}{1+K_0e^{-Fx/k_{\text{B}}T}} || Open share for the gate movement x
= σ_θ = \frac{\sqrt{P(1-P)/n}}{|\text{d}P/\text{d}θ|} || Smallest change of the direction for n independent measurements
@ winklhofer kirschvink81 walker97
? In theory the open share of channels against the field direction, by the currents of a cell.
+ The numbers show which size of crystals would be needed.
+ Such a sensor could work in darkness.
- The stiffness and the lever arms are guesses.
- Iron-rich cells in the beak of pigeons were found to be immune cells, not neurons.
#intensity-receptor
The trembling of a crystal chain in the field depends on the field strength. When the magnetic energy is a few times the heat energy, the trembling changes most. With many cells and some averaging, changes of 10 to 100 nT could be read. That would be enough for a magnetic map of some ten kilometres.
= \text{Var}(cos θ) = 1+\frac{1}{x^2}- coth^2x\quad x = \frac{M B}{k_{\text{B}}T} || Trembling of the direction
= σ_B = \frac{B}{x\sqrt{n\text{Var}(cos θ)}} || Best precision from n independent measurements
@ walker97 semm winklhofer
? The response of nerve cells to small changes of the field strength.
+ The theory gives a clear limit for the number of cells.
+ A receptor for the strength does not need to know the direction.
- Reports on nerve cells that react to some hundred nanotesla could not always be repeated.
- The daily change of the field is as large as the precision needed.
#pulse-experiment
A pulse of 0.5 T for some milliseconds can turn the magnetization of single-domain crystals over. A chemical compass would not remember the pulse. Migrating birds changed their heading for several days after such a treatment. Young birds without a map did not, which points to a role in the map and not in the compass.
= S = \int_0^{B_{\text{p}}}\frac{1}{Bs\sqrt{2π}}e^{-(ln B-µ)^2/2s^2}\text{d}B || Share of crystals with a switching field below the pulse
= m_{\text{after}} = m_{\text{before}}+2aS(1-f) || Net moment; a share a points against the pulse, a share f can turn as a whole
@ pulse94 wiltpulse davila
? The heading of animals before and after a short strong pulse, compared with a sham treatment.
+ It is the only behavioural test that is specific for magnetite.
+ The pulse is over long before the test, so it cannot disturb the light-dependent compass.
- The pulse also induces electric fields and moves the animal.
- An effect does not tell where the crystals are.
#iron-protein-limits
Some reports claimed that proteins with iron open ion channels in a magnet. A simple estimate compares the energies. Ferritin in a field of 50 mT gains far less than one thousandth of the heat energy. The force in a gradient is smaller than needed by many powers of ten. If the effects are real, something else must cause them.
= m = \frac{Nµ_1^2B}{3k_{\text{B}}T} || Mean moment of N weakly coupled iron atoms with moment µ₁
= F = m\frac{\text{d}B}{\text{d}x}\quad W = Fx || Force in a gradient and work over the distance x
= E_{\text{dd}} = \frac{µ_0}{4π}\frac{2m^2}{r^3} || Attraction of two aligned moments
@ meister kobayashi
? The magnetic moment of the purified protein and the current through the channel with and without a field.
+ The estimate takes minutes and can stop a wrong path early.
+ It holds for any mechanism that works through forces or torques.
- It cannot exclude chemical effects of the iron.
- The magnetic order of ferritin is treated with one simple factor.
#cluster-membrane
Clusters of very small crystals have no fixed moment. In a field they magnetize and become longer along the field lines, like drops of a magnetic liquid. The surface tension works against this. If such a cluster touched a membrane, its change of shape could signal strength and axis of the field.
= B_{\text{m}} = \frac{µ_0M^2R}{γ} || Magnetic Bond number: magnetic pressure against surface tension
= E = γA(q)-\frac{µ_0V}{2}\frac{χH^2}{1+χN(q)} || Energy of a droplet with the ratio q of length to width
@ shcherbakov davila treiber
? In theory the shape of a cluster against the field, in tissue the place and the kind of iron deposits.
+ Such a sensor needs no single-domain crystals.
+ It answers to the strength of the field.
- The effect is tiny unless the surface tension is extremely low.
- The structures in the beak that inspired the model were later identified as macrophages.
`);

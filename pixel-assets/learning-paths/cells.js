/* Learning path; the format is described in core.js. Answers are checked by self-test.js against the experiments. */
QPath.add('cells',`
T The Physics of a Living Cell
L Intermediate
I Potentials, channels, spikes, pumps, motors and the limits set by counting molecules. Twelve steps through a cell as a physical device, with the numbers a biologist actually quotes.
B School biology and the idea of a logarithm.
G Work out an equilibrium potential and say why the resting potential differs from it.
G Read a single-channel record, an action potential and a force–velocity curve.
G Explain what sets the limits of sensing, searching and moving inside a cell.
@ cell_membranes#nernst-potential | What each ion wants
W Every ion has a potential at which its chemical and electrical pulls cancel. Four of those numbers set everything a membrane can do, and calcium is the extreme case.
D Raise the potassium outside the cell and watch its equilibrium potential climb by 61 mV per decade.
Q Why is the calcium equilibrium potential so much more positive than the sodium one?
+ The calcium gradient is twenty thousandfold, and each ion carries two charges.
- Because calcium is heavier.
- Because calcium is pumped more slowly.
- Because calcium binds to proteins.
X A twenty-thousandfold gradient and a charge of two give about +130 mV.
N Raise the potassium outside to 20 mmol/L. What is the potassium equilibrium potential, in mV? || K:Potassium outside (mmol/L) := 20 || Potassium equilibrium potential (mV) || -52.008 || 3
X {a} mV, about 37 mV above its value at 5 mmol/L: four times the concentration is 0.6 of a decade, and each decade is worth 61.5 mV.
K One Nernst calculation per ion, 61 mV per decade at body temperature. Everything else follows.
@ cell_membranes#resting-potential | A weighted average
W The resting potential is no single equilibrium potential but a weighted average of them, with the permeabilities as weights. Change one permeability and the potential moves towards that ion.
D Raise the sodium permeability and watch the potential climb away from potassium.
Q Why is the resting potential not equal to the potassium equilibrium potential?
+ A small sodium permeability pulls it towards the sodium potential.
- Because the pump is electrogenic.
- Because chloride is impermeant.
- It is equal to it in most cells.
X Here a sodium permeability of four per cent of potassium costs more than twenty millivolts.
N Raise the sodium permeability to 0.2. What is the resting potential, in mV? || n:Permeability of sodium := 0.2 || Resting potential (mV) || -42.931 || 3
X {a} mV, far from the −89 mV of potassium: a leak of a fifth already dominates the balance.
K Permeabilities are the weights. An excitable cell works by changing them quickly.
@ cell_membranes#sodium-pump | The largest item in the budget
W Three sodium out, two potassium in, one ATP. The odd ratio makes the pump electrogenic, and in a resting neuron it is the biggest single consumer of energy.
D Raise the sodium leak and watch the balance between pump and leak break.
Q Why does the sodium pump contribute a few millivolts to the resting potential?
+ It moves three positive charges out for every two in, so it carries a net current.
- Because it uses ATP.
- Because it moves sodium against its gradient.
- It does not; it is electrically neutral.
X Block the pump and the potential moves a few millivolts at once, long before the gradients run down.
N Raise the pumps to 3000 per µm². What is the pump current, in pA? || n:Pumps per µm² := 3000 || Pump current (pA) || 24.033 || 3
X {a} pA, three times the current with a thousand pumps, and the contribution to the potential grows with it.
K A pump that moves unequal charges is a current source. That is what electrogenic means.
@ cell_channels#single-channel-currents | Watching one protein work
W A patch clamp can record a single channel opening and shutting. The step gives the conductance, and the dwell times give the kinetics of one molecule.
D Lower the conductance until the step disappears into the noise, then narrow the bandwidth.
Q Why does narrowing the bandwidth help to see a small step?
+ The noise falls with the square root of the bandwidth while the step does not change.
- The step becomes larger.
- The channel opens more often.
- It does not help.
X The price is that brief openings are missed, and the kinetics come out wrong.
N Lower the single-channel conductance to 5 pS. What is the step over the noise? || g:Single-channel conductance (pS) := 5 || Step over noise || 2.9667 || 4
X {a}, against 11.9 at 20 pS. Below about three the openings can no longer be told from the noise.
K Conductance, driving force and bandwidth decide whether a channel can be seen at all.
@ cell_excitability#action-potential | Four equations and a spike
W Hodgkin and Huxley fitted four differential equations to the squid axon in 1952. They still reproduce the shape of a nerve impulse and explain every feature of it.
D Lower the sodium conductance until the axon no longer fires, then lower the potassium conductance and watch the spike widen.
Q What makes the spike end?
+ Sodium channels inactivate while the potassium conductance is still rising.
- The stimulus is switched off.
- The sodium outside runs out.
- The membrane capacitance is charged.
X Inactivation also causes the refractory period, which stops the impulse from running backwards.
N Lower the potassium conductance to 12 mS/cm². What is the width at half height, in ms? || K:Potassium conductance (mS/cm²) := 12 || Width at half height (ms) || 2.1 || 4
X {a} ms, against 1.45 ms with the full potassium conductance: repolarization is what makes a spike short.
K Two conductances with different speeds. That is the whole of excitability.
@ cell_excitability#cable-and-length-constant | How far a signal reaches
W A passive signal dies away along a process, and the length constant says how fast. It grows with the square root of the diameter, which is why thick axons carry signals further.
D Double the diameter and watch the length constant grow by √2. Then raise the membrane resistance.
Q Why do thick axons conduct better than thin ones?
+ The length constant grows with the square root of the diameter, so a signal reaches further before it fades.
- Because they carry more channels.
- Because the capacitance is smaller.
- Because the resistance of the membrane is higher.
X The same reason, in a different guise, makes giant axons fast, which is why the squid was chosen.
N Raise the diameter to 4 µm. What is the length constant, in µm? || d:Diameter (µm) := 4 || Length constant (µm) || 1000 || 4
X {a} µm, twice the 500 µm of a 1 µm process, because four times the diameter is twice the square root.
K Length constant for distance, time constant for speed. Both are set by passive properties.
@ cell_energetics#atp-synthase | A motor that counts protons
W The number of c subunits in the ring fixes how many protons turn the motor once, and three ATP come out per turn. The ratio is not a round number, and the efficiency is near the limit.
D Change the ring from 8 to 17 subunits and watch the protons per ATP and the efficiency.
Q Why do different organisms have different numbers of c subunits?
+ A larger ring needs more protons per ATP, which suits a smaller proton-motive force.
- Because the rings assemble at random.
- Because larger rings turn faster.
- To change the amount of ATP per turn.
X The ring is a gear ratio, matched to the force available.
N Set the ring to 14 subunits. How many protons are needed per ATP? || c:Subunits in the c ring := 14 || Protons per ATP || 4.6667 || 3
X {a} protons per ATP, against 2.67 with eight subunits. The chloroplast enzyme has a large ring for exactly this reason.
K Stoichiometry is mechanism here: counting subunits tells you the energy per ATP.
@ cell_cytoskeleton#motor-force-velocity | A motor under load
W A motor steps fastest with nothing to pull and stops at its stall force. The shape of the curve between the two says how the chemistry and the mechanics are coupled.
D Compare kinesin with myosin V and dynein, then lower the ATP to the Michaelis constant.
Q What happens to the speed of kinesin when the load reaches its stall force?
+ It falls to zero, and beyond it the motor is dragged backwards.
- It halves.
- It stays constant.
- The motor detaches at once.
X For kinesin the stall force is about 6 pN, one and a half times kT per nanometre.
N Lower the ATP to 50 µmol/L. What is the speed under a 2 pN load, in nm/s? || A:ATP (µmol/L) := 50 || Speed under this load (nm/s) || 266.67 || 4
X {a} nm/s, about half the speed at saturating ATP: at the Michaelis constant the motor spends half its time waiting for fuel.
K Force and fuel both limit a motor. The force–velocity curve separates them.
@ cell_cytoskeleton#dynamic-instability | Growth that ends in collapse
W A microtubule does not settle at a length. It grows slowly, then falls apart at ten times the speed, and four rate constants decide how long it lives and how far it reaches.
D Raise the rescue rate and watch the mean length and its spread grow.
Q Why is dynamic instability useful to a cell?
+ It lets microtubules search space quickly and be stabilized where they find a target.
- It saves tubulin.
- It makes the cytoskeleton stiffer.
- It is a defect, not a function.
X A chromosome that captures a growing end stops its catastrophe, and that is how the spindle finds its attachments.
N Raise the rescue rate to 3 per minute. What is the mean length, in µm? || r:Rescue rate (1/min) := 3 || Mean length (µm) || 7.8334 || 4
X {a} µm, nearly twice the 4.1 µm with a rescue rate of 0.2, and now the microtubules spend 86 per cent of their time growing.
K Four rates, two phases, no steady length. Search and capture is the point.
@ cell_mechanics#bond-rupture | A bond has no strength
W A bond under force has no strength, only a lifetime, and that lifetime falls exponentially with the force. Pull faster and it breaks at a higher force, by a logarithm.
D Raise the loading rate a hundredfold and watch the rupture force rise by two of its decade steps.
Q Why does the measured strength of a single bond depend on how fast it is pulled?
+ Rupture is a thermally activated escape, so a shorter experiment needs a larger force.
- Because the molecule stretches.
- Because the instrument is too slow.
- Because the bond becomes stiffer.
X Reporting a rupture force without the loading rate is meaningless.
N Raise the loading rate to 10 000 pN/s. What is the most likely rupture force, in pN? || r:Loading rate (pN/s) := 10000 || Most likely rupture force (pN) || 60.487 || 4
X {a} pN, about 39 pN above the value at 100 pN/s: two decades of loading rate, two steps of 19.7 pN.
K Forces on single molecules come with a loading rate attached, or they mean nothing.
@ cell_transport#finding-a-small-target | Finding one site in a genome
W A protein looking for one site on the genome faces a needle in a haystack, and plain diffusion is too slow to explain the measured rates. Sliding along the DNA closes the gap.
D Raise the share of time spent sliding to a half and watch the search time fall, then go on to 90 per cent.
Q Why does sliding along DNA speed up the search?
+ A short slide covers many sites per encounter, so fewer encounters are needed.
- Because the protein moves faster along DNA.
- Because DNA attracts the protein.
- Because the target is larger than it looks.
X Too much sliding is bad as well: the protein then re-reads sites it has already seen.
N Raise the share of time sliding to 90 per cent. What is the speedup from sliding now? || s:Fraction of time sliding (%) := 90 || Speedup from sliding (times) || 0.865 || 4
X A factor of {a}, slower than with no sliding at all, against 2.6 at half the time. The best share is near a half.
K Reducing the dimension of a search is the trick. One dimension plus three beats three alone.
@ cell_transport#gradient-sensing-limit | The smallest difference a cell can feel
W A cell measures a concentration by counting arrivals, and counting is noisy. That sets a floor under the gradient it can detect, however clever the machinery inside.
D Shorten the averaging time and watch the counting noise pass the receptor noise.
Q Why does averaging for longer improve the detection of a gradient?
+ More independent molecules are counted, and the relative noise falls as the square root of the count.
- Because the gradient grows.
- Because the receptors adapt.
- Because diffusion slows down.
X The same square root as everywhere else, now limiting a cell rather than an instrument.
N Shorten the averaging time to 1 s. What is the total noise, in per cent? || t:Averaging time (s) := 1 || Total noise (%) || 1.0316 || 4
X {a} per cent, against 0.91 per cent with ten seconds. A five per cent gradient is still detectable, but only just.
K The limit of sensing is counting. Every receptor scheme has to live inside it.
= FINAL
Q Potassium outside a cell is raised from 5 to 50 mmol/L. What happens to the resting potential?
+ It moves towards zero by roughly 40 to 60 mV.
- It becomes more negative.
- It does not change.
- It follows sodium instead.
X That is why a high external potassium depolarizes and can stop a heart.
Q What ends an action potential?
+ Sodium inactivation together with the delayed potassium conductance.
- Exhaustion of the sodium gradient.
- The pump.
- The end of the stimulus.
X The gradients barely change during one spike; only a tiny fraction of the ions moves.
Q A single-molecule rupture force is quoted without a loading rate. Why is that a problem?
+ The force depends on the loading rate, by about 20 pN per decade here.
- Because forces must be given with an error.
- Because the temperature matters more.
- It is not a problem.
X A bond is a lifetime, not a strength.
Q Why can a cell detect a one per cent difference in concentration across itself?
+ Because it counts hundreds of thousands of molecules, so the counting noise is well below one per cent.
- Because receptors are perfectly accurate.
- Because diffusion is fast.
- It cannot; the limit is about ten per cent.
X Berg and Purcell worked this out in 1977, and measured cells come close to the limit.
Q Which is the largest single consumer of energy in a resting neuron?
+ The sodium–potassium pump
- Protein synthesis
- The microtubule cytoskeleton
- Membrane capacitance
X Keeping the gradients that make excitability possible is the main running cost.
`);

/* Learning path; the format is described in core.js. Answers are checked by self-test.js against the experiments. */
QPath.add('magnetism',`
T How an Animal Finds North
L Intermediate
I The Earth's field, the two candidate receptors, the chemistry that could feel a field a million times weaker than thermal energy, and the statistics that decide whether an animal is oriented at all. Twelve steps through magnetoreception.
B The idea of a spin and of an energy barrier; the radical pair path is useful but not needed.
G Read the three elements of the Earth's field and say what a compass could use.
G Explain why a radical pair can sense a field that is far below kT.
G Judge an orientation experiment: controls, sample size and statistics.
@ mag_earth#field-elements | Three numbers for a place
W Intensity, inclination and declination describe the field anywhere on Earth. An animal that reads any of them has part of a map, and all of them drift from year to year.
D Compare Pohang with Tromsø and with Nairobi. Then move the year back to 1900.
Q Why is inclination, and not declination, the usual candidate for a compass in birds?
+ It gives the direction of the pole without needing to know north from south.
- It is larger.
- It changes less with the year.
- It can be measured without a magnet.
X An inclination compass reads the axis of the field, which is why reversing the vertical component turns a bird round and reversing the whole field does not.
N Choose Tromsø. What is the inclination there, in degrees? || q:Place := Tromsø || Inclination I (°) || 78.6 || 3
X {a} degrees: the field points almost straight down near the pole, and the horizontal part that a needle follows is small.
K Three numbers, all varying over the Earth and over time. A magnetic map has to be relearned as the field drifts.
@ mag_earth#magnetic-map | A position from two numbers
W Intensity and inclination both change across the Earth, so two measurements could give a position. It works only where their contours cross at a useful angle.
D Compare the position error at Pohang with the one at the equator, and watch the angle between the gradients.
Q Why is a magnetic map far more accurate north–south than east–west?
+ Both quantities change mainly with latitude, so their contours are nearly parallel.
- The field is stronger in the north.
- Longitude cannot be measured at all.
- Because of the declination.
X Here the two gradients differ by only 12 degrees, which is why the east–west error is five times the north–south one.
N Choose Nairobi. What is the position error east–west, in km? || q:Place := Nairobi || Position error east–west (km) || 134.05 || 4
X {a} km, against 24 km north–south at the same place. The east–west position is always the weak one, wherever the animal is.
K A bicoordinate magnetic map is possible in principle and poor in one direction in practice.
@ mag_effects#energy-comparison | A million times too small
W The energy of an electron spin in the Earth's field is millions of times smaller than kT. Any mechanism that works must avoid thermal equilibrium altogether.
D Compare the spin energy, the hyperfine energy and the energy of a magnetite chain with kT.
Q How can a 50 µT field change a chemical yield when its energy is 10⁻⁷ of kT?
+ The field acts on the coherent spin evolution of a pair, not on the equilibrium populations.
- The energy is amplified by the protein.
- The field is concentrated by iron atoms.
- It cannot; reported effects are artefacts.
X The pair is born far from equilibrium, and the field changes how fast it oscillates, not how much energy it has.
N Raise the field to 1 T. What is the ratio of the electron spin energy to the heat energy? || B:Field (µT) := 1000000 || Electron spin energy / heat energy || 0.0043336 || 4
X {a}, still only a few parts in a thousand. Even a laboratory magnet is weak compared with heat.
K Compare energies first. If the mechanism is thermal, a weak field can do nothing.
@ mag_radical#compass-dynamics | Spins that feel a direction
W Light makes a pair of radicals whose two electron spins oscillate between singlet and triplet. An anisotropic hyperfine coupling makes the oscillation depend on the direction of the field.
D Compare the yields along and across the flavin normal, then remove the nuclear spins of the partner.
Q Where does the direction sensitivity come from?
+ From an anisotropic hyperfine coupling, which makes the local field depend on the orientation.
- From the anisotropy of the g-factor of the electron.
- From the shape of the protein.
- From the Earth's field being anisotropic.
X A pair with only isotropic couplings has no compass at all, however long it lives.
N Choose the partner radical without nuclear spins. What is the difference between the two directions? || w:Partner := Radical without nuclear spins || Difference || 0.16084 || 4
X {a}, larger than with the tryptophan nuclei: a second set of couplings on the partner blurs the anisotropy of the first.
K One anisotropic coupling and one bare partner: that is the textbook recipe for the best chemical compass.
@ mag_radical#nuclei-number | Why more nuclei are worse
W Every nucleus pulls the electron spin its own way. Each one adds oscillation frequencies, and the directional signal is divided among them.
D Compare one nucleus with five and read the loss factor.
Q A real flavin radical has many magnetic nuclei. What does that do to the compass?
+ It lowers the contrast, so a real receptor needs averaging over many molecules.
- It raises the contrast by adding couplings.
- It has no effect on the contrast.
- It removes the field dependence entirely.
X This is one of the central difficulties of the whole hypothesis.
N Lengthen the lifetime of the pair to 10 µs. What is the contrast with five nuclei, in per cent? || t:Lifetime of the pair (µs) := 10 || Contrast with five nuclei (%) || 9.1507 || 4
X {a} per cent, better than at 1 µs because the slow field has more time to act, but still far below the single-nucleus case.
K Simple spin systems make good compasses. Real molecules are not simple.
@ mag_radical#compass-lifetime | Long enough to turn
W A 50 µT field turns a free electron spin once in 0.7 µs. A pair that recombines in a hundred nanoseconds cannot notice the Earth at all.
D Sweep the lifetime over several decades and find where half of the largest effect is reached.
Q Why must a radical pair live for at least a microsecond to work as a compass?
+ The Earth's field turns a spin about once per microsecond, and the pair must survive at least that.
- Because the protein needs time to respond.
- Because light absorption is slow.
- Because diffusion is slow.
X That requirement is severe: most radical pairs in solution recombine far faster.
N Shorten the lifetime to 0.1 µs. What is the contrast, in per cent? || t:Lifetime of the pair (µs) := 0.1 || Contrast (%) || 7.7992 || 4
X {a} per cent, well below the 19 per cent at 1 µs. In a tenth of a microsecond the Earth's field turns a spin by only a seventh of a turn.
K Lifetime against turning time. Everything about the chemical compass follows from that comparison.
@ mag_radical#rf-disorientation | The experiment that points at spins
W Birds lose their orientation in a weak radio-frequency field at the frequency of a free electron spin in the Earth's field. No magnetite mechanism predicts that.
D Tune the frequency away from 1.4 MHz and watch the signal come back. Then shorten the lifetime.
Q Why is a radio-frequency effect at 1.4 MHz such strong evidence for a radical pair?
+ That is the precession frequency of a free electron spin in the Earth's field, and nothing mechanical responds there.
- Because radio waves cannot move magnetite.
- Because 1.4 MHz is the frequency of a proton.
- Because birds hear it.
X The amplitudes used are tens of nanotesla, far too small for any force on a crystal.
N Detune the frequency to 3 MHz. What part of the signal is left, in per cent? || f:Frequency (MHz) := 3 || Part of the signal that is left (%) || 99.995 || 4
X {a} per cent, against 15 per cent on resonance: away from the spin frequency the alternating field does very little.
K A resonance at the right frequency is the fingerprint of a spin. That is why the experiment matters.
@ mag_crypto#tunnelling-distance | Four tryptophans in a row
W To make a long-lived pair the electron must get far from the flavin. It does so by hopping along a chain of tryptophans, because one long jump would be impossibly slow.
D Compare one jump over 1.5 nm with three hops of 0.5 nm, then make the hops longer.
Q Why does the electron hop rather than tunnel the whole way at once?
+ The rate falls by about a factor of four for every extra 0.1 nm, so several short steps are enormously faster.
- Because the protein moves between hops.
- Because the energy is lost at each step.
- Because tunnelling is forbidden over long distances.
X Three hops of half a nanometre beat one jump of one and a half by five orders of magnitude.
N Set the distance between the edges to 0.6 nm. What is the logarithm of the rate? || r:Distance between the edges (nm) := 0.6 || Rate, log₁₀ (1/s) || 9.9657 || 3
X log₁₀ = {a}, against 11.2 at 0.4 nm: two tenths of a nanometre cost more than a factor of ten.
K Electron transfer in protein is exponential in distance. Chains of residues exist for that reason.
@ mag_crypto#receptor-noise | How many molecules a compass needs
W A yield that changes by one per cent has to be read against the noise of counting molecules. That fixes how many receptors, how much light and how long an averaging time are needed.
D Lower the number of molecules per cell and watch the best possible accuracy of the heading worsen.
Q Why does the accuracy of a chemical compass improve as the square root of the number of molecules?
+ The signal grows with the number and the counting noise with its square root.
- Because the molecules are coupled.
- Because the contrast grows with concentration.
- It improves in proportion, not as a square root.
X The same law as every other counting measurement in this academy.
N Shorten the averaging time to 1 s. What is the best possible accuracy of the heading, in degrees? || t:Averaging time (s) := 1 || Best possible accuracy of the heading (°) || 12.993 || 4
X {a} degrees, about three times worse than with ten seconds: birds are thought to need several seconds of steady flight.
K A weak contrast is usable if enough molecules are counted for long enough. That is a hard constraint, not a detail.
@ mag_magnetite#domain-size | The window for a good magnet
W A crystal that is too small forgets its direction through heat; one that is too large splits into domains. Magnetotactic bacteria build crystals exactly in between.
D Move the edge length from 10 nm to 200 nm and watch the state change twice.
Q Why are magnetosome crystals all in a narrow range of sizes?
+ Only single-domain crystals keep a permanent moment, and that state exists in a narrow window.
- Because the bacterium cannot make larger ones.
- Because larger crystals are too heavy.
- Because iron is scarce.
X Below about 19 nm they are superparamagnetic; above about 74 nm they break into domains.
N Set the edge of the crystal to 15 nm. What is the magnetic energy in a 50 µT field, relative to the heat energy? || d:Edge of the crystal (nm) := 15 || Energy in 50 µT / heat energy || 0.023467 || 4
X {a}: far below one, so such a crystal is pushed about by heat and remembers nothing.
K Size decides everything for magnetite. The useful window is a few tens of nanometres wide.
@ mag_magnetite#magnetosome-chain | A needle built from crystals
W A single crystal does not hold its direction against heat in a weak field. Twenty of them in a chain do, because the moments add while the thermal energy does not.
D Shorten the chain and watch the alignment fall. Find the number needed for an alignment of two thirds.
Q Why does a chain beat a single crystal of the same total volume?
+ Not much, in energy; the point is that the chain is held rigidly, so its moments cannot turn against each other.
- Because a chain is longer.
- Because the crystals repel each other.
- Because a chain has a lower anisotropy.
X The magnetic energy that holds the chain together is some ten thousand times kT, which is why it behaves as one needle.
N Shorten the chain to 5 crystals. What is the mean alignment? || n:Crystals in the chain := 5 || Mean alignment || 0.7253 || 4
X {a}, against 0.93 for twenty crystals: the bacterium needs a chain, not a single grain.
K A mechanical magnetoreceptor needs a moment large enough to beat kT in 50 µT. A chain is the cheapest way to get one.
@ mag_behaviour#rayleigh-test | Is the animal oriented at all
W Directions cannot be averaged like ordinary numbers. The Rayleigh test asks whether a set of headings has a common direction, and small groups miss real effects easily.
D Lower the concentration of the headings until the test stops finding the direction, then raise the number of animals.
Q Why does an experiment with fifteen animals often fail to show a real effect?
+ The power of the test is low; a weak but real orientation is missed most of the time.
- Because the animals are not oriented.
- Because the Rayleigh test is wrong for small groups.
- Because the mean direction cannot be computed.
X Here the chance of detecting a real concentration of 0.8 is only 44 per cent with fifteen animals.
N Raise the number of animals to 40. What is the length r of the mean vector? || n:Animals := 40 || Length r of the mean vector || 0.5314 || 4
X r = {a}. More animals do not raise r, which estimates the true concentration; they raise the certainty that it is not zero.
K Report r, n and the p-value together. Any one of them alone can mislead.
= FINAL
Q An animal is tested in a field whose vertical component has been reversed. It turns around. What does that show?
+ It uses an inclination compass, which reads the axis and not the polarity.
- It uses a polarity compass.
- It uses magnetite.
- It was disoriented by the apparatus.
X Reversing the whole field leaves an inclination compass unchanged; reversing one component does not.
Q Why is a radio-frequency field of a few tens of nanotesla such a useful diagnostic?
+ It disturbs spins at their precession frequency and cannot move a magnetic crystal.
- It heats the tissue.
- It saturates the magnetite.
- It blocks the bird's vision.
X The amplitude is far too small for any mechanical effect.
Q Which property of a radical pair is essential for direction sensitivity?
+ An anisotropic hyperfine coupling.
- A large g-factor.
- A short lifetime.
- A high reaction yield.
X Without anisotropy the yield cannot depend on the orientation.
Q A magnetite crystal of 12 nm is proposed as a receptor. What is the objection?
+ It is superparamagnetic: heat flips its moment, so it remembers no direction.
- It is too large and splits into domains.
- Iron cannot be stored in a cell.
- It would be too heavy for a cell.
X The single-domain window starts near 19 nm for magnetite.
Q An orientation experiment with 12 animals gives p = 0.04. What is the right response?
+ Treat it as weak evidence and repeat it with a larger group and a blind protocol.
- Accept the result; p is below 0.05.
- Reject the hypothesis.
- Add more animals until p falls below 0.01.
X Adding animals until a threshold is crossed is not a test at all.
`);

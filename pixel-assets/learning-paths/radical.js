/* Learning path; the format is described in core.js. Answers are checked by self-test.js against the experiments. */
QPath.add('radical',`
T Radical Pairs from Zero
L Beginner to intermediate
I Start with a single spin in a magnetic field and end with the radical pair compass of birds. Each step adds one idea: two spins, nuclei, reactions, relaxation and direction.
B School physics and chemistry. No quantum mechanics is needed; the first two steps introduce spins.
G Explain why a weak magnetic field can change a chemical reaction.
G Read a MARY curve and tell the low-field from the high-field effect.
G Say what hyperfine coupling, lifetime and relaxation each do to the effect.
@ quantum_dynamics#spin-precession | A spin turns around the field
W Everything in spin chemistry rests on one motion: a spin turns around a magnetic field like a tilted spinning top. The speed of this turning is the clock of the whole subject.
D Run the experiment for the electron, then change the field and watch the period. Then try the proton and compare the two speeds.
Q The magnetic field is doubled. What happens to an electron spin that is tilted against it?
+ It turns twice as fast; its angle to the field stays the same.
- It turns twice as fast and tilts towards the field.
- It turns at the same speed, but its angle is halved.
- It stops turning and aligns with the field.
X A steady field only sets the speed of the turning. Changing the angle needs something else, such as a resonant pulse or relaxation.
N How long does one turn of an electron spin take in the field of the Earth, 0.05 mT? || B:Field (mT) := 0.05 || Period (µs) || 0.71365 || 2
X One turn takes about {a} µs. A radical pair must live about this long to feel the field of the Earth.
K The field sets the speed of precession. For an electron in the Earth’s field, one turn takes about 0.7 µs.
@ quantum_atoms#angular-addition | Two spins: singlet and triplet
W A radical pair has two unpaired electrons. Together they behave as a singlet (total spin 0) or a triplet (total spin 1), and chemistry can tell the two apart.
D Set both angular momenta to 1/2. Look at the possible totals and at the mixture of ↑↓ and ↓↑ in the state with projection zero.
Q Two electron spins are combined. How many singlet and triplet states are there?
+ One singlet state and three triplet states
- Two singlet states and two triplet states
- Three singlet states and one triplet state
- One singlet state and one triplet state
X Two spins ½ have 2 × 2 = 4 states: one with total spin 0 and three with total spin 1, called T₊, T₀ and T₋.
N What is ⟨J₁·J₂⟩ in the singlet state of two electrons? || a:First angular momentum := 1/2; b:Second angular momentum := 1/2; c:Step below the largest total := 1; d:Step below the largest projection := 0 || ⟨J₁·J₂⟩ in this state (ħ²) || -0.75 || 2
X It is {a} for the singlet and +0.25 for the triplet. This difference is what the exchange interaction acts on.
K Two electron spins give one singlet and three triplets. Most radical pairs can form a normal bond only from the singlet.
@ qchem_magnetic#hyperfine-coupling | Nuclei are small magnets too
W Something must turn a singlet into a triplet. In organic radicals this is usually the hyperfine coupling: the magnetic effect of nearby nuclei on the electron.
D Look at the methyl radical, then at the hydrogen atom. Compare the measured couplings of the protons.
Q In the methyl radical the unpaired electron sits in a p orbital, and the protons lie in its node. Why do they still have a coupling?
+ The unpaired electron slightly polarizes the electrons of the C–H bonds.
- The protons vibrate so far that they leave the node completely.
- The protons share the magnetic moment of the ¹²C nucleus.
- The unpaired electron spends half its time in the 1s orbitals of hydrogen.
X The bonding electron near carbon prefers one spin direction, so the one near hydrogen prefers the other. This also explains the negative sign of the coupling.
N What is the measured coupling of a free hydrogen atom? || m:Radical := H atom || ¹H: measured (mT) || 50.8 || 2
X It is {a} mT, more than twenty times that of a methyl proton, because the electron sits directly at the nucleus.
K Hyperfine couplings of organic radicals are often around a millitesla. This sets the size of the fields that matter.
@ mag_effects#energy-comparison | Too weak to matter?
W Critics often say that the energy of a spin in a weak field is far below the heat energy, so nothing can happen. This step shows why the energies are true but the conclusion is not.
D Compare the bars for the electron spin and for the heat energy. Then raise the field until the two are equal.
Q The spin energy is millions of times smaller than the heat energy. How can a weak field still act on a radical pair?
+ The pair is born far from equilibrium, and its spins hardly exchange energy with the heat while it lives.
- The field heats the radicals until the reaction becomes faster.
- The field aligns nearly all the electron spins before they react.
- The field lowers the activation energy of the bond by the same amount as the heat energy.
X The field does not have to win against the heat. It only has to turn the spins before the pair reacts or relaxes.
N How fast does an electron spin turn in a field of 1 mT, which is 1000 µT? || B:Field (µT) := 1000 || Turning frequency of an electron spin (MHz) || 28.025 || 2
X It is {a} MHz: 28 turns per microsecond for each millitesla.
K The question is not energy but time: does the field turn the spins before the pair reacts or relaxes?
@ math_operators#radical-pair-from-scratch | The smallest radical pair
W Now all parts come together: two electrons, one proton, a field and two reaction rates. The experiment computes how many pairs react as singlets.
D Read the yield without a field, then move the field from 0 to 10 mT. Look at how the yield changes and compare the three methods.
Q Triplet pairs react faster than singlet pairs. Which ways to compute the singlet yield remain exact here?
+ The superoperator, and small time steps
- Only the formula with the energy levels
- All three, because the rates never matter
- None; the yield has no meaning then
X With unequal rates, the reaction no longer separates from the spin motion, so the levels alone are not enough.
N The hyperfine coupling is removed. What is the singlet yield of a pair born as singlet? || a:Hyperfine coupling (mT) := 0 || Singlet yield from the superoperator || 1 || 2
X The yield is {a}. With equal g values and no coupling, nothing turns the singlet into a triplet, so the field has nothing to change.
K Hyperfine coupling mixes singlet and triplet. The field changes how well this works, and the yield shows it.
@ spin_chemistry#mary | The MARY curve
W Measure the yield against the field and you get the classic MARY curve. It is the fingerprint of the radical pair mechanism.
D Look at the dip at low field and the plateau at high field. Then change the precursor from singlet to triplet.
Q A pair is born as singlet. Why does a strong field usually raise its singlet yield?
+ It separates T₊ and T₋ in energy, so only T₀ still mixes with the singlet.
- It joins all the triplet states into one level.
- It pulls the two radicals together.
- It switches off the reaction of the singlet.
X With two of the three triplets out of reach, fewer pairs leave the singlet state, and more react as singlets.
N The largest coupling is raised to 2 mT. What does Weller’s formula give for the field of half effect? || a1:Hyperfine a₁, radical 1 (mT) := 2 || Weller estimate of B½ (mT) || 3.1831 || 2
X It gives {a} mT. Larger couplings need larger fields.
K The width of a MARY curve reflects the hyperfine couplings. Fast reactions or spin relaxation broaden it.
@ spin_chemistry#low-field-effect | The low-field effect
W Fields below the hyperfine coupling can act in the opposite direction. This is the range that matters for a compass in the field of the Earth.
D Follow the size of the low-field effect against the lifetime of the pair. Then change the couplings.
Q How does the low-field effect compare with the effect of a strong field, for the same pair?
+ It usually has the opposite sign.
- It always has the same sign but is twice as large.
- It appears only when all the couplings are zero.
- It is the same effect, seen with a more sensitive detector.
X A weak field lifts degeneracies that exist at zero field and opens more ways of mixing. A strong field closes ways of mixing.
Q A pair lives for only 10 ns. What do you expect in the field of the Earth?
+ Almost no effect, because the spins hardly turn in this time
- A very large effect, because short-lived pairs are more sensitive
- An effect of the same size as for a pair that lives 1 µs
- An effect only if the pair is warmed
X One turn takes about 700 ns at 50 µT. In 10 ns the spin covers only about one seventieth of a turn.
K A weak field needs time. The low-field effect grows only when the lifetime reaches about one turn of the spin.
@ spin_chemistry#relaxation-mechanism | When relaxation decides
W In micelles and linked pairs the radicals stay together for a long time. Then the triplets T₊ and T₋ are trapped at high field until relaxation frees them.
D Watch the escape yield grow with the field. Then change the correlation time and see how the relaxation rate reacts.
Q A long-lived pair is born as triplet, in a strong field. What lets the T₊ and T₋ pairs finally recombine as singlets?
+ Spin relaxation moves them to T₀, which mixes with the singlet.
- The strong field turns T₊ directly into a singlet.
- Nothing; they can never recombine.
- The radicals exchange their nuclei.
X The strong field separates T₊ and T₋ from the singlet. Only fluctuating fields can bring them back, and this is slow.
N The fluctuating field is halved to 0.25 mT. How large is the relaxation rate at 0.1 T? || Bl:Local fluctuating field, rms (mT) := 0.25 || Relaxation rate at 0.1 T (µs⁻¹) || 0.0072244 || 3
X It falls to {a} per µs, a little more than a quarter of the first value. This part of the rate follows the square of the fluctuating field; a small part comes from the g-anisotropy.
K Relaxation can cause a field effect, as here. In a compass it destroys the effect, because it erases the spin motion.
@ spin_chemistry#viscosity-cage-effect | Meeting again
W Two radicals must separate far enough for their exchange coupling to vanish, and still find each other again. The surrounding liquid decides how well this works.
D Look at the chart of the field effect against the viscosity. Find where the yield changes most, and notice that the sign can change too.
Q At which cage lifetime does the field change the recombination yield the most?
+ At an intermediate one: long enough to mix the spins, short enough that some pairs still escape
- At the shortest possible one, because the spins are fresh
- At the longest possible one, without any limit
- The lifetime has no influence on the effect
X In very thin liquids the pair separates before its spins have mixed. In very thick ones nearly all pairs recombine, whatever the field does.
N The liquid has a viscosity of 100 mPa·s. How large is the recombination (cage) yield with the field on? || eta:Viscosity (mPa·s) := 100 || Cage yield, field on || 0.95207 || 1
X It is {a}. Nearly all pairs recombine anyway, so the field can change this yield only a little.
K Diffusion, reaction and spin motion must run at similar speeds for a large field effect.
@ spin_chemistry#cidnp-net | Nuclei keep the memory
W Radical pairs leave a trace in the NMR spectrum of the products. Lines become much stronger or turn upside down, and this is how the mechanism was discovered.
D Switch between recombination and escape products, then between triplet and singlet precursors. Watch the sign of the line.
Q The sign of Δg stays the same, but the precursor changes from triplet to singlet. What happens to the CIDNP line?
+ It changes sign.
- It keeps its sign and doubles.
- It disappears completely.
- It splits into three lines.
X Kaptein’s rule is a product of four signs. Changing one of them turns absorption into emission.
N The experiment is done at 1 T. How large is the nuclear polarization in this model? || B0:Field (T) := 1 || Nuclear polarization || 0.75345 || 2
X It is {a}, far more than at 9.4 T. At 1 T the effects of Δg and of the coupling are similar in size, so they nearly cancel for one nuclear state. The model has one nucleus and no relaxation; measured values are much smaller.
K CIDNP signs tell the precursor, the product type, and the signs of Δg and of the coupling.
@ spin_chemistry#rydmr | Microwaves as a test
W A field effect alone does not prove a radical pair. If resonant microwaves change the yield at the field where the electrons resonate, the case is much stronger.
D Look at the spectrum, then raise the microwave field B₁ and watch the effect at the centre change its sign.
Q What do resonant microwaves do in a radical pair at high field?
+ They connect T₀ with T₊ and T₋.
- They ionize the radicals.
- They change singlets directly into bonds.
- They heat the nuclei until they decouple.
X At high field T₊ and T₋ are isolated. Microwaves reopen the way to them, so the yield changes.
N The spectrometer works at 34 GHz. At which field is the resonance? || f:Microwave frequency (GHz) := 34 || Resonance field (mT) || 1213.2 || 1
X It is at {a} mT. The resonance field of a free electron grows by about 35.7 mT for each GHz.
K Resonance at the right frequency and field is strong evidence for a radical pair.
@ mag_radical#compass-dynamics | From effect to compass
W A compass must know the direction of the field, not only its strength. For this, at least one coupling must depend on direction.
D Compare the two field directions for a pair of flavin and tryptophan. Then replace the partner by a radical without nuclear spins.
Q What makes the yield of a radical pair depend on the direction of a weak field?
+ Hyperfine couplings that differ along the axes of the molecule
- The weight of the molecule
- A permanent electric charge on both radicals
- An equal coupling in all directions
X With equal couplings in all directions, turning the field changes nothing. The nitrogen nuclei of flavin have strongly direction-dependent couplings.
N The partner has no nuclear spins. How large is the difference between the two directions, relative to the mean? || w:Partner := Radical without nuclear spins || Difference / mean (%) || 27.826 || 3
X It is {a} %. This is a model with few nuclei and no relaxation; real molecules have many more nuclei and show smaller effects.
K Direction needs anisotropic couplings, and the radicals must be held at least partly in place.
= FINAL
Q Which list contains everything needed for a magnetic field effect on a radical pair?
+ Two spins born with a definite total spin, something that mixes singlet and triplet, and different fates for the two
- Two radicals, a strong electric field and a high temperature
- One radical, one nucleus and a microwave source
- Two spins in thermal equilibrium and a permanent magnet near them
X Without a definite start there is nothing to change, without mixing there is no motion, and without different products nobody would notice.
Q A reaction yield changes at 2 T but not at 1 mT, and the effect grows steadily with the field. Which mechanism fits best?
+ Mixing through a difference of the two g values
- The low-field effect
- Precession in the field of the Earth
- Isotropic hyperfine mixing alone
X Hyperfine mixing is affected within a few millitesla. The Δg mechanism grows with the field, so it dominates at high field.
Q A pair is born as triplet instead of singlet; all else stays the same, and both states react with the same rate. What happens to the field effect on the singlet yield?
+ It changes sign.
- It stays exactly the same.
- It vanishes at all fields.
- It appears only below 1 K.
X If the field keeps singlet-born pairs in the singlet state, it also keeps triplet-born pairs in the triplet states.
Q Protons are replaced by deuterium in both radicals, which lowers the couplings. What happens to the MARY curve in the radical pair mechanism?
+ It becomes narrower.
- It becomes wider.
- It moves to negative fields.
- It does not change at all.
X The width follows the effective hyperfine coupling. This isotope test is a classic check of the mechanism.
Q Why is a spin relaxation time of only 10 ns a problem for a radical pair compass?
+ The spin state is lost long before the field of the Earth can turn the spins noticeably.
- The radicals would become too heavy to rotate.
- The field of the Earth would then be too strong.
- The pair could no longer absorb blue light.
X One turn takes about 700 ns at 50 µT, so the spins must keep their state for a similar time.
`);

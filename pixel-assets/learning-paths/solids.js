/* Learning path; the format is described in core.js. Answers are checked by self-test.js against the experiments. */
QPath.add('solids',`
T Solids, Bands and Spin Currents
L Intermediate
I What happens when atoms are packed into a crystal: vibrations, bands, gaps, doping, magnetism, superconductivity and the spin currents of modern electronics. Twelve steps, ending with the crystals that make good qubits.
B The idea of a wave and of an energy level.
G Explain a phonon branch, a band gap and a Fermi energy.
G Say what doping does and how a p–n junction blocks.
G Describe how a spin current is made, turned and detected.
@ solid_crystals#lattice-vibrations | Two atoms, two kinds of wave
W A chain of two different atoms on springs has two branches: neighbours moving together, and neighbours moving against each other. The second one absorbs infrared light.
D Make the two masses equal and watch the gap between the branches close. Then make them very different.
Q Why does the optical branch absorb infrared light while the acoustic branch does not?
+ Neighbouring ions move in opposite directions, so the cell carries an oscillating dipole.
- It has a higher frequency.
- It carries more energy per phonon.
- Acoustic phonons do not exist at long wavelength.
X A sound wave moves the whole cell together, and a uniform shift makes no dipole.
N Make both masses 23 u. What is the gap between the branches, in THz? || m2:Mass of the second atom (u) := 23 || Gap between the branches (THz) || 0.0000e+0 || 3
X It is {a} THz: with equal masses the cell is no longer really doubled, and the gap closes.
K Two atoms per cell, two branches. The gap follows the difference of the masses.
@ solid_bands#drude-metal | Electrons as a gas
W Treat the electrons of a metal as balls that collide now and then. That crude picture gives the conductivity, the shine, the skin depth and the heat conduction.
D Compare copper with indium tin oxide. Watch where the plasma energy falls and why one is transparent.
Q Why is a metal shiny below its plasma frequency and transparent above it?
+ Below it the electrons follow the field and reflect the wave; above it they are too slow to respond.
- Because the energy of the photon exceeds the Fermi energy.
- Because the electrons are absorbed.
- Because the skin depth grows with frequency.
X Indium tin oxide has few enough electrons to be transparent for visible light and reflecting in the infrared.
N Choose indium tin oxide. What is its plasma energy, in eV? || m:Material := Indium tin oxide || Plasma energy (eV) || 1.6606 || 3
X About {a} eV, just below the red end of the visible range. That is why such coatings pass light and reflect heat.
K One electron density and one collision time explain most of what a metal does to a wave.
@ solid_bands#nearly-free-electrons | Where the gaps come from
W Electrons in a crystal are almost free, except where their wavelength fits the lattice. There two standing waves form, one with its nodes on the ions and one between them, and a gap opens.
D Raise the first component of the potential and watch the gap grow to twice its value.
Q Why does a gap open exactly at the zone boundary?
+ Two plane waves of equal energy are mixed by the lattice, and the mixture splits them apart.
- Because electrons are reflected there and stop existing.
- Because the potential is largest there.
- Because the effective mass becomes zero.
X Degenerate perturbation theory: two equal energies plus a coupling give a splitting of twice the coupling.
N Raise the first component of the potential to 2 eV. What is the gap at the zone boundary, in eV? || v:First component of the potential (eV) := 2 || Gap at the zone boundary (eV) || 4.0571 || 3
X It is {a} eV, close to twice the component, as the simple estimate says.
K A weak lattice is enough. Gaps, and so insulators, come from interference, not from strong binding.
@ solid_semis#doping | One atom in a million
W A foreign atom with one electron too many donates it to the crystal. One in a million raises the conductivity of silicon more than a millionfold, and that is the whole of semiconductor technology.
D Cool the crystal until the donors keep their electrons again, and heat it until the crystal makes its own carriers.
Q Why does a doped semiconductor lose its usefulness when it is heated far enough?
+ The pure crystal produces more carriers of both kinds than the doping provides.
- The donors evaporate.
- The mobility falls to zero.
- The band gap closes.
X That temperature is why silicon devices stop working around 200 °C and silicon carbide ones do not.
N Cool the silicon to 50 K. What percentage of the donors have given up their electron? || T:Temperature (K) := 50 || Donors that gave up their electron (%) || 5.6551 || 4
X Only {a} per cent: the carriers have frozen out onto the donors.
K Doping works in a window of temperature, bounded below by freeze-out and above by the intrinsic carriers.
@ solid_semis#pn-junction | A field that acts as a valve
W Join p-type and n-type crystal. Carriers cross, recombine, and leave behind a zone with no carriers and a strong field. That field is the diode.
D Apply a blocking voltage and watch the empty zone widen and the capacitance fall.
Q Why is the empty zone wider on the lightly doped side?
+ The same charge needs more volume where there are fewer dopants.
- Because the field is stronger there.
- Because that side is cooler.
- It is not; it is symmetric.
X The two sides carry equal and opposite charge, so their widths are in the inverse ratio of the doping.
N Apply a blocking voltage of −10 V. What is the highest field, in kV/cm? || V:Voltage (V, negative = blocking) := -10 || Highest field (kV/cm) || 174.07 || 3
X It is {a} kV/cm, nearly four times the field with no voltage applied. Near 300 kV/cm silicon breaks down.
K Width and capacitance follow the square root of the voltage. Breakdown sets the limit.
@ solid_magnets#band-ferromagnet | Why iron is magnetic
W Flipping a spin costs kinetic energy and saves repulsion. When the interaction times the density of states passes one, the metal magnetizes itself. That is the Stoner criterion.
D Lower the Stoner product below one and watch the magnetism disappear, leaving only an enhanced susceptibility.
Q Palladium has a Stoner product just below one. What does that mean?
+ It is not magnetic, but its susceptibility is strongly enhanced.
- It is weakly magnetic at low temperature.
- It is an antiferromagnet.
- It becomes magnetic above room temperature.
X Nearly magnetic metals are extremely sensitive to pressure, alloying and proximity to a magnet.
N Choose palladium. By what factor is the susceptibility of the unmagnetized metal enhanced? || m:Metal := Palladium || Susceptibility of the unmagnetized metal, enhanced by || 4.5455 || 3
X By about {a}. A small change in the density of states would tip it over.
K Magnetism in a metal is a competition between kinetic energy and repulsion, decided by the density of states at the Fermi level.
@ solid_super#critical-field | How much energy superconductivity saves
W A magnetic field destroys superconductivity. The field at which it does tells you the condensation energy, and that turns out to be minute per atom.
D Change the temperature and watch the critical field follow its parabola. Read the energy saved per atom.
Q The condensation energy is of the order of a micro-electronvolt per atom. Why is the effect so robust all the same?
+ Because it is shared coherently by every electron pair in the sample; the gap, not the energy per atom, sets the scale.
- Because the number of atoms is large.
- Because the measurement is very sensitive.
- It is not robust; superconductivity is fragile.
X Tiny energies, enormous coherence. The same is true of the radical pairs elsewhere in these academies.
N Cool the lead to 1 K. What is the critical field there, in mT? || T:Temperature (K) := 1 || Critical field at this temperature (mT) || 78.747 || 3
X {a} mT, nearly the full value at absolute zero, since the parabola is flat near the bottom.
K The critical field squared measures the energy saved. Per atom it is a millionth of an electronvolt.
@ solid_super#josephson-junction | A current with no voltage
W Two superconductors with a weak link between them carry a current with no voltage at all, up to a limit. Past that limit the phase runs away and the junction radiates microwaves.
D Raise the current past the critical current and read the voltage and the frequency. Then lower the shunt resistance and watch the behaviour change.
Q What sets the frequency a Josephson junction radiates?
+ The voltage alone, at 483.6 MHz per microvolt.
- The critical current.
- The capacitance of the junction.
- The temperature.
X That exact relation defines the volt in metrology.
N Raise the current to twice the critical current. What is the frequency of the radiation, in GHz? || I:Current (units of the critical current) := 2 || Frequency of the radiation (GHz) || 41.993 || 3
X {a} GHz. The frequency follows the voltage exactly, which is why the junction is a voltage standard.
K Voltage and frequency are the same thing in a Josephson junction, tied by h and 2e.
@ solid_spintronics#giant-magnetoresistance | Resistance that depends on a magnet
W Two magnetic layers with a thin spacer. Turn one around and the resistance jumps, because one kind of electron loses its easy path through both layers. This discovery made modern hard disks possible.
D Change the spin asymmetry of the interfaces and see how much of the effect they carry.
Q Why does the resistance rise when the two magnets are antiparallel?
+ Neither spin direction finds an easy path through both layers.
- The spacer becomes magnetic.
- The electrons are reflected at the surface.
- The current has to flow further.
X In the parallel state one spin species runs almost freely; in the antiparallel state both are blocked once.
N Lower the spin asymmetry of the interface to 0.4. What is the resistance change, in per cent? || g:Spin asymmetry of the interface := 0.4 || Resistance change (%), relative to the low value || 19.844 || 3
X It falls to {a} per cent from 100. Most of the effect lives at the interfaces, not inside the magnets.
K Spin-dependent scattering plus a spacer thinner than the spin diffusion length gives a magnetic sensor.
@ solid_spintronics#hanle-effect | A clock for a spin current
W Inject spins into a non-magnetic metal, apply a field across them, and they precess while they diffuse. The width of the resulting curve measures the spin lifetime.
D Lengthen the spin lifetime and watch the curve become narrower.
Q Why does a longer spin lifetime give a narrower Hanle curve?
+ The spins travel for longer, so a smaller field is enough to turn them out of step.
- The signal becomes weaker.
- The diffusion coefficient falls.
- The g-factor changes.
X Width times lifetime is roughly constant: the curve is a clock.
N Raise the spin lifetime to 10 ns. What is the half width of the curve, in mT? || t:Spin lifetime (ns) := 10 || Half width of the curve (mT) || 0.79777 || 3
X {a} mT, much narrower than the 4.4 mT at 1 ns. Metals give picoseconds, graphene up to some nanoseconds, and lightly doped gallium arsenide more than a hundred.
K Precession plus diffusion equals a measurement of time. This is the standard tool of spin transport.
@ solid_spins#chiral-spin-filter | Chirality that sorts spins
W Electrons passing through a layer of helical molecules come out polarized, and the mirror-image molecule prefers the other spin. The effect is large, and its explanation is still argued over.
D Mix the two handednesses and watch the polarization fall to zero at a racemic layer.
Q What does the chiral filter do to a racemic mixture of the two handednesses?
+ Nothing: the two contributions cancel exactly.
- It doubles the polarization.
- It polarizes along the beam instead of across it.
- It still polarizes, but more weakly.
X That control experiment is the first thing to ask for when such an effect is reported.
N Set the share of right-handed molecules to 50 per cent. What is the polarization behind the layer, in per cent? || e:Share of right-handed molecules (%) := 50 || Polarisation behind the layer (%) || 0.0000e+0 || 3
X {a} per cent: a racemic layer filters nothing, as it must.
K Spin selectivity needs broken mirror symmetry. Half and half restores it.
@ solid_spins#host-crystals | A quiet crystal for a qubit
W A defect spin hears every magnetic nucleus around it. Choosing a host with few magnetic isotopes, and purifying it further, is how coherence times of seconds are reached.
D Compare diamond, silicon and an organic crystal. Then remove the magnetic isotopes step by step.
Q Why is isotopically purified silicon such a good host?
+ Only ²⁹Si is magnetic, and it can be removed almost completely.
- Silicon has no nuclear spin at all.
- Its band gap is large.
- Its lattice is very stiff.
X Diamond needs the same treatment with ¹³C; a hydrogen-rich organic crystal cannot be cleaned up this way.
N Choose silicon and leave 1 per cent of the magnetic isotopes. What is the dephasing time without an echo, in µs? || h:Host crystal := Silicon; e:Magnetic isotopes left (% of the natural share) := 1 || Dephasing time without an echo, median (µs) || 202.17 || 4
X {a} µs, far beyond the few microseconds of natural silicon. This is why ²⁸Si is the material of spin qubits.
K The host decides the coherence. Isotope purification is the cheapest improvement available.
= FINAL
Q What opens a band gap in a crystal?
+ The mixing of two degenerate plane waves by the periodic potential.
- Strong binding of electrons to their atoms.
- The Pauli principle.
- Thermal vibration of the lattice.
X Even a very weak lattice opens a gap at the zone boundary.
Q A semiconductor is cooled from 300 K to 50 K. What happens to the free carriers of a doped crystal?
+ They freeze out onto the dopants.
- They increase, because scattering falls.
- They stay the same.
- They become holes.
X Mobility rises as the carriers disappear; the conductivity falls all the same.
Q What does the Stoner criterion compare?
+ The interaction energy with the density of states at the Fermi level.
- The exchange energy with the thermal energy.
- The band width with the gap.
- The magnetic field with the critical field.
X Their product must exceed one for a metal to magnetize itself.
Q A Josephson junction is held at 100 µV. What does it radiate?
+ About 48 GHz
- About 483 MHz
- About 4.8 GHz
- Nothing; a junction at constant voltage is silent
X 483.6 MHz per microvolt, so a hundred microvolts give 48 GHz.
Q Which change would most improve the coherence of a defect spin?
+ Removing the magnetic isotopes from the host crystal.
- Cooling the crystal below 1 K.
- Applying a stronger magnetic field.
- Using a larger crystal.
X Below a few kelvin the nuclei, not the phonons, set the limit.
`);

/* Learning path; the format is described in core.js. Answers are checked by self-test.js against the experiments. */
QPath.add('resonance',`
T Magnetic Resonance: NMR, EPR and MRI
L Beginner to intermediate
I From a tiny surplus of spins to molecular structure, distances in proteins and medical images. NMR and EPR share the same ideas, and this path keeps them together.
B Step 1 of the path “Radical Pairs from Zero”, or an idea of what a spin is.
G Explain what a pulse, T₁, T₂ and an echo are.
G Choose between COSY, NOESY and HSQC for a question.
G Know what EPR adds to NMR.
@ stat_partition#two-level-system | A very small surplus
W Up and down spins are almost equally common. Magnetic resonance lives from the small difference, and this explains its weak signals.
D Compare the proton at 9.4 T with the electron at 0.34 T. Then lower the temperature.
Q Why does EPR need far fewer spins than NMR for the same signal?
+ The electron has a much larger magnetic moment than the proton.
- Electrons are always colder than protons.
- Electrons have no relaxation.
- EPR uses visible light.
X The moment is about 660 times larger. This raises the surplus of spins and the frequency at the same field.
N How large is the surplus of protons in the lower level at 9.4 T and 300 K? || s:System := Proton spin at 9.4 T || Difference, lower − upper (%) || 0.0032015 || 3
X It is {a} %: about 32 more spins below than above in every million.
K At 9.4 T the NMR signal comes from about thirty protons in a million. This is why sensitivity is the central problem.
@ nmr_fundamentals#one-pulse | One pulse, one spectrum
W A pulse tips the magnetization, it turns and induces a signal. A Fourier transform makes the spectrum.
D Change the flip angle from 90° to 180° and watch the signal. Then shorten T₂*.
Q What happens after a perfect 180° pulse on equilibrium magnetization?
+ There is no signal, because the magnetization points along −z.
- The signal is twice as large as after 90°.
- The signal has double the frequency.
- The spins are destroyed.
X Only the part across the field gives a signal. A 180° pulse leaves none.
N T₂* is 30 ms. How wide is the line? || T2:T₂* (ms) := 30 || Linewidth (Hz) || 10.61 || 2
X It is {a} Hz, which is 1/(πT₂*). A fast decay means a broad line.
K The decay time and the linewidth are two views of the same thing.
@ nmr_fundamentals#nutation | How long is a pulse?
W Before any experiment, the length of a 90° pulse must be measured. The nutation curve does this.
D Find the first maximum and the first zero of the curve. Then add some inhomogeneity.
Q In a nutation curve, where is the 180° pulse?
+ At the first zero crossing after the first maximum
- At the first maximum
- At the lowest point
- At the end of the curve
X The maximum is 90°, the zero 180° and the minimum 270°.
N The RF amplitude is raised to 50 kHz. How long is the 90° pulse? || w1:Nominal ν₁ (kHz) := 50 || Nominal 90° pulse (µs) || 5 || 2
X It is {a} µs. Twice the amplitude halves the pulse length.
K A pulse is described by its angle: amplitude times duration.
@ nmr_fundamentals#inversion-recovery | T₁: the way back
W After a pulse the spins return to equilibrium. The time T₁ tells how long you must wait, and it also reports on molecular motion.
D Find the delay where the signal is zero. Then change T₁.
Q The signal is zero at a delay of 1 s after a perfect inversion. What is T₁, roughly?
+ 1.44 s
- 0.69 s
- 1.00 s
- 5.00 s
X The zero is at T₁ ln 2, so T₁ = 1 s / 0.693.
N T₁ is 2 s. At which delay does the signal vanish? || T1:T₁ (s) := 2 || Null point (s) || 1.3863 || 2
X It vanishes at {a} s. MRI uses this to make fat or fluid invisible.
K T₁ describes the return along the field. The null point is at 0.69 T₁.
@ nmr_fundamentals#hahn-echo | The echo
W Spins in slightly different fields drift apart, and the signal fades. A second pulse brings them together again.
D Move the refocusing pulse and watch the echo follow. Then change T₂ and the inhomogeneous linewidth separately.
Q What does a Hahn echo refocus?
+ Differences in frequency that stay constant during the experiment
- Every kind of decay, including T₂
- Only the loss by T₁
- The noise of the amplifier
X Random changes of the frequency cannot be undone. They set the decay of the echo, which is the true T₂.
N The delay τ is 100 ms and T₂ is 200 ms. How large is the echo? || tau:Echo delay τ (ms) := 100 || Echo amplitude at 2τ || 0.36788 || 2
X It is {a}, or e⁻¹, because the echo forms at 2τ = T₂.
K An echo separates a static spread (T₂*) from true loss of phase (T₂).
@ nmr_transfer#exchange-lineshape | Molecules that change
W Line shapes tell how fast molecules change between two forms, on the scale of milliseconds.
D Raise the exchange rate from 10 to 100 000 per second and watch two lines become one.
Q A molecule changes very quickly between two forms. What does the spectrum show?
+ One line at the average position, weighted by the populations
- Two sharp lines
- Two lines that drift apart
- No line at all
X When the change is much faster than the frequency difference, the spin sees only the average.
N The two lines are 400 Hz apart. At which exchange rate do they merge? || dw:Shift difference (Hz) := 400 || Coalescence kex for equal populations (s⁻¹) || 1777.2 || 2
X They merge at {a} per second. A higher field moves the lines apart, so faster exchange can be seen.
K “Fast” and “slow” in NMR always mean: compared with the difference in frequency.
@ nmr_2d#cosy | Which protons are neighbours?
W A second dimension shows connections. In COSY a cross peak joins protons that are coupled through bonds.
D Find the cross peaks between A, B and C. Then set one coupling to zero and see which peak disappears.
Q A COSY spectrum has a cross peak between protons A and B. What does it show?
+ A and B are coupled, usually through two or three bonds.
- A and B are close in space, but not necessarily bonded.
- A and B have the same chemical shift.
- A and B exchange places.
X The transfer runs through the J coupling, which needs chemical bonds.
Q A is coupled to B, and B to C, but A is not coupled to C. Which cross peaks does COSY show?
+ A–B and B–C
- A–B, B–C and A–C
- Only A–C
- None
X COSY makes one step. TOCSY passes the magnetization on and would also show A–C.
K COSY follows bonds, one coupling at a time.
@ nmr_2d#noesy | Which protons are close in space?
W To find the shape of a molecule you need distances through space. The nuclear Overhauser effect gives them.
D Lengthen the mixing time and watch the A–C peak grow through B. Then shorten the correlation time.
Q Why can a long mixing time give wrong distances?
+ Magnetization is passed on from proton to proton (spin diffusion).
- The molecule grows during the experiment.
- The protons change into deuterium.
- The magnet loses its field.
X A peak between two distant protons can then come from a third proton between them.
N The distance A–B is 3.0 Å. What is the cross-relaxation rate of the isolated pair? || rab:r(A–B) (Å) := 3 || Isolated-pair σ(AB) (s⁻¹) || -0.78056 || 3
X It is {a} per second. Going from 2.4 to 3.0 Å divides the rate by almost four. The minus sign belongs to a large, slow molecule: its cross-peaks have the same sign as the diagonal.
K The NOE falls with the sixth power of the distance and reaches about 5 Å.
@ nmr_2d#hsqc | One peak for each C–H pair
W Crowded proton spectra open up when each proton is spread out by its carbon or nitrogen. HSQC is the standard fingerprint, also for proteins.
D Set a J value for the delays that does not fit the real coupling and watch the peaks lose height.
Q Why does HSQC start and end on the protons?
+ Protons give a much stronger signal than carbon or nitrogen.
- Carbon cannot absorb radio waves.
- Protons are heavier.
- Carbon has no chemical shift.
X Polarization and detection both profit from the large moment of the proton.
N The real coupling is 200 Hz, but the delays are set for 140 Hz. How large is the transfer? || J:¹J_CH (Hz) := 200 || Transfer sin²(πJ/2J₀) || 0.61126 || 2
X Only {a} is left. Delays must fit the coupling.
K HSQC correlates each proton with its own carbon or nitrogen.
@ epr_cw#radical-hyperfine | Now electrons: the pattern of a radical
W EPR sees only unpaired electrons, so a crowded sample gives a simple spectrum. The nuclei around the electron write their signature into it.
D Load the presets one after the other. Count the lines and explain them from the nuclei.
Q An electron couples equally to three protons. How many lines appear, and with which intensities?
+ Four lines, 1:3:3:1
- Three lines, 1:1:1
- Three lines, 1:2:1
- Eight equal lines
X n equivalent spins ½ give n + 1 lines with binomial intensities. This is the methyl radical.
N How many lines does the benzene anion radical give, with six equal protons? || pre:Preset := Benzene anion || Lines || 7 || 1
X It gives {a} lines. The electron is spread equally over the ring.
K The number of lines tells the nuclei, and the spacing tells how much of the electron is near them.
@ epr_dipolar#deer-4p | A ruler for nanometres
W Two electron spins feel each other over several nanometres. DEER turns this into distances within proteins, beyond the reach of the NOE.
D Change the mean distance and watch the oscillation slow down. Then widen the distribution.
Q The distance between the two spins is doubled. What happens to the dipolar frequency?
+ It becomes eight times lower.
- It becomes two times lower.
- It becomes 64 times lower.
- It becomes four times higher.
X The dipolar coupling falls with the third power of the distance. The NOE goes with the sixth power because it is a relaxation rate.
N The mean distance is 5 nm. What is the dipolar frequency? || r:Mean distance (nm) := 5 || ν_dd (MHz) || 0.41633 || 2
X It is {a} MHz. One period then takes more than two microseconds, so the trace must be long.
K DEER measures about 2 to 8 nm, and it gives a whole distribution of distances.
@ nmr_imaging#spin-echo-mri | From spectrum to image
W A field gradient makes the frequency depend on the place. The same spins then give a picture.
D Try a short TR and TE, then a long TR and TE. Look at which tissues become bright.
Q An image should show differences in T₂. Which settings fit?
+ Long TR and long TE
- Short TR and short TE
- Short TR and long TE
- Any TR, with TE as short as possible
X A long TR removes the influence of T₁. A long TE gives T₂ time to act.
N TR is 2000 ms. How long does the scan with 64 lines take? || TR:TR (ms) := 2000 || Scan time, 64 lines (s) || 128 || 2
X It takes {a} s. Each line needs one TR, which is why fast methods collect many lines per pulse.
K Contrast comes from timing. Position comes from gradients.
= FINAL
Q A protein has two residues that are far apart in the sequence but touch in the fold. Which experiment shows this contact directly?
+ NOESY
- COSY
- HSQC
- Inversion recovery
X Only the NOE works through space without a bond.
Q A free induction decay fades in 5 ms, but the Hahn echo lasts for 100 ms. What is the reason for the short decay?
+ An inhomogeneous field or a spread of frequencies
- A short T₁
- A true T₂ of 5 ms
- A pulse that is too strong
X The echo removes static differences, so the true T₂ must be long.
Q You need the distance between two sites in a protein that are about 4 nm apart. Which method fits?
+ Spin labels and DEER
- NOESY between two protons
- COSY
- A single 90° pulse
X The NOE ends at about 0.5 nm. The larger moment of electrons extends the range to several nanometres.
Q Why does lowering the temperature help both NMR and EPR?
+ It increases the difference between the populations of the levels.
- It increases the magnetic moment of each spin.
- It removes the need for a magnetic field.
- It makes all relaxation times equal.
X The surplus goes roughly with 1/T. The moment of a single spin does not change.
Q A 90° pulse is accidentally twice too long. What do you see in a simple pulse experiment?
+ Almost no signal
- Twice the signal
- The same signal with a double frequency
- An echo
X Twice 90° is 180°, which turns the magnetization to −z.
`);

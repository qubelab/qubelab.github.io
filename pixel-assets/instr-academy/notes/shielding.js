/* Theory, equations and reference keys: grounding, shielding and interference. */
QSeq.notes(String.raw`
#ground-loops
Two instruments earthed in two places enclose a loop, and the voltage it picks up is the rate of change of the flux through it: frequency times field times area, and nothing about cable quality enters. Twisting breaks the loop into many small ones whose signs alternate and cancel; a single earth leaves no loop; isolation leaves no conductor. Only the last scales to a laboratory full of instruments.
= V = -\frac{\text{d}Φ}{\text{d}t} = 2π f B A || Pickup in a loop
= I = \frac{V}{R} || Current it drives
= A_\text{max} = \frac{V_\text{allowed}}{2π f B} || Area you can afford
@ ott2009 morrison2016 faraday1832
? The interference a ground loop puts on a signal, and what each cure is worth.
+ Reduces a notorious problem to one number, the enclosed area.
+ Compares the cures on the same axis.
- Assumes a uniform stray field over the whole loop.
- Treats the cures as fixed factors; real isolation varies with frequency.
#shielding-effectiveness
A shield reflects because its impedance does not match the wave's, and absorbs because a field inside a conductor dies in a skin depth. Reflection dominates for electric fields and plane waves even in thin metal; for a magnetic source close by it nearly vanishes, which leaves absorption and permeability. In any real enclosure the limit is a hole or a cable, not the metal.
= δ = \sqrt{\frac{2}{ω μ σ}} || Skin depth
= A = 8.686\,\frac{t}{δ} || Absorption
= R = 168 - 10\,\text{log}_{10}\frac{μ_r f}{σ_r} || Reflection, plane wave
@ ott2009 schelkunoff1943 morrison2016
? How many decibels a given sheet of metal is worth at a given frequency.
+ Separates reflection from absorption, which behave quite differently.
+ Shows why thin copper fails against a slow magnetic field.
- The Schelkunoff terms assume an infinite flat sheet.
- Multiple internal reflections are only roughly accounted for.
#magnetic-shielding
Below the audio band there is no wave to reflect and little current to induce, so what keeps a slow magnetic field out is permeability: an easier path for the flux than through your sample. One cylinder gives roughly one plus the permeability times the thickness over the diameter; nesting multiplies the factors, which is why shielded rooms are built in layers. A wall can divert only as much flux as its saturation allows, and the rest of a stronger field goes through. Mu-metal must be annealed and degaussed.
= S ≈ 1+\frac{μ_r t}{D} || One cylindrical shell
= S_\text{total} ≈ S_1 S_2 (1-D_1^2/D_2^2) || Two nested shells; each further one adds its own factor
= B_\text{wall} ≈ \frac{B_0 D}{t} || Flux density in the metal, where the wall carries most
@ ott2009 morrison2016 schelkunoff1943
? The attenuation of a slow or static magnetic field inside a shield.
+ Shows that nesting multiplies where thickness only adds.
+ Puts a number on when the material saturates and stops working.
- A cylinder transverse to the field is the easy geometry; ends are worse.
- Catalogue permeability assumes annealing that handling undoes.
#mains-hum
Mains interference is a comb, not a line: the fundamental comes from magnetic and capacitive pickup, the harmonics from the distorted current the building actually draws. Which harmonic is largest says which route it took. Averaging does not remove it when the mains frequency is a whole multiple of the repetition rate, because then it adds up shot after shot like the signal. A repetition rate that breaks this lock lets it average away.
= V_k ∝ k\,ω_0\,B\,A || Magnetic, harmonic by harmonic
= I_k = k ω_0 C V || Capacitive
= \frac{V_N}{V} = |\frac{\text{sin}(π N f/r)}{N\,\text{sin}(π f/r)}| || Left after N sweeps at repetition rate r
@ ott2009 morrison2016 horowitz2015
? How much hum reaches the signal, from which route, and what removes it.
+ Uses the harmonic pattern as a diagnostic rather than a nuisance.
+ Shows when averaging helps against hum and when it does not.
- The split between routes is a model, not a measurement.
- Notch filters are treated as ideal apart from their width.
#common-mode-rejection
A differential input ignores what the two wires share, as far as the two paths match. Rejection falls with frequency because the matching does, and an imbalance in the source impedances converts common mode into difference before the amplifier sees it. When conversion dominates, a better amplifier buys nothing: the source has to be balanced.
= \text{CMRR} = 20\,\text{log}_{10}\frac{A_d}{A_c} || Rejection
= V_\text{diff} = V_\text{cm}\,\frac{ΔZ}{Z_c} || Conversion by imbalance
= V_\text{out} = V_\text{cm}\,10^{-\text{CMRR}/20} || What leaks through
@ ott2009 horowitz2015 morrison2016
? How much of a large common-mode voltage appears as signal.
+ Separates the amplifier's limit from the source's imbalance.
+ Gives the rejection a measurement actually needs.
- Rejection is modelled as one corner and one slope.
- Assumes the imbalance is resistive and frequency-independent.
#screen-and-pigtail
A screen does not block the interfering current, it carries it; the transfer impedance says how much of that current becomes a voltage on the inner conductor. Braid gets worse with frequency as the weave leaks flux, solid copper only better. A few centimetres of pigtail at the connector adds an inductance that can beat the whole cable, which is why a full circumferential clamp is the cheapest improvement available.
= V = Z_T\,l\,I_\text{screen} || Transfer impedance
= L_\text{pigtail} ≈ 1\ \text{nH/mm} || Rule of thumb
= V_\text{pigtail} = ω L I || What it adds
@ ott2009 morrison2016 schelkunoff1943
? How much interference a screened cable lets through, and where it enters.
+ Explains why a good cable performs badly in practice.
+ Quantifies the pigtail, which data sheets never mention.
- Transfer impedance is modelled with one slope per construction.
- Says nothing about connector quality, which varies enormously.
#cable-crosstalk
Two cables sharing a path share a capacitance and a mutual inductance. The capacitive term drives a current, so it grows with the victim's impedance; the inductive term drives a voltage, so it does not. The two add at the near end and subtract at the far end, which is why one end of a run can be quiet and the other loud. A ground plane close beneath both beats separation every time.
= V_c = ω C_m Z_\text{victim} V_\text{agg} || Capacitive
= V_l = ω L_m I_\text{agg} || Inductive
= \frac{C_m}{C} = \frac{1}{1+(d/h)^2} || Geometry
@ johnson1993 ott2009 morrison2016
? How much of one cable's signal appears on its neighbour.
+ Says which coupling dominates, and therefore which cure works.
+ Explains the asymmetry between the two ends.
- The geometric rule is an approximation for a pair over a plane.
- Linear coupling only; it cannot exceed the aggressor in reality.
#power-line-filtering
Most interference walks in on a wire rather than arriving through the air. A power-line filter is a deliberate mismatch: a choke whose impedance is large compared with capacitors to earth that are small. Every filter has a frequency above which its choke is a capacitor and it stops working, and the capacitors to earth are limited by leakage current, which is a safety rule rather than an electrical one.
= A = 20\,\text{log}_{10}|\frac{1+(R+iX)(1/R+iωC)}{2}| || Loss between two resistances R = 25 Ω, choke X, capacitors C
= f_\text{res} = \frac{1}{2π\sqrt{L C_p}} || Where the choke ends
= I_\text{leak} = 2π f C_y V || Leakage to earth
@ ott2009 morrison2016 horowitz2015
? How much conducted interference a mains filter removes, and up to what frequency.
+ Shows the self-resonance that makes a filter stop working.
+ Includes the safety limit that bounds the design.
- Source and load are taken as 25 Ω, the usual test; a real supply and a real mains differ.
- A single-stage model stands in for a real multi-stage filter.
#finding-the-source
Interference is found rather than calculated. A small loop responds to the rate of change of flux, so its output rises with frequency and area, and the way the reading falls with distance is the real tool: a near-field source falls as the cube of the distance, so halving the distance raises it eighteen decibels and you can walk to it. A distant transmitter falls as the first power, which proves it is not in the room.
= V = 2π f μ_0 H A || Loop probe
= H ∝ \frac{1}{r^3} || Near field of a loop
= H ∝ \frac{1}{r} || Far field
@ ott2009 morrison2016 keysight2021
? Where an interfering signal is coming from, and what kind of source it is.
+ A method rather than a formula: the distance law locates the source.
+ Pairs each suspect with the signature it leaves on a spectrum.
- Probe calibration is approximate, so levels are indicative.
- Reflections in a room can defeat the distance law entirely.
#cage-and-apertures
A screened room is a conductor with openings, and every seam or window is a slot antenna that radiates best when it is half a wavelength long. The shielding of the enclosure is its worst hole, not its metal. A round hole behaves as a waveguide below cutoff, giving about thirty-two decibels per diameter of depth, which is why ventilation uses honeycomb — and why one unfiltered cable undoes the lot.
= \text{SE} ≈ 20\,\text{log}_{10}\frac{λ}{2L} || A slot
= \text{SE} ≈ 32\,\frac{t}{d} || A hole as a waveguide
= \text{SE}_n = \text{SE}-10\,\text{log}_{10}n || Many slots
@ ott2009 schelkunoff1943 morrison2016
? The shielding a real enclosure achieves, as opposed to its material.
+ Points at the hole that matters instead of the metal that does not.
+ Explains honeycomb vents and filtered feedthroughs in one line.
- Slot radiation is modelled by its length alone.
- Resonances of the cavity itself are not included.
#instrument-noise-budget
Every interference path ends as a voltage at the detector, so the only honest comparison adds them in the same units. Random terms fall as the square root of the number of shots; coherent interference does not fall at all, and once it dominates, more averaging is wasted time. Bandwidth is the cheapest decibel of all: halving it buys as much as twice the averaging.
= v_n = \sqrt{\sum_k v_k^2} || Adding random terms
= v_n(N) = \frac{v_n}{\sqrt{N}} || Averaging
= v_n = e_n\sqrt{Δf} || Density to a voltage
@ ott2009 horowitz2015 schweiger2001
? Which noise source limits a measurement, and what would improve it.
+ Puts every path in the same units so they can be ranked.
+ Shows exactly when averaging stops helping.
- Assumes the random terms are independent.
- A single bandwidth stands in for the real detection filter.
`);

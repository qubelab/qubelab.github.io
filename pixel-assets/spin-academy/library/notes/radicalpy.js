/* Theory, equations and references of the five RadicalPy experiments, with what each one measures. */
QSeq.notes(String.raw`
#radicalpy_levels
A radical pair is two electron spins, far enough apart to be nearly free but close enough to remember that they were made together, plus the magnetic nuclei of the two radicals. Its levels are those of the singlet and the three triplet states, shifted by the Zeeman interaction of each electron, by the hyperfine coupling to the nuclei, and by the exchange and dipolar couplings between the two electrons. At zero field all four electronic states lie within a hyperfine coupling of one another and mix freely; as the field grows T₊ and T₋ are pushed away and only S and T₀ are left close enough to mix. Exchange and the dipolar coupling push the triplets away from the singlet whatever the field, which is why a pair held at a fixed distance can be blind to a weak field.
= H/h = γ \mathbf{B}·(\mathbf{S}_A + \mathbf{S}_B) + \mathbf{S}_A·\mathbf{A}·\mathbf{I} - J(2\mathbf{S}_A·\mathbf{S}_B + \frac{1}{2}) + \frac{2}{3}D(3S_{Az}S_{Bz} - \mathbf{S}_A·\mathbf{S}_B) || The radical-pair spin Hamiltonian
= γ/2π = 28.025 \text{ MHz mT}^{-1} || Electron gyromagnetic ratio used for both radicals
= |S⟩ = \frac{1}{\sqrt{2}}(|αβ⟩ - |βα⟩) || The singlet state the pair is usually born in
@ steiner1989 timmel1998 efimova2008
? Energies of the radical-pair spin states against magnetic field.
+ Shows level crossings and the size of each coupling at a glance.
- No dynamics, so yields cannot be read from it.
#radicalpy_time
The pair is born in one spin state, usually the singlet, and that state is not an eigenstate of its own Hamiltonian. It therefore oscillates: the hyperfine field of a nucleus turns singlet into triplet and back at a frequency set by the coupling, while the applied field sets how many of the three triplet states are still close enough to take part. At the same time the pair is disappearing, because the singlet and the triplet react at their own rates, so what a measurement sees is the spin motion read out against a falling survival. The conditional populations describe the pairs that are still there; multiplying by the survival gives what a time-resolved experiment actually records.
= ρ(t) = e^{-iHt/ħ} ρ(0) e^{iHt/ħ} || Coherent motion of the surviving pairs
= P_S(t) = \text{Tr}[\hat{P}_S ρ(t)] || Singlet probability of the surviving pairs
= \frac{dρ}{dt} = -\frac{i}{ħ}[H, ρ] - \frac{k}{2}\{\hat{P}_S + \hat{P}_T, ρ\} || Haberkorn loss with one common rate
@ haberkorn1976 timmel1998 steiner1989
? Populations of S, T₊, T₀ and T₋ against time at one field.
+ Shows how fast the spin state mixes, before and after decay.
- One proton and equal reaction rates.
- Real pairs have many nuclei.
#radicalpy_mary
A MARY curve is what the laboratory measures: the yield of a product against the strength of an applied magnetic field. Its shape follows from the competition between mixing and reaction. A field much weaker than the hyperfine coupling changes little; a field much stronger removes T₊ and T₋ from the mixing and holds the yield at its high-field value; the change happens around B ≈ a, so the width of the curve measures the hyperfine coupling rather than the rate of reaction. Below that there is often a low-field effect in the opposite direction, because a weak field lifts the degeneracy of the zero-field levels and opens mixing pathways that were closed. With one spin-½ nucleus and slow recombination the singlet yield is exactly 5/8 at zero field and 1/2 at high field.
= Φ_S = \sum_{m,n} \text{Re}[(\hat{P}_S)_{mn} ρ_{nm}] \frac{k^2}{k^2 + ω_{mn}^2} || Exact yield of a pair with one common rate
= ω_{mn} = 2π(E_m - E_n)/h || Frequency of each coherence
= B_{1/2} ≈ \frac{2(a_A^2 + a_B^2)}{a_A + a_B} || Half-saturation field from the hyperfine couplings
@ timmel1998 weller1983 steiner1989 brocklehurst1996
? Change of reaction yield against magnetic field (a MARY curve).
+ Close to a real laboratory measurement.
+ Its width reflects the hyperfine coupling.
- Relaxation is ignored.
- Different parameters can give similar curves.
#radicalpy_anisotropy
A chemical compass needs more than a field effect: it needs one that depends on direction. An isotropic hyperfine coupling cannot provide it, because nothing in the pair then defines an axis. An anisotropic coupling can: when the field lies along the unique axis of the tensor it mixes the states differently than when it lies across it, so the product yield depends on the angle between the molecule and the field. The signal available to an animal is the difference between the best and the worst direction, and it is small — a few per cent at most — which is why ordered receptors, long spin coherence and many repeats are all thought to be needed.
= \mathbf{A} = \text{diag}(A_⊥, A_⊥, A_∥) || Axial hyperfine tensor in its own frame
= \mathbf{B} = B(sin θ cos φ, sin θ sin φ, cos θ) || Direction of the field over the sphere
= Δ_{aniso} = max_{θ,φ} Φ - min_{θ,φ} Φ || The whole signal a compass has to work with
@ ritz2000 hore2016 maeda2008 rodgers2009
? Reaction yield against the direction of the magnetic field.
+ Shows the principle of a chemical compass.
- One nucleus with a demonstration tensor.
- Other nuclei and motion reduce the effect.
#radicalpy_relaxation
Molecules tumble, bonds vibrate and neighbouring spins come and go, and all of this appears to the pair as magnetic fields that fluctuate in time. Such fields destroy the coherence the field effect depends on, and they do it in ways that differ from one mechanism to the next: random local fields on each radical move population between all four states, while a modulated exchange or dipolar coupling dephases singlet against triplet without moving population at all. Which one dominates decides whether relaxation simply erases the magnetic field effect or, in some regimes, enhances it. The rates used here are phenomenological: the real mechanism has to come from experiment.
= \frac{dρ}{dt} = -\frac{i}{ħ}[H, ρ] + \sum_i γ_i (L_i ρ L_i^† - \frac{1}{2}\{L_i^† L_i, ρ\}) || Lindblad form of the relaxation
= L = S_{Ax}, S_{Ay}, S_{Az}, S_{Bx}, S_{By}, S_{Bz} || Random local fields on both radicals
= L = \hat{P}_S - \hat{P}_T || Singlet–triplet dephasing
@ kattnig2016 efimova2008 steiner1989 haberkorn1976
? Spin populations against time for several relaxation models.
+ Direct comparison of what each model does to the same pair.
- Phenomenological rates.
- The real mechanism must come from experiment.
`);

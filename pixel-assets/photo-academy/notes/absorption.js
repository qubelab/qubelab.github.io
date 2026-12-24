/* Theory, equations and reference keys: light absorption and excited states. */
QSeq.notes(String.raw`
#light-units
Light is absorbed in whole photons. The energy of one mole of photons, one einstein, can be compared directly with bond energies: 400 nm corresponds to 299 kJ/mol. The first law of photochemistry says that only absorbed light can act; the second law says that one photon excites one molecule.
= E = hν = \frac{hc}{λ} || Energy of one photon
= \dot n = \frac{Pλ}{hcN_A} || Moles of photons per second in a beam of power P
= λ_{max} = \frac{N_A hc}{D_0} || Longest wavelength with enough energy for a bond of energy D₀
@ braslavsky montalti
? The energy and the number of the photons in a light beam.
+ Shows at once whether a reaction is possible at a wavelength.
+ Puts lamps and lasers on one scale.
- Enough energy does not mean that the bond breaks.
- Says nothing about the quantum yield.
#beer-lambert
Each thin layer absorbs the same fraction of the light that reaches it, so the intensity falls exponentially. Stray light that never passed the sample adds a constant to the detector signal and sets a ceiling for the absorbance.
= A = -log_{10}\frac{I}{I_0} = εcl || Beer–Lambert law
= A_{obs} = -log_{10}\frac{10^{-A}+s}{1+s} || Measured absorbance with a stray light fraction s
@ beer swinehart
? The absorbance of a solution, which gives its concentration.
+ Fast, cheap and needs no calibration once ε is known.
+ Linear over a wide range.
- Fails at high absorbance because of stray light.
- Aggregation and scattering also bend the line.
#oscillator-strength
The integrated absorption band is a property of the molecule and measures the transition dipole moment. The oscillator strength compares it with a classical electron; allowed bands have f near 1. The same dipole sets the rate of spontaneous emission.
= f = \frac{4.32×10^{-9}}{n}\int ε(\bar ν)d\bar ν || Oscillator strength, ε in M⁻¹ cm⁻¹ and wavenumber in cm⁻¹
= |μ|^2 = \frac{9.186×10^{-3}}{n}\int \frac{ε}{\bar ν}d\bar ν || Squared transition dipole in D²
= τ_r ≈ \frac{1.5}{f\bar ν^2} || Estimate of the radiative lifetime in seconds
@ hilborn strickler
? The area of an absorption band, which gives the strength of the transition.
+ Needs only a normal spectrum.
+ Links absorption with emission.
- Overlapping bands must be separated.
- Needs the exact concentration.
#particle-in-box
Kuhn treated the π electrons of a cyanine as free particles between two walls. Each level holds two electrons, and the longest-wavelength band lifts one electron from the highest filled level n = N/2 to the next one. The energy falls roughly as one over the chain length.
= E_n = \frac{n^2h^2}{8m_eL^2} || Levels of a box of length L
= ΔE = \frac{h^2(N+1)}{8m_eL^2} || First transition with N electrons
= μ = \frac{8eL}{π^2}\frac{h(h+1)}{(2h+1)^2} || Transition dipole between levels h and h + 1
@ kuhn
? The absorption wavelength of a dye against the length of its chain.
+ A hand calculation predicts the colour.
+ Works well for symmetric cyanines.
- One length parameter must be fitted.
- Fails for chains with alternating bonds.
#huckel-polyene
In Hückel theory every π atom has the energy α, and neighbours are joined by the integral β. The orbital energies of chains and rings follow from the connection matrix. Rings with 4n + 2 electrons close a shell and are especially stable.
= H_{ii} = α, \quad H_{i,i±1} = β || Hückel matrix
= E_j = α+2β cos\frac{jπ}{N+1} || Chain of N equal atoms
= E_j = α+2β cos\frac{2πj}{N} || Ring of N equal atoms
@ huckel hudson
? Orbital energies, the gap and the delocalization energy of π systems.
+ Only the connections between atoms are needed.
+ Explains aromaticity.
- Leaves out electron repulsion.
- Gives the wrong order of excited states in long polyenes.
#franck-condon
An electronic transition is so fast that the nuclei keep their positions. If the minimum of the excited state is displaced, several vibrational levels are reached. For a displaced oscillator the strengths follow a Poisson distribution with mean S, and emission is the mirror image of absorption.
= I_{0→n} = e^{-S}\frac{S^n}{n!} || Line strengths at low temperature
= S = \frac{1}{2}Δ^2, \quad λ = Sħ ω || Huang–Rhys factor and reorganization energy
= E_{abs}-E_{em} = 2Sħ ω || Distance of the band centres
@ franck condon huang
? The vibrational progression in absorption and emission.
+ Gives the change of shape in the excited state.
+ One number S describes the band.
- Several vibrations overlap in real molecules.
- Mirror symmetry breaks if the vibrations differ.
#displaced-wells
The strength of each line is the squared overlap of the vibrational wavefunctions in both states. The overlap is computed here on a grid for two harmonic wells with different minima and frequencies. All strengths together add up to one.
= F_{0n} = |\int χ_n'(x)χ_0(x)dx|^2 || Franck–Condon factor
= \sum_n F_{0n} = 1 || Sum rule
= S = \frac{mωd^2}{2ħ} || Huang–Rhys factor for a shift d
@ condon franck
? The overlap of vibrational wavefunctions for a shifted well.
+ Shows why vertical transitions are strongest.
+ Includes a change of the frequency.
- One coordinate only.
- Wells are harmonic, so no dissociation occurs.
#solvatochromism
Solvent molecules turn towards the dipole of the solute. After excitation they turn again towards the new dipole, which lowers the energy of the emission. The shift is proportional to the orientation polarizability of the solvent, and the slope gives the change of the dipole moment.
= \bar ν_a-\bar ν_f = \frac{2(μ_e-μ_g)^2}{4πε_0h c a^3}Δf+C || Lippert–Mataga equation
= Δf = \frac{ε-1}{2ε+1}-\frac{n^2-1}{2n^2+1} || Orientation polarizability
@ lippert mataga reichardt
? The Stokes shift in solvents of different polarity.
+ Gives the dipole moment of a state that lives for nanoseconds.
+ Needs only standard spectrometers.
- The cavity radius is a guess.
- Hydrogen bonds do not follow the equation.
#exciton-coupling
The transition dipoles of neighbouring dyes couple, and the excitation spreads over the stack. Only the state in which all dipoles swing together absorbs. It lies at the top of the band for side-by-side stacks (H-aggregates) and at the bottom for head-to-tail stacks (J-aggregates).
= J = \frac{μ^2}{4πε_0ε_r r^3}(1-3cos^2θ) || Coupling of parallel dipoles
= E_{bright} ≈ E_0+2J || Bright state of a long stack, neighbours only
= F_k = (\sum_i c_{ki})^2 || Strength of exciton state k
@ kasha65 spano
? The shift and the shape of the absorption band of an aggregate.
+ Tells how the molecules are packed.
+ Predicts strong or weak emission.
- Vibrations are left out here.
- Point dipoles fail at short distances.
#acid-base-spectra
The spectrum of a mixture of an acid and its base is a weighted sum of two spectra. Where both absorb equally, the absorbance does not depend on the pH: this is the isosbestic point. Its loss shows that a third species is present.
= pH = pK_a+log_{10}\frac{[A^-]}{[HA]} || Henderson–Hasselbalch equation
= A(λ) = l([HA]ε_{HA}+[A^-]ε_{A^-}) || Absorbance of the mixture
= ε_{HA}(λ_{iso}) = ε_{A^-}(λ_{iso}) || Isosbestic point
@ reichardt braslavsky
? Absorption spectra at several pH values, which give the pKₐ.
+ A clear test for a two-species equilibrium.
+ The ratio of two bands does not depend on the concentration.
- Salt and solvent shift the pKₐ.
- An isosbestic point alone does not prove the mechanism.
#mixture-analysis
Absorbances add up, so a spectrum of n points is a linear system for the few unknown concentrations. Least squares uses all wavelengths at once. The error grows quickly when the component spectra become alike.
= \vec A = \mathbf Ec+\vec e || Linear model of the spectrum
= \hat c = (\mathbf E^T\mathbf E)^{-1}\mathbf E^T\vec A || Least-squares solution
= σ_k^2 = σ^2[(\mathbf E^T\mathbf E)^{-1}]_{kk} || Expected error of component k
@ swinehart wurth
? The concentrations of several dyes from one spectrum.
+ No separation is needed.
+ Uses the information of every wavelength.
- All components must be known.
- Similar spectra give large errors.
#two-photon
Two photons are absorbed at the same time, so the rate depends on the square of the intensity. With a focused beam the excitation stays in the focal plane. Short pulses raise the peak intensity while the mean power stays low.
= n_a ≈ \frac{δP^2}{τ_pf^2}(\frac{NA^2}{2ħ cλ})^2 || Pairs of photons absorbed per molecule and pulse
= 1\text{ GM} = 10^{-50}\text{ cm}^4\text{ s} || Unit of the two-photon cross-section δ
@ goeppert denk xuwebb
? Fluorescence or reaction that is caused by two photons at once.
+ Excites only a tiny volume in the focus.
+ Infrared light goes deep into tissue.
- Needs an expensive pulsed laser.
- Too much power destroys the sample.
#absorption-saturation
In steady light the ground state is emptied at the rate σI/hν and filled again with the lifetime of the excited state. Molecules that go to the triplet state stay away for much longer, which lowers the saturation intensity.
= I_s = \frac{hν}{στ} || Saturation intensity of a two-level system
= S_1 = \frac{x}{1+x(1+Φ_Tτ_T/τ)}, \quad x = \frac{I}{I_s} || Excited fraction with a triplet state
@ hilborn widengren
? Transmission or emission of a dye against the light intensity.
+ Gives the cross-section without the concentration.
+ Shows the role of the triplet state.
- Strong light also bleaches the dye.
- The beam profile must be known.
#hole-burning
In a glass each molecule has a slightly different frequency, and the broad band is the sum of many sharp lines. A narrow laser converts only the resonant molecules. The hole that remains is twice as wide as one line, because burning and reading both have the line shape.
= Γ_h = \frac{1}{πcT_2}, \quad \frac{1}{T_2} = \frac{1}{2T_1}+\frac{1}{T_2^*} || Homogeneous width in cm⁻¹
= Γ_{hole} ≈ 2Γ_h || Width for weak burning
@ volker
? The width of a narrow dip that a laser burns into a broad band.
+ Reveals the line of single molecules in a disordered sample.
+ Gives very long dephasing times.
- Works only at low temperature.
- The dye must change permanently or for a long time.
`);

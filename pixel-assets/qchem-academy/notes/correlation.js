/* Theory, equations and reference keys: electron correlation and density functionals. */
QSeq.notes(String.raw`
#dissociation-correlation
Two kinds of correlation are at work in a bond. Near equilibrium the electrons avoid each other at short distance, and perturbation theory recovers most of the energy. When the bond is stretched, two configurations become equally important, and any theory that starts from one of them fails. Full configuration interaction treats both cases exactly within the basis set.
= Ψ_{\text{FCI}} = \sum_Ic_IΦ_I || Sum over all configurations
= E^{(2)} = \sum_{i j a b}\frac{(ia|jb)[2(ia|jb)-(ib|ja)]}{ε_i+ε_j-ε_a-ε_b} || Second-order energy
= n_k = 2c_k^2 || Occupation of natural orbitals for two electrons
@ mollerplesset lowdinshull kolos szalay
? The energy of H₂ with four methods along the whole curve.
+ Full CI is a strict test for all other methods.
+ Natural orbitals show when one configuration is not enough.
- The effort of full CI grows exponentially.
- Second-order theory diverges when the orbital gap closes.
#angular-correlation
Where two electrons meet, the repulsion is infinite and the wavefunction must have a kink. Products of orbitals are smooth there. Functions of higher and higher angular momentum approach the kink only slowly: the error falls with the third power of the highest angular momentum. Methods with explicit electron distance avoid this.
= (\frac{∂Ψ}{∂r_{12}})_{r_{12}=0} = \frac{1}{2}Ψ(r_{12}=0) || Cusp condition of Kato
= ΔE_l≈-\frac{0.0742}{(l+\frac{1}{2})^4} || Gain from each angular momentum in helium
= E_∞ = \frac{X^3E_X-(X-1)^3E_{X-1}}{X^3-(X-1)^3} || Extrapolation to the limit
@ kato hylleraas carroll kutzelnigg helgaker
? The energy of helium for growing angular momentum of the functions.
+ The regular error allows a reliable extrapolation.
+ Explains why accurate calculations are expensive.
- The law holds only for well-balanced basis sets.
- Extrapolation cannot repair a poor description of outer electrons.
#perturbation-series
Møller and Plesset treated the difference between the true repulsion and the mean field as a small disturbance. The second order gives most of the correlation energy at low cost. Higher orders were long expected to converge to the exact result. Exact calculations showed that the series can turn slow or diverge, for example when a bond is stretched.
= H = \sum_iF(i)+λV || Division of the Hamiltonian
= E^{(n+1)} = ⟨Φ_0|V|Ψ^{(n)}⟩ || Energy of the next order
= Ψ^{(n)} = \sum_{I≠0}\frac{⟨Φ_I|V|Ψ^{(n-1)}⟩-\sum_{k=1}^nE^{(k)}⟨Φ_I|Ψ^{(n-k)}⟩}{E_0-E_I}Φ_I || Recursion for the wavefunction
@ mollerplesset olsen christiansen
? The energy after each order of the series.
+ Second order is cheap and works for most stable molecules.
+ Correct energy for separated molecules at every order.
- No guarantee of convergence.
- Fails for small orbital gaps and radicals with spin contamination.
#size-consistency
Two molecules far apart must have the sum of their energies. Configuration interaction with double excitations violates this rule, because two simultaneous doubles are a quadruple excitation, which is left out. The correlation energy then grows only with the square root of the size. Coupled cluster theory uses an exponential, which contains these products automatically.
= Ψ_{\text{CC}} = e^{T}Φ_0 = (1+T+\frac{1}{2}T^2+…)Φ_0 || Coupled cluster wavefunction
= E_{\text{CID}}(n) = Δ-\sqrt{Δ^2+nK^2} || Correlation energy of n separate pairs with doubles only
= ΔE_Q = (1-c_0^2)E_{\text{CID}} || Correction of Davidson
@ cizek poplesize davidson bartlett
? The correlation energy per molecule for a growing number of distant molecules.
+ A sharp test that every method should pass.
+ Explains the success of coupled cluster theory.
- Coupled cluster energies are not strict upper bounds.
- Passing the test does not make a method accurate.
#quantum-monte-carlo
The mean of the local energy over random points gives the energy of a trial function, even if it contains the electron distance. In diffusion Monte Carlo the Schrödinger equation in imaginary time becomes a diffusion with birth and death of walkers. The ground state survives. For two electrons with opposite spin there is no sign problem, so the result is exact apart from noise.
= E_L = \frac{HΨ_T}{Ψ_T} || Local energy, constant for an exact function
= Ψ_T = e^{-ζ(r_1+r_2)}exp\frac{r_{12}}{2(1+br_{12})} || Trial function with the electron distance
= w = exp[-τ(\frac{E_L+E_L'}{2}-E_T)] || Branching weight of a walker
@ mcmillan reynolds ceperley foulkes
? The ground state energy of helium and its statistical error.
+ Treats electron correlation directly.
+ The effort grows slowly with the number of electrons.
- The error falls only with the square root of the time.
- With many electrons, the sign of the wavefunction needs a fixed-node approximation.
#electron-gas
In a uniform gas of electrons with a positive background, all energies depend only on the density. Kinetic energy dominates in a dense gas, exchange and correlation in a thin one. Quantum Monte Carlo gave the correlation energy with high accuracy. The local density approximation uses these numbers at every point of an atom or molecule.
= \frac{4π}{3}(r_sa_0)^3 = \frac{1}{n} || Definition of the density parameter
= \frac{E}{N} = \frac{1.105}{r_s^2}-\frac{0.458}{r_s}+ε_c(r_s) || Energy per electron in hartree
= E_x = -\frac{3}{4}(\frac{3}{π})^{1/3}\int n^{4/3}dτ || Exchange energy in the local approximation
@ ceperleyalder perdewwang wigner dirac30
? Kinetic, exchange and correlation energy as a function of density.
+ Exactly known reference for all density functionals.
+ Explains the size and binding of simple metals.
- Real atoms are far from uniform.
- At very low density the electrons freeze into a crystal.
#kohn-sham-atom
Hohenberg and Kohn proved that the density alone determines the ground state. Kohn and Sham introduced independent electrons that have the true density. All unknown effects go into the exchange–correlation potential. Even the local approximation gives total energies within one percent and good ionization energies as differences of two calculations.
= [-\frac{1}{2}∇^2-\frac{Z}{r}+v_H+v_{xc}]φ_i = ε_iφ_i || Kohn–Sham equations
= n(r) = \sum_i|φ_i|^2 || Density
= E_{xc}^{\text{LSD}} = \int n ε_{xc}(n_↑,n_↓)dτ || Local spin density approximation
@ hohenberg kohnsham perdewwang kotochigova
? Total energy, ionization energy and shells of an atom.
+ Same effort as Hartree–Fock, but with correlation.
+ The workhorse for solids and large molecules.
- The exact functional is unknown, and errors are hard to predict.
- Orbital energies are too small compared with ionization energies.
#fractional-electrons
The exact energy as a function of the electron number consists of straight lines with a kink at each whole number. Local functionals give a curve that bends downwards. They therefore prefer to share a charge between distant fragments, underestimate band gaps and barriers, and make orbital energies too high. Hydrogen shows the origin: its electron repels itself.
= E(N-δ) = (1-δ)E(N)+δE(N-1) || Exact straight line
= \frac{∂E}{∂n_i} = ε_i || Theorem of Janak
= E_H[n_1]+E_{xc}[n_1] = 0 || Exact condition for one electron
@ perdew82 janak perdewzunger cohen
? The energy of an atom with a fractional number of electrons.
+ Explains many failures of common functionals with one picture.
+ Guides the design of better functionals.
- Fractional numbers are only averages of open systems.
- Correcting the error often makes normal bonds worse.
#dispersion-force
London explained the attraction of noble gas atoms with quantum fluctuations. A momentary dipole on one atom induces a dipole on the other, and both move in step. Two coupled oscillators can be solved exactly: coupling lowers their zero-point energy. The energy falls with the sixth power of the distance.
= E = -\frac{C_6}{R^6} || Attraction at large distance
= C_6 = \frac{3}{4}ħωα^2 || Two equal oscillators
= C_6≈\frac{3}{2}\frac{I_AI_B}{I_A+I_B}α_Aα_B || Estimate of London
@ london tang tkatchenko grimme
? The attraction between two noble gas atoms.
+ One measured polarizability is enough for a good estimate.
+ Important for liquids, proteins and layered crystals.
- Fails at short distance, where the clouds overlap.
- In large systems the energies are not a simple sum over pairs.
`);

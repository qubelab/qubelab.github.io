/* Theory, equations and reference keys: molecules and materials. */
QSeq.notes(String.raw`
#structure-and-boiling-point
The Wiener index is the sum of the distances between all pairs of carbon atoms along the bonds. It was introduced in 1947 to explain the boiling points of exactly these alkanes. The number of carbons gives the rough rise; the index and the number of branched atoms explain the differences between isomers, because a compact molecule has less surface and boils lower.
= W = \frac12\sum_{i,j} d_{ij} || Wiener index
= T_b ≈ a\,n + b\,\frac{W}{n^2} + c\,n_{\text{branch}} + d || Fit used here
= χ = \sum_{(i,j)∈ E}\frac{1}{\sqrt{δ_iδ_j}} || Connectivity index of Randić
@ wiener1947 randic1975 todeschini2009
? The boiling point at one atmosphere, predicted from the carbon skeleton alone.
+ Needs no three-dimensional structure and no quantum calculation.
+ The numbers can be computed by hand for small molecules.
- Topological indices ignore conformation and all interactions in the liquid.
- It works within one family of compounds and rarely beyond it.
#molecular-fingerprints
Every small piece of a molecule around each atom is hashed into a bit. The Tanimoto similarity is the number of shared pieces divided by the number of pieces of both. Chemists often call a pair similar above about 0.85 and then expect similar behaviour, a rule of thumb with many exceptions. A short fingerprint lets different pieces share a bit and makes molecules look more similar than they are.
= S(A,B) = \frac{|A∩ B|}{|A∪ B|} || Tanimoto similarity
= h_{r+1}(i) = \text{hash}(h_r(i),\{h_r(j)\}_{j∈ N(i)}) || Growing circles around an atom
@ morgan1965 rogers2010 maggiora2014 bajusz2015
? How many substructures two molecules share, as a number between zero and one.
+ Very fast, and it works for millions of molecules.
+ Needs only the connection table, no geometry.
- Hashing causes collisions that inflate similarity.
- Similar fingerprints do not guarantee similar activity.
#coulomb-matrix
A molecule is written as a matrix of nuclear charges and distances. Turning the molecule changes nothing, but renumbering the atoms shuffles rows and columns. Sorting the rows by their size repairs this except when two rows are nearly equal, and the eigenvalues ignore the order entirely, at the price of losing information.
= C_{ii} = \frac{1}{2}Z_i^{2.4}, \quad C_{ij} = \frac{Z_iZ_j}{|R_i-R_j|} \quad (i≠j) || Coulomb matrix
= \text{eig}(C) \text{ is invariant under any permutation} || Order-free version
@ rupp2012 hansen2013 vonlilienfeld2015
? The energy of a molecule predicted from its charges and geometry alone.
+ Simple, exact under rotation, and it needs nothing but the structure.
+ It showed that quantum energies can be learned at all.
- Sorting is a fragile way to deal with the order of the atoms.
- It does not transfer to systems with different numbers of atoms.
#local-environments
Each atom is described by smooth sums over its neighbours, cut off softly at a chosen radius, so that nothing jumps when a neighbour leaves. The functions do not change when atoms are renumbered or the system is turned. The energy is the sum over atoms, so a model trained on small boxes can be used on larger ones.
= G_i = \sum_{j≠ i} e^{-(r_{ij}-r_s)^2/2η^2}\,f_c(r_{ij}) || Radial symmetry function
= f_c(r) = \frac12(1+cos\frac{π r}{r_c}),\;r<r_c || Cut-off function
= E = \sum_i E_i(G_i) || Energy as a sum over atoms
@ behler2007 behler2011 bartok2013 musil2021
? The total energy of a structure, predicted from the surroundings of each atom.
+ The same model works for any number of atoms.
+ All required invariances are built in.
- The functions and the cut-off have to be chosen.
- Long-range electrostatics are not covered by a short cut-off.
#learned-forces
A structure gives one energy but as many force components as it has coordinates, so training on forces gives far more information for the same calculation. The force must be the exact slope of the energy, otherwise energy is not conserved in a simulation; here the kernel itself is differentiated, which guarantees it.
= F_α = -\frac{∂ E}{∂ R_α} || Force as a slope
= \text{cov}(∂_α f,∂_β f) = ∂_α∂_β k(x,x') || Kernel of the derivatives
@ bartok2010 chmiela2017 christensen2020
? The energy and all forces of a structure, from a model trained on both.
+ Many more training values per expensive calculation.
+ Conservative forces allow stable molecular dynamics.
- The system of equations grows with the number of coordinates.
- Noisy or inconsistent forces poison the fit.
#delta-learning
The difference between a cheap and an exact method is usually smoother and smaller than the value itself, so it is easier to learn. The idea lifts fast density-functional results to the accuracy of expensive wave-function methods. The gain disappears if the cheap method errs randomly rather than systematically.
= E_{\text{hi}} = E_{\text{lo}} + Δ(x) || What is learned
= ε_{Δ}(n) ≪ ε_{\text{direct}}(n) \text{ for small } n || Fewer examples for the same error
@ ramakrishnan2015 bartok2017 smith2019
? The accurate value of a property, predicted as a cheap value plus a learned correction.
+ A few dozen accurate calculations can be enough.
+ The cheap method carries all the easy physics.
- Two methods must be run for every new molecule.
- The correction is only valid where both methods behave as in training.
#message-passing
Each atom tells its neighbours what it is; after a few rounds every atom knows its surroundings. This is the colour refinement of Weisfeiler and Lehman, and a graph network can never tell apart two molecules that the refinement cannot. Two rings of three atoms and one ring of six are the classical example; distances, rings or coordinates break the tie.
= h_i^{(t+1)} = φ(h_i^{(t)},\;\sum_{j∈ N(i)} ψ(h_j^{(t)})) || One round of messages
= \text{expressive power} ≤ \text{Weisfeiler–Lehman test} || The known limit
@ gilmer2017 xu2019 duvenaud2015 weisfeiler1968
? Whether two molecular graphs can be distinguished by rounds of messages between neighbours.
+ Works directly on the structure, with no fixed numbering.
+ The limits of the method are known exactly.
- Some different molecules remain indistinguishable.
- Information travels only as far as the number of rounds.
#rotations-and-symmetry
An energy does not change when a molecule is turned; a dipole or a force turns with it. A model built on distances is invariant for free, and a vector follows by multiplying learned numbers with the positions. A model on raw coordinates must learn the symmetry from turned copies, which costs data and is never exact.
= E(RX) = E(X) || Invariance
= \vecμ(RX) = R\,\vecμ(X) || Equivariance
= \vecμ = \sum_i q_i(\{r_{jk}\})\,\vec R_i || A vector built from invariants
@ thomas2018 batzner2022 schutt2021 noether1918
? The energy and the dipole of the same molecule in many orientations.
+ Built-in symmetry gives exact behaviour and needs far less data.
+ The same construction gives forces, dipoles and tensors.
- Equivariant layers are more complicated and slower.
- Data augmentation can only approximate the symmetry.
#virtual-screening
The enrichment is the share of hits among the tested candidates divided by their share in the whole library. For rare hits it matters far more than the area under the ROC curve, which is dominated by the uninteresting part of the ranking. Screening needs a good order only at the very top of the list.
= \text{EF}_{x\%} = \frac{\text{hits in the top } x\%}{x\%·\text{hits in the library}} || Enrichment factor
= \text{precision} = \frac{π\,\text{TPR}}{π\,\text{TPR}+(1-π)\,\text{FPR}} || Share of tested candidates that work
@ truchon2007 mysinger2012 lyu2019
? How many working compounds are found among a fixed number of tested candidates.
+ Measures exactly what a screening campaign cares about.
+ A modest model can still enrich by a large factor.
- It depends on the share of hits in the library.
- The top of the list may be enriched in artefacts of the model.
#learned-functional
The kinetic energy of electrons as a function of their density is an exact but unknown formula. Here the Schrödinger equation is solved on a grid, so density and energy are known for every potential, and a kernel model learns the map from one to the other without ever seeing the potential. The formula of von Weizsäcker is exact for one electron, that of Thomas and Fermi improves with many electrons. The model is only valid for densities like those it has seen.
= T[n] = \sum_{k}\int \frac12|∇φ_k|^2\text{d}x || Exact kinetic energy of the orbitals
= T_{\text{TF}}[n] = \frac{π^2}{6}\int n^3\,\text{d}x \;\text{(one dimension)} || Thomas–Fermi
= T_{\text{vW}}[n] = \int\frac{|∇ n|^2}{8n}\,\text{d}x || Von Weizsäcker
@ snyder2012 brockherde2017 kohn1965 hohenberg1964
? The kinetic energy of the electrons, predicted from their density alone.
+ Far more accurate than the classical formulas for the same input.
+ It shows that a functional can be learned from solved examples.
- It holds only for the class of potentials used in training.
- The learned functional has no exact derivative for use in a self-consistent loop.
#where-the-model-fails
A model is reliable only near the molecules it has seen. A simple rule takes the mean distance to the nearest few training molecules and compares it with the typical distance inside the training set. Nothing in the model itself warns the user: it answers every question with the same confidence, and a good score measured inside the domain says nothing about the outside.
= d_k(x) = \frac1k\sum_{i∈ N_k(x)}‖x-x_i‖ || Distance to the training set
= d_k(x) > \text{quantile}_{0.95}(d_k) ⇒ \text{outside the domain} || A usual rule
@ sahigara2012 netzeva2005 sheridan2004
? The error of a model against the distance of the new sample from the training set.
+ Costs almost nothing and catches the worst extrapolations.
+ It can be applied to any model and any representation.
- The distance depends on the representation and on its scaling.
- Being inside the domain is no guarantee of a small error.
`);

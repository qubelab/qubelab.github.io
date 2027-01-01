/* Theory, equations and reference keys: analysis and biomolecules. */
QSeq.notes(String.raw`
#rmsd
Both structures are moved to a common centre. The best rotation follows from a 4 × 4 matrix built from the coordinates: its largest eigenvalue gives the RMSD and its eigenvector the rotation.
= RMSD = \sqrt{\frac{1}{N}\sum_{i} |Ra_i-b_i|^2} || Distance after the best rotation R
= RMSD^2 = \frac{1}{N}(\sum_{i} a_i^2+\sum_{i} b_i^2-2λ_{max}) || From the largest eigenvalue
@ kabsch1976 horn1987 theobald2005
? Distance between two structures after the best fit.
+ One simple number.
+ Fast to compute.
- Large values say little about what changed.
- Flexible loops dominate.
#elastic-network
All pairs closer than the cut-off are joined by equal springs. The softest vibrations of this network agree well with the large motions of proteins. The mean fluctuations follow from the inverse of the spring matrix.
= U = \frac{γ}{2}\sum_{i<j} (r_{ij}-r_{ij}^0)^2 || Energy of the network
= ⟨|Δr_i|^2⟩ = k_B T\sum_{k>6} \frac{|v_{k,i}|^2}{λ_k} || Fluctuation of residue i from modes k
= B_i = \frac{8π^2}{3}⟨|Δr_i|^2⟩ || Link to crystallographic B-factors
@ tirion1996 bahar1997 atilgan2001
? Flexible regions and collective motions from one structure.
+ Seconds of computing.
+ Often matches B-factors.
- No energies, side chains or anharmonic changes.
#statistical-error
Frames that follow each other are correlated. The number of independent samples is the run length divided by the statistical inefficiency. Block averages become independent when the blocks are longer than the correlation time.
= σ_{mean}^2 = \frac{σ^2}{N}g, \quad g = 1+2\sum_{t} C(t) || Error with statistical inefficiency g
= g = \frac{1+e^{-1/τ}}{1-e^{-1/τ}} ≈ 2τ || Exponential memory with time τ (in frames)
@ flyvbjerg1989 chodera2007 grossfield2018
? Real error of an average from blocks of data.
+ Prevents over-confident results.
- Blind to states that were never visited.
#pca
The covariance matrix of the atomic positions is diagonalized. Its eigenvectors are collective motions and its eigenvalues their variances. A few of them usually hold most of the motion.
= C_{ij} = ⟨(x_i-⟨x_i⟩)(x_j-⟨x_j⟩)⟩ || Covariance matrix after superposition
= C v_k = λ_kv_k, \quad p_k(t) = v_k·[x(t)-⟨x⟩] || Components and projections
@ amadei1993 garcia1992
? Main collective motions and their size.
+ Reduces thousands of coordinates to a few.
- Finds large, not slow, motions.
- Linear.
- Depends on alignment.
#ramachandran
Peptide bonds are planar, so two angles per residue fix the backbone. Overlap of atoms forbids most combinations. The free energy map follows from the logarithm of the sampled density.
= F(φ,ψ) = -k_B T ln p(φ,ψ) || Free energy map
= p_α = \frac{\int_{α} e^{-U/k_B T}dφdψ}{\int e^{-U/k_B T}dφdψ} || Population of a region
@ ramachandran1963 lovell2003
? Population of backbone angles φ and ψ.
+ Checks structure quality and force fields.
- Two angles only.
- Rare regions need long runs.
#markov-model
Space is divided into states, and transitions are counted after a lag time. If the lag time is long compared with the relaxation inside the states, the jumps have no memory. The eigenvalues of the transition matrix give the relaxation times.
= T_{ij}(τ) = \frac{c_{ij}}{\sum_{k} c_{ik}} || Transition matrix from counts
= t_k = -\frac{τ}{ln λ_k(τ)} || Implied timescales; they should not depend on τ
= T(nτ) = T(τ)^n || Chapman–Kolmogorov test
@ prinz2011 swope2004 husic2018
? Rates and slow processes from many short runs.
+ Reaches time scales longer than any single trajectory.
- Needs good states and a lag time that passes the Markov test.
#tica
Time-lagged independent component analysis looks for combinations of the measured quantities with the longest memory. It solves a generalized eigenvalue problem with the instantaneous and the time-lagged covariance.
= C(τ)w = λC(0)w || Eigenvalue problem
= t = -\frac{τ}{ln λ} || Timescale of a component
@ molgedey1994 perezhernandez2013 schwantes2013
? Slowest coordinates of a trajectory.
+ Points directly to rare events.
+ Good input for Markov models.
- Needs repeated transitions.
- Linear unless extended.
#clustering
The k-means method places k centres so that the sum of squared distances is smallest. It is repeated from several starts because it can end in a poor solution. The silhouette compares the distance to the own cluster with the distance to the next one.
= S = \sum_{i} |x_i-m_{c(i)}|^2 || Quantity to be minimized
= s_i = \frac{b_i-a_i}{max(a_i,b_i)} || Silhouette; a: own cluster, b: nearest other cluster
@ lloyd1982 rousseeuw1987 shao2007
? Groups of similar structures and their weights.
+ Gives representative structures.
- Depends on metric and number of clusters.
#surface-area
The accessible surface is traced by the centre of a probe sphere. In the Shrake–Rupley method test points are placed on each atom and counted if no other atom covers them. The buried area is a rough measure of the hydrophobic effect.
= A_i = 4π(r_i+r_p)^2\frac{n_{free}}{n_{total}} || Accessible area of atom i
= ΔG ≈ γΔA || Estimate of the nonpolar free energy
@ leerichards1971 shrake1973
? Area accessible to a water-sized ball.
+ Fast estimate of burial and hydrophobic effect.
- Static geometry.
- Energy per area is only empirical.
#lattice-folding
The model keeps only chain connection, excluded volume and attraction between hydrophobic beads. All shapes of a short chain can be listed, so the partition function is exact. The peak of the heat capacity marks the folding temperature.
= Z = \sum_{n} g(n)e^{nε/k_B T} || g(n): number of shapes with n contacts
= P_{fold} = \frac{g(n_{max})e^{n_{max}ε/k_B T}}{Z} || Fraction in the best folds
= C = ε^2\frac{⟨n^2⟩-⟨n⟩^2}{k_B T^2} || Heat capacity
@ lau1989 dill1995
? Energy and folding curve of a short lattice chain.
+ All shapes can be counted, so the result is exact.
- Far too simple for real proteins.
#two-state-folding
If only the folded and unfolded states are populated, one free energy difference describes the balance. The heat capacity change bends the stability curve, so proteins can also unfold in the cold. The logarithms of the rates depend linearly on the denaturant concentration.
= ΔG(T) = ΔH_m(1-\frac{T}{T_m})-ΔC_p[(T_m-T)+T ln\frac{T}{T_m}] || Gibbs–Helmholtz equation for unfolding
= ΔG(D) = ΔG_0-m[D] || Linear extrapolation
= k_{obs} = k_fe^{-βm[D]/R T}+k_ue^{(1-β)m[D]/R T} || Chevron plot
@ becktel1987 jackson1991 pace1986
? Folded fraction and rates against denaturant and temperature.
+ Gives stability and barrier position from simple data.
- Fails when intermediates exist.
#worm-like-chain
A worm-like chain bends smoothly; its direction is forgotten after the persistence length. Thermal motion coils it, and a force is needed to straighten it. Near full length the force grows much more slowly than for a freely jointed chain.
= \frac{F P}{k_B T} = \frac{1}{4(1-x/L)^2}-\frac{1}{4}+\frac{x}{L} || Marko–Siggia formula
= ⟨R^2⟩ = 2P L[1-\frac{P}{L}(1-e^{-L/P})] || Size without force
= \frac{x}{L} = coth(\frac{Fb}{k_B T})-\frac{k_B T}{Fb}, \quad b = 2P || Freely jointed chain
@ marko1995 bustamante1994 smith1992
? Extension against force, which gives persistence length.
+ One formula fits DNA over a wide range of forces.
- Fails near overstretching and for very short chains.
#order-parameters
Fast internal motion reduces the correlation of a bond vector to a plateau S². The model-free approach combines it with the slower tumbling of the molecule. NMR relaxation rates sample the resulting spectrum at a few frequencies.
= C_I(t) = S^2+(1-S^2)e^{-t/τ_e} || Internal correlation function
= S^2 = \frac{3}{2}\sum_{α,β}⟨u_αu_β⟩^2-\frac{1}{2} || From a trajectory of unit vectors u
= S^2 = [\frac{cos θ(1+cos θ)}{2}]^2 || Free diffusion in a cone with half-angle θ
= J(ω) = \frac{2}{5}[\frac{S^2τ_m}{1+ω^2τ_m^2}+\frac{(1-S^2)τ}{1+ω^2τ^2}], \quad \frac{1}{τ} = \frac{1}{τ_m}+\frac{1}{τ_e} || Spectral density
@ lipari1982 kay1989
? Plateau of the bond-vector correlation, which gives S².
+ Direct comparison with NMR relaxation.
- Needs runs longer than the internal motion.
- Depends on the force field.
`);

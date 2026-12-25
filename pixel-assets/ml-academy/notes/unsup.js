/* Theory, equations and reference keys: patterns without labels. */
QSeq.notes(String.raw`
#principal-components
The directions of largest variance are the eigenvectors of the covariance matrix. Pure noise does not give equal eigenvalues: with many channels per sample they spread over a known range. Only eigenvalues above that range point to a real cause, and a cause weaker than the square root of channels per sample cannot be seen at all.
= C = \frac1n\sum_i (x_i-\bar x)(x_i-\bar x)^{\text{T}},\quad C v_k = λ_k v_k || Covariance and its eigenvectors
= λ_{±} = (1±\sqrt{γ})^2,\quad γ = \frac{m}{n} || Edge of the noise, law of Marchenko and Pastur
= λ = (1+s)(1+\frac{γ}{s}) \text{ for } s>\sqrt{γ} || Where a real cause of strength s appears
@ pearson1901 hotelling1933 marchenko1967 baik2005
? The variance of the data along each direction, from the eigenvalues of the covariance matrix.
+ One calculation gives all directions, ordered by importance.
+ The noise edge says which components are worth keeping.
- Only straight directions; curved structure is missed.
- Large variance does not have to mean useful information.
#k-means
Each point is given to its nearest centre, then each centre moves to the middle of its points, and so on until nothing changes. The sum of squared distances falls at every step but always ends in a local minimum, so several starts are needed. It cannot tell the right number of groups, since the sum falls for every group added.
= J = \sum_i ‖x_i-μ_{c(i)}‖^2 || What is made small
= μ_k = \frac{1}{|C_k|}\sum_{i∈ C_k} x_i || New position of a centre
= s_i = \frac{b_i-a_i}{max(a_i,b_i)} || Silhouette of a point
@ macqueen1967 lloyd1982 arthur2007 rousseeuw1987
? The distance of every point to its own and to the next group, after the centres have settled.
+ Fast, simple and good enough for round groups of similar size.
+ The silhouette suggests a sensible number of groups.
- Only round groups; moons and rings are cut into pieces.
- The result depends on the start, and the number of groups must be given.
#gaussian-mixture
The data are described as a sum of clouds, each with its own weight, centre and shape. The fit alternates between sharing out the points among the clouds and recomputing the clouds from those shares, and the likelihood never falls. Points between two clouds belong partly to both, which k-means cannot express.
= p(x) = \sum_k π_k\,N(x∣μ_k,Σ_k) || Mixture of clouds
= r_{ik} = \frac{π_kN(x_i∣μ_k,Σ_k)}{\sum_l π_lN(x_i∣μ_l,Σ_l)} || Share of point i in cloud k
= \text{BIC} = plog n - 2log L || Price for each fitted number
@ dempster1977 mclachlan2000 schwarz1978
? The likelihood of the data and the share of every point in every cloud.
+ Gives soft memberships and clouds of different size and tilt.
+ The criterion BIC suggests the number of clouds without test data.
- Only ends in a local maximum, and clouds can collapse on single points.
- Data that are not made of clouds need many clouds for one group.
#hierarchical-clustering
The two closest points are joined, then the two closest groups, until one family remains. Cutting the tree at a height gives groups. Everything depends on how the distance of two groups is defined: nearest points follow long chains, farthest points and the rule of Ward prefer compact groups of similar size.
= d_{\text{single}} = min_{i∈ A,j∈ B} d_{ij},\quad d_{\text{complete}} = max_{i∈ A,j∈ B} d_{ij} || Nearest and farthest points
= d_{\text{Ward}} = \frac{|A||B|}{|A|+|B|}\,‖μ_A-μ_B‖^2 || Rule of Ward
@ ward1963 sokal1958 murtagh2014
? The distance at which each pair of groups is joined, drawn as the height of the tree.
+ No number of groups needs to be fixed in advance.
+ The tree itself shows the structure at every scale.
- The cost grows with the square or cube of the number of points.
- A merger once made is never undone.
#density-clustering
A group is a region where points are dense: a point with enough neighbours inside a radius is a core point, core points that are neighbours belong to the same group, and other points in reach join them. Lonely points belong to no group at all. Groups may have any shape, but groups of very different density cannot be found with one radius.
= N_ε(x) = \{x_j : ‖x_j-x‖≤ε\},\quad |N_ε(x)|≥ m || Condition for a core point
@ ester1996 campello2013 schubert2017
? Whether each point has enough neighbours within a chosen radius, and which core points are linked.
+ Finds groups of any shape and marks outliers as such.
+ The number of groups need not be given.
- The radius is a difficult choice and one value must suit all groups.
- In many dimensions the distances that it needs lose their meaning.
#spectral-clustering
Points are connected to their neighbours with weights, and the network is treated like balls joined by springs. Islands without connections each contribute an eigenvalue of zero; weak bridges give small eigenvalues. The slowest vibrations are nearly constant on each island, so ordinary clustering of a few eigenvectors finds islands of any shape.
= L = I - D^{-1/2}WD^{-1/2} || Normalised Laplacian of the network
= 0 = λ_1 ≤ λ_2 ≤ … || Its eigenvalues; one zero per island
= \text{Ncut}(A,\bar A) = \frac{\text{cut}(A,\bar A)}{\text{vol}(A)} + \frac{\text{cut}(A,\bar A)}{\text{vol}(\bar A)} || The quantity that is relaxed
@ shi2000 ng2001 vonluxburg2007 fiedler1973
? The slowest vibrations of a network built from the distances between the points.
+ Finds groups of any shape, including rings and moons.
+ The same mathematics gives slow states of a molecular simulation.
- The matrix grows with the square of the number of points.
- The reach of the connections must be chosen with care.
#kernel-pca
Principal components are computed in a space reached by a kernel, which compares all pairs of points. In the original space the resulting coordinates are curved, so a ring can be unrolled and separated from its centre. With a straight kernel the method gives ordinary principal components.
= \bar K = K - 1_nK - K1_n + 1_nK1_n || Centring the kernel matrix
= \bar K\,α_k = nλ_k\,α_k,\quad z_k(x) = \sum_i α_{ki}k(x_i,x) || Components and their coordinates
@ scholkopf1998 mika1999 scholkopf2002
? The variance of the data along curved coordinates defined by a kernel.
+ Finds curved structure with no more than an eigenvalue problem.
+ The straight kernel recovers the classical method exactly.
- The coordinate that separates the groups need not be the first one.
- The matrix has one row per point, and new points need all of them.
#t-sne
Each point is given a probability of choosing every other as a neighbour, and a flat map is arranged so that these probabilities are reproduced as well as possible. Neighbours are kept together, but far distances are hardly respected: the space between groups, their size and their density on the map mean little, and even a shapeless cloud can break into convincing islands.
= p_{j∣i} ∝ exp(-\frac{‖x_i-x_j‖^2}{2σ_i^2}) || Neighbour probabilities in the data
= q_{ij} ∝ (1+‖y_i-y_j‖^2)^{-1} || Heavy-tailed probabilities on the map
= C = \sum_{ij} p_{ij}log\frac{p_{ij}}{q_{ij}} || What is made small
@ vandermaaten2008 wattenberg2016 kobak2019
? How many of the true nearest neighbours of each point remain neighbours on the map.
+ Shows groups in data with hundreds of features at a glance.
+ Keeps local neighbourhoods far better than two principal components.
- Distances, sizes and empty space on the map are not meaningful.
- The result depends on the perplexity and on the random start.
#unmixing-spectra
A table of mixed spectra is written as amounts times pure spectra, with no negative numbers anywhere. The multiplicative update keeps both parts non-negative. The answer is unique only if some mixtures are nearly pure or each substance has a region of its own; otherwise part of one spectrum can hide inside another while the fit stays perfect.
= X ≈ WH,\quad W,H ≥ 0 || Non-negative factorisation
= H ← H⊙\frac{W^{\text{T}}X}{W^{\text{T}}WH},\quad W ← W⊙\frac{XH^{\text{T}}}{WHH^{\text{T}}} || Multiplicative updates
@ paatero1994 lee1999 donoho2003
? The spectra of the pure substances and their amounts, from mixtures alone.
+ The parts are non-negative and can be read as real spectra.
+ The error against the number of components shows how many there are.
- The decomposition is not unique without further conditions.
- The updates only find a local optimum and depend on the start.
#independent-components
A sum of independent signals looks more like a bell curve than its parts. The method turns this around: the mixtures are first made uncorrelated with equal power, then a rotation is sought that moves the signals as far from a bell curve as possible. Size, sign and order of the sources cannot be recovered, and two bell-shaped sources cannot be separated at all.
= x = As,\quad \hat s = Wx || Mixing and unmixing
= \text{kurt}(y) = \frac{\text{E}[y^4]}{\text{E}[y^2]^2}-3 || Distance from a bell curve
@ comon1994 bell1995 hyvarinen2000
? Several mixtures of the same hidden sources, recorded at the same time.
+ Separates sources with no knowledge of the mixing.
+ Widely used to remove heart beats and eye blinks from recordings of brain waves.
- Fails if more than one source is bell-shaped.
- Amplitude, sign and order of the sources are undetermined.
#outlier-detection
With correlated features a point can lie inside the range of every single feature and still be far from the cloud. The squared distance of Mahalanobis measures this, and for bell-shaped data it follows a chi-squared distribution, which gives the limit. Many outliers pull the centre and widen the scatter until they hide themselves, so a robust estimate from the densest half of the data is needed.
= d^2(x) = (x-μ)^{\text{T}}Σ^{-1}(x-μ) || Squared distance of Mahalanobis
= d^2 ∼ χ^2_p || Its distribution for bell-shaped data
@ mahalanobis1936 rousseeuw1990 hubert2018
? The distance of each measurement from the cloud, measured in units of its scatter.
+ Finds points that look normal in every single feature.
+ The robust version is not fooled by a group of outliers.
- It assumes one elliptical cloud.
- Strange is not the same as wrong; discoveries often begin as outliers.
#self-organizing-map
A net of nodes is thrown into the data. For every point the nearest node and its neighbours in the net are pulled towards it. A wide reach at the start orders the net roughly, and a shrinking reach works out the details; a short reach from the beginning leaves folds that never disappear.
= c = \text{arg}min_k ‖x-w_k‖ || Nearest node
= w_k ← w_k + η\,h(k,c)\,(x-w_k),\quad h = exp(-\frac{‖r_k-r_c‖^2}{2σ^2}) || Update of node and neighbours
@ kohonen1982 kohonen2013 ultsch2005
? The distance of each point to its nearest node, and whether its two best nodes are neighbours in the net.
+ Puts data with many features on a sheet of paper that keeps neighbourhoods.
+ Both the map and the quality of the fit are easy to read.
- The shape of the net must suit the data; a flat net cannot cover a ring.
- The result depends on the schedule of reach and learning rate.
`);

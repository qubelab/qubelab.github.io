/* Theory, equations and reference keys: transport and organisation. */
QSeq.notes(String.raw`
#diffusion-in-the-cytoplasm
Diffusion is quick over a micrometre and hopeless over a centimetre, because the time goes as the square of the distance. The coefficient itself is insensitive to size, since the radius of a protein rises as the cube root of its mass, so doubling the mass slows it by only about a fifth; crowding in cytoplasm costs more, a factor of three or four below water. Green fluorescent protein covers a micrometre in about five milliseconds and would take more than a century to cross a metre, which is the single fact that sets the scale of cells.
= D = \frac{k_BT}{6πηa} || Stokes and Einstein relation
= ⟨ r^2 ⟩ = 6Dt || Mean square displacement in three dimensions
= a ∝ M^{1/3} || Why mass matters little
@ einstein1905 swaminathan1997 elowitz1999 milo2015
? The diffusion coefficient of a protein in cytoplasm and the time it needs to cross a cell.
+ The radius is computed from the mass and partial specific volume.
+ Crowding is applied as a measured factor rather than ignored.
- Cytoplasm is treated as a uniform viscous fluid.
- Binding to immobile structures, which dominates for many proteins, is not included.
#diffusion-versus-transport
Diffusion needs no energy but loses badly over distance, while a motor costs ATP and wins. The crossover is at six times the diffusion coefficient divided by the motor speed, which for a protein and a kinesin is some thirty micrometres, so directed transport only pays in axons, spindles and large plant cells. Carrying a cargo a metre down an axon takes a fortnight and a hundred million molecules of ATP, which is why nerves are so sensitive to anything that interferes with transport.
= L^* = \frac{6D}{v} || Crossover length, where L²/6D = L/v
= \text{Pe} = \frac{Lv}{D} || Péclet number
= N_{\text{ATP}} = \frac{L}{d}n_{\text{motors}} || Cost in ATP
@ howard2001 hirokawa2009 maeder2014 brady1982
? Whether diffusion or a motor delivers a cargo faster over a given distance, and what the motor costs.
+ The two times are computed and compared directly.
+ The ATP cost is reported in molecules and in energy.
- Cytoplasmic streaming, a third option, is not included.
- The motor is assumed to run without pausing or detaching.
#crowding-and-binding
A third of the volume of a cell is occupied by other macromolecules. They do not react, but they take up room, and scaled particle theory shows that excluding them from the volume a molecule needs raises its activity coefficient several-fold. Because a complex needs less room than its two parts, that pushes every association forwards, and the effect compounds with the number of subunits, which is why filaments and large assemblies form in a cell at concentrations where a test tube stays clear.
= ln γ = -ln(1-φ)+\frac{3q+3q^2+q^3}{1}\frac{φ}{1-φ}+… || Scaled particle activity coefficient
= K_{\text{crowded}} = K_0\frac{γ_{AB}}{γ_Aγ_B} || Shift in the binding constant
= \text{boost}^{n-1} || Compounding for an n-mer
@ minton2001 zimmerman1991 ellis2001 rivas2016
? How much molecular crowding strengthens an association compared with dilute solution.
+ The activity coefficients are computed from scaled particle theory, not fitted.
+ The compounding over subunits is shown explicitly.
- Crowders are hard spheres with no attractive interactions, which can act the other way.
- The slowing of diffusion by the same crowders is treated in a separate experiment.
#anomalous-diffusion
In crowded, viscoelastic cytoplasm the mean square displacement does not rise linearly with time but as a power with an exponent below one, because each step is anticorrelated with the one before. Measuring that exponent is the standard way of showing that a particle is caged or tethered rather than free. Localisation error adds a constant to every displacement and flattens the curve at short lags, which is the commonest reason for reporting an exponent that is too low.
= ⟨ r^2 ⟩ = 4Γt^α || Anomalous mean square displacement
= γ(k) = \frac{1}{2}(|k+1|^{2H}-2|k|^{2H}+|k-1|^{2H}) || Covariance of fractional Gaussian noise
= ⟨ r^2 ⟩_{\text{obs}} = 4Γt^α+4ε^2 || Effect of localisation error
@ saxtonjacobson1997 weiss2004 hofling2013 bronstein2009
? The exponent of the mean square displacement and the apparent coefficient from a set of tracks.
+ Tracks are generated as exact fractional Gaussian noise, so the exponent is recovered correctly.
+ Localisation error is added and its effect on the fitted exponent can be seen.
- Only fractional motion is simulated, not caging or transient binding.
- The fit is a straight line in log coordinates over the whole range of lags.
#nuclear-transport
The nuclear pore is a sieve filled with disordered, repeat-rich protein: molecules under about forty kilodaltons slip through, and permeability falls steeply with size above that. Receptors that interact with the repeats cross freely in either direction whatever their size, so the pore itself is not directional; what makes import directional is the gradient of RanGTP, high inside and low outside, which releases cargo in the nucleus and is maintained by hydrolysis. The accumulation that results can be a hundredfold or more.
= P(M) ∝ exp(-\frac{M}{M_0}) || Size selectivity of the pore
= \frac{[C]_{\text{in}}}{[C]_{\text{out}}} ≈ \frac{[\text{RanGTP}]_{\text{in}}}{[\text{RanGTP}]_{\text{out}}} || Accumulation set by the Ran gradient
= J = N_{\text{pore}}k_{\text{pore}} || Total transport capacity
@ gorlichkutay1999 ribbeck2001 gorlich2003 timney2016
? The rate at which cargo crosses the nuclear envelope and how far it is concentrated inside.
+ Passive and facilitated routes are distinguished by size and signal.
+ The accumulation is tied to the Ran gradient and its cost in hydrolysis.
- The pore is a single exponential filter rather than a modelled meshwork.
- Cargo competition for receptors is not included.
#vesicle-traffic
A compartment keeps its size because vesicles leave it as fast as they arrive. A sixty-nanometre vesicle carries about a hundredth of a square micrometre of membrane, so a compartment of a few hundred square micrometres that sends out ten a second is renewed in about half an hour, and busier compartments in minutes. Fidelity is the hard part: because accuracy multiplies along a pathway, a chain of sorting steps needs retrieval routes to bring back what escapes, which is exactly what the retrieval signals do.
= A_v = 4π(\frac{d}{2})^2 || Membrane per vesicle
= t_{\text{renew}} = \frac{A_{\text{compartment}}}{rA_v} || Renewal time
= f_{\text{correct}} = f^n || Fidelity along n steps
@ rothman1994 bonifacino2004 schekman1996 pelham1995
? How quickly a compartment is renewed by vesicle traffic and how accurately cargo is delivered.
+ Membrane flux and cargo flux are computed from the same vesicle size.
+ The multiplication of errors over a pathway is shown.
- Compartments are well-mixed bags with no cisternal maturation.
- Retrieval, which real cells use to recover accuracy, is not simulated.
#finding-a-small-target
A protein looking for one site among millions is limited by how fast diffusion can bring it to a small sphere, the Smoluchowski rate, which for a two-nanometre target is around a hundred million per molar per second. For a repressor in a bacterium with ten copies that gives a search of under a second. Measured rates were faster still, which Berg, Winter and von Hippel explained by facilitated diffusion: alternating three-dimensional hops with one-dimensional sliding along the DNA, which enlarges the effective target. Too much sliding is no help, because a protein that never lets go keeps reading the same stretch.
= k = 4πDa || Smoluchowski rate
= t_{\text{search}} = \frac{V}{4πDaN} || Time to find one target
= \frac{k_{\text{1D+3D}}}{k_{\text{3D}}} ≈ (1-s)(1+s\frac{l_{\text{slide}}}{a}) || Gain when a share s of the time goes into sliding
@ smoluchowski1918 bergwinter1981 halford2004 elf2007
? The time a protein needs to find a specific site, with and without sliding along DNA.
+ The rate constant is computed from first principles and matches measured diffusion limits.
+ The gain from one-dimensional sliding is estimated from the slide length.
- Sliding is summarised by one simple factor rather than simulated.
- Non-specific binding that takes the protein out of play is not included.
#gradient-sensing-limit
A cell measures concentration by counting the molecules that arrive, and counting is noisy, so there is a limit to the gradient it can detect that no internal machinery can beat. Berg and Purcell showed the precision depends only on how many molecules arrive, so averaging longer or growing larger both help as a square root. A bacterium cannot resolve a gradient across its own length and so swims and compares over seconds instead, which is a temporal solution to a spatial problem.
= \frac{δc}{c} = \frac{1}{\sqrt{4πDacT}} || Berg and Purcell limit
= \frac{δc}{c} = \frac{1}{\sqrt{N p(1-p)}} || Noise from receptor occupancy
= \text{SNR} = \frac{Δc/c}{2δc/c} || Signal over noise across a cell
@ bergpurcell1977 bialek2005 endressWingreen2008 mortimer2009
? The smallest concentration gradient a cell of a given size could detect in a given time.
+ Counting noise and receptor noise are computed separately and combined.
+ The answer is a physical limit, independent of the signalling network.
- Receptors are independent, do not rebind the same molecule and are read once, not averaged over time.
- Motion of the cell, which a bacterium uses to average, is not included.
#phase-separation
Above a saturation concentration a protein separates into droplets, and the concentration outside then stops rising however much more is added, so a condensate buffers the cytoplasm at a fixed concentration. Surface tensions are minute, a microewton per metre or less, so coarsening by evaporation and recondensation would take months; droplets in cells instead grow by meeting and fusing, which takes fractions of a second once they touch.
= c_{\text{out}} = c_{\text{sat}}\text{ for }c_{\text{total}} > c_{\text{sat}} || Buffering above saturation
= r^3(t) = r_0^3+Kt || Ripening of a droplet population
= t_{\text{fuse}} ≈ \frac{ηr}{γ} || Time for two droplets to coalesce
@ brangwynne2009 hyman2014 banani2017 brangwynne2011
? The size and number of condensate droplets and the concentration they leave in the cytoplasm.
+ Ripening is computed from the physical surface tension, not a free parameter.
+ The comparison of ripening with fusion shows which actually coarsens condensates.
- The droplets are a single component with a fixed internal concentration.
- Ageing of condensates into gels or fibres is not represented.
#size-and-shape-limits
Supply reaches a cell through its surface while demand grows with its volume, so the ratio falls as the inverse square of the radius: a cell ten times larger is a hundred times worse off. A sphere consuming oxygen at tissue rates runs out at its centre beyond a couple of hundred micrometres, which is also the spacing of capillaries. The four ways round it are the ones large cells use: flatten, branch, fold the surface into microvilli, and stir the inside.
= \frac{A}{V} = \frac{3}{R}\text{ for a sphere} || Surface to volume ratio
= J_{\text{supply}} = 4πDRc_0 || Diffusive supply
= R_{max} = \sqrt{\frac{6Dc_0}{M}} || Radius at which the centre runs out, with the surface held at c₀
@ krogh1919 schmidtnielsen1984 milo2015 lane2010
? Whether a cell of a given size and shape can supply itself by diffusion.
+ Supply and demand are computed separately and compared.
+ Alternative shapes are included as area multipliers.
- Shape is represented by a factor on the area, not by a real geometry.
- Convection inside the cell is mentioned but not modelled.
`);

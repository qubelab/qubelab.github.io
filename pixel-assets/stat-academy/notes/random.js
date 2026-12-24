/* Theory, equations and reference keys: random processes and fluctuations. */
QSeq.notes(String.raw`
#random-walk
Each step goes in a random direction and forgets all earlier ones. The displacements cancel on average, but their squares add up. The typical distance therefore grows only with the root of the number of steps. After many steps the positions follow a Gaussian curve, whatever the details of a single step. In one and two dimensions the walker always returns to its start. In three dimensions it returns only with a chance of 34 %.
= ⟨r^2⟩ = n a^2 || Mean squared distance after n steps of length a
= D = \frac{a^2}{2dτ} || Diffusion coefficient in d dimensions with the time τ per step
= P_{\text{return}} = 0.3405 || Chance to return on the cubic lattice (Pólya)
@ pearson1905 einstein1905 polya chandrasekhar
? The distances that many particles have covered after a given time, for example from microscope films.
+ One rule links molecules, polymers and stock prices.
+ Any small random step leads to the same law at long times.
- A lattice walk is not realistic for the first few steps.
- Long memory or very long jumps break the law.
#diffusion-profile
The flow of particles is proportional to the slope of the concentration. Together with the balance of matter this gives the diffusion equation. A thin layer spreads as a Gaussian curve whose width grows with the root of time. A film that separates two gases first fills up and then lets a constant flow through. The delay gives the diffusion coefficient.
= J = -D\frac{∂c}{∂x},\quad \frac{∂c}{∂t} = D\frac{∂^2c}{∂x^2} || First and second law of Fick
= c(x,t) = \frac{M}{\sqrt{4πD t}}e^{-x^2/4D t} || Thin layer in endless space
= t_L = \frac{L^2}{6D} || Time lag of a film
@ fick crank daynes
? The concentration profile at a chosen time, or the flow of gas through a film against time.
+ Exact series solutions exist for simple shapes.
+ Times scale with the square of the thickness, which makes planning easy.
- Assumes that D does not depend on the concentration.
- Convection in liquids easily hides true diffusion.
#first-passage
Many processes start only when a particle reaches a certain place. The mean time follows from a simple differential equation. The shortest and most likely times are far below the mean, because a few particles wander away for very long. If the target lies on one side only and there is no wall, every particle arrives in the end, but the mean time is infinite.
= T(x) = \frac{x(L-x)}{2D} || Mean time with targets at both ends
= T(x) = \frac{x(2L-x)}{2D} || Target at 0, wall at L
= D\frac{\text{d}^2T}{\text{d}x^2}+v\frac{\text{d}T}{\text{d}x} = -1 || General equation with drift v
@ redner schrodinger1915 bergpurcell
? The time until a tracked particle first touches the target, repeated many times.
+ Gives the whole distribution, not only the mean.
+ Applies to reactions, nerve signals and search processes.
- Simulated steps must be very small near the target.
- The mean alone can be misleading, because the distribution is broad.
#fokker-planck
A particle in a potential drifts downhill and is kicked by heat. Its probability density then follows an equation with one term for each effect. At long times the density becomes the Boltzmann distribution. A barrier slows this down: the density first settles inside one well and leaks slowly into the other. The time for the leak grows exponentially with the barrier.
= \frac{∂p}{∂t} = D\frac{∂}{∂x}(\frac{∂p}{∂x}+\frac{p}{k_B T}\frac{\text{d}U}{\text{d}x}) || Equation of Smoluchowski for strong friction
= p_{eq} ∝ e^{-U(x)/k_B T} || Equilibrium
= F = \int p(U+k_B T\text{ ln}p)\text{ d}x,\quad \frac{\text{d}F}{\text{d}t} ≤ 0 || Free energy never increases
@ fokker planck smoluchowski1916 risken
? The distribution of positions of many equal particles at a chosen time after release.
+ Needs no random numbers and shows even very rare events.
+ The slowest decay gives the rate of crossing the barrier directly.
- Becomes very costly for more than about three coordinates.
- The form used here neglects inertia, which is allowed only for strong friction.
#anomalous-diffusion
The ordinary law fails if steps are not independent or if times or lengths vary without limit. Traps with a broad range of waiting times slow the motion down, more and more as time passes. Memory in a stretchy medium makes the particle turn back. Very long jumps make it spread faster. The exponent alone does not tell which cause is present. Single tracks must be compared.
= ⟨r^2⟩ ∝ t^α || Below 1 slow diffusion, above 1 fast diffusion
= ψ(τ) ∝ τ^{-1-α} || Waiting times with traps, 0 < α < 1
= ⟨x(t)x(s)⟩ ∝ t^{2H}+s^{2H}-|t-s|^{2H} || Memory in fractional Brownian motion
@ montrollweiss mandelbrot metzler
? The mean squared distance from tracks of single molecules or beads, averaged over time and over many tracks.
+ Tells traps, memory and long jumps apart by comparing both averages.
+ Common in cells, gels and porous rock.
- Tracks are often too short to fix the exponent well.
- Noise of the localization can look like slow diffusion.
#brownian-ratchet
With the potential on, particles sit in the valleys. When it is switched off they diffuse equally to both sides. The valley lies close to one ridge, so more particles cross this ridge than the other one. Switching the potential on again catches them in the next valley. Repeated switching gives a steady motion. The work comes from the switching, so the second law is not violated.
= P_+ = \frac{1}{2}\text{ erfc}\frac{αL}{\sqrt{4D t_{off}}} || Chance to pass the near ridge, seen from a sharp valley
= P_- = \frac{1}{2}\text{ erfc}\frac{(1-α)L}{\sqrt{4D t_{off}}} || Chance to pass the far ridge
= v ≈ \frac{L(P_+-P_-)}{t_{on}+t_{off}} || Speed if at most one ridge is crossed
@ feynmanratchet ajdari astumian reimann
? The mean speed of particles or DNA pieces above a row of electrodes that are switched on and off.
+ Moves particles without any net force.
+ Can sort particles by their diffusion coefficient.
- Slow and with low efficiency.
- Real motor proteins couple the switching to their position, which works better.
#stochastic-kinetics
With few molecules a reaction happens at random moments. The chance per time of each event follows from the present numbers. Gillespie’s method draws the waiting time and then the kind of the next event. It gives the exact distribution of all possible histories. The relative scatter falls with the root of the number, so in a test tube only the smooth rate equation is seen.
= p(τ) = a_0e^{-a_0τ},\quad a_0 = \sum_i a_i || Waiting time until the next event
= P_i = \frac{a_i}{a_0} || Chance that it is event i
= \frac{σ}{⟨n⟩} ≈ \frac{1}{\sqrt{⟨n⟩}} || Typical relative scatter
@ gillespie1977 mcquarrie1967 vankampen
? The number of molecules in a small volume, for example fluorescent molecules counted one by one.
+ Exact for any number of molecules and any set of reactions.
+ Shows events that a rate equation cannot describe, such as extinction.
- Slow for large numbers, because every single event is calculated.
- Assumes that the volume is well mixed at all times.
#gene-bursts
A gene is copied into RNA at random times. Each RNA lives only for minutes but makes many proteins. The proteins therefore come in bursts, and equal cells contain very different numbers. The variance divided by the mean, the Fano factor, is about one plus the burst size. Measuring it in many cells reveals how the gene works.
= ⟨n⟩ = k_mτ_m k_pτ_p || Mean number of proteins
= \frac{σ^2}{⟨n⟩} = 1+\frac{b}{1+τ_m/τ_p},\quad b = k_pτ_m || Fano factor with the burst size b
= P(n) = \frac{Γ(a+n)}{Γ(a)n!}(\frac{b}{1+b})^n(\frac{1}{1+b})^a,\quad a = k_mτ_p || Distribution for short-lived RNA
@ thattai friedman yu2006 paulsson
? The number of proteins in many single cells with a fluorescent marker.
+ Rates of copying follow from a snapshot, without following cells in time.
+ Explains why genetically equal cells behave differently.
- Differences between cells in size and age add more scatter.
- Genes that switch on and off need a further state.
#detailed-balance
In equilibrium each step and its reverse occur equally often. No current runs around any loop. This fixes the product of the rates around a loop. A fuel such as ATP breaks this rule. The system then runs in circles and gives off heat all the time. The ratio of forward to backward turns depends only on the free energy of the fuel, also far from equilibrium.
= p_i k_{ij} = p_j k_{ji} || Detailed balance
= \frac{k_{12}k_{23}k_{31}}{k_{21}k_{32}k_{13}} = e^{Δμ/k_B T} || Product of the rates around the loop
= T\dot S = JΔμ ≥ 0 || Heat given off by the current J
@ onsager1931 hillcycle schnakenberg1976 seifert
? The direction and number of steps of a single enzyme or motor protein.
+ A simple test shows whether a system is driven.
+ Holds for any network of states.
- Hidden states can make a driven system look balanced.
- All rates must be known to calculate the full heat.
#crooks-theorem
When a small system is changed quickly, the work differs each time. Large values are common for fast changes, but sometimes less work than the free energy difference is needed. Crooks compared the changes in both directions. The two distributions cross exactly at the free energy difference. From this follows the equality of Jarzynski, which uses the forward runs only.
= \frac{P_F(W)}{P_R(-W)} = e^{(W-ΔF)/k_B T} || Theorem of Crooks
= ⟨e^{-W/k_B T}⟩ = e^{-ΔF/k_B T} || Equality of Jarzynski
= ⟨W⟩ ≥ ΔF || Second law for the average
@ crooks jarzynski collin liphardt
? The work of stretching and releasing one RNA molecule or bead with optical tweezers, repeated many times.
+ Gives equilibrium energies from fast experiments.
+ The crossing point needs only a few hundred repeats.
- The average of Jarzynski depends on rare events and converges slowly for much waste.
- Both directions must start from equilibrium.
#szilard-engine
One particle moves in a box. A demon looks on which side it is, puts in a wall and lets the particle push the wall outwards. This gives work of at most kT ln 2 from the heat of the surroundings. The demon’s memory must be cleared for the next round, and this costs at least the same amount. Mistakes in the measurement reduce the gain.
= W_{max} = k_B T\text{ ln}2 || Largest work for one perfect measurement
= W ≤ k_B T I,\quad I = \text{ln}2+ε\text{ ln}ε+(1-ε)\text{ln}(1-ε) || With the error ε only the information I counts
= Q ≥ k_B T(\text{ln}2+\frac{L^2}{12D t}) || Cost of clearing one bit in the time t, box of length L
@ szilard landauer bennett berut
? The work gained from a single particle in a controlled trap, and the heat given off when a one-bit memory is cleared.
+ Shows that information has a real price in energy.
+ Sets the lower limit for every computer.
- The energies are about 10⁻²¹ J and very hard to measure.
- Today’s computers use far more than this limit, for other reasons.
#fluctuation-dissipation
Water molecules hit a bead from all sides. Their random kicks move it, and the same collisions slow it down when it moves. In equilibrium the strength of the kicks is therefore fixed by friction and temperature. The spectrum of the position is a Lorentz curve, whose corner gives the stiffness of the trap. In a living cell motors add kicks, and the relation breaks.
= S(f) = \frac{k_B T}{π^2γ(f_c^2+f^2)},\quad f_c = \frac{κ}{2πγ} || One-sided spectrum of a trapped bead
= S(f) = \frac{2k_B T}{πf}χ''(f) || Fluctuations follow from the response χ
= ⟨x^2⟩ = \frac{k_B T}{κ} || Equal share of energy
@ callenwelton kubo mizuno berg
? The position of a trapped bead at rest, and its answer to a known weak force.
+ Calibrates optical tweezers without any known force.
+ A difference between both measurements proves active motion.
- Needs both a passive and an active measurement.
- Drift disturbs the low frequencies.
#channel-gating
A channel protein jumps between closed and open. The time in each state is random and follows an exponential curve. Its mean is one divided by the rate of leaving. A voltage pulls on charges in the protein and shifts the balance. In a patch with many channels the noise of the current is largest at half opening. The parabola of variance against mean gives the current and the number of channels.
= p_o = \frac{1}{1+e^{-z q(V-V_h)/k_B T}} || Share of open channels
= P(t) = k e^{-k t} || Distribution of the times in one state
= σ^2 = i I-\frac{I^2}{N} || Variance and mean current of N channels with single current i
@ nehersakmann colquhoun sigworth hille
? The current through a small patch of membrane under a glass pipette, a few picoamperes for one channel.
+ Watches a single protein molecule at work.
+ Noise analysis works even when single steps are too small to see.
- Very short openings are missed because of the limited bandwidth.
- Real channels have several closed states and inactivate.
`);

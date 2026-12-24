/* Theory, equations and reference keys: integrators. */
QSeq.notes(String.raw`
#harmonic-integrators
Newton's equations are solved in small time steps. Velocity Verlet is symplectic: it conserves a slightly changed energy exactly, so its energy error stays bounded. The Euler method has no such property and gains energy in every step.
= v_{n+1/2} = v_n+\frac{Δt}{2m}F_n, \quad x_{n+1} = x_n+Δt v_{n+1/2} || Velocity Verlet: half kick and drift
= v_{n+1} = v_{n+1/2}+\frac{Δt}{2m}F_{n+1} || Second half kick with the new force
= E_{n+1} = E_n(1+ω^2Δt^2) || Energy growth of the Euler method for a harmonic oscillator
@ verlet1967 swope1982 frenkelsmit
? Energy error of several integrators on a spring.
+ The exact answer is known, so differences are clear.
- A harmonic spring hides errors that appear in real force fields.
#time-step
Velocity Verlet is stable for a vibration only if the step is shorter than the period divided by π. Accuracy needs about ten steps per period. The vibration of the discrete system is also slightly too fast.
= ωΔt < 2 || Stability limit
= ω_{num} = \frac{2}{Δt}arcsin(\frac{ωΔt}{2}) || Frequency seen in the simulation
= ⟨x^2⟩ = \frac{k_B T}{mω^2}\frac{1}{1-ω^2Δt^2/4} || Amplitude error at fixed velocity distribution
= ω = \sqrt{k(\frac{1}{m_1}+\frac{1}{m_2})} || Mass dependence; heavier hydrogen allows longer steps
@ hopkins2015 frenkelsmit leimkuhlermatthews
? Energy drift and stability against time step.
+ Gives a practical limit for each fastest vibration.
- The limit depends on the force field and must be tested again.
#energy-conservation
The total energy of an isolated system is constant. Verlet shows small fluctuations of size Δt² around a constant value. A steady drift points to a time step that is too long, a force error or a jump at the cut-off.
= E = \sum_{i}\frac{p_i^2}{2m_i}+U(r_1,…,r_N) || Total energy
= \sqrt{⟨(ΔE)^2⟩} ∝ Δt^2 || Scaling for a second-order method
@ rahman1964 verlet1967 allentildesley
? Fluctuation and drift of the total energy in a fluid.
+ Standard check that finds errors in forces or settings.
- Good conservation does not prove that the force field is right.
#higher-order
A second-order step can be repeated with suitable forward and backward steps so that the leading errors cancel. The result is symplectic and of fourth order, but needs three force evaluations per step. Runge–Kutta methods are accurate at first but their energy drifts.
= S_4(Δt) = S_2(w_1Δt)S_2(w_0Δt)S_2(w_1Δt) || Yoshida's fourth-order composition
= w_1 = \frac{1}{2-2^{1/3}}, \quad w_0 = -2^{1/3}w_1 || Step lengths; the middle one is negative
= T(E) = \frac{T_0}{\sqrt{1-E/D}} || Period of a Morse oscillator with energy E above the minimum
@ yoshida1990 forest1990 hairer
? Error against cost of integrators of different order.
+ Shows when extra force evaluations pay off.
- Results depend on the wanted accuracy.
- Seldom useful for large biomolecules.
#chaos
Collisions between round particles magnify small differences. The distance between two neighbouring trajectories grows exponentially until it reaches the size of a particle. Averages are not affected, because all trajectories sample the same distribution.
= d(t) = d(0)e^{λt} || Growth with the largest Lyapunov exponent λ
= t_{pred} = \frac{1}{λ}ln\frac{Δ}{d(0)} || Time until the difference reaches Δ
@ posch1988 frenkelsmit
? Growth of the distance between two nearly equal trajectories.
+ Shows why averages, not single paths, are meaningful.
- Gives no direct information on sampling quality.
#reversibility
Newton's equations do not prefer a direction of time, and the Verlet scheme keeps this symmetry. In exact arithmetic the reversed trajectory returns to the start. Rounding errors break this after a time that depends only on the logarithm of the precision.
= (r(t),v(t)) → (r(t),-v(t)) || Reversal of all velocities
= t_{max} ≈ \frac{1}{λ}ln(10)·n_{digits} || Time until n digits are lost
@ levesque1993 posch1988
? Distance from the start after running forwards and backwards.
+ Strong test of integrator and code.
- Rounding errors limit it to short times.
- Does not apply to thermostats with random numbers.
#multiple-time-step
The time evolution operator is split into slow and fast parts. The fast forces are integrated with a small inner step between two kicks of the slow force. If the outer step is close to half a period of a fast motion, the kicks drive it in resonance.
= e^{iLΔt} ≈ e^{iL_sΔt/2}[e^{iL_fδt}]^n e^{iL_sΔt/2}, \quad Δt = nδt || Splitting of the propagator
= Δt < \frac{T_{fast}}{2} || First resonance limits the outer step
@ tuckerman1992 grubmuller1991 bishop1997
? Energy error against the length of the slow step.
+ Saves expensive long-range forces.
- Resonance with fast vibrations limits the outer step to a few femtoseconds.
#constraints
Constraint forces act along the bonds and keep their lengths. SHAKE solves for them by correcting one bond after another until all are within the tolerance. RATTLE does the same for the velocities.
= σ_k = |r_i-r_j|^2-d_k^2 = 0 || Constraint equation for bond k
= Δr_i = -\frac{λ_k}{m_i}r_{ij}(t), \quad λ_k = \frac{r'_{ij}^2-d_k^2}{2(1/m_i+1/m_j)r_{ij}(t)·r'_{ij}} || SHAKE correction; r′ is the uncorrected distance vector, factors of Δt² are included in λ
= N_f = 3N-N_c || Degrees of freedom for the temperature
@ ryckaert1977 andersen1983 hess1997
? Remaining bond error against number of corrections.
+ Doubles the usable time step to about 2 fs.
- Removes real vibrations.
- Large rings and coupled angles converge badly.
#rigid-body
Rotation is described by angular momentum in the body frame and a unit quaternion for the orientation. A splitting into rotations about the three axes conserves the norm of both exactly. Rotation about the middle axis is unstable.
= \dot{L} = L×ω, \quad ω_k = \frac{L_k}{I_k} || Euler's equations in the body frame
= \dot{q} = \frac{1}{2}q⊗(0,ω) || Motion of the quaternion
= λ^2 = ω_2^2\frac{(I_2-I_1)(I_3-I_2)}{I_1I_3} || Growth rate of a small tilt from the middle axis
@ dullweber1997 evans1977
? Orientation and energy of a rotating rigid molecule.
+ No fast internal motion and no singular angles.
- Internal flexibility is lost.
- The integrator is more complicated.
#langevin-splitting
A Langevin step consists of kicks (B), drifts (A) and an exact friction and noise step (O). All orders are correct for Δt → 0, but their errors differ. For a harmonic force BAOAB gives the exact position variance for every stable step.
= v → e^{-γΔt}v+\sqrt{\frac{k_B T}{m}(1-e^{-2γΔt})}ξ || Exact friction and noise step (O)
= ⟨x^2⟩_{BAOAB} = \frac{k_B T}{mω^2} || No time-step error for harmonic forces
= ⟨x^2⟩_{OBABO} = \frac{k_B T}{mω^2}\frac{1}{1-ω^2Δt^2/4} || Same error as velocity Verlet
@ leimkuhler2013 leimkuhlermatthews
? Error of averages against time step for different update orders.
+ Better averages at no extra cost by choosing the order well.
- Exact only for harmonic motion.
- Friction still changes the dynamics.
`);

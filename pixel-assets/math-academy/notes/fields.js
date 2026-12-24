/* Theory, equations and reference keys: partial differential equations. */
QSeq.notes(String.raw`
#heat-equation-schemes
Heat flows from warm to cold, and the temperature changes where the curve is bent. On a grid the bend is the difference between a point and the mean of its neighbours. If each step moves more heat than this difference, neighbours overshoot in turn and a zigzag grows without limit. Implicit schemes use the new temperatures on the right-hand side and are always stable. Crank and Nicolson took the mean of old and new.
= \frac{∂u}{∂t} = D\frac{∂^2u}{∂x^2} || Heat equation
= r = \frac{DΔt}{Δx^2} ≤ \frac{1}{2} || Stability limit of the explicit scheme
= G = 1-4r sin^2(\frac{kΔx}{2}) || Factor per step for a wave, explicit scheme
@ crank1947 courant1928 morton2005
? The temperature after a chosen time for three schemes, beside the exact result.
+ The zigzag of an unstable scheme can be watched as it grows.
+ Errors are shown against the step for all three schemes.
- One dimension and constant material only.
- Crank–Nicolson keeps slow ripples after a sudden start when the steps are large.
#wave-equation-grid
A pulse on a string moves at constant speed. On a grid, information can travel only one cell per time step, so the real wave must not be faster than that. This rule of Courant, Friedrichs and Lewy applies to every explicit wave calculation, from earthquakes to light. Below the limit short waves travel too slowly on the grid and appear as ripples behind the pulse.
= \frac{∂^2u}{∂t^2} = c^2\frac{∂^2u}{∂x^2} || Wave equation
= C = \frac{cΔt}{Δx} ≤ 1 || Courant number and its limit
= sin(\frac{ωΔt}{2}) = C sin(\frac{kΔx}{2}) || Frequency of a wave on the grid
@ courant1928 yee1966 strikwerda2004
? The pulse after a chosen distance, its delay and the speed of waves of all lengths on the grid.
+ The numerical delay is explained by one formula.
+ Reflection at fixed and free ends is included.
- The perfect result at the limit is special to one dimension.
- No damping and no change of material.
#advection-schemes
Carrying a shape along unchanged is the simplest task on paper and one of the hardest on a grid. The upwind scheme is stable but smears everything like extra diffusion. The scheme of Lax and Wendroff is sharper but creates ripples beside each edge. Godunov proved that a linear scheme cannot have both virtues. Limiters choose between the two in each cell and come close.
= \frac{∂u}{∂t}+c\frac{∂u}{∂x} = 0 || Transport at speed c
= D_{num} = \frac{cΔx}{2}(1-C) || Diffusion added by the upwind scheme
= 0 ≤ u ≤ 1 \, \text{must stay true} || What a good scheme respects
@ godunov1959 lax1960 vanleer1979 leveque2002
? A block and a bump after their journey, with height, order and total amount.
+ Smearing and ripples can be compared on the same shape.
+ The measured order confirms the theory.
- Constant speed and one dimension only.
- Limiters flatten smooth peaks a little.
#laplace-relaxation
In empty space the electric potential at a point is the mean of the values around it. Replacing each value by the mean of its neighbours again and again leads to the solution. Short wrinkles vanish quickly, long ones slowly. Using new values at once doubles the speed. Going beyond the mean by the right factor reduces the number of rounds from the square of the grid size to the grid size itself.
= ∇^2φ = 0 || Equation of Laplace
= φ_{ij} ← \frac{1}{4}(φ_{i+1,j}+φ_{i-1,j}+φ_{i,j+1}+φ_{i,j-1}) || Mean of the neighbours
= ω_{opt} = \frac{2}{1+ sin(π/N)} || Best factor for a square box
@ young1954 briggs2000 press2007
? The potential after a number of rounds, and the change per round for three methods.
+ Local steps are enough to solve a global problem.
+ The value in the middle of the box is known exactly.
- Even the best factor is slow compared with multigrid methods.
- The best factor is known exactly only for simple shapes.
#finite-elements
Instead of values at points, the solution is built from simple functions that live on small pieces, for example tents. The best mixture is the one with the lowest energy, and it follows from a sparse system of equations. The method accepts any shape and any change of material, so engineers use it for bridges and crash tests. In one dimension the result is even exact at the joints.
= -\frac{d}{dx}(a(x)\frac{du}{dx}) = f(x) || Loaded string or heated rod
= \sum_jK_{ij}u_j = F_i, \quad K_{ij} = \int aφ_i'φ_j'\,dx || System for the unknown heights
= ‖u-u_h‖\,~\,h^{p+1} || Error for elements of degree p
@ courant1943 zienkiewicz2013 strangfix2008
? The computed curve beside the exact one, and the error against the number of elements.
+ Handles a jump of the material without special measures.
+ Straight and curved elements can be compared.
- In two and three dimensions the grid itself becomes a hard problem.
- The exact values at the joints are a gift of one dimension.
#spectral-accuracy
A smooth periodic function is a short sum of waves. The derivative of each wave is known exactly, so the derivative of the sum is as good as the sum itself. For smooth functions the error falls faster than any power of the number of points. A kink leaves parts that fade slowly and spoils this advantage. Weather models and simulations of turbulence use such methods.
= f(x) = \sum_kc_ke^{i k x}, \quad f'(x) = \sum_ki k c_ke^{i k x} || Derivative in Fourier space
= |c_k|\,~\,e^{-αk} || Analytic function
= |c_k|\,~\,k^{-2} || Function with a kink
@ orszag1972 trefethen2000 cooley1965
? The error of the derivative against the number of points for Fourier and difference formulas.
+ Few points are enough for smooth functions.
+ The Fourier parts show at once whether the method will work.
- Needs periodic functions or other special grids.
- False waves appear near jumps.
#split-operator
The motion of a quantum wave is an exponential of kinetic plus potential energy. Each of the two alone is easy: the potential turns the phase at each place, the kinetic energy turns the phase of each momentum. A fast Fourier transform leads from one to the other. Doing half a potential step before and after makes the error fall with the square of the step. Total probability is kept for any step size.
= e^{-iHΔt/ħ} ≈ e^{-iVΔt/2ħ}e^{-iTΔt/ħ}e^{-iVΔt/2ħ} || Symmetric splitting
= T = \frac{ħ^2k^2}{2m} || Kinetic energy, simple in Fourier space
= \text{error}\,~\,Δt^2 || Total error of the symmetric form
@ feit1982 strang1968 leforestier1991
? The probability density, its path in time and the error of the wave against the step.
+ Stable for every step and very accurate for smooth potentials.
+ Works in the same way in two and three dimensions.
- The box is periodic, so waves that leave return on the other side.
- Several particles quickly exceed any memory.
#burgers-shock
If tall parts of a wave move faster than low parts, the front becomes steeper until it breaks. Friction stops this and leaves a thin front, the shock. Without friction the equation alone no longer decides; the conservation of the total amount does. A numerical scheme that ignores conservation gives a sharp front at the wrong place. Traffic jams and flood waves follow the same mathematics.
= \frac{∂u}{∂t}+u\frac{∂u}{∂x} = ν\frac{∂^2u}{∂x^2} || Equation of Burgers
= t_b = \frac{-1}{min u_0'(x)} || Time of breaking without friction
= s = \frac{u_l+u_r}{2} || Speed of the shock
@ burgers1948 lax1954 leveque2002 hopf1950
? The shape of the wave, the steepness of its front and the total amount for two schemes.
+ Shows an error that looks perfectly convincing.
+ The time of breaking agrees with a simple formula.
- A single equation stands in for the equations of gas flow.
- The thinnest front that can be shown is one or two cells wide.
#drum-modes
A drum can swing in many patterns, each with its own tone. They are the eigenvectors of the Laplace operator with a fixed edge. Square drums have equal tones for exchanged numbers of waves, round ones are described by the functions of Bessel. In 1966 Kac asked whether the shape can be heard; in 1992 two different shapes with exactly the same tones were found.
= -∇^2u = k^2u, \quad u = 0 \, \text{at the edge} || Equation of the drum
= k_{mn} = π\sqrt{m^2+n^2} || Square of side 1
= J_m(k_{mn}R) = 0 || Circle of radius R
@ kac1966 gordon1992 chladni1787
? The patterns and tones of drums of four shapes, beside the exact values where they are known.
+ The same calculation gives the levels of an electron in a flat box.
+ Equal tones caused by symmetry are found and counted.
- A curved edge becomes a staircase on the square grid.
- A real drum is also damped by the air.
#kdv-solitons
In 1834 Russell followed a single wave on a canal for more than a mile. Korteweg and de Vries later gave the equation: tall waves steepen, short waves spread, and for one shape both effects cancel. In 1965 Zabusky and Kruskal saw in a computer that two such waves pass through each other and keep their form. Only a shift remains. The waves are now called solitons and appear in optical fibres and plasmas.
= \frac{∂u}{∂t}+6u\frac{∂u}{∂x}+\frac{∂^3u}{∂x^3} = 0 || Equation of Korteweg and de Vries
= u = \frac{c}{2}\,\text{sech}^2(\frac{\sqrt{c}}{2}(x-ct)) || One soliton of speed c
= Δx = \frac{2}{\sqrt{c_1}} ln \frac{\sqrt{c_1}+\sqrt{c_2}}{\sqrt{c_1}-\sqrt{c_2}} || Lasting jump of the faster wave, speeds c₁ and c₂
@ korteweg1895 zabusky1965 gardner1967
? The waves in space and time, the jump after a meeting and the conserved amounts.
+ Solitons can be watched as they pass and as they form from a hump.
+ The jump is compared with the exact formula.
- Only one direction of travel is described.
- The periodic box lets waves meet again after some time.
`);

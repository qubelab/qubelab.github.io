/* Theory, equations and reference keys: how enzymes work. */
QSeq.notes(String.raw`
#enzyme-rate-enhancement
To judge an enzyme one must know how slow its reaction is without it. Wolfenden and co-workers measured this at high temperature and extended the line down to 25 °C. The natural rates differ by sixteen powers of ten, but with enzymes nearly all fall between ten and a million per second. The better the enzyme, the more tightly it must hold the altered substrate in the transition state, an idea that goes back to Pauling.
= \text{rate enhancement} = \frac{k_{cat}}{k_{un}} || Speed-up at saturation
= K_{tx} = \frac{k_{un}}{k_{cat}/K_m} || Dissociation constant of the transition state
= ΔΔG^‡ = RT ln\frac{k_{cat}}{k_{un}} || Barrier lowered
@ radzicka1995 wolfenden2001 pauling1948 miller2002 miller1998
? The speed of eight enzymes against the same reaction in water.
+ Rests on measured rates with and without the enzyme.
+ Gives the strength of transition-state binding.
- The slowest rates are long extrapolations.
- The reaction in water may follow a different path.
#transition-state-analogue
Pauling proposed that enzymes are shaped to fit the transition state better than the substrate. Stable molecules that resemble it bind thousands to millions of times more tightly than the substrate. When the dissociation constant falls below the amount of enzyme, the free inhibitor is no longer equal to the total and the Morrison equation is needed. Several medicines, for example against influenza and high blood pressure, were found in this way.
= \frac{v}{v_0} = 1-\frac{E+I+K-\sqrt{(E+I+K)^2-4EI}}{2E} || Morrison equation, with K the apparent constant
= K = K_i(1+\frac{[\text{S}]}{K_m}) || Competition with the substrate
= IC_{50} = K+\frac{E}{2} || Dose for half activity
@ morrison1969 wolfenden1969 schramm2018 copeland2006
? The loss of activity with an inhibitor that binds very tightly.
+ Exact for any ratio of enzyme to inhibitor.
+ Shows when the simple formula misleads.
- Assumes that equilibrium has been reached.
- Only competition with the substrate is covered.
#serine-protease-burst
Hartley and Kilby saw that chymotrypsin releases nitrophenol in a rapid burst followed by a slow steady rate. The enzyme first transfers the acyl group to its own serine and then hands it to water. When the second stage is slow the enzyme piles up in the acyl form. The size of the burst counts the active sites, which is still the best way to find how much of a sample works.
= P(t) = E_0[\frac{k k_3}{k+k_3}t+(\frac{k}{k+k_3})^2(1-e^{-(k+k_3)t})] || Burst and steady rate
= k = \frac{k_2[\text{S}]}{K_s+[\text{S}]} || Rate of making the acyl-enzyme
= k_{cat} = \frac{k_2k_3}{k_2+k_3},\quad K_m = \frac{K_sk_3}{k_2+k_3} || Steady state constants
@ hartley1954 bender1966 gutfreund1956 fersht1999
? The first moments of a reaction that passes through an acyl-enzyme.
+ Exact solution for plentiful substrate.
+ Shows how active sites are counted.
- Loss of substrate during the reaction is ignored.
- Esters behave differently from the natural amide substrates, whose first stage is slow.
#catalytic-triad
Serine, histidine and aspartate form a chain of hydrogen bonds. Histidine takes the proton from serine as it attacks and passes it on to the leaving group, while aspartate holds histidine in place. Carter and Wells replaced them one by one and together. The losses did not add, which shows that the three act as one unit. Even without them the enzyme was more than a thousand times faster than water, thanks to other contacts.
= ΔΔG^‡ = RT ln\frac{k_{wt}}{k_{mut}} || Loss caused by a mutation
= ΔG_{int} = ΔΔG_{A}+ΔΔG_{B}-ΔΔG_{AB} || Interaction energy from a double change
@ carter1988 blow1969 hedstrom2002 carter1984
? The turnover of subtilisin after removing members of its catalytic triad.
+ Direct test of how residues work together.
+ Compares every variant with the reaction in water.
- Factors are rounded and hold for one substrate.
- Traces of natural enzyme can hide very low activities.
#two-substrate-kinetics
Most enzymes join two substrates. If both must be present at once, the reciprocal plots at several fixed amounts of the second one cross at a point. If the first substrate leaves a group on the enzyme and departs before the second arrives, the lines are parallel. Aminotransferases work in this ping-pong manner by storing the amino group on pyridoxal phosphate.
= v = \frac{V[\text{A}][\text{B}]}{K_{ia}K_b+K_b[\text{A}]+K_a[\text{B}]+[\text{A}][\text{B}]} || Both substrates bound together
= v = \frac{V[\text{A}][\text{B}]}{K_b[\text{A}]+K_a[\text{B}]+[\text{A}][\text{B}]} || Ping-pong
@ cleland1963 alberty1953 velick1962 segel1975
? The rate with two substrates and the pattern that reveals the mechanism.
+ The two families of mechanism are seen at a glance.
+ Apparent constants are given for any fixed second substrate.
- Cannot separate ordered from random binding.
- Inhibition by excess substrate or product is left out.
#nadh-hydride-transfer
Nicotinamide coenzymes carry a hydride, a hydrogen with two electrons, on one face of a ring. NADH gives it up and becomes aromatic NAD⁺. Westheimer and Vennesland showed that the transfer is direct and always to the same face. A proton takes part as well, so the balance depends on pH. NADH absorbs light at 340 nm and NAD⁺ does not, which makes hundreds of enzyme tests possible.
= ΔG' = ΔG'°+2.303RT(\text{pH}-7) || Effect of pH when one proton is taken up
= ΔG'° = -nFΔE'° || Link to the electrode potentials
= A_{340} = 6.22 c l || Light absorbed, c in mmol/L and l in cm
@ fisher1953 horecker1948 holbrook1975 alberty1994
? The direction and extent of a hydride transfer and the change in absorbed light.
+ Combines energetics with the signal seen in the laboratory.
+ Starting amounts on both sides can be chosen.
- Binding of the compounds to the enzyme is ignored.
- One value of the free energy is used for all ionic strengths.
#covalent-inhibitors
A covalent drug binds first and then reacts, often with a cysteine. The first step has a binding constant, the second a rate. Activity keeps falling with time, so a half-inhibitory concentration means little without the time. The ratio of the two constants measures efficiency. After the drug has left the blood its effect lasts until the cell has made new enzyme, as with aspirin, penicillin and several cancer medicines.
= k_{obs} = \frac{k_{inact}[\text{I}]}{K_I(1+[\text{S}]/K_m)+[\text{I}]} || Observed rate of bonding
= \frac{v}{v_0} = \frac{K_I'}{K_I'+[\text{I}]}e^{-k_{obs}t} || Activity over time
= θ = \frac{k_{obs}}{k_{obs}+k_{deg}} || Share bonded in the long run
@ kitz1962 singh2011 copeland2006 strelow2017 barf2012
? The loss of activity over time with an irreversible inhibitor.
+ Shows why time must be reported with the dose.
+ Making of new enzyme is included.
- Reaction of the drug with other proteins is not modelled.
- Reversible covalent drugs need one more step.
#enzyme-tunnelling
Hydrogen is light enough to behave as a wave and to appear on the far side of a barrier. Its chance falls steeply with distance and with the square root of mass, so deuterium lags far behind. Without tunnelling the ratio of rates is limited to about seven or eight at room temperature. Larger ratios that barely change with temperature are the mark of tunnelling at a well-kept distance; motions that shorten the distance bring the temperature dependence back.
= S^2 = exp(-\frac{mωr^2}{2ħ}) || Overlap of hydrogen on the two sides
= ⟨S^2⟩ = \frac{exp[-ar_0^2/(1+2aσ^2)]}{\sqrt{1+2aσ^2}},\quad a = \frac{mω}{2ħ} || Averaged over a swinging distance
= σ^2 = \frac{ħ}{2MΩ}coth\frac{ħΩ}{2k_BT} || Spread of the distance
@ knapp2002 klinman2013 kuznetsov1999 hammes2006 nagel2006
? The ratio of rates for hydrogen, deuterium and tritium in an enzyme.
+ Exact average over the motion for the ground vibrational states.
+ Shows both the size and the temperature dependence of the ratio.
- Excited vibrations of hydrogen are left out.
- The bond is treated as a perfect spring, which exaggerates large ratios.
#b12-radical-enzymes
In coenzyme B₁₂ a carbon is bound directly to cobalt by a bond of only about 130 kJ/mol. When it breaks evenly it leaves an adenosyl radical that takes a hydrogen from the substrate. The substrate radical then rearranges, for example by moving a whole thioester group. The enzyme speeds the breaking about a trillion-fold, yet keeps the two radicals close enough to recombine at the end.
= k = \frac{k_BT}{h}exp(\frac{ΔS^‡}{R}-\frac{ΔH^‡}{RT}) || Breaking of the bond in water
= k_{cat} = \frac{k_1k_2}{k_1+k_{-1}+k_2} || Turnover with return of the pair
= F = \frac{k_2}{k_{-1}+k_2} || Share of pairs that react on
@ hay1986 banerjee2003 halpern1985 finke1984 harkins1994
? The breaking of the cobalt–carbon bond in water and in an enzyme.
+ Measured activation values for the reaction in water.
+ Shows how the return of the pair limits the turnover.
- Enzyme rates are typical values.
- Coupling of the bond breaking to hydrogen transfer is not treated.
#allosteric-enzymes
Monod, Wyman and Changeux explained cooperation between binding sites by two shapes of the whole assembly. The tense shape is the usual one and binds substrate poorly. Substrate pulls the balance to the relaxed shape, so each molecule bound makes room for the next. Inhibitors that prefer the tense shape and activators that prefer the relaxed one move the curve sideways and let the cell control a pathway at one point.
= Y = \frac{α(1+α)^{n-1}+Lcα(1+cα)^{n-1}}{(1+α)^n+L(1+cα)^n} || Saturation of n sites
= L' = L(\frac{1+I/K_I}{1+A/K_A})^n || Effect of inhibitor and activator
= n_H = \frac{d ln[Y/(1-Y)]}{d ln[\text{S}]} || Hill coefficient
@ monod1965 koshland1966 blangy1968 gerhart1962 changeux2012
? The activity of a multi-part enzyme with substrate, inhibitor and activator.
+ Explains steep curves and their shift with one mechanism.
+ The Hill coefficient is computed and not assumed.
- All parts must change shape together.
- Cannot describe binding that becomes weaker with each molecule.
`);

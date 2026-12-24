/* Theory, equations and reference keys: acids, bases and reactivity. */
QSeq.notes(String.raw`
#curved-arrows
A curved arrow is a piece of bookkeeping. Its tail sits on a lone pair, a bond or an unpaired electron, and its head points to the atom or gap that receives it. A full head moves two electrons and a half head moves one. Because electrons are neither made nor lost, the total charge is the same before and after every step, and no carbon may end up with more than eight electrons around it. The arrows describe one elementary step at a time; the speed of that step is set by its barrier.
= \sum q_{before} = \sum q_{after} || Charge is conserved in every step
= q = V-N-\frac{B}{2} || Formal charge from valence electrons V, lone electrons N and bonding electrons B
= t_{1/2} = \frac{ln 2}{k},\quad k = \frac{k_BT}{h}exp(-\frac{ΔG^‡}{RT}) || Half-life from the barrier
@ kermack1922 eyring1935 clayden2012 anslyn2006
? The number of electrons that move, the bonds made and broken, and the charge on each side of a step.
+ Shows real structures with the arrows drawn, so the rules can be checked by counting.
+ Covers ions, radicals and reactions that go round a ring.
- Arrows show the change in bonding, not the path that the atoms follow.
- Only nine chosen steps are offered; it cannot predict the outcome of a new reaction.
#reaction-energy-diagram
The diagram plots free energy along a reaction. Peaks are transition states and dips are intermediates. If the intermediate stays rare, its concentration can be treated as steady, and the rate then depends on the two barriers together. In practice the highest point above the start decides. The balance between start and product depends only on the difference of the two ends, whatever lies between them.
= k_{obs} = \frac{k_1k_2+k_{-1}k_{-2}}{k_{-1}+k_2} || Approach to equilibrium with a rare intermediate
= k_i = \frac{k_BT}{h}exp(-\frac{ΔG_i^‡}{RT}) || Rate constant of each step
= K = exp(-\frac{ΔG°}{RT}) || Position of equilibrium
@ eyring1935 kozuch2011 laidler1983 anslyn2006
? The rate, the half-life and the final yield of a two-step reaction from its energies.
+ Separates what decides the speed from what decides the yield.
+ The slow step can be read off and then changed.
- The steady state fails when the intermediate is about as stable as the start.
- All steps are first order, so concentrations do not enter.
#transition-state-position
Hammond suggested that two states that follow each other and have nearly the same energy also have nearly the same structure. The transition state of a downhill step therefore resembles the start and that of an uphill step resembles the product. The Marcus equation turns the idea into numbers by crossing two equal parabolas. The position of the crossing also tells which part of a change in the product is felt in the barrier, as Bell, Evans and Polanyi had found.
= ΔG^‡ = ΔG_0^‡(1+\frac{ΔG°}{4ΔG_0^‡})^2 || Marcus equation
= α = \frac{∂ΔG^‡}{∂ΔG°} = \frac{1}{2}(1+\frac{ΔG°}{4ΔG_0^‡}) || Position of the transition state
= δΔG^‡ ≈ α δΔG° || Bell, Evans and Polanyi relation
@ hammond1955 marcus1968 evans1938 bell1936
? The height and position of a barrier as the energy of reaction changes.
+ One formula gives both the barrier and the share of a change that it feels.
+ Explains why slow, uphill steps are the selective ones.
- Two equal parabolas are a crude picture of real bonds.
- Reactions with unusual solvent changes do not follow the rule.
#acid-strength
The strength of an acid is the stability of its anion. Halogens and cyano groups pull electrons along the bonds and through space, which spreads the negative charge. The effect shrinks by roughly a factor of two to three in free energy with every carbon in between, and several groups act together almost additively. Each pKa unit is worth 5.7 kJ/mol at room temperature.
= \text{p}K_a = -log_{10}\frac{[\text{H}^+][\text{A}^-]}{[\text{HA}]} || Definition
= ΔG° = RT ln(10) \text{p}K_a || Free energy of ionization
= [\text{H}^+] = \frac{-K_a+\sqrt{K_a^2+4K_ac}}{2} || A weak acid alone in water
@ taft1953 hansch1991 perrin1981 lide2005
? The pKa, the pH and the degree of ionization of substituted acids.
+ Uses measured values, so the size of each effect is real.
+ Distance and number of groups can be compared directly.
- Interactions between ions are ignored, which matters above about 0.01 mol/L.
- The strongest acids in the list are known less exactly.
#acid-base-equilibrium
A proton moves to whichever base holds it more tightly. The equilibrium constant is ten to the power of the difference in pKa between the acid formed and the acid used. Two units are enough for a nearly complete reaction in one direction. Water limits what can be used in it: anything stronger than hydronium hands over its proton to water and anything more basic than hydroxide takes one.
= K = 10^{\text{p}K_a(\text{HB}) - \text{p}K_a(\text{HA})} || Equilibrium constant of the transfer
= \frac{x^2}{(a-x)(b-x)} = K || Amount transferred x from a and b
= ΔG = -2.303RT ΔpK_a || Free energy of the transfer
@ bronsted1923 bordwell1988 perrin1981 anslyn2006
? The direction and extent of a proton transfer between two chosen partners.
+ Works with one number for each acid.
+ Shows which bases can make a given anion.
- Values above 20 depend on the solvent and the method and differ between tables.
- Pairing of ions, which can shift the balance in organic solvents, is not included.
#intermediate-stability
Breaking a C–H bond can leave a cation, a radical or an anion. Neighbouring C–H bonds lean over and share their electrons with an empty or half-filled orbital, so methyl groups steady cations strongly and radicals moderately. Anions gain nothing from this in the gas phase, where size matters instead. Allyl and benzyl groups help all three by spreading the charge or the electron over several carbons.
= \text{R–H} → \text{R}^+ + \text{H}^-:\quad ΔH = HIA || Hydride affinity of the cation
= \text{R–H} → \text{R}^• + \text{H}^•:\quad ΔH = BDE || Bond energy, for the radical
= ln\frac{k_a}{k_b} = \frac{α δΔH}{RT} || Rate ratio when a share α is felt in the barrier
@ blanksby2003 lossing1979 bartmess1979 olah1995
? Gas-phase energies of cations, radicals and anions made from the same C–H bonds.
+ The three kinds can be compared side by side.
+ Links stability to selectivity through one adjustable share.
- Solvents reduce the differences between ions greatly.
- Values from different sources differ by one to three kcal/mol.
#resonance-energy
Hydrogenation turns every double bond into single bonds and gives out heat. If the bonds were independent the heats would add. Benzene releases about 151 kJ/mol less than three cyclohexenes, so it starts that much lower. The rule of 4n + 2 electrons in a flat ring tells which rings have this extra stability. The size of the number depends on what is chosen as the reference.
= E_{res} = nΔH(\text{C=C})-ΔH_{obs} || Extra stability from heats of hydrogenation
= N_π = 4n+2 || Hückel rule for an aromatic ring
= E = α+2β cos\frac{2πk}{N} || Hückel energies of a ring of N atoms
@ kistiakowsky1936 huckel1931 schleyer1996 cyranski2005
? The heat released on adding hydrogen and the stability it reveals.
+ Rests on a simple calorimetric measurement.
+ Shows that the answer depends on the reference chosen.
- Strain and other effects are mixed into the same number.
- Heats measured in solution and in the gas phase differ slightly.
#nucleophile-strength
Swain and Scott gave each nucleophile a number n, from its rate with methyl bromide in water, and each substrate a sensitivity s. The logarithm of the relative rate is their product. Large, easily distorted atoms such as sulfur and iodine are strong nucleophiles in water even though they are weak bases, partly because small ions are wrapped in hydrogen bonds that must be torn off first.
= log_{10}\frac{k}{k_0} = s n || Swain and Scott equation
= \frac{P_a}{P_b} = \frac{10^{s n_a}[a]}{10^{s n_b}[b]} || Products from two competing nucleophiles
@ swain1953 pearson1968 parker1969 mayr1994
? Relative rates of attack and the share of product each nucleophile takes.
+ One number for each reagent covers many reactions.
+ Shows how water competes through its high concentration.
- Holds for water; the order changes in solvents without O–H bonds.
- Crowded or strongly electron-poor substrates do not follow the line.
#mayr-reactivity
Mayr and co-workers measured thousands of reactions between coloured cations and nucleophiles. All fit one line with a number E for the electrophile and two numbers, N and s, for the nucleophile. A reaction is too slow at room temperature if E + N is below about −5. Near ten billion per second the partners react whenever they meet and the line levels off.
= log_{10}k(20 °\text{C}) = s_N(N+E) || Mayr and Patz equation
= ΔG^‡ = RT ln\frac{k_BT}{hk} || Barrier from the rate constant
= t_{1/2} = \frac{ln 2}{k[\text{Nu}]} || Half-life with excess nucleophile
@ mayr1994 mayr2001 mayr2005 ritter1972
? A predicted second-order rate constant for a chosen pair.
+ Covers about thirty powers of ten with three numbers.
+ Tells whether a reaction is possible before trying it.
- Usual error is a factor of ten to a hundred.
- Attack on ordinary alkyl halides needs an extra parameter.
#leaving-groups
In an ionization the leaving group takes the bonding electrons with it. The more comfortably it carries them, the faster it goes. Weak bases, the anions of strong acids, are therefore the best leaving groups. The match with pKa is not exact, because the strength of the bond to carbon and the solvation of the ion also count. Sulfonates such as tosylate and triflate turn a poor leaving group, hydroxide, into an excellent one.
= \text{R–X} → \text{R}^+ + \text{X}^- || Ionization
= ΔΔG^‡ = RT ln\frac{k_a}{k_b} || Difference in barrier between two leaving groups
= k_X = k_{\text{Cl}}·\frac{k_X}{k_{\text{Cl}}} || Rate scaled from chloride
@ noyce1972 streitwieser1956 carey2007 bentley1995
? Relative rates of ionization with ten leaving groups on the same carbon.
+ All values belong to one system and one temperature.
+ Comparison with pKa shows both the trend and the exceptions.
- The spread is smaller in SN2 reactions than in ionization.
- The slowest values were extended from higher temperature.
`);

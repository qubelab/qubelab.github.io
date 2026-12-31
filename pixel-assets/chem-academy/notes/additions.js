/* Theory, equations and reference keys: additions, carbonyls and aromatics. */
QSeq.notes(String.raw`
#markovnikov-addition
Markovnikov noticed that the hydrogen of HX goes to the carbon that already has more hydrogens. The reason is the cation formed on the way: the proton adds so that the positive charge sits on the more substituted carbon. Kharasch and Mayo found that traces of peroxide turn the result round for HBr. Then a bromine atom adds first, again leaving the more stable intermediate, which is now a radical.
= \frac{[M]}{[aM]} = exp(\frac{βΔΔG}{RT}) || Ratio from the stability of the intermediates
= \text{Br}^•+\text{CH}_2\text{=CHR} → \text{BrCH}_2\text{–}\text{CHR}^• || First step of the radical chain
@ markownikoff1870 kharasch1933 hughes2006 mayo1986
? The position of bromine after adding HBr with and without peroxide.
+ Explains both results by the same principle.
+ The share of each path can be set.
- The energies felt in the transition state are estimates.
- Rearrangement of the cation is not included.
#diene-addition
Adding a proton to butadiene gives a cation whose charge is shared by two carbons. Bromide attacks the nearer one faster, which gives the 1,2-product, but the 1,4-product has the more substituted double bond and is more stable. In the cold the ratio of the rates is preserved. With time or warmth the products ionize again and the mixture moves to equilibrium.
= x(t) = x_{eq}+(x_0-x_{eq})e^{-(k_f+k_r)t} || Approach to equilibrium
= x_0 = \frac{1}{1+e^{-ΔΔG^‡/RT}} || Ratio when only speed counts
= x_{eq} = \frac{1}{1+e^{ΔG/RT}} || Ratio at equilibrium
@ kharasch1936 nordlander1979 hatch1951 anslyn2006
? The ratio of 1,2- to 1,4-product as time and temperature change.
+ Kinetic and thermodynamic control appear in one curve.
+ The time needed to pass from one to the other is explicit.
- The barrier for the return is chosen to fit the known result.
- Details of the solvent and of ion pairs are left out.
#carbonyl-hydration
Water adds to a carbonyl group to give a carbon with two OH groups. Alkyl groups steady the C=O and crowd the hydrate, so ketones hardly react. Groups that pull electrons make the carbonyl carbon hungry and favour the hydrate. The same order governs the speed of attack by other nucleophiles. The hydrate of chloral can even be isolated as crystals.
= K_h = \frac{[\text{RCH(OH)}_2]}{[\text{RCHO}]} || Hydration constant, water included
= x = \frac{K_h}{1+K_h} || Share of hydrate in water
@ bell1966 guthrie1975 greenzaid1967 anslyn2006
? The share of hydrate for six carbonyl compounds in water.
+ Spans nine powers of ten with measured constants.
+ Shows how much free carbonyl is left to react.
- Constants from different methods differ by up to a factor of two.
- Dimers and chains of formaldehyde are ignored.
#imine-formation
Jencks showed that an amine and a carbonyl compound react in two stages: attack of the free amine, then acid-catalysed loss of water. At high pH there is too little acid for the second stage. At low pH the amine is protonated and cannot attack. The slow step changes in between, and the rate has a maximum near pH 4 to 5 for weakly basic amines. Enzymes that use pyridoxal phosphate rely on the same chemistry.
= k_{obs} = \frac{k_1f_Nk_d[\text{H}^+]}{k_{-1}+k_d[\text{H}^+]} || Attack followed by loss of water
= f_N = \frac{1}{1+10^{\text{p}K_a-\text{pH}}} || Share of free amine
@ jencks1959 cordes1962 sayer1974 jencks1969
? The rate of imine formation across the pH scale.
+ Shows that a bell shape can come from a change of the slow step.
+ Each limit is drawn as a separate line.
- Direct acid catalysis of the attack is left out.
- Rate constants are rounded and only resemble hydroxylamine.
#acyl-substitution
Acyl compounds react by addition and loss: the nucleophile adds to the C=O, and the leaving group is then expelled. Their order of reactivity follows how much the attached atom gives electrons to the carbonyl group and how well it leaves. Chlorides are at the top and amides, the bonds of proteins, at the bottom. Acid, water and base each provide a path, so lifetime against pH has the shape of a hill.
= k_{obs} = k_H[\text{H}^+]+k_w+k_{OH}[\text{OH}^-] || Three paths of hydrolysis
= t_{1/2} = \frac{ln 2}{k_{obs}} || Lifetime
@ mabey1978 bracher2011 bender1960 radzicka1996
? The lifetime in water of five acyl compounds at any pH.
+ Puts laboratory reagents and biological compounds on one scale.
+ Shows which path matters at each pH.
- The value for acetyl chloride is rough.
- Buffers can speed the reaction further.
#esterification
Berthelot and Péan de Saint-Gilles found that acid and alcohol never react completely, whichever side they start from. The constant for acetic acid and ethanol is close to four. An excess of one partner or the removal of water shifts the result without changing the constant. A strong acid as catalyst only shortens the time needed.
= K = \frac{[\text{ester}][\text{H}_2\text{O}]}{[\text{acid}][\text{alcohol}]} || Equilibrium constant
= \frac{x(w+x)}{(a-x)(b-x)} = K || Amount of ester x
= \frac{dx}{dt} = \frac{k}{V}[(a-x)(b-x)-\frac{x(w+x)}{K}] || Approach to equilibrium
@ berthelot1862 fischer1895 guldberg1879 otera1993
? The yield of ester for any starting mixture, with or without removal of water.
+ Shows the effect of excess and of removing water.
+ Separates the final yield from the speed.
- The mixture is treated as ideal.
- Removing water is entered as a fixed share.
#enolate-selectivity
A ketone with two different sides can lose a hydrogen from either. A bulky base in the cold takes the more exposed one and the reaction stops there. If free ketone is present the enolates pass protons to and fro until the more stable, more substituted enolate dominates. Order of mixing, temperature and the exact amount of base therefore decide which side reacts next.
= \frac{[K]}{[T]} = e^{ΔΔG^‡/RT} || Ratio when only speed counts
= k_{ex} ∝ [\text{ketone}]_{free} || Exchange needs free ketone
= x(t) = x_{eq}+(x_0-x_{eq})e^{-k_{ex}t} || Drift towards equilibrium
@ house1965 ireland1976 stork1968 evans1984
? The ratio of the two enolates of 2-methylcyclohexanone.
+ Shows why a few per cent too little base matters.
+ Time and temperature can be varied together.
- The exchange barrier is an estimate.
- Clusters formed by lithium enolates are ignored.
#aldol-equilibrium
Under basic conditions one carbonyl compound attacks another. With aldehydes the balance lies on the side of the product. With ketones two crowded partners must join and the balance lies on the side of the starting material. Loss of water gives a conjugated double bond and can pull the reaction through. Nature runs the reaction in both directions: aldolase splits a sugar in glycolysis and builds one in the opposite pathway.
= K = \frac{[\text{aldol}]}{[\text{A}]^2} || Equilibrium constant of the addition
= c = [\text{A}]+2K(1+K_d)[\text{A}]^2 || Balance of material, with loss of water
= x = 1-\frac{[\text{A}]}{c} || Share that has joined
@ guthrie1978 guthrie1991 heathcock1991 schetter2004
? The share of an aldehyde or ketone that joins with itself.
+ Explains the different behaviour of aldehydes and ketones.
+ The pull of a following step can be added.
- Further reactions to longer chains are left out.
- Mixed reactions between two different partners are not covered.
#aromatic-substitution
Electrophiles replace a hydrogen on benzene by way of a cation in which the ring has lost its aromatic character. A group already on the ring steadies or upsets that cation, most strongly when the charge sits next to it. Alkyl groups help and direct to ortho and para. Nitro groups harm and leave meta as the least bad choice. Halogens slow the reaction, yet still direct to ortho and para, because their lone pairs help at those positions.
= f_p = \frac{6k_{ArX}·(\%_p/100)}{k_{benzene}} || Partial rate factor of the para position
= \frac{k_{ArX}}{k_{benzene}} = \frac{2f_o+2f_m+f_p}{6} || Overall rate
@ brown1958 olah1971 ingold1931 stock1963 galabov2016
? The products and the relative rate of nitration of four substituted benzenes.
+ Separates the reactivity of each position from the number of positions.
+ Uses measured factors.
- The factors hold for nitration under one set of conditions.
- Very reactive rings react on every encounter, which hides their selectivity.
#directing-effects
When a ring carries two groups their effects on the barrier add, so the factors for each position multiply. If both favour the same carbon the result is clean. If they disagree the more strongly activating group usually wins, but when the products come out close the estimate can pick the wrong carbon: for 4-chlorotoluene it favours the place next to chlorine, while nitration gives about two thirds of the isomer next to methyl. Positions between two groups are often blocked. A clear result is good enough to plan a synthesis and to decide in which order groups should be put on the ring.
= f_i = f_i^{(1)}f_i^{(2)} || Additive effects on the free energy
= x_i = \frac{f_i}{\sum_jf_j} || Share of attack at carbon i
@ stock1963 brown1958 galabov2016
? The share of attack at each free carbon of a ring with two groups.
+ Works for any pair from the list and all three arrangements.
+ Shows clearly when two groups disagree.
- Crowding between two neighbouring groups is not included.
- Very small factors for nitro groups are uncertain.
`);

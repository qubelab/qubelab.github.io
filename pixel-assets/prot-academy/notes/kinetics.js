/* Theory, equations and reference keys: folding kinetics. */
QSeq.notes(String.raw`
#two-state-kinetics
A protein with no intermediates relaxes to equilibrium with a single rate constant, and that rate is the sum of the folding and unfolding rates rather than either one. The consequence is practical: a refolding experiment deep in water measures the folding rate alone, because unfolding is negligible there, and an unfolding experiment in strong denaturant measures the unfolding rate alone. The two meet at the midpoint of the equilibrium transition, where the relaxation is slowest and the amplitude largest. Stopped-flow mixing has a dead time of about a millisecond, so anything faster than a thousand per second needs a temperature jump or a laser.
= k_{obs} = k_f + k_u || Relaxation rate of a two-state system
= K_{eq} = \frac{k_f}{k_u} || Equilibrium from the two rates
= f(t) = f_{∞}+(f_0-f_{∞})exp(-k_{obs}t) || Single exponential relaxation
@ fersht1999 jackson1991 eigen1963 roder2004 bieri1999
? The relaxation of a two-state protein after a jump, and the rate that would be measured.
+ Makes the sum rule explicit, which is the commonest source of confusion in the field.
+ Shows when the reaction is too fast for the instrument.
- Only one kinetic phase is allowed.
- Instrument response and mixing artefacts are not modelled.
#chevron-plot
Plotting the logarithm of the observed rate against denaturant gives a V whose arms are the folding and unfolding rates. The slopes are kinetic m values, and their ratio gives the Tanford β value: the fraction of the surface already buried at the top of the barrier, which for small single-domain proteins is usually between zero point six and zero point nine. The equilibrium stability can be read from the chevron in two independent ways, from the ratio of the rates and from the crossing point, and when they disagree the two-state assumption has failed. A curved arm, a rollover, usually means an intermediate accumulates or the transition state moves.
= ln k_{obs} = ln(k_f^{\text{H}_2\text{O}}e^{-m_fc}+k_u^{\text{H}_2\text{O}}e^{m_uc}) || The chevron
= β_T = \frac{m_f}{m_f+m_u} || Tanford beta of the transition state
= ΔG = RT ln\frac{k_f}{k_u} || Stability from the two rates
@ jackson1991 matthews1993 fersht1999 sanchez2003 otzen1999
? The denaturant dependence of folding and unfolding rates and how compact the transition state is.
+ Both arms and their slopes are explicit, so the Tanford value is read the way an experiment reads it.
+ A rollover can be switched on to see how it is diagnosed.
- The rollover is imposed rather than derived from an intermediate.
- Assumes the two linear free energy relations hold over the whole range.
#phi-value-analysis
Mutate a residue, measure how much it slows folding and how much it destabilises the protein, and the ratio says whether the interactions that residue makes are present at the top of the barrier. A value of one means the structure around it is as well formed in the transition state as in the folded protein, zero means it has not formed yet. Chymotrypsin inhibitor 2, mutated at dozens of positions, gave mostly low and scattered values with a few high ones, which is where the picture of a diffuse nucleus with a defined core came from. Values outside zero to one usually mean the mutation changed the pathway rather than reported on it, and mutations that destabilise by less than about half a kilocalorie per mole give ratios too noisy to use.
= φ = \frac{ΔΔG^‡_{f}}{ΔΔG_{eq}} || Definition of a phi value
= ΔΔG^‡ = RT ln\frac{k_f^{WT}}{k_f^{mut}} || Change in the folding barrier
= ΔΔG_{eq} = ΔG_{WT}-ΔG_{mut} || Change in stability
@ matouschek1989 fersht1992 fershtsato2004 itzhaki1995 raleigh2003
? Whether the structure around a mutated residue has formed by the time the transition state is reached.
+ Builds the whole set as well as a single mutation, which is how the analysis is used.
+ The slope across the set gives a global beta for comparison.
- Mutations are assumed not to change the pathway.
- Small destabilisations give unreliable ratios, which the scatter here only hints at.
#contact-order
Proteins whose contacts are mostly between residues close in sequence fold in microseconds; proteins stitched together from distant parts of the chain take seconds. Plaxco, Simons and Baker found that the logarithm of the folding rate falls almost linearly with relative contact order across unrelated small proteins, while chain length hardly matters at all. Helical bundles sit at the fast end and β sandwiches at the slow end, and the famous microsecond folders are all helical. The speed limit itself, of order a microsecond per hundred residues, comes from how fast a chain can diffuse into contact at all.
= CO_{rel} = \frac{1}{LN}\sum_{ij}|i-j| || Relative contact order
= log k_f = a - b\,CO_{rel} || The empirical correlation
= k_{limit} ≈ \frac{10^8}{N}\,\text{s}^{-1} || Speed limit for N residues
@ plaxco1998 baker2000 kubelka2004 ivankov2003 hagen1996
? The folding rate expected from the topology of a protein, and how close it is to the speed limit.
+ Compares the predicted rate with the chain-length speed limit.
+ Topology classes are offered as presets, which is how the correlation is usually drawn.
- An empirical correlation with real scatter of about an order of magnitude.
- Contact order is given rather than computed from a structure.
#folding-funnel
If a chain had to try every conformation in turn it would never fold, which is Levinthal's point: a hundred residues with three states each gives ten to the forty-seven shapes and a search time longer than the age of the universe by eighteen orders of magnitude. Folding is not a search. The landscape slopes towards the folded state, so each correct contact is more likely than incorrect ones, and the many routes down the funnel are what make the process fast. What is left of the paradox is roughness: traps on the way down slow folding by a factor that grows as the square of the roughness in thermal units, and a nucleation barrier adds the rest of the time.
= N_{\text{conf}} = c^{\,n} || Number of conformations
= t_{\text{Levinthal}} = c^{\,n}τ_0 || Blind search time
= t_{\text{fold}} = τ_0\frac{n}{p}exp(\frac{Δ^2}{2}) exp(ΔG^‡) || Guided search with roughness and a barrier
@ levinthal1969 bryngelson1995 onuchic1997 dill1997 wolynes1995
? How long a blind search would take, and what a bias and a barrier do to that number.
+ Puts the Levinthal estimate and the guided estimate side by side.
+ Roughness and the nucleation barrier are separate, so their contributions can be compared.
- The guided search is a caricature rather than a landscape calculation.
- Roughness enters through the Bryngelson and Wolynes factor only.
#burst-phase
Mix a protein with buffer and a large part of the signal change is often over before the instrument can look. Whether that burst is a real intermediate or the unfolded chain simply contracting in better solvent is settled by how its amplitude changes with denaturant: a cooperative, sigmoidal dependence means a state, a smooth drift means a continuous collapse. The argument over apomyoglobin and cytochrome c ran for years on exactly this point and was settled by faster instruments: continuous-flow mixing and laser temperature jumps brought the dead time down from milliseconds to microseconds.
= S(t) = A_f(1-e^{-k_ft}) + A_s(1-e^{-k_st}) || Two-phase kinetics
= A_{\text{burst}} = S(t_{\text{dead}}) || Signal lost in the dead time
= t_{\text{dead}} = \frac{V}{Q} || Dead time from volume and flow
@ roder1988 shastry1998 jacob1997 krantz2002 eaton2000
? How much of a folding reaction is over before the first measurement, and how to tell a real intermediate from collapse.
+ Shows the dead time as an explicit parameter and what it costs.
+ Names the experimental test that distinguishes the two explanations.
- The two phases are imposed rather than derived from a mechanism.
- Mixing artefacts in the first few hundred microseconds are not modelled.
#proline-isomerisation
Refolding curves often have a tail that takes a minute and has nothing to do with the fold: it is a proline turning over. In the unfolded chain each X-Pro bond sits cis some ten per cent of the time, so a protein with several prolines has a sizeable fraction of molecules with at least one in the wrong form, and those molecules cannot finish folding until it isomerises over a twenty kilocalorie per mole barrier. Ribonuclease A refolds in two phases whose amplitudes match the proline statistics, which is how the explanation was found, and cells keep prolyl isomerases that speed the step up a hundredfold.
= f_{\text{fast}} = (1-p_{cis})^{n} || Molecules with every proline already correct
= k_{obs} = k_{iso} + k_{cat}[\text{E}] || Isomerisation with an enzyme present
= t_{1/2} = \frac{ln 2}{k_{obs}} || Half-life of the slow phase
@ brandts1975 schmid1978 kiefhaber1992 fischer1989 lu2007
? The size and speed of the slow refolding phase caused by proline isomerisation.
+ The amplitude is computed from the proline statistics rather than fitted.
+ An isomerase can be added to see how much it helps, and the temperature can be changed.
- All prolines are treated as equivalent.
- Native-state proline isomerisation, which some proteins use as a switch, is not covered.
#chaperone-cycle
A chaperone folds nothing. It binds a chain that is heading for aggregation, holds it, and releases it to try again, paying in ATP for each attempt. The yield comes from repetition: if a molecule has a one-in-ten chance of folding and a one-in-five chance of aggregating on each attempt, then with enough attempts a third of the molecules fold, and the cost is several cycles of seven ATP each. GroEL also encloses its substrate, which raises the chance of success per attempt by keeping other chains away, and the distinction between passive release and active encapsulation is still argued over.
= Y = \sum_{i=0}^{N-1}(1-f-a)^i f || Yield after N attempts
= Y_{∞} = \frac{f}{f+a} || Yield with unlimited attempts
= \text{ATP} = n_{\text{cycles}}A || Cost per folded molecule
@ hartl2011 todd1996 rye1997 thirumalai2001 horwich2011
? The yield of folded protein from repeated chaperone cycles and what it costs in ATP.
+ Treats the cycle as the kinetic partitioning that measurements support.
+ Reports the ATP spent, which is the part usually left out.
- Encapsulation, which changes the per-attempt probability, is not modelled separately.
- Substrate binding is assumed to be fast and complete.
#single-molecule-folding
Pull on the two ends of a protein with optical tweezers and it unfolds in a single step of tens of nanometres. Hold the force near the point where folded and unfolded are equally likely and the molecule hops between them for as long as you watch, giving both rates directly. The Bell relation makes the logarithm of each rate linear in force, with slopes that give the distances from each state to the barrier, and those two distances must add up to the extension released. Titin was the first protein studied this way and its domains need about two hundred piconewtons when pulled quickly.
= k_u(F) = k_u^0 exp(\frac{Fx_u}{k_BT}) || Unfolding rate under force
= k_f(F) = k_f^0 exp(-\frac{Fx_f}{k_BT}) || Refolding rate under force
= F_{1/2} = \frac{ΔG}{x_u+x_f} || Force where the two states are equal
@ bell1978 evansritchie1997 cecconi2005 rief1997 zoldak2013
? The lifetimes of the folded and unfolded states under force, and the force at which a molecule hops.
+ The two rates are made consistent with the stability, as they must be.
+ Simulates a real trajectory with a fixed seed, so hopping can be counted.
- A single sharp barrier is assumed, with no elasticity of the unfolded chain.
- The handles and the trap stiffness of a real experiment are not included.
#activation-thermodynamics
Folding rates often fall as the temperature rises, which no ordinary barrier can do. The reason is the same heat capacity that bends the stability curve: the transition state buries hydrophobic surface, so the activation heat capacity is negative, the activation enthalpy falls with temperature and the Arrhenius plot curves over. Several small proteins fold fastest near forty degrees and more slowly on either side. Fitting such data to a straight line gives an activation energy that changes with the range fitted, which is a warning rather than a result.
= k = k_0 exp(-\frac{ΔG^‡}{RT}) || Transition state theory
= ΔH^‡(T) = ΔH^‡_0 + ΔC_p^‡(T-T_0) || Activation enthalpy with a heat capacity
= E_a = RT^2\frac{d ln k}{dT} || Apparent Arrhenius energy
@ oliveberg1995 scalley1997 chen1989 kuhlman1998 segel1998
? How a folding rate changes with temperature when the barrier has a heat capacity of its own.
+ The curvature comes out of the model rather than being fitted.
+ Reports the apparent Arrhenius energy, which is what an experiment would quote.
- The prefactor is taken as temperature-independent.
- A single barrier is assumed over the whole range.
`);

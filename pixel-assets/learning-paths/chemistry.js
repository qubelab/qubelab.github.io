/* Learning path; the format is described in core.js. Answers are checked by self-test.js against the experiments. */
QPath.add('chemistry',`
T From the Chemical Bond to ATP
L Beginner to intermediate
I What holds atoms together, why reactions run, how enzymes speed them up, and how food becomes the energy currency of the cell. Twelve steps from one bond to a rotating molecular motor.
B School chemistry.
G Read an energy diagram and predict rate and equilibrium.
G Explain Michaelis–Menten kinetics in your own words.
G Follow the energy from NADH to ATP with numbers.
@ qchem_bonds#molecular-orbital-valence-bond | What is a bond?
W Two electrons shared by two atoms: that is the simple picture. Two famous theories describe it differently, and the truth is a mixture.
D Stretch the bond from 0.74 to 3 Å. Watch what each theory says about the share of H⁺H⁻.
Q What is wrong with simple molecular orbital theory when H₂ is pulled apart?
+ It keeps an equal share of ions, H⁺H⁻, even at large distance.
- It gives no bond at all.
- It loses one of the electrons.
- It makes the two atoms different elements.
X Two separated hydrogen atoms are neutral. The simple orbital picture lets both electrons sit on one atom half of the time.
N The atoms are 2 Å apart. What is the ionic share in the best curve here (CI)? || R:Distance (Å) := 2 || Ionic share, CI (%) || 4.7126 || 3
X It is {a} %, much less than at the normal bond length. The electrons avoid each other more and more.
K A bond is shared electrons, and the two electrons avoid each other. Good theories include both.
@ chem_reactivity#reaction-energy-diagram | Mountains between valleys
W Two questions matter for every reaction: how far does it go, and how fast? One diagram answers both.
D Lower the first barrier, then the energy of the product. See which change acts on the speed and which on the final amount.
Q A catalyst lowers the barrier. What happens to the equilibrium constant?
+ Nothing; it depends only on the energies of start and product.
- It becomes larger.
- It becomes smaller.
- It becomes exactly 1.
X A catalyst speeds up both directions equally.
N The first barrier is 75 kJ/mol. What is the forward rate constant? || a:First barrier (kJ/mol) := 75 || Rate constant forwards (per s) || 0.39772 || 3
X It is {a} per second, about fifty times faster than with 85 kJ/mol.
K The highest point sets the speed. The two ends set the equilibrium.
@ chem_reactivity#acid-base-equilibrium | The proton goes downhill
W Moving a proton is the most common step in biochemistry. The pKa values predict where it goes.
D Try acetic acid with several bases. Find a pair where the proton stays at home.
Q An acid with pKa 5 meets a base whose conjugate acid has pKa 9. Where does the equilibrium lie?
+ On the side of the transferred proton, by a factor of about 10⁴
- On the side of the start, by a factor of about 10⁴
- Exactly in the middle
- It cannot be predicted from pKa values
X The proton ends on the stronger base. The difference of the pKa values is the logarithm of the constant.
N Acetic acid meets ammonia. What is the logarithm of the equilibrium constant? || b:Base := ammonia || log₁₀ of the equilibrium constant || 4.49 || 2
X It is {a}, the difference between the two pKa values.
K The difference in pKa is the exponent of the equilibrium constant.
@ chem_substitution#sn2-reaction | A reaction step by step
W Now a real mechanism: one group arrives while another leaves. The rate tells us how it happens.
D Compare methyl, ethyl, isopropyl and neopentyl. Then double the nucleophile.
Q The rate doubles when the nucleophile is doubled, and also when the bromide is doubled. What does this show?
+ Both molecules take part in the slowest step.
- The reaction is at equilibrium.
- The bromide leaves first, on its own.
- A radical chain is running.
X This is the meaning of the 2 in SN2: two molecules in the decisive step.
N How much faster does methyl bromide react than ethyl bromide? || s:Group on bromine := methyl || Rate relative to ethyl || 30 || 2
X It is about {a} times faster. Less crowding makes the attack from behind easier.
K Rate laws show who takes part. Crowding slows an attack from behind.
@ stat_rates#arrhenius-plot | Heat and speed
W Reactions speed up when warmed. How much tells you the height of the barrier.
D Fit the data and compare the error of the barrier with the error of the prefactor.
Q What do you read from the slope of an Arrhenius plot?
+ The activation energy
- The equilibrium constant
- The concentration of the catalyst
- The energy of the product
X The slope of ln k against 1/T is −E/R.
N A reaction has an activation energy of 50 kJ/mol at about 300 K. How much faster is it at 10 K more? || r:Reaction := Your own; E:Your own activation energy (kJ/mol) := 50 || Speed-up for 10 K more || 1.9091 || 2
X It is {a} times faster. This is the origin of the rule “ten degrees double the speed”, which holds only for barriers near 50 kJ/mol.
K High barriers react strongly to temperature. The Arrhenius slope measures them.
@ stat_networks#michaelis-menten | Enzymes get busy
W Enzymes make life fast, but each one can handle only one substrate at a time. This gives the most famous curve of biochemistry.
D Raise the substrate from 1 to 200 µM and watch the rate level off.
Q What does the Michaelis constant tell you?
+ The substrate concentration at which the rate is half of the largest rate
- The largest rate of the enzyme
- The number of enzyme molecules
- The equilibrium constant of the reaction
X At this concentration half of the enzyme is occupied in the steady state.
N The turnover number is raised to 100 per second. What is the Michaelis constant? || k:Turnover number (1/s) := 100 || Michaelis constant (µM) || 15 || 2
X It is {a} µM, while the dissociation constant is still 5 µM. The two agree only when the chemical step is slow.
K Low substrate: the rate follows the substrate. High substrate: every enzyme is busy.
@ chem_enzymes#serine-protease-burst | Catching the middle
W An enzyme can hold on to a part of its substrate. A quick burst of product gives this hidden step away.
D Look at the first seconds and at the slow line after them. Then change the rate of the second step.
Q The first product appears in a fast burst and then slowly. What does this show?
+ The first step is fast, and a later step is slow.
- The enzyme is destroyed after one turnover.
- The substrate is used up in the burst.
- The first step is the slowest one.
X All enzyme molecules quickly do the first step once and then wait for the slow release.
N Twice as much enzyme, 20 µmol/L, is used. How large is the burst? || e:Enzyme (µmol/L) := 20 || Size of the burst (µmol/L) || 19.632 || 2
X It is {a} µmol/L, nearly one product for each enzyme. The burst counts working enzyme molecules.
K Fast measurements reveal intermediates that steady rates hide.
@ chem_metabolism#reaction-coupling | Paying with ATP
W Many reactions of life run uphill. Cells pay for them by coupling them to a reaction that runs strongly downhill.
D Look at the sum with ATP and without any driving reaction. Then lower the ratio of ATP to ADP.
Q Why does ATP release more energy in a cell than under standard conditions?
+ The cell keeps ATP far above its equilibrium with ADP and phosphate.
- The phosphate bonds are longer in a cell.
- The cell is warmer than the laboratory.
- Enzymes add energy to ATP.
X An enzyme cannot change the free energy. The concentrations do it, and keeping them costs food.
N The donor ratio is raised to 5000 per mol/L. What is the free energy of the driving reaction? || n:Donor over its product, times phosphate where split off (mol/L)⁻¹ := 5000 || Driving reaction, here (kJ/mol) || -52.464 || 1
X It is {a} kJ/mol. Each factor of ten adds about 6 kJ/mol.
K Coupled reactions add their free energies. ATP is useful because it is kept far from equilibrium.
@ chem_metabolism#glycolysis-energetics | Ten steps with sugar
W Glycolysis splits glucose and earns the first ATP. Only a few of its steps really drive it.
D Find the three steps far downhill. They are the ones the cell controls.
Q Why are the steps far from equilibrium the usual control points?
+ They run in one direction, so changing the enzyme changes the flow.
- They need no enzyme.
- They are the fastest in both directions.
- They have no product.
X A step close to equilibrium runs quickly both ways, and more enzyme changes little.
N ATP falls to 1 mmol/L, ADP rises to 1 mmol/L and phosphate to 5 mmol/L. What does splitting ATP release now? || a:ATP (mmol/L) := 1; d:ADP (mmol/L) := 1; p:Phosphate (mmol/L) := 5 || ATP splitting here (kJ/mol) || -44.163 || 1
X It releases {a} kJ/mol, much less than in the healthy cell.
K Most steps sit near equilibrium; a few drive the whole pathway.
@ cell_energetics#redox-potentials | Electrons fall to oxygen
W Most ATP does not come from glycolysis. It comes from electrons that fall from NADH to oxygen.
D Start with NADH and oxygen, then try succinate. Compare the energy released.
Q Why does succinate yield less ATP than NADH?
+ Its electrons start at a higher potential, so they fall less far.
- It carries no electrons.
- It reacts only without oxygen.
- Its electrons are heavier.
X Less energy means that fewer protons are pumped: about 6 instead of 10 per electron pair.
N The donor is succinate and the acceptor oxygen. What is the potential difference? || a:Donor := Succinate/fumarate || Potential difference (mV) || 790 || 2
X It is {a} mV, compared with 1140 mV from NADH.
K Free energy = charge moved × difference in potential.
@ cell_energetics#proton-motive-force | A battery made of protons
W The energy of the electrons is stored as a difference in voltage and pH across a membrane.
D Start with a mitochondrion: 160 mV and 0.75 pH units. Then set 20 mV and 3 pH units, as in a chloroplast, and compare the totals.
Q Which two parts make up the proton-motive force?
+ The membrane voltage and the pH difference
- The temperature and the pressure
- The ATP and the ADP concentration
- The oxygen and the carbon dioxide level
X At body temperature one pH unit is worth about 61 mV.
N The pH difference is 1.0 at a voltage of 160 mV. How large is the total force? || d:pH difference across the membrane := 1 || Proton-motive force (mV) || 221.55 || 1
X It is {a} mV: 160 mV plus one pH unit.
K Respiration charges the membrane. The proton-motive force is the sum of voltage and pH.
@ cell_energetics#atp-synthase | The motor
W At last, a rotating enzyme turns the flow of protons into ATP. Its gear ratio can be counted.
D Change the number of c subunits and watch the protons per ATP and the efficiency.
Q Each full turn makes three ATP. What sets the number of protons per turn?
+ The number of c subunits in the ring
- The speed of the rotation
- The amount of ADP
- The size of the mitochondrion
X Each c subunit carries one proton per turn.
N A chloroplast has 14 c subunits. How many protons does one ATP cost there? || c:Subunits in the c ring := 14 || Protons per ATP || 4.6667 || 2
X It costs {a}, compared with 2.7 in mammalian mitochondria.
K Protons per ATP = c subunits divided by 3. Transport of ATP and phosphate costs mitochondria one more.
= FINAL
Q A reaction has a large equilibrium constant but does not visibly run. What is the best explanation?
+ Its barrier is high.
- Its product is too stable.
- It is at equilibrium already.
- Its free energy is positive.
X Equilibrium says how far, not how fast. A catalyst can help here.
Q What can an enzyme change?
+ The speed at which equilibrium is reached
- The position of the equilibrium
- The free energy of the reaction
- The standard potential of a redox couple
X Coupling to another reaction can shift the balance; a catalyst alone cannot.
Q NADH gives 10 pumped protons, and one ATP costs about 4 protons including transport. How many ATP does one NADH give?
+ About 2.5
- About 4
- About 10
- About 1
X 10 / 4 = 2.5. Older books give 3, from before the protons were counted well.
Q A poison makes the inner mitochondrial membrane leaky to protons. What happens?
+ Oxygen is still used, but little ATP is made and heat is released.
- ATP production rises.
- Electrons flow back from oxygen to NADH.
- Nothing, because ATP synthase does not need the membrane.
X The proton-motive force is lost through the leak. Brown fat uses the same trick to make heat.
Q The substrate concentration is far below the Michaelis constant. It is doubled. What happens to the rate?
+ It nearly doubles.
- It stays the same.
- It reaches the maximum.
- It is halved.
X Most enzyme is still free, so the rate follows the substrate.
`);

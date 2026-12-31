/* Theory, equations and reference keys: folding thermodynamics. */
QSeq.notes(String.raw`
#gibbs-helmholtz
Protein stability is not a constant but a curve. Because unfolding has a large positive heat capacity change, the enthalpy and entropy of unfolding both grow with temperature, and the free energy traces a downward parabola with a maximum somewhere between zero and thirty degrees. The curve crosses zero twice: once at the melting temperature and once, far below it, at the cold denaturation temperature. Cold denaturation is predicted for every protein and seen only in destabilised mutants, under pressure or in supercooled water, because for most proteins the lower crossing lies below the freezing point of the solvent.
= ΔG(T) = ΔH_m(1-\frac{T}{T_m}) - ΔC_p[(T_m-T)+T ln\frac{T}{T_m}] || Gibbs and Helmholtz equation
= T_s = T_m exp(-\frac{ΔH_m}{T_mΔC_p}) || Temperature of greatest stability
= ΔS_m = \frac{ΔH_m}{T_m} || Entropy of unfolding at the midpoint
@ privalov1979 becktel1987 pace1990 robertson1997 privalov1990
? The stability of a protein at any temperature, its melting temperature and where it would cold denature.
+ Uses the full Gibbs and Helmholtz expression with a constant heat capacity change.
+ Both unfolding temperatures come out of the same curve.
- The heat capacity change is taken as independent of temperature.
- Two-state behaviour is assumed throughout.
#heat-capacity-and-burial
The heat capacity change on unfolding is almost entirely a count of the oily surface the unfolded chain exposes, because hydrocarbon in water has an anomalously large heat capacity. Empirically it is about zero point four five calories per mole per kelvin for each square ångström of non-polar area exposed, minus about a quarter of a calorie for each square ångström of polar area, which comes to twelve to sixteen calories per mole per kelvin per residue for a typical globular protein. Privalov's observation that the enthalpies and entropies per residue converge near one hundred and ten degrees is the thermodynamic signature of the same effect, and it is what lets a calorimeter be read as a measurement of buried area.
= ΔC_p = a ΔA_{np} + b ΔA_{pol} || Heat capacity from buried area
= ΔH(T) = ΔH_m + ΔC_p(T-T_m) || Enthalpy away from the midpoint
= ΔS(T) = ΔS_m + ΔC_p ln\frac{T}{T_m} || Entropy away from the midpoint
@ privalov1988 murphyfreire1992 spolar1992 myers1995 makhatadze1995
? The heat capacity of unfolding predicted from how much surface a protein buries.
+ Polar and non-polar surfaces are given their own coefficients.
+ Extrapolates to the convergence temperatures, which is the standard test.
- The coefficients come from small-molecule transfer data and are debated.
- Assumes the unfolded state is fully extended and fully hydrated.
#dsc-thermogram
A scanning calorimeter measures the heat a solution absorbs as it is warmed, and the excess over the baseline is the heat of unfolding. The area under the peak is the calorimetric enthalpy, a direct measurement, while the sharpness of the peak gives the van 't Hoff enthalpy, which depends on the model. Their ratio is the oldest and cleanest test of two-state behaviour: one means a single cooperative unit, less than one means an intermediate broadens the transition, and more than one means molecules unfold together in groups, as subunits of an oligomer do.
= C_p^{ex} = \frac{ΔH_{vH}ΔH_{cal}}{RT^2}f(1-f) || Excess heat capacity of a two-state transition
= ΔH_{cal} = \int C_p^{ex}\,dT || Area under the peak
= \frac{ΔH_{vH}}{ΔH_{cal}} = 1 \text{ if two-state} || The cooperativity test
@ privalov1974 sturtevant1987 freire1978 johnson2013 ibarramolero2011
? The shape of a calorimetric trace and whether the protein unfolds in one cooperative step.
+ Both enthalpies are obtained the way an experiment obtains them.
+ Noise and a cooperative unit size can be varied to see how the test fails.
- Irreversible aggregation on heating, which spoils many real experiments, is not modelled.
- The baseline is treated as a simple linear change in heat capacity.
#m-value-and-burial
Urea and guanidinium unfold proteins because they interact more favourably with the backbone and with exposed side chains than water does, so their effect is proportional to the new surface that unfolding exposes. The slope of stability against denaturant concentration, the m value, is therefore a measurement of how much area the protein buries, and Myers, Pace and Scholtz showed the correlation holds across forty-five proteins. Guanidinium is worth about twice urea at the same molarity and also screens charge, which is why the two denaturants can disagree about highly charged proteins. An m value well below the prediction from chain length is the clearest sign that an intermediate is hiding in the transition.
= ΔG(c) = ΔG_{\text{H}_2\text{O}} - mc || Linear extrapolation method
= m ≈ α + βΔA || m value from the area exposed
= c_m = \frac{ΔG_{\text{H}_2\text{O}}}{m} || Midpoint of the transition
@ myers1995 pacescholtz1998 tanford1970 schellman1978 auton2005
? The denaturant unfolding curve of a protein and the area exposed that its slope implies.
+ The m value is predicted from chain length rather than assumed.
+ Urea and guanidinium are handled with their own published fits.
- The linear extrapolation is empirical and curves at low denaturant for some proteins.
- Guanidinium's effect on electrostatics is not separated from its effect on surface.
#hydrophobic-effect
Transferring a hydrocarbon into water costs little enthalpy at room temperature and a great deal of entropy, because the water around it is ordered. Warm the solution and the entropy term shrinks and the enthalpy term grows, until near one hundred and thirteen degrees the entropy of transfer vanishes altogether and the cost is purely enthalpic. The free energy of transfer barely changes over that whole range, because the two terms compensate, and that compensation is exactly what makes protein stability so flat in temperature compared with the size of its parts.
= ΔC_p = c A_{np} || Heat capacity of transfer from area
= ΔH(T) = ΔC_p(T-T_H) || Enthalpy of transfer
= ΔS(T) = ΔC_p ln\frac{T}{T_S} || Entropy of transfer
@ kauzmann1959 privalov1988 baldwin1986 southall2002 dill1990
? The enthalpy, entropy and free energy of burying a hydrophobic surface, and how each changes with temperature.
+ The two convergence temperatures are parameters, so the compensation can be explored.
+ Shows the change of sign that defines the hydrophobic effect.
- Based on small-molecule transfer data, which overestimates burial in a protein interior.
- The heat capacity of transfer is held constant.
#three-state-unfolding
Many proteins pass through a partly folded state, and whether it is seen depends on the two free energies rather than on whether it exists. An intermediate that never exceeds a few per cent is invisible to equilibrium experiments however real it is kinetically, and one that builds up shows itself in three ways: two transitions in the curve, a measured m value smaller than the sequence predicts, and different midpoints from probes of secondary and tertiary structure. The molten globule is the best-known example, compact and helical but without a fixed core, and it is the state most often seen at low pH.
= K_1 = exp(-\frac{ΔG_1-m_1c}{RT}) || First step
= K_2 = exp(-\frac{ΔG_2-m_2c}{RT}) || Second step
= f_I = \frac{K_1}{1+K_1+K_1K_2} || Population of the intermediate
@ ptitsyn1995 kuwajima1989 barrick1993 bai1995 arai2000
? The populations of the folded, intermediate and unfolded states across a denaturant titration.
+ Shows directly when an intermediate is populated enough to be detectable.
+ Compares what a single probe would report with the true populations.
- Only one intermediate is allowed, and it is treated as a single state.
- The signal of the intermediate is a parameter rather than a prediction.
#thermal-shift
Anything that binds the folded state and not the unfolded one raises the melting temperature, by an amount that Brandts and Lin worked out from the linkage between binding and unfolding. A millimolar binder shifts a melting temperature by a degree or so and a nanomolar one by ten or more, which is why thermal shift screens find tight binders easily and miss fragments. Turning a shift into an affinity needs the enthalpy of unfolding and the ligand concentration at the melting temperature, so a shift on its own is a rank order rather than a measurement, and a ligand that also binds the unfolded state can shift the midpoint the wrong way.
= \frac{1}{T_m}-\frac{1}{T_m^0} = -\frac{R}{ΔH_m}ln(1+\frac{[\text{L}]}{K_d}) || Shift from a bound ligand, before the heat capacity is added
= ΔT_m ∝ ln(1+\frac{[\text{L}]}{K_d}) || Shift grows with the logarithm of concentration
= θ = \frac{[\text{L}]}{[\text{L}]+K_d} || Occupancy at the melting temperature
@ brandtslin1990 pantoliano2001 niesen2007 cimmperman2008 vedadi2006
? The rise in melting temperature a ligand gives, and what it implies about the affinity.
+ Uses the Brandts and Lin linkage rather than an empirical calibration.
+ Depletion of free ligand and the heat capacity of unfolding are included.
- The dissociation constant is referred to the melting temperature, not to room temperature.
- Binding to the unfolded state, which reverses the shift, is not modelled.
#osmolytes-and-crowding
Cells protect their proteins with small molecules that are excluded from the backbone and with the sheer bulk of everything else in the cytoplasm. Both work the same way: anything that is pushed away from the chain makes the compact state more likely, because the compact state has less surface to be pushed away from. Trimethylamine oxide is the standard stabiliser at about a kilocalorie per mole per molar, and deep-sea animals carry it in proportion to the urea they also carry. Scaled particle theory turns a volume fraction of crowders into a free energy, and for a typical globular protein at twenty-five per cent occupancy it comes to one or two kilocalories per mole.
= ΔG_{\text{osm}} = m_{\text{osm}}c || Osmolyte effect, linear in concentration
= ΔG_{\text{crowd}} = ΔG_{ins}(R_U)-ΔG_{ins}(R_N) || Crowding from the two insertion energies
= ΔG_{ins} = -RT ln(1-φ) + RT\frac{(3q+3q^2+q^3)φ}{1-φ}+… || Scaled particle insertion energy, first terms; q is the size over that of the crowder
@ bolen2008 timasheff2002 minton2001 zhou2008 yancey1982
? How much an osmolyte or a crowded solution changes the stability of a protein.
+ Crowding comes from scaled particle theory rather than a fitted constant.
+ The folded and unfolded sizes enter separately, which is where the effect comes from.
- Soft, attractive interactions with crowders, which can destabilise, are ignored.
- Osmolyte m values are empirical and depend on the protein.
#hydrogen-exchange
Backbone amide protons swap with the solvent whenever the hydrogen bond holding them opens, so measuring how fast they exchange gives the free energy of opening residue by residue without unfolding anything. In the EX2 limit, where closing is much faster than chemical exchange, the protection factor is simply the equilibrium constant for opening, and a factor of ten million is nine and a half kilocalories per mole. Raising the pH raises the intrinsic chemical rate tenfold per unit until the protein crosses into the EX1 limit, where the measurement gives the opening rate instead; switching between the two limits is how opening and closing are separated.
= k_{ex} = \frac{k_{op}k_{int}}{k_{cl}+k_{int}} || Linderstrøm-Lang scheme
= P = \frac{k_{int}}{k_{ex}} ≈ K_{op}^{-1} || Protection factor in the EX2 limit
= ΔG_{op} = RT ln P || Free energy of opening
@ linderstromlang1955 hvidt1966 bai1993 englander1996 krishna2004
? The exchange rate of a protected amide proton and the free energy of the opening that lets it exchange.
+ Both exchange limits come from the same scheme, and the crossover is shown.
+ The intrinsic rate is corrected for pH and temperature.
- Uses one global intrinsic rate rather than sequence-dependent values.
- Subglobal opening is represented by a single free energy.
#oligomer-stability
A monomer melts at the same temperature however much of it there is; an oligomer does not, because it is held together by its own concentration. For a dimer the apparent melting temperature rises by a few degrees for every tenfold increase in concentration, and that dependence is the test for whether unfolding and dissociation happen together. The free energy of assembly divides unevenly between the interface and the folding of each subunit, and the two can be separated by comparing the concentration dependence with the m value. Oligomers also unfold more slowly than their size suggests, because every subunit has to let go at once.
= nM ⇌ M_n || The assembly equilibrium
= K = \frac{[\text{M}_n]}{[\text{M}]^n} || Association constant
= C_{1/2} ≈ K^{-1/(n-1)} || Concentration for half assembly
@ neet1994 jaenicke1996 rumfeldt2008 jaenicke2000 marianayagam2004
? The fraction of a protein in its assembled state as a function of concentration, and the concentration at which it falls apart.
+ Solves the mass balance numerically for any number of subunits.
+ Separates the energy of assembly from the stability of a folded monomer.
- Assumes a single assembly step with no partly assembled intermediates.
- Activity coefficients at high concentration are ignored.
`);

/* What the five RadicalPy pages measure, with pros and cons; shown beside the simulation. */
QSeq.notes(String.raw`
#radicalpy_levels
? Energies of the radical-pair spin states against magnetic field.
+ Shows level crossings and the size of each coupling at a glance.
- No dynamics, so yields cannot be read from it.
#radicalpy_time
? Populations of S, T₊, T₀ and T₋ against time at one field.
+ Shows how fast the spin state mixes, before and after decay.
- One proton and equal reaction rates.
- Real pairs have many nuclei.
#radicalpy_mary
? Change of reaction yield against magnetic field (a MARY curve).
+ Close to a real laboratory measurement.
+ Its width reflects the hyperfine coupling.
- Relaxation is ignored.
- Different parameters can give similar curves.
#radicalpy_anisotropy
? Reaction yield against the direction of the magnetic field.
+ Shows the principle of a chemical compass.
- One nucleus with a demonstration tensor.
- Other nuclei and motion reduce the effect.
#radicalpy_relaxation
? Spin populations against time for several relaxation models.
+ Direct comparison of what each model does to the same pair.
- Phenomenological rates.
- The real mechanism must come from experiment.
`);

/* Theory, equations and reference keys: the magnetic field of the Earth. */
QSeq.notes(String.raw`
#dipole-field
Currents in the liquid iron core of the Earth make its magnetic field. Far from the core it is close to the field of a dipole in the centre. The strength falls with the third power of the distance. At the equator the field is horizontal, at the poles vertical and twice as strong. The angle to the ground, the inclination, therefore tells the magnetic latitude.
= F = B_0\sqrt{1+3 sin^2λ}\quad B_0 = \frac{µ_0}{4π}\frac{m}{r^3} || Total field at the magnetic latitude λ
= tan I = 2 tan λ || Inclination and latitude
= r = L R_E cos^2λ || Shape of a field line that reaches the distance L in the equatorial plane
@ hulot campbell
? The strength and slope of the field at one place, from which the magnetic latitude and the dipole moment follow.
+ One number, the moment, describes about 90 % of the field.
+ The rule for the inclination does not depend on the strength.
- Regional differences of some microtesla are missing.
- A dipole gives no longitude.
#field-elements
The field is a vector. It is usually given by its strength F, its inclination I against the horizontal, and its declination D against geographic north. The reference model describes the field by the gradient of a potential, a sum of spherical harmonics. Its coefficients are fitted to data of satellites and observatories every five years.
= V = R\sum_{n}\sum_{m}(\frac{R}{r})^{n+1}(g_n^m cos mφ+h_n^m sin mφ)P_n^m(cos θ) || Potential, with B = −∇V
= F = \sqrt{X^2+Y^2+Z^2}\quad tan D = \frac{Y}{X}\quad tan I = \frac{Z}{\sqrt{X^2+Y^2}} || North X, east Y, down Z
@ igrf13 hulot
? The three components of the field with a fluxgate or proton magnetometer at a place that is free of iron.
+ The values are known for every place since 1900.
+ They allow a check of the field in a laboratory before an experiment.
- Rocks nearby can add more than 100 nT.
- Steel in a building easily changes the field by several microtesla.
#world-map
The terms of higher degree make the difference to a dipole. The most striking feature is the South Atlantic anomaly, where the field at the ground is only about 22 µT. The magnetic poles are the places with a vertical field. They are not the poles of the best dipole, and they move by up to 50 km per year.
= m_E = \frac{4π}{µ_0}R^3\sqrt{(g_1^0)^2+(g_1^1)^2+(h_1^1)^2} || Dipole moment from the first three coefficients
= B_n ∝ (\frac{R}{r})^{n+2} || Fine structures fade faster with the height
@ igrf13 hulot
? The field over the whole globe, today mainly by satellites at a height of about 450 km.
+ Maps show at once where animals could use strength and slope for a position.
+ Old ship logs extend the declination maps by centuries.
- Fields of the crust are not part of this map.
- Values between two epochs are interpolated, and values after the last epoch are a forecast.
#inclination-compass
In 1972 birds in cages were tested in turned fields. Reversing the vertical part of the field turned their heading by 180°. Reversing horizontal and vertical part together changed nothing. The birds use the axis of the field line and gravity, not the polarity. At the magnetic equator this compass gives no direction.
= \text{poleward} = \text{sign}(B_{\text{H}}B_{\text{Z}}) || Rule of the inclination compass
= Φ(\mathbf{B}) = Φ(-\mathbf{B}) || A radical pair cannot tell the two ends of a field line apart
@ wiltschko72 mouritsennature lohmann94
? The mean heading of animals in a natural field, a field with reversed vertical part and a field with reversed horizontal part.
+ The test separates two kinds of compass without any knowledge of the receptor.
+ It needs only coils and patience.
- The sign of the effect is certain only if the group is well oriented in the control field.
- Salmon, mole-rats and some other animals behave as if they had a polarity compass.
#magnetic-map
If strength and inclination change in different directions, each pair of values belongs to one place. The precision depends on the two gradients and on the angle between them. Along the coast of North America the gradients cross at a useful angle. In other regions they are almost parallel and the longitude is lost.
= \mathbf{δx} = \mathbf{J}^{-1}(δI,δF)\quad\mathbf{J} = (∇I,∇F) || Position error from the errors of both values
= σ_x = \frac{\sqrt{(F_yσ_I)^2+(I_yσ_F)^2}}{|I_xF_y-I_yF_x|} || Error in the east–west direction, with the derivatives of I and F
@ lohmann07 boström lohmann04
? The gradients of the field from a reference model and the smallest change that an animal can notice.
+ It shows where a magnetic map is possible at all.
+ The same calculation gives the size of the error in kilometres.
- The precision of real animals is not known.
- Daily changes and local anomalies set a limit of some ten kilometres.
#secular-drift
The flow in the core changes the field all the time. A pair of values for strength and inclination wanders over the map by some kilometres to tens of kilometres per year. An animal that returns to a remembered field after years could miss its beach. Turtle nests in Florida do shift in the way that this idea predicts.
= I(\mathbf{x},t) = I_0\quad F(\mathbf{x},t) = F_0 || Conditions for the new place of the old address
= \mathbf{v} = -\mathbf{J}^{-1}\frac{∂}{∂t}(I,F) || Speed of the address on the map
@ brothers putlohmann igrf13
? The shift of a magnetic address between two years, and the change of the nest density along a coast.
+ Natural changes of the field replace an experiment that nobody could do.
+ The predictions differ from beach to beach.
- Other causes, such as the temperature, change over the same years.
- With parallel gradients the address can disappear completely.
#magnetic-anomaly
Basalt and iron ore contain magnetite. Their magnetization adds to the field of the core. A buried compact body acts as a dipole. Its anomaly has a high and a low side when the field is inclined. Strips of the sea floor with old and reversed directions prove that the ocean floor spreads.
= \mathbf{B} = \frac{µ_0}{4π}\frac{3(\mathbf{m}·\hat{r})\hat{r}-\mathbf{m}}{r^3}\quad m = \frac{4}{3}πR^3M || Field of a magnetized sphere
= ΔF ≈ \mathbf{B}·\hat{F} || Anomaly of the total field for a small extra field
= w_{1/2} ≈ h || Rule for the depth from the width at half height
@ blakely vine campbell
? The total field along a profile, on the ground, from a ship or from an aircraft.
+ It is fast and needs no contact with the ground.
+ The width of the anomaly gives the depth.
- Many different bodies give the same anomaly.
- Iron objects and the daily change must be removed first.
#daily-variation
Sunlight makes the upper atmosphere conduct, and winds there drive currents during the day. The field at the ground changes by some 10 to 50 nT with the local time. In a magnetic storm the ring current around the Earth lowers the horizontal field by 100 nT or more for a day or longer. An animal with a map must average over these changes.
= δx = \frac{δF}{|∇F|} || Position error from a change of the field
= \bar{F}(t) = \frac{1}{T}\int_{t-T}^{t}F(t')\text{d}t' || Average over the time T
@ yamazaki hulot
? The field at one place against the time, for example at one of about 150 observatories.
+ Night values are quiet and suitable for a map.
+ The changes are known from observatories and can be compared with the behaviour of animals.
- An average over one hour does not remove a change that lasts a day.
- The curves here are simple models and not measured data.
#compass-needle
The field turns a needle towards north with a torque that grows with the sine of the angle. Without friction the needle swings, and the square of its frequency is proportional to the field. For a magnetic crystal of 50 nm the turning energy is smaller than the heat energy, and it points anywhere.
= J\ddot{θ} = -mB sin θ-c\dot{θ} || Equation of motion of the needle
= T_0 = 2π\sqrt{\frac{J}{mB}} || Period of small swings
= ⟨θ^2⟩ = \frac{k_{\text{B}}T}{mB} || Trembling from heat in a plane
@ campbell kirsch10
? The rest direction and the period of swings, which gives the horizontal field.
+ It is simple and needs no power.
+ The period gives the field strength without a calibrated force.
- The needle must be kept level, because the field also pulls it down.
- Iron nearby changes the direction.
#dynamo-reversals
The Earth’s field has changed its direction hundreds of times, on average a few times per million years. The core is a dynamo: moving metal in a magnetic field makes currents, and these make the field. Two coupled discs are the simplest dynamo with irregular reversals. Tiny changes at the start lead to another history, so reversals cannot be predicted.
= \dot{X} = -µX+ZY\quad\dot{Y} = -µY+(Z-A)X\quad\dot{Z} = 1-XY || Currents X and Y and the spin rate Z of the coupled discs
= XY = 1\quad Z = µX^2\quad µ(X^2-X^{-2}) = A || Steady states of both signs
@ rikitake glatzmaier hulot
? The currents over time. In nature the direction of the field in lava and sediments gives the record.
+ Three equations show reversals, long quiet times and chaos.
+ The symmetry between both signs is the same as in the real core.
- The model has no flow, no turbulence and no real time scale.
- Models of the core with real flow need very large computers.
#paleomagnetism
When lava cools, its magnetite keeps the direction of the field. Averaged over thousands of years the dipole points along the spin axis, so the mean inclination gives the old latitude. The scatter of directions on a sphere follows the Fisher distribution, the analogue of a normal distribution.
= f(θ) = \frac{κ}{4π sinh κ}e^{κ cos θ} || Fisher distribution around the mean direction
= cos α_{95} = 1-\frac{N-R}{R}(20^{1/(N-1)}-1) || Circle of 95 % confidence, R is the length of the vector sum
= tan λ = \frac{1}{2} tan I || Old latitude
@ fisher53 vine campbell
? The direction of the remaining magnetization of many oriented rock samples, after the younger parts were removed.
+ It proves that the continents moved.
+ The method gives its own error circle.
- The longitude remains unknown.
- Sediments flatten the inclination, which makes the latitude too low.
`);

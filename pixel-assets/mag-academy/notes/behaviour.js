/* Theory, equations and reference keys: orientation experiments and statistics. */
QSeq.notes(String.raw`
#rayleigh-test
Each heading is a point on a circle. The mean of all unit vectors gives the mean direction and a length r between 0 and 1. If the animals had no preference, r would be small, about one over the square root of the number of animals. The Rayleigh test gives the probability of the measured length by chance.
= C = \frac{1}{n}\sum cos φ_i\quad S = \frac{1}{n}\sum sin φ_i\quad r = \sqrt{C^2+S^2} || Mean vector
= p ≈ e^{\sqrt{1+4n+4n^2(1-r^2)}-(1+2n)} || Rayleigh test
= f(φ) = \frac{e^{κ cos(φ-µ)}}{2πI_0(κ)} || Von Mises distribution with the concentration κ
@ batsbook batschelet landler
? One heading per animal.
+ The test needs no assumption about the wanted direction.
+ It works for small groups of ten animals.
- Two opposite groups cancel, so also test the doubled angles.
- A direction chosen after a look at the data makes the V-test wrong.
#group-comparison
The question is mostly not whether one group is oriented, but whether two groups differ. If both groups have the same direction, the vector lengths of both add up to that of the joined group. A turn between them leaves a gap. Shuffling the labels many times shows how large this gap becomes by chance.
= T = R_1+R_2-R || Statistic from the lengths of the vector sums
= p = \frac{1+N(T^* ≥ T)}{1+M} || p-value from M shuffles
= F = (1+\frac{3}{8\hat{κ}})\frac{(N-2)(R_1+R_2-R)}{N-R_1-R_2} || Watson–Williams test
@ watson56 landler21 batsbook
? The headings of two groups under two conditions that differ in one point only.
+ Shuffling needs no assumption about the shape of the distribution.
+ It answers the question of the experiment directly.
- With the same animals in both groups, pairs must be shuffled together.
- A difference can come from the scatter and not from the direction.
#orientation-cage
In the season of migration caged songbirds hop in the direction in which they want to fly. In a funnel lined with paper they leave scratches. The mean of all scratches is the heading of the night. Since 1966 this cheap cage has been the main tool of the field.
= \vec{r}_j = \frac{1}{c}\sum_k(cos φ_{jk}, sin φ_{jk}) || Mean vector of the night j
= φ_b = \text{direction of }\sum_j\frac{\vec{r}_j}{r_j} || Heading of one bird from its nights
@ emlen66 bianco mouritsen98
? The number of scratches in each direction during one hour of the evening.
+ The test is cheap, and all conditions can be controlled.
+ Coils around the cage can change the field without moving the bird.
- Counting by eye should be done by two persons who do not know the condition.
- Birds without motivation give no usable result.
#sample-size
A test with few animals often misses a true effect. Its chance of success, the power, depends on the concentration and on the number of animals. If only successful tests are published, the reported vectors are too long. Planning means to choose the number of animals before the start.
= r = A(κ) = \frac{I_1(κ)}{I_0(κ)} || True vector length for the concentration κ
= n ≈ \frac{3}{r^2} || Animals for the limit of 5 %, about 50 % power
@ landler button batsbook
? The share of simulated experiments that give p below 0.05.
+ The calculation takes seconds and saves animals.
+ It works in the same way for any test.
- The true concentration must be guessed from earlier studies.
- Published values are often too optimistic.
#field-control
A pair of round coils at the distance of one radius gives a uniform field in the middle. Three pairs can add any vector to the local field. For a turn of north the east and north coils are driven, while strength and inclination stay the same. The animals must stay within the uniform volume.
= B = (\frac{4}{5})^{3/2}\frac{µ_0nI}{R} || Field in the centre of a pair with n turns in each coil
= \mathbf{B}_{\text{coil}} = \mathbf{B}_{\text{wanted}}-\mathbf{B}_{\text{local}} || Field that the coils must add
= \frac{δB}{B} ≈ -\frac{144}{125}(\frac{z}{R})^4 || Error on the axis near the centre
@ kirschcoil mouritsen98
? The three components of the field at many points with a fluxgate sensor, before and after the experiment.
+ The field changes at the push of a button, everything else stays the same.
+ Coils with double wires give a control with the same heat and no field.
- The uniform volume is much smaller than the coils.
- Power supplies can add noise at radio frequencies.
#radio-screening
Radio waves drive currents in a metal screen, and these cancel the field inside. Aluminium of 1 mm lets the steady field of the Earth pass but stops frequencies above some kilohertz. In Oldenburg robins could orient only after their huts were screened and grounded. Opening the ground connection was enough to disturb them again.
= δ = \sqrt{\frac{1}{πfµσ}} || Skin depth
= \frac{B_{\text{out}}}{B_{\text{in}}} = | cosh kd+\frac{1}{3}(\frac{kR}{µ_{\text{r}}}+\frac{2µ_{\text{r}}}{kR}) sinh kd|\quad k = \frac{1+i}{δ} || Thin spherical shell with the thickness d
@ engels14 schwarze kaden
? The noise spectrum inside and outside with a loop antenna and a spectrum analyser.
+ The screen can be made ineffective in secret, which allows a blind test.
+ It leaves the Earth’s field unchanged.
- Gaps, doors and cables let radio waves in.
- The noise in the city changes with time and must be recorded.
#clock-shift
Pigeons use the sun as a compass and correct its motion with their inner clock. After some days in a shifted light rhythm the clock is wrong by six hours. The birds then fly at a wrong angle that can be calculated from the sun’s path. They often turn less than expected, which suggests that the magnetic compass has a share in the decision.
= tan A = \frac{- cos δ sin H}{cos φ sin δ- sin φ cos δ cos H} || Direction A of the sun, latitude φ, declination δ, hour angle H
= Δ = A(t)-A(t+Δt) || Error of a pure sun compass for the shift Δt
@ schmidtkoenig keeton batsbook
? The direction in which pigeons vanish from sight after release, for shifted birds and controls.
+ The predicted angle is large and depends on the time of day.
+ It shows how animals weigh two compasses.
- Birds that know the area may use landmarks.
- The weight of the sun differs between lofts and with experience.
#virtual-displacement
Animals stay where they are, but coils give them the field of a place far away. If they turn towards the goal as seen from the virtual place, they must have read a position from the field. Such responses were found in sea turtles, salmon and reed warblers. Everything else, such as smell and stars, stays the same.
= α' = α(\text{virtual place}→\text{goal}) || Expected heading
= d = \sqrt{(\frac{ΔF}{σ_F})^2+(\frac{ΔI}{σ_I})^2} || Size of the change in units of the sensitivity
@ kishkinev chernetsov17 putman14 mendez
? The heading of the animals in the local field and in the field of the distant place.
+ It is a direct test of a magnetic map.
+ No animal has to be carried over long distances.
- The other cues still tell the true place, so a conflict arises.
- A change of the heading alone does not prove a map; it must fit the prediction.
#vector-migration
Young birds on their first trip follow an inherited direction for an inherited time. Starlings that were moved from Holland to Switzerland flew parallel to their old route and ended in Spain. Old birds corrected and reached the normal winter area. Random errors from night to night average out, but a constant error of the compass does not.
= \vec{x} = \sum_{j=1}^{n}d(sin φ_j, cos φ_j) || Position after n nights
= σ_⊥ ≈ n d\sqrt{σ_{\text{b}}^2+\frac{σ_{\text{n}}^2}{n}} || Sideways scatter for the errors between birds σ_b and between nights σ_n, in radians
@ perdeck mouritsen2000 mouritsennature
? The places where ringed birds are found again, today also tracks of small transmitters.
+ A simple rule explains a journey of thousands of kilometres.
+ Displaced birds separate the inherited vector from a map.
- Few of the ringed birds are found again.
- Wind and coastlines are left out of the simple rule.
#natal-homing
Sea turtles return after twenty years to the coast where they were born. They could remember the inclination or the strength of the field there. On a coast that runs north–south, each place has its own value. The animal swims until the value fits and then follows it to the land. If the field has drifted, it arrives at a shifted place.
= I(y) = I_0+\frac{\text{d}I}{\text{d}y}y || Inclination along the coast
= δy = \frac{ΔI}{\text{d}I/\text{d}y} || Shift of the landing place after a change of the field
@ putlohmann brothers lohmann04
? The density of nests along the coast over many years, and genetic differences between beaches.
+ One remembered number is enough for a coast that runs north–south.
+ The drift of the field gives predictions that can be tested.
- Turtles do not return to exactly the same beach each time.
- An east–west coast needs another value than the inclination.
#choice-test
An animal is trained to go to one of several places where the field is changed. If it feels nothing, it is right with the chance 1/c. The binomial distribution tells how many correct answers are needed. Pigeons and fish have been trained in this way, but many attempts failed.
= P(k) = \frac{n!}{k!(n-k)!}g^k(1-g)^{n-k}\quad g = \frac{1}{c} || Chance of k correct answers by guessing
= q = \frac{p-g}{1-g} || Share of trials with true detection for the rate p of correct answers
@ mora bassetto gegear
? The number of correct choices in blocks of trials after training.
+ It measures the sense directly and can give a threshold.
+ The result of one animal can be tested on its own.
- Coils can hum, warm up or vibrate, and animals notice this.
- Training takes months, and only few animals finish it.
#replication
A limit of 5 % does not mean that 95 % of all positive reports are true. If few of the tested ideas are right, many positive results are false alarms. Trying several analyses and publishing only successes makes it worse. In 2023 a study with nearly 100 000 flies could not confirm earlier reports on magnetic behaviour.
= \text{PPV} = \frac{π(1-β)}{π(1-β)+(1-π)α} || Share of true ones among positive reports; a share π of the ideas is right
= α_m = 1-(1-α)^m || False alarms with m independent analyses
@ ioannidis button simmons bassetto
? Simulated studies, for which the truth is known.
+ The model shows which habit does the most damage.
+ The cures cost nothing: a fixed plan, blinding and control groups.
- The share of right ideas in a real field is unknown.
- A failed repeat can also have other reasons than a false first report.
`);

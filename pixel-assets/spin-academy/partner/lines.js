/* What the lab partner says, one entry per experiment.
   try  : what to change before the next run.
   ok   : the line when no rule matches.
   rules: [name of an output, test(value, settings, all outputs), line]. The first two that match are shown.
   Every name here is checked against the experiment itself by self-test.js. */
(()=>{'use strict';const A=(id,e)=>window.QPartner.add(id,e);

A('epr-hahn-echo',{page:'epr_pulsed',
 try:'raise τ towards T\u2098 and watch the echo keep its shape while it loses its height.',
 ok:'A clean echo: the pulses cover enough of the line and little has relaxed in 2τ.',
 start:'Your pulses cover less than half the line, so most spins never see them. Shorten the π pulse to excite more.',
 rules:[
  ['Echo maximum / M₀',v=>v<0.05,'Under five per cent of M₀ is left. At this τ you are measuring relaxation rather than the line.'],
  ['Relaxation factor',v=>v<0.5,'Half the signal or more has already decayed in 2τ; that loss is T\u2098, not the pulses.'],
  ['Excitation bandwidth ≈1.2/tπ (MHz)',(v,p)=>v<p.fw/2,'Your pulses cover less than half the line, so most spins never see them. Shorten the π pulse to excite more.'],
  ['Echo maximum / M₀',v=>v>0.4,'A large echo: short delays and wide pulses, which is the easy corner of this experiment.']]});

A('echo-decay',{page:'epr_pulsed',
 try:'shorten the longest 2τ until the decay no longer reaches 1/e, and see how little is left to fit.',
 ok:'A usable decay: the window reaches past 1/e and the modulation is shallow enough to fit through.',
 start:'A usable decay: the window reaches past 1/e and the modulation is shallow enough to fit through.',
 rules:[
  ['2τ at 1/e (µs)',(v,p)=>p.tm<2*v,'Your window stops near the start of the decay. Lengthen the longest 2τ or the fit has nothing to work with.'],
  ['Proton ESEEM period in 2τ (µs)',(v,p)=>p.dep>=0.3,'With a modulation that deep the stretched exponential is fitting the ESEEM as well. Fit the envelope, not the points.'],
  ['2τ at 1/e (µs)',(v,p)=>p.x>2.5,'A stretch exponent near three means the decay falls off a cliff; that is instantaneous diffusion or a very ordered bath.']]});

A('epr-cpmg',{page:'epr_pulsed',
 try:'raise the number of pulses until the train promises more than the other processes allow.',
 ok:'The pulse train is still winning: more pulses would buy you more time here.',
 start:'An exponent near two thirds is the signature of a slowly moving spectral-diffusion bath.',
 rules:[
  ['T₂ with n pulses, without limit (µs)',(v,p)=>v>p.lim,'The train now promises longer than the other processes allow, so the limit you set is what you would measure.'],
  ['Scaling exponent',v=>v>0.6&&v<0.7,'An exponent near two thirds is the signature of a slowly moving spectral-diffusion bath.'],
  ['T₂ with n pulses, without limit (µs)',(v,p)=>p.n>=64,'Past about sixty pulses, errors in the pulses usually set the ceiling before the bath does.']]});

A('epr-fid',{page:'epr_pulsed',
 try:'shorten the dead time and watch how much of the free induction decay survives it.',
 ok:'A workable FID: enough survives the dead time to transform.',
 start:'Less than a tenth of the FID survives the dead time. This is why pulsed EPR is built on echoes.',
 rules:[
  ['Signal left after dead time',v=>v<0.1,'Less than a tenth of the FID survives the dead time. This is why pulsed EPR is built on echoes.'],
  ['Signal left after dead time',v=>v>0.5,'More than half survives: a narrow line and a short dead time make Fourier-transform EPR possible.'],
  ['ν₁ (MHz)',(v,p)=>v<p.fw/2,'ν₁ is below half the linewidth, so the pulse turns only the middle of the line.']]});

A('rabi',{page:'qis_characterization',
 try:'detune the drive by a few MHz and watch the oscillation get faster and shallower at once.',
 ok:'On resonance and reaching the excited state: this is where you calibrate the π pulse.',
 start:'On resonance and reaching the excited state: this is where you calibrate the π pulse.',
 rules:[
  ['Maximum P(1) without noise',v=>v<0.9,'You no longer reach the excited state. A shallow oscillation is detuning, not a weak drive.'],
  ['Generalized Rabi frequency (MHz)',(v,p)=>Math.abs(p.d)>2,'The oscillation is faster than the drive alone: the effective rate is √(Ω² + Δ²).'],
  ['π pulse (µs)',(v,p)=>p.a>10,'With amplitude noise this large the later oscillations wash out, so calibrate on the first turn.']]});

A('ramsey',{page:'qis_characterization',
 try:'raise the quasi-static noise and watch T₂* shorten in proportion to it.',
 ok:'A clean decay: the window is a few times T₂*, which is what a fit wants.',
 start:'A clean decay: the window is a few times T₂*, which is what a fit wants.',
 rules:[
  ['T₂* from noise, √2/(2πσ) (µs)',(v,p)=>p.tm>6*v,'Your window runs far past T₂*. Everything after the first few fringes is noise.'],
  ['T₂* from noise, √2/(2πσ) (µs)',(v,p)=>p.tm<v,'You stop before T₂*, so the fit sees fringes but no decay to measure.'],
  ['T₂* from noise, √2/(2πσ) (µs)',v=>v<0.2,'A T₂* this short dies within a few fringes. A Hahn echo is the next experiment to run.']]});

A('qubit-t1',{page:'qis_characterization',
 try:'raise the thermal population and watch how warm the qubit has to be before it fails to start in its ground state.',
 ok:'Cold and slow: the qubit starts in its ground state and T₁ is the only ceiling on T₂.',
 start:'Cold and slow: the qubit starts in its ground state and T₁ is the only ceiling on T₂.',
 rules:[
  ['Effective kT/hν',v=>v>0.4,'This qubit is warm enough to start in the wrong state a noticeable fraction of the time; initialization is the first thing to fix.'],
  ['Upper bound on T₂ (µs)',(v,p)=>p.tm<v,'Your longest delay is shorter than the T₂ ceiling, so the recovery curve is cut off before it flattens.'],
  ['Upper bound on T₂ (µs)',(v,p)=>p.tm>20*v,'Your longest delay runs far past the recovery, so most of the points are measuring the same flat line.']]});

A('state-tomography',{page:'qis_characterization',
 try:'cut the shots per axis and watch the reconstructed Bloch vector wander outside the sphere.',
 ok:'A physical reconstruction: the Bloch vector sits inside the sphere and the fidelity is high.',
 start:'The raw Bloch vector is longer than one, which no state can be. That is counting noise, and it is why the estimate has to be projected back.',
 rules:[
  ['Raw Bloch length',v=>v>1,'The raw Bloch vector is longer than one, which no state can be. That is counting noise, and it is why the estimate has to be projected back.'],
  ['Fidelity to ideal pure state',v=>v<0.9,'A fidelity this low is the depolarization you set, not the measurement; tomography is only reporting it.'],
  ['Purity of estimate',v=>v<0.6,'The state is strongly mixed, so its Bloch vector is short and small errors in it matter more.']]});

A('randomized-benchmarking',{page:'qis_characterization',
 try:'raise the readout error and watch the error per Clifford stay where it is.',
 ok:'A clean decay: the error per Clifford matches what the channel puts in.',
 start:'A clean decay: the error per Clifford matches what the channel puts in.',
 rules:[
  ['Error per Clifford r = (1−p)/2',(v,p)=>p.ro>0.1,'The readout error changes where the curve starts, not how fast it falls, so the gate error is unaffected. That separation is the point of the method.'],
  ['Error per Clifford r = (1−p)/2',v=>v>0.01,'Above one per cent per Clifford there is nothing left to measure by the end of a long sequence.'],
  ['Error per Clifford r = (1−p)/2',(v,p)=>Math.abs(p.ang)>5,'A coherent over-rotation this large does not average away like depolarization; the curve will not be a clean exponential.']]});

A('hahn-dd',{page:'qis_decoupling',
 try:'shorten the correlation time of the bath and watch the echo stop helping.',
 ok:'The echo is buying real time here: the bath is slow compared with the pulse spacing.',
 start:'The echo is buying real time here: the bath is slow compared with the pulse spacing.',
 rules:[
  ['T₂ echo (µs)',(v,p,m)=>v>5*m['T₂* (µs)'],'The echo gives you more than five times T₂*. That gap is the measure of how slow the bath is.'],
  ['T₂ echo (µs)',(v,p,m)=>v<1.5*m['T₂* (µs)'],'The echo barely helps: this bath moves as fast as your pulse spacing, and refocusing cannot catch it.'],
  ['T₂ echo (µs)',(v,p)=>p.s>2,'With noise this strong both times are short; decoupling buys a factor, not an order of magnitude.']]});

A('j-cnot',{page:'qis_entanglement',
 try:'lower the coupling and watch the gate time, and the coherence lost during it, grow together.',
 ok:'A fast, accurate gate: the coupling is strong enough that little is lost while it runs.',
 start:'A fast, accurate gate: the coupling is strong enough that little is lost while it runs.',
 rules:[
  ['Coherence factor during gate',v=>v<0.9,'More than a tenth of the coherence is gone by the time the gate finishes. The coupling is the clock, and this one is slow.'],
  ['Average gate fidelity (unitary part)',v=>v<0.99,'The delay is off, so the gate is not quite a CNOT even before any relaxation.'],
  ['Gate time (ms)',v=>v>10,'Over ten milliseconds for one gate. Few molecules stay coherent that long.']]});

A('bell-state',{page:'qis_entanglement',
 try:'raise the depolarizing error until the concurrence reaches zero, and see what the fidelity is there.',
 ok:'Entangled and close to the target: fidelity above a half guarantees it, and the concurrence agrees.',
 start:'Above a fidelity of one half to a Bell state, a state has to be entangled. That is what makes the witness useful.',
 rules:[
  ['Concurrence',v=>v<=0,'The concurrence has reached zero: whatever the fidelity says, this state is no longer entangled.'],
  ['Fidelity',(v,p,m)=>v>0.5&&m.Concurrence>0,'Above a fidelity of one half to a Bell state, a state has to be entangled. That is what makes the witness useful.'],
  ['Purity',v=>v<0.5,'The state is badly mixed. Purity, fidelity and concurrence answer three different questions, and this one is failing all three.']]});

A('chsh',{page:'qis_entanglement',
 try:'lower the visibility towards 0.71 and watch the violation disappear.',
 ok:'A violation worth reporting: S is above 2 by many standard errors.',
 start:'Close to the quantum limit of 2.83, which no experiment can pass.',
 rules:[
  ['Measured S',v=>v<=2,'S is at or below 2, so there is no violation here: a local model could produce this.'],
  ['Violation (standard deviations)',v=>v<3,'Less than three standard errors above 2. With this many pairs the claim is not yet safe.'],
  ['Measured S',v=>v>2.7,'Close to the quantum limit of 2.83, which no experiment can pass.']]});

A('grover',{page:'qis_algorithms',
 try:'run more iterations than the optimal number and watch the success probability come back down.',
 ok:'Near the top of the rotation: this is the number of iterations the algorithm is built for.',
 start:'Near the top of the rotation: this is the number of iterations the algorithm is built for.',
 rules:[
  ['Success probability',(v,p,m)=>v<m['Classical chance with same queries'],'You are now doing worse than guessing with the same number of queries, so the quantum advantage is gone.'],
  ['Success probability',(v,p,m)=>p.k>m['Optimal iterations'],'Past the optimal number of iterations the amplitude rotates away from the marked state again.'],
  ['Success probability',(v,p)=>p.e>0.02,'Gate errors this large eat the advantage before the algorithm reaches its last iteration.']]});

A('surface-code',{page:'qis_algorithms',
 try:'lower the physical error rate towards a tenth of the threshold and watch the qubit count collapse.',
 ok:'Comfortably below threshold: every further improvement in the hardware pays twice over.',
 start:'Comfortably below threshold: every further improvement in the hardware pays twice over.',
 rules:[
  ['Suppression factor Λ = p_th/p',v=>v<=1,'At or above threshold, error correction makes things worse: more qubits mean more errors than they catch.'],
  ['Physical qubits per logical (2d²−1)',v=>v>10000,'Over ten thousand physical qubits for one logical qubit. That is what sitting close to the threshold costs.'],
  ['Physical qubits per logical (2d²−1)',v=>v<1000,'Under a thousand physical qubits per logical one: this is the regime the hardware is aiming for.']]});

/* Radical Pair Academy */

A('radicalpy_mary',{page:'mary',
 try:'set the hyperfine coupling to zero and watch the whole field effect disappear with it.',
 ok:'A textbook MARY curve: the yield falls as the field lifts T\u00b1 away from the singlet.',
 start:'The yield swings further at low field than at high field. That is the low-field effect, and it exists only because the levels are nearly degenerate near zero.',
 rules:[
  ['Field effect (percentage points)',v=>Math.abs(v)<1,'There is almost no field effect left. Without a hyperfine coupling nothing mixes singlet and triplet, so the field has nothing to interfere with.'],
  ['Low-field effect (percentage points)',(v,p,m)=>Math.abs(v)>Math.abs(m['Field effect (percentage points)']),'The yield swings further at low field than at high field. That is the low-field effect, and it exists only because the levels are nearly degenerate near zero.'],
  ['Half-saturation field (mT)',(v,p)=>p.maxB<2*v,'Your sweep stops before the effect has saturated, so the half-saturation field is an extrapolation rather than a measurement.'],
  ['Yield at zero field',(v,p)=>p.J!==0,'With exchange switched on the singlet no longer starts level with the triplets, and the curve shifts to where the levels cross.']]});

A('radicalpy_anisotropy',{page:'anisotropy',
 try:'make A\u2225 equal to A\u22a5 and watch every direction give the same yield.',
 ok:'A clear anisotropy: the yield depends on which way the field points, which is what a compass needs.',
 start:'At a field this weak the Zeeman term barely competes with the hyperfine coupling, so the orientation signal is small.',
 rules:[
  ['Anisotropy (percentage points)',v=>Math.abs(v)<1,'Almost no anisotropy. An isotropic hyperfine tensor cannot tell one direction from another, however strong it is.'],
  ['Yield with the field along z',(v,p)=>p.B<0.1,'At a field this weak the Zeeman term barely competes with the hyperfine coupling, so the orientation signal is small.'],
  ['Directions sampled',v=>v<80,'You are sampling very few directions. The map will look coarse, and the largest and smallest yields will be underestimates.'],
  ['Anisotropy (percentage points)',v=>Math.abs(v)>20,'A very large anisotropy. Real receptors are thought to work with a few percentage points, not twenty.']]});

A('radicalpy_levels',{page:'energy_levels',
 try:'raise the marked field until the Zeeman splitting dwarfs the hyperfine spread, and watch T\u00b1 leave.',
 ok:'The marked field sits where Zeeman and hyperfine terms are comparable, which is where mixing is richest.',
 start:'At the mark the Zeeman splitting is still smaller than the hyperfine spread, so all three triplets remain mixed with the singlet.',
 rules:[
  ['Zeeman splitting at the mark (MHz)',(v,p,m)=>v<m['Zero-field spread (MHz)'],'At the mark the Zeeman splitting is still smaller than the hyperfine spread, so all three triplets remain mixed with the singlet.'],
  ['Zeeman splitting at the mark (MHz)',(v,p,m)=>v>5*m['Zero-field spread (MHz)'],'T\u208a and T\u208b have been pushed far away. Only T\u2080 can still mix with the singlet, which is why the field effect saturates.'],
  ['Zero-field spread (MHz)',(v,p)=>p.a===0,'With no hyperfine coupling the levels are flat Zeeman lines and nothing mixes them.'],
  ['Levels',(v,p)=>p.J!==0,'Exchange lifts the singlet away from the triplets even at zero field. Look for the crossing, not the degeneracy.']]});

A('radicalpy_relaxation',{page:'relaxation_models',
 try:'raise the relaxation rate past the recombination rate and watch the field effect vanish.',
 ok:'Relaxation and recombination are comparable here, which is the interesting case: the bath competes with the chemistry.',
 start:'Dephasing moves the yield less than random fields do: it scrambles the phase but cannot move population between singlet and triplet.',
 rules:[
  ['Relaxation rate (\u00b5s\u207b\u00b9)',(v,p,m)=>v>5*m['Recombination rate (\u00b5s\u207b\u00b9)'],'Relaxation now outruns recombination. The spin memory is gone before the pair reacts, and the field effect goes with it.'],
  ['Relaxation rate (\u00b5s\u207b\u00b9)',(v,p,m)=>v<0.2*m['Recombination rate (\u00b5s\u207b\u00b9)'],'Relaxation is far slower than recombination, so the pair reacts before the bath can touch it. This is the regime a sensor wants.'],
  ['Yield with singlet\u2013triplet dephasing',(v,p,m)=>Math.abs(v-m['Yield without relaxation'])<Math.abs(m['Yield with random fields']-m['Yield without relaxation']),'Dephasing moves the yield less than random fields do: it scrambles the phase but cannot move population between singlet and triplet.'],
  ['Population left at the end, random fields',v=>v>0.5,'Over half the pairs are still alive at the end of the window, so the yields you are comparing are not yet final.']]});

A('radicalpy_time',{page:'time_evolution',
 try:'shorten the time window until the first minimum falls outside it, and see how much you lose.',
 ok:'Coherent singlet\u2013triplet oscillation inside the lifetime: this is the motion a field effect is built on.',
 start:'At zero field the hyperfine coupling alone drives the mixing and all three triplets can take part. This is the baseline every field effect is measured against.',
 rules:[
  ['Lowest singlet population',v=>v<0.05,'The singlet character all but disappears at the minimum. The mixing here is complete, not partial.'],
  ['Lowest singlet population',(v,p)=>p.B===0,'At zero field the hyperfine coupling alone drives the mixing and all three triplets can take part. This is the baseline every field effect is measured against.'],
  ['Time of that minimum (\u00b5s)',(v,p,m)=>v>m['Lifetime (\u00b5s)'],'The first minimum arrives after most pairs have already reacted, so the oscillation is happening in a population that has nearly gone.'],
  ['Time of that minimum (\u00b5s)',(v,p)=>p.duration<1.2*v,'The deepest dip sits right at the end of your window, so the mixing may well continue past it. Lengthen the window.'],
  ['Singlet at t = 0',(v,p)=>p.initial!=='Singlet','You started outside the singlet, so the curve begins at the bottom and the yield measures singlet character gained rather than kept.']]});

A('rp_pulse',{page:'rp_pulse',
 try:'move the pulse delay to where the scan peaks and compare the change you get there.',
 ok:'The pulse is doing real work: it arrives while most pairs are alive and moves the yield substantially.',
 start:'The pulse is doing real work: it arrives while most pairs are alive and moves the yield substantially.',
 rules:[
  ['Change made by the pulse (%)',v=>Math.abs(v)<1,'The pulse has barely changed the yield. Either it arrives too late, or it turns the spins about an axis they are already aligned with.'],
  ['Pairs still alive at the pulse (%)',v=>v<20,'Fewer than a fifth of the pairs are still alive when the pulse arrives, so there is little left for it to act on. Shorten the delay.'],
  ['Change made by the pulse (%)',(v,p,m)=>Math.abs(v)<0.5*Math.abs(m['Largest change over the scan (%)']),'A different delay would give you roughly twice this effect. The scan below shows where.'],
  ['Largest change over the scan (%)',v=>v<1,'No delay anywhere in the scan gives a meaningful change, so with these settings the pulse cannot steer the chemistry at all.']]});

A('rp_entanglement',{page:'rp_entanglement',
 try:'start from the uncorrelated mixture and watch the concurrence bound collapse.',
 ok:'Strongly entangled at its best moment, as a singlet-born pair must be, and mixing coherently from there.',
 start:'The pair is close to maximally entangled at its best moment. A singlet is a Bell state, which is where every singlet-born pair starts. The state swings almost entirely out of the singlet and back again. That is coherent mixing, not decay.',
 rules:[
  ['Largest concurrence bound',v=>v>0.9,'The pair is close to maximally entangled at its best moment. A singlet is a Bell state, which is where every singlet-born pair starts.'],
  ['Largest concurrence bound',v=>v<0.1,'Almost no entanglement here. This precursor starts the pair in a mixture, not a correlated state, and the chemistry hardly notices the difference.'],
  ['Lowest singlet fidelity',v=>v<0.2,'The state swings almost entirely out of the singlet and back again. That is coherent mixing, not decay.'],
  ['Singlet fidelity at t = 0',(v,p)=>p.operation!=='None','The initial operation moves the pair before the clock starts, so the fidelity no longer begins at one.']]});

A('rp_isotopes',{page:'rp_isotopes',
 try:'switch the substitution to \u00b9\u00b3C \u2192 \u00b9\u00b2C and compare the size of the effect.',
 ok:'A clear magnetic isotope effect: same chemistry, different nuclear spin, different yield.',
 start:'A difference this large is a magnetic isotope effect in the chemical sense: nothing about the chemistry changed, only the nuclear spin. The substituted nucleus couples far more weakly, so the pair behaves almost as though that nucleus were not there.',
 rules:[
  ['Largest yield difference (%)',v=>v>10,'A difference this large is a magnetic isotope effect in the chemical sense: nothing about the chemistry changed, only the nuclear spin.'],
  ['Signed scaling of A',v=>Math.abs(v)<0.3,'The substituted nucleus couples far more weakly, so the pair behaves almost as though that nucleus were not there.'],
  ['Signed scaling of A',v=>v<0,'The coupling changes sign with the substitution, which is what \u00b9\u2075N does to \u00b9\u2074N: a different magnetic moment, not merely a smaller one.'],
  ['Largest yield difference (%)',v=>v<1,'Barely any isotope effect. The nucleus you removed was hardly coupled to the electron in the first place.']]});

A('rp_dipolar',{page:'rp_dipolar',
 try:'set the distance to about 1.5 nm and watch the dipolar coupling take over from the hyperfine terms.',
 ok:'Exchange and dipolar terms are small next to the hyperfine couplings, which is the regime where mixing is free.',
 start:'Dipolar coupling is switched off at r = 0, so the field curves show exchange and hyperfine alone and the orientation sweep falls back to the comparison distance. Over the orientation sweep the yield changes by more than ten points. With a fixed geometry in a membrane, that is an orientation sensor.',
 rules:[
  ['Dipolar d (MHz)',(v,p)=>p.r===0,'Dipolar coupling is switched off at r = 0, so the field curves show exchange and hyperfine alone and the orientation sweep falls back to the comparison distance.'],
  ['Dipolar coupling at r\u2082 (MHz)',v=>v>50,'At that separation the dipolar coupling dwarfs the hyperfine terms and holds the singlet apart from T\u2080.'],
  ['Yield range over the angle (%)',v=>v>10,'Over the orientation sweep the yield changes by more than ten points. With a fixed geometry in a membrane, that is an orientation sensor.'],
  ['Magic angle yield (%)',(v,p,m)=>Math.abs(v-m['Singlet yield (%)'])>5,'The magic-angle point of the sweep is your dipolar-free reference, since the secular dipolar term vanishes there; the gap to it is what the coupling is doing.']]});

A('rp_semiclassical',{page:'rp_semiclassical',
 try:'cut the number of samples and watch the error bars swallow the structure in the curve.',
 ok:'Enough samples for the shape of the curve to be physics rather than noise.',
 start:'Enough samples for the shape of the curve to be physics rather than noise.',
 rules:[
  ['Monte Carlo standard error',(v,p,m)=>v>0.02*m['Yield at the selected field'],'The sampling error is a sizeable fraction of the yield. Raise the number of draws before reading anything off the curve.'],
  ['Monte Carlo standard error',v=>v<0.002,'The sampling error is now well under a thousandth of the yield, so the fine structure in the sweep is real.'],
  ['Field effect over the sweep (%)',v=>v<2,'Almost no field effect. With this bath the Overhauser fields are the wrong size to compete with the field you are applying.'],
  ['Nuclei in the bath',v=>v>=8,'A bath this large is where the semiclassical approximation is at its best: many small couplings really do act like one random classical field.']]});

A('rp_three_channel',{page:'rp_three_channel',
 try:'set the static field to zero and see what the radiofrequency field has left to disrupt.',
 ok:'A workable three-channel picture: the radiofrequency field moves the yield without touching the static field.',
 start:'The radiofrequency field barely moves the yield. It bites only when its frequency matches a gap in the spectrum. The yield at the longest delay is far from the prompt one, so the pair is still evolving well into the window.',
 rules:[
  ['Largest RF effect (%)',v=>v<1,'The radiofrequency field barely moves the yield. It bites only when its frequency matches a gap in the spectrum.'],
  ['Largest RF effect (%)',v=>v>5,'A large radiofrequency effect. This is the experiment that disrupts a compass without changing the static field at all.'],
  ['Yield at the longest delay (%)',(v,p,m)=>Math.abs(v-m['Singlet yield (%)'])>10,'The yield at the longest delay is far from the prompt one, so the pair is still evolving well into the window.'],
  ['Singlet yield (%)',(v,p)=>p.B===0,'At zero applied field the hyperfine couplings alone drive the mixing. This is the baseline every field effect is measured against.']]});

A('rp_advanced_kinetics',{page:'rp_advanced_kinetics',
 try:'raise the escape rate and watch the field effect dilute as the spin-blind channel grows.',
 ok:'All four channels are open and the field still moves the singlet product by a measurable amount.',
 start:'All four channels are open and the field still moves the singlet product by a measurable amount.',
 rules:[
  ['Escape \u03a6escape',v=>v>0.5,'More than half the pairs escape before reacting. That channel does not care about spin, so it dilutes the field effect.'],
  ['Escape \u03a6escape',(v,p)=>p.kesc===0,'With no escape channel every pair ends in one of the chemical products, and the yields have to add to one.'],
  ['Field effect on \u03a6S (%)',v=>v<1,'Almost no field effect on the singlet product. The kinetics are now fast enough to decide the outcome before the spins can.'],
  ['Sum of the channels',v=>Math.abs(v-1)>1e-6,'The four channels no longer add to one, which means pairs are being lost somewhere they should not be.']]});

A('rp_energy',{page:'rp_energy',
 try:'raise the exchange until its splitting exceeds the hyperfine spread, and watch mixing shut down.',
 ok:'Hyperfine and exchange terms are comparable, so the level structure is rich and the mixing is free.',
 start:'Hyperfine and exchange terms are comparable, so the level structure is rich and the mixing is free.',
 rules:[
  ['Exchange splitting 2J (MHz)',(v,p,m)=>Math.abs(v)>m['Zero-field spread (MHz)'],'Exchange now splits the singlet from the triplets by more than the hyperfine spread, so mixing is blocked except where levels cross.'],
  ['Exchange splitting 2J (MHz)',v=>v===0,'With no exchange the singlet and triplets are degenerate at zero field, and the hyperfine couplings alone decide what mixes with what.'],
  ['Hilbert dimension',v=>v<8,'With no nucleus in the problem there is nothing to mix singlet and triplet but the difference in g factors. The levels are plain Zeeman lines.'],
  ['Singlet yield (%)',(v,p)=>p.B>100,'At a field this high only T\u2080 still mixes with the singlet. The yield has saturated and will not move much further.']]});

A('rp_gradient',{page:'rp_gradient',
 try:'move the central field to where the MARY curve is steepest and watch the contrast rise.',
 ok:'Real contrast across the sample: the gradient maps a slope of the MARY curve onto position.',
 start:'The yield changes by more than ten points across the sample, which is what makes the gradient visible as an image. Part of the sample sits at zero field, where the low-field effect pushes the yield the other way. Expect a sign change across the image.',
 rules:[
  ['Contrast of the image (%)',v=>v<2,'Almost no contrast. The gradient is spanning a part of the curve where the yield hardly changes with field.'],
  ['Signal change across x (%)',v=>v>10,'The yield changes by more than ten points across the sample, which is what makes the gradient visible as an image.'],
  ['Lowest field in the sample (mT)',v=>v<=0,'Part of the sample sits at zero field, where the low-field effect pushes the yield the other way. Expect a sign change across the image.'],
  ['Central \u03a6S',(v,p)=>p.k>10,'At this rate the pair reacts before it can mix, so every pixel ends up looking much like every other.']]});
})();

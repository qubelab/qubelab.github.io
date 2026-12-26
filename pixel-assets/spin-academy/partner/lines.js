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

/* Quantum Academy */

A('blackbody',{page:'quantum_waves',
 try:'move the wavelength far to the red and watch the classical formula come back into agreement.',
 ok:'A workable corner of the spectrum: neither deep in the Wien tail nor fully classical.',
 start:'The Rayleigh–Jeans result overshoots here by more than a factor of two. That gap is the ultraviolet catastrophe in one number. You are sitting at the peak of the spectrum, where the displacement law puts 2.898 mm·K divided by the temperature.',
 rules:[
  ['Photon energy / k_BT',v=>v>10,'Far out on the Wien tail. These modes are essentially empty, and the classical formula is wrong by orders of magnitude.'],
  ['Classical / Planck at this wavelength',v=>v>2,'The Rayleigh\u2013Jeans result overshoots here by more than a factor of two. That gap is the ultraviolet catastrophe in one number.'],
  ['Mean photon number per mode',v=>v>1,'More than one photon per mode: this is the long-wavelength end, where the classical answer is right.'],
  ['Peak wavelength (nm)',(v,p)=>Math.abs(p.l-v)<0.1*v,'You are sitting at the peak of the spectrum, where the displacement law puts 2.898 mm\u00b7K divided by the temperature.']]});

A('photoelectric-effect',{page:'quantum_waves',
 try:'lengthen the wavelength past the threshold and watch the current stop however bright the light is.',
 ok:'Above threshold: each photon carries more than the work function, so electrons come out.',
 start:'Above threshold: each photon carries more than the work function, so electrons come out.',
 rules:[
  ['Highest kinetic energy (eV)',v=>v<=0,'Below threshold. No electrons come out however bright the light, which is the observation that needed the photon.'],
  ['Stopping voltage (V)',v=>v>2,'A large stopping voltage: the wavelength is short, so each photon carries far more than the work function.'],
  ['Photocurrent (\u00b5A)',(v,p)=>p.I>1000,'A brighter beam raises the current but never the stopping voltage. Intensity buys photons, not energy per photon.'],
  ['Photons per second',v=>v<1e6,'So few photons that you could count them one at a time, which is how the single-photon versions of this experiment are done.']]});

A('matter-waves',{page:'quantum_waves',
 try:'switch the particle to a C\u2086\u2080 molecule and see what its wavelength does to the diffraction angle.',
 ok:'A wavelength comparable to the row spacing, which is the condition for diffraction to be visible at all.',
 start:'Only the first order fits here. The wavelength is more than half the spacing, so there is nowhere for the second to go.',
 rules:[
  ['Wavelength (nm)',(v,p)=>v>2*p.d,'The wavelength is longer than twice the row spacing, so no diffraction order exists at all.'],
  ['Second diffraction angle (\u00b0)',v=>typeof v==='string','Only the first order fits here. The wavelength is more than half the spacing, so there is nowhere for the second to go.'],
  ['Wavelength (nm)',(v,p)=>v<0.01*p.d,'The wavelength is tiny next to the spacing, so the orders crowd together near the forward direction.'],
  ['Speed (m/s)',v=>v>3e7,'Above a tenth of the speed of light, where this non-relativistic expression starts to mislead.']]});

A('free-packet',{page:'quantum_waves',
 try:'raise the mass towards a thousand electron masses and watch the spreading slow to nothing.',
 ok:'The packet is spreading at a visible rate, which is what a free particle with a finite width must do.',
 start:'The phase velocity is exactly half the group velocity, as it has to be for a free non-relativistic particle.',
 rules:[
  ['Growth of the width',v=>v>5,'The packet has spread several times over, so its position now says very little about where the particle started.'],
  ['Growth of the width',v=>v<1.05,'Barely any spreading. Either the mass is large or you are looking too early.'],
  ['Time to spread by \u221a2 (fs)',(v,p)=>p.t>20*v,'You are watching long after the spreading time, so the width grows in proportion to time and the initial width is forgotten.'],
  ['Phase velocity (nm/fs)',(v,p,m)=>Math.abs(v-m['Group velocity (nm/fs)']/2)<1e-9,'The phase velocity is exactly half the group velocity, as it has to be for a free non-relativistic particle.']]});

A('uncertainty',{page:'quantum_waves',
 try:'add a chirp and watch the product rise above the limit without the position width changing.',
 ok:'At or near the Heisenberg limit, which only a Gaussian reaches.',
 start:'You are at the Heisenberg limit. Only a Gaussian gets there, and this one does.',
 rules:[
  ['\u0394x\u00b7\u0394p / \u0127',v=>v<0.51,'You are at the Heisenberg limit. Only a Gaussian gets there, and this one does.'],
  ['\u0394x\u00b7\u0394p / \u0127',v=>v>1.5,'Well above the limit. Structure in the wavefunction, a chirp or a second bump, costs momentum width and buys nothing.'],
  ['Lowest kinetic energy of an electron (meV)',v=>v>1000,'Confining an electron this tightly costs electronvolts of kinetic energy, which is why atoms are the size they are.'],
  ['\u0394p (\u0127 nm\u207b\u00b9)',(v,p)=>p.a<0.2,'A very narrow wavefunction, so the momentum spread is large and the energy goes up with it.']]});

A('double-slit',{page:'quantum_waves',
 try:'raise the path knowledge towards one and watch the fringes pay for it.',
 ok:'Full visibility with no path knowledge, which is the clean interference limit.',
 start:'Full visibility with no path knowledge, which is the clean interference limit.',
 rules:[
  ['Fringe visibility',(v,p,m)=>m['Path knowledge D']>0.3,'Knowing something about the path costs visibility. The sum of their squares cannot exceed one, and that is complementarity in a single number.'],
  ['D\u00b2 + V\u00b2',v=>v>1.001,'Visibility and path knowledge together exceed the bound, which no experiment can manage.'],
  ['Fringes under the central peak',v=>v<2,'The single-slit envelope is narrower than the fringe spacing, so there is almost nothing left to interfere.'],
  ['Fringe distance (mm)',(v,p)=>p.N<100,'With so few particles the screen is a scatter of dots. The fringes appear only once thousands have landed.']]});

A('measurement-statistics',{page:'quantum_waves',
 try:'set the second axis equal to the first and watch the repeat rate go to one hundred per cent.',
 ok:'The measured share sits within the statistical error of the prediction, as it should.',
 start:'The measured share sits within the statistical error of the prediction, as it should.',
 rules:[
  ['Measured share of \u201cup\u201d',(v,p,m)=>Math.abs(v-m['Predicted probability of \u201cup\u201d'])>2.5*m['Statistical error'],'The measured share is more than two and a half standard errors from the prediction, which happens by chance about one run in a hundred.'],
  ['Statistical error',(v,p)=>p.N<30,'Too few repetitions to conclude anything: the error bar is as large as the effect you are looking for.'],
  ['Second result equal to the first (%)',(v,p)=>p.a===p.b,'Measuring the same axis twice always repeats the first answer, because the first measurement left the state on that axis.'],
  ['Predicted probability of \u201cup\u201d',v=>v>0.99||v<0.01,'The state is an eigenstate of this axis, so the outcome is certain and nothing is left to be random.']]});

A('energy-time',{page:'quantum_waves',
 try:'shorten the observation time below the lifetime and watch the window set the width instead.',
 ok:'The observation is long enough that what you would measure is the natural width itself.',
 start:'The observation is long enough that what you would measure is the natural width itself.',
 rules:[
  ['Limit from the observation time (\u00b5eV)',(v,p,m)=>v>m['Natural width \u0393 = \u0127/\u03c4 (\u00b5eV)'],'Your observation is too short to resolve the natural width, so what you would measure is set by the window rather than by the lifetime.'],
  ['Observed width (\u00b5eV)',(v,p,m)=>v>1.5*m['Natural width \u0393 = \u0127/\u03c4 (\u00b5eV)'],'The observed line is much broader than the natural one, so the measurement itself is doing the broadening.'],
  ['Quality factor at 1 eV',v=>v>1e6,'A very high quality factor. A long-lived state is a sharp state, which is the energy-time relation read backwards.'],
  ['Natural width \u0393 = \u0127/\u03c4 (\u00b5eV)',(v,p)=>p.d>0&&p.d<v,'The second level lies inside one linewidth, so the two cannot be told apart.']]});

A('infinite-well',{page:'quantum_wells',
 try:'raise the second quantum number and watch the transition wavelength fall as the square of it.',
 ok:'A clean two-state superposition: the energies set the beat, and the box length sets both.',
 start:'A clean two-state superposition: the energies set the beat, and the box length sets both.',
 rules:[
  ['Energy of the first state (eV)',(v,p)=>p.L>10,'A box this wide gives levels milli-electronvolts apart, which thermal energy at room temperature washes straight over.'],
  ['Energy of the first state (eV)',v=>v>5,'Levels electronvolts apart: this is the regime of an atom or a small molecule, not of a quantum dot.'],
  ['Period of the motion (fs)',(v,p)=>p.w===0||p.w===1,'With all the weight in one state there is no beating at all. A stationary state does not move.'],
  ['Transition wavelength (nm)',(v,p)=>p.n===p.k,'Both quantum numbers are the same, so there is one state and no transition to speak of.']]});

A('finite-well',{page:'quantum_wells',
 try:'make the well shallower until only one bound state is left, and then until there are none.',
 ok:'A well with a few bound states, each sitting below the hard-wall energy because the wavefunction leaks out.',
 start:'The level sits well below the hard-wall value, because leaking into the walls gives the particle more room than the width suggests.',
 rules:[
  ['Bound states',v=>v<=1,'Only one bound state. A one-dimensional well always holds at least this one, however shallow it is.'],
  ['Probability outside, ground state (%)',v=>v>20,'More than a fifth of the particle is outside the well. The classical picture of a trapped particle has stopped being useful.'],
  ['Ground state energy (eV)',(v,p,m)=>v<0.6*m['Ground state of a box with hard walls (eV)'],'The level sits well below the hard-wall value, because leaking into the walls gives the particle more room than the width suggests.'],
  ['Penetration depth of the ground state (nm)',(v,p)=>v>p.L/2,'The particle reaches further into the walls than half the well width, so neighbouring wells at this spacing would be strongly coupled.']]});

A('harmonic-oscillator',{page:'quantum_wells',
 try:'raise the temperature until the ground state stops holding almost every molecule.',
 ok:'A high level of a stiff oscillator: the probability is piling up at the turning points, as a classical one would.',
 start:'A high level of a stiff oscillator: the probability is piling up at the turning points, as a classical one would.',
 rules:[
  ['Molecules in the ground state (%)',v=>v<60,'Thermal energy is comparable to the quantum, so the excited states carry real population and the mode contributes to the heat capacity.'],
  ['Probability beyond the turning points (%)',v=>v>10,'More than a tenth of the probability is in the classically forbidden region, which happens only in the lowest states.'],
  ['\u0394x\u00b7\u0394p / \u0127',v=>v<0.51,'The ground state sits exactly at the uncertainty limit, which is what makes it the minimum-uncertainty state.'],
  ['Classical turning point (pm)',(v,p)=>p.n>30,'A very high level. The spacing is still even, which is exactly where a real bond stops behaving like this.']]});

A('coherent-state',{page:'quantum_wells',
 try:'squeeze the width away from one and watch the uncertainty slosh instead of staying put.',
 ok:'A coherent state: the width never changes, which is why it follows the classical path so faithfully.',
 start:'A coherent state: the width never changes, which is why it follows the classical path so faithfully.',
 rules:[
  ['Type',v=>typeof v==='string'&&v!=='coherent','This is a squeezed state. Its width breathes at twice the frequency, trading position certainty for momentum certainty twice a cycle.'],
  ['Mean number of quanta',v=>v<1,'Fewer than one quantum on average: the state is mostly vacuum, and the classical picture of an oscillation has little left to describe.'],
  ['Mean number of quanta',v=>v>30,'Many quanta, so the relative spread falls as one over the square root and the motion looks entirely classical.'],
  ['Largest \u0394x / ground state',(v,p,m)=>v>1.5*m['Smallest \u0394x / ground state'],'The width swings by half again over a cycle, which is the signature of squeezing rather than displacement.']]});

A('barrier-tunnelling',{page:'quantum_wells',
 try:'add a tenth of a nanometre to the width and watch the transmission fall by the factor shown.',
 ok:'Deep in the tunnelling regime, where the transmission falls exponentially with width and with the square root of mass.',
 start:'A tenth of a nanometre costs most of the current, which is what makes the tunnelling microscope sensitive to single atomic steps. The simple exponential is some way off the exact answer: the prefactor matters whenever the energy is a sizeable fraction of the barrier height.',
 rules:[
  ['Transmission',(v,p)=>p.E>p.V,'You are above the barrier, so this is no longer tunnelling. What is left is the reflection a classical particle would never show.'],
  ['log\u2081\u2080 transmission',v=>v<-12,'A transmission this small is beyond any measurement. Scanning tunnelling microscopy works at a few tenths of a nanometre for exactly this reason.'],
  ['Change for 0.1 nm more width',v=>v<0.3,'A tenth of a nanometre costs most of the current, which is what makes the tunnelling microscope sensitive to single atomic steps.'],
  ['Simple estimate exp(\u22122\u03ba\u0064)',(v,p,m)=>Math.abs(v-m.Transmission)>0.5*m.Transmission,'The simple exponential is some way off the exact answer: the prefactor matters whenever the energy is a sizeable fraction of the barrier height.']]});

A('resonant-tunnelling',{page:'quantum_wells',
 try:'make one barrier thicker than the other and watch the perfect transmission disappear.',
 ok:'Symmetric barriers, so the resonance reaches a transmission of one however opaque each barrier is on its own.',
 start:'Transmission reaches one on resonance, even though the two barriers one after another would pass almost nothing. Interference, not leakage, is what gets the particle through.',
 rules:[
  ['Peak transmission',v=>v>0.99,'Transmission reaches one on resonance, even though the two barriers one after another would pass almost nothing. Interference, not leakage, is what gets the particle through.'],
  ['Peak transmission',v=>v<0.5,'The barriers are unequal, so the resonance can no longer reach one. A resonant diode needs them matched.'],
  ['Resonances below the barrier',v=>v<=0,'No resonance fits below the barrier top. Widen the well or deepen it until a quasi-bound state appears.'],
  ['Lifetime in the well (fs)',v=>v>1000,'A long-lived quasi-bound state, and correspondingly a narrow resonance: the two are the same fact.']]});

A('packet-scattering',{page:'quantum_wells',
 try:'widen the packet and watch its energy spread narrow until the plane-wave answer fits.',
 ok:'The packet result tracks the plane-wave theory averaged over its energy spread, which is what it should do.',
 start:'The packet result tracks the plane-wave theory averaged over its energy spread, which is what it should do.',
 rules:[
  ['Transmitted probability (%)',(v,p,m)=>Math.abs(v-m['Plane wave at the mean energy (%)'])>5,'The packet does not transmit what a plane wave at its mean energy would, because it carries a spread of energies and transmission is far from linear in energy.'],
  ['Energy spread \u03c3 (eV)',(v,p)=>v>0.3*p.E,'The energy spread is a sizeable fraction of the mean, so talking about the transmission at one energy is a stretch.'],
  ['Transmitted probability (%)',(v,p)=>p.s==='Well'&&v<90,'Even a well reflects, which no classical particle does. The sudden change in wavelength is enough.'],
  ['Speed of the packet (nm/fs)',(v,p)=>p.E>p.V,'The packet has more energy than the obstacle, so what you are watching is quantum reflection rather than tunnelling.']]});

A('double-well',{page:'quantum_wells',
 try:'add asymmetry until the tunnelling stops and each state localises in one well.',
 ok:'A clean tunnel doublet: the splitting sets how long the particle takes to cross, and nothing else does.',
 start:'The second doublet is split far more than the first, because its states sit higher and see a thinner barrier.',
 rules:[
  ['Lowest splitting (cm\u207b\u00b9)',v=>v<0.01,'The splitting is minute, so crossing takes nanoseconds or longer. This is the regime of ammonia-like inversion slowed to a crawl.'],
  ['Time to cross (ps)',v=>v>1000,'Over a nanosecond to cross. The barrier has effectively cut the molecule in two.'],
  ['Ground state energy above the minimum (cm\u207b\u00b9)',(v,p)=>v>p.V/2,'The zero-point energy is already halfway up the barrier, so the particle hardly notices there are two wells.'],
  ['Second pair splitting (cm\u207b\u00b9)',(v,p,m)=>v>10*m['Lowest splitting (cm\u207b\u00b9)'],'The second doublet is split far more than the first, because its states sit higher and see a thinner barrier.']]});

A('morse-oscillator',{page:'quantum_wells',
 try:'raise the anharmonicity and watch the bound states disappear as the well grows shallower.',
 ok:'A realistic bond: the levels converge, the overtone falls short of twice the fundamental, and the molecule can dissociate.',
 start:'The overtone falls short of twice the fundamental. That shortfall is the anharmonicity, and it is what makes overtone spectroscopy useful. The bond has stretched well past its equilibrium length. This asymmetry is why heating a solid makes it expand.',
 rules:[
  ['First overtone 0\u21922 (cm\u207b\u00b9)',(v,p,m)=>v<2*m['Fundamental 0\u21921 (cm\u207b\u00b9)']-10,'The overtone falls short of twice the fundamental. That shortfall is the anharmonicity, and it is what makes overtone spectroscopy useful.'],
  ['Bound states',v=>v<10,'Few bound states: a shallow or very anharmonic well, where dissociation is never far away.'],
  ['Mean bond length in this state (pm)',(v,p)=>v>1.05*p.r,'The bond has stretched well past its equilibrium length. This asymmetry is why heating a solid makes it expand.'],
  ['Level energy (cm\u207b\u00b9)',(v,p,m)=>v>0.8*m['Well depth D_e (cm\u207b\u00b9)'],'This level lies close to dissociation, where the spacing has collapsed and the molecule is barely bound.']]});

A('kronig-penney',{page:'quantum_wells',
 try:'lower the barrier towards zero and watch the gaps close into a free-electron parabola.',
 ok:'A clear band and a gap: periodicity alone is what opens it, and the barrier height sets how wide it is.',
 start:'The bands are filled and a gap separates them, so this material does not conduct however many electrons it has.',
 rules:[
  ['First gap (eV)',v=>v<0.05,'The gap has nearly closed. With weak barriers the electron hardly notices the lattice and the bands approach free-electron behaviour.'],
  ['Type',v=>typeof v==='string'&&v.indexOf('metal')>=0,'An odd number of electrons per cell leaves the band half full, so this material conducts.'],
  ['Type',v=>typeof v==='string'&&v.indexOf('insulator')>=0,'The bands are filled and a gap separates them, so this material does not conduct however many electrons it has.'],
  ['Effective mass at the bottom (m\u2091)',v=>v<0.3,'A light effective mass: the band is wide, so the electron moves through the lattice almost freely.']]});

A('quantum-bouncer',{page:'quantum_wells',
 try:'lower the slit height until not even the lowest state fits through it.',
 ok:'Gravitational quantum states micrometres tall, which is the scale the neutron experiments actually work at.',
 start:'Gravitational quantum states micrometres tall, which is the scale the neutron experiments actually work at.',
 rules:[
  ['States that fit below the slit',v=>v<=0,'No state fits below the slit, so nothing passes. This is how the neutron experiment measures the states: by closing the gap until transmission stops.'],
  ['States that fit below the slit',v=>v>=5,'The slit is wide enough that many states pass, and the staircase in transmission smooths into the classical answer.'],
  ['Lowest energy (peV)',v=>v>1000,'Energies in the nano-electronvolt range and above: raise the acceleration or the mass much further and the states shrink below anything you could resolve.'],
  ['First transition (Hz)',v=>v<100,'A transition of tens of hertz. Driving it needs a vibrating mirror, not radiation.']]});

A('spin-precession',{page:'quantum_dynamics',
 try:'switch the particle to a proton and watch the frequency fall by three orders of magnitude.',
 ok:'A tilted spin precessing steadily: the angle sets the cone, and the field alone sets the rate.',
 start:'A tilted spin precessing steadily: the angle sets the cone, and the field alone sets the rate.',
 rules:[
  ['Precession frequency (GHz)',v=>v>100,'A frequency this high needs millimetre-wave or optical equipment; electron spins at a few tesla are already at the edge of microwave electronics.'],
  ['Component along the field \u27e8S_z\u27e9 (\u0127)',v=>Math.abs(v)>0.49,'The spin is along the field, so nothing precesses. Only the transverse part of a spin moves.'],
  ['Period (ns)',v=>v>1000,'A period of microseconds. This is the regime of nuclear spins in the earth field, not of electron resonance.'],
  ['Population of the upper state',v=>Math.abs(v-0.5)<0.02,'An equal superposition: the spin lies in the plane, which is where precession shows up most strongly in a measurement.']]});

A('rabi-oscillation',{page:'quantum_dynamics',
 try:'detune the drive by a few megahertz and watch the oscillation speed up and stop reaching the top.',
 ok:'On resonance and reaching full excitation, which is how a pi pulse is calibrated.',
 start:'On resonance and reaching full excitation, which is how a pi pulse is calibrated.',
 rules:[
  ['Highest excitation without decay',v=>v<0.9,'The drive no longer reaches the excited state. A shallow oscillation means detuning, not a weak drive.'],
  ['Excitation after a \u03c0 pulse',v=>v<0.9,'A sizeable part of the pulse is lost to decoherence before it finishes. The pi pulse needs to be short next to the coherence time.'],
  ['Oscillation frequency (MHz)',(v,p)=>Math.abs(p.d)>2*p.f,'Detuning now dominates the drive, so the state barely leaves the ground state however long you drive it.'],
  ['\u03c0 pulse (\u00b5s)',(v,p)=>v>0.1*p.T,'The pulse takes a tenth of the coherence time or more, so decoherence happens during the gate rather than after it.']]});

A('ramsey-interference',{page:'quantum_dynamics',
 try:'raise the random detuning and watch the fringes fade as T\u2082* shortens.',
 ok:'Clear fringes with a well-defined contrast, which is what makes Ramsey the standard frequency measurement.',
 start:'Clear fringes with a well-defined contrast, which is what makes Ramsey the standard frequency measurement.',
 rules:[
  ['Fringe contrast',v=>v<0.3,'The fringes have nearly washed out. The random detuning is dephasing the spins faster than the pause allows.'],
  ['Coherence time T\u2082* (\u00b5s)',(v,p)=>p.T>2*v,'Your pause runs well past T\u2082*, so most of the signal has dephased before the second pulse arrives.'],
  ['Best pause for sensing (\u00b5s)',(v,p)=>Math.abs(p.T-v)<0.15*v,'You are near the optimum pause: long enough to collect phase, short enough to keep contrast. That trade-off is the whole of quantum sensing.'],
  ['Phase collected (turns)',v=>Math.abs(v)>20,'Many turns of phase, so the fringe is ambiguous: the measurement is precise but you no longer know which fringe you are on.']]});

A('level-sweep',{page:'quantum_dynamics',
 try:'slow the sweep until the jump probability collapses and the system follows the gap adiabatically.',
 ok:'Between the two limits, where the Landau-Zener formula earns its keep.',
 start:'Between the two limits, where the Landau-Zener formula earns its keep.',
 rules:[
  ['Adiabatic parameter 2\u03c0W\u00b2/\u0127v',v=>v>5,'Deep in the adiabatic regime: the system follows the lower level through the crossing and hardly ever jumps.'],
  ['Adiabatic parameter 2\u03c0W\u00b2/\u0127v',v=>v<0.2,'A sudden sweep. The system shoots straight through the crossing as though the coupling were not there.'],
  ['Jump probability, simulation',(v,p,m)=>Math.abs(v-m['Jump probability, formula'])>0.02,'The simulation and the formula disagree by more than two points, which is worth a look: the formula assumes a sweep that is linear and endless.'],
  ['Sweep rate for a 50 % jump (\u00b5eV/ns)',(v,p)=>p.v>10*v,'You are sweeping ten times faster than the even-odds rate, so this is a diabatic passage in all but name.']]});

A('quantum-zeno',{page:'quantum_dynamics',
 try:'raise the number of measurements and watch the rotation freeze.',
 ok:'Measurement is already holding the state back: without it the rotation would have completed.',
 start:'Watching has frozen the evolution. Without the measurements the state would have left long ago; this is the Zeno effect.',
 rules:[
  ['Still in the start state',(v,p,m)=>v>0.5&&m['Without measurements']<0.5,'Watching has frozen the evolution. Without the measurements the state would have left long ago; this is the Zeno effect.'],
  ['Still in the start state',(v,p)=>p.k===0,'With zero measurement strength nothing is being watched, so the state evolves exactly as it would alone.'],
  ['Estimate exp(\u2212\u03b8\u00b2/4n)',(v,p,m)=>Math.abs(v-m['Still in the start state'])>0.05,'The simple estimate is some way off here: it assumes many weak interruptions of a small rotation.'],
  ['Never found in the other state',(v,p,m)=>v<0.9*m['Still in the start state'],'Being in the start state at the end is not the same as never having left it, and the gap between those two numbers is where the difference lives.']]});

A('berry-phase',{page:'quantum_dynamics',
 try:'slow the precession until the exact phase settles onto the geometric prediction.',
 ok:'Adiabatic enough that the phase is geometric: half the solid angle, and nothing to do with how long it took.',
 start:'Adiabatic enough that the phase is geometric: half the solid angle, and nothing to do with how long it took.',
 rules:[
  ['Adiabatic',v=>typeof v==='string'&&v!=='yes','The circuit is too fast to be adiabatic, so the spin no longer follows the field and the geometric phase loses its meaning.'],
  ['Phase in the exact solution (\u00b0)',(v,p,m)=>Math.abs(v-m['Geometric phase, adiabatic (\u00b0)'])>5,'The exact phase has drifted from the geometric value. Slow the circuit, or accept that part of this phase is dynamical.'],
  ['Solid angle (sr)',v=>Math.abs(v-2*Math.PI)<0.05,'The circuit encloses half the sphere, so the geometric phase is half a turn and the state comes back with the opposite sign.'],
  ['Probability to stay aligned',v=>v<0.9,'The spin is being left behind by the field, which is the opposite of the adiabatic limit this phase is defined in.']]});

A('ehrenfest',{page:'quantum_dynamics',
 try:'switch to the harmonic potential and watch quantum and classical motion agree forever.',
 ok:'The two paths part company after a while, which is what anharmonicity does to the Ehrenfest correspondence.',
 start:'The packet has spread several times over, so its centre no longer stands for a classical particle at all.',
 rules:[
  ['Time until the paths differ by 10 %',(v,p)=>p.v==='Harmonic','In a harmonic potential the centre of the packet follows the classical path exactly and forever. No other potential manages it.'],
  ['Largest packet width',(v,p,m)=>v>3*m['Packet width at the start'],'The packet has spread several times over, so its centre no longer stands for a classical particle at all.'],
  ['Time until the paths differ by 10 %',(v,p)=>v<p.T/10,'Quantum and classical part company early in the window: the potential is strongly anharmonic at this amplitude.'],
  ['Norm at the end',v=>Math.abs(v-1)>1e-3,'Probability is leaking away, which means the grid is too small for the packet rather than anything physical.']]});

A('quantum-carpet',{page:'quantum_dynamics',
 try:'add starting momentum and watch the carpet tilt as the packet bounces.',
 ok:'A full revival at the end of the window: the box spectrum is quadratic, so everything comes back in step.',
 start:'The packet has reconstructed itself. Revivals happen because the levels go as n squared, so every phase returns together. At half the revival time the packet is inverted rather than restored. That mirror image is the signature of the quadratic spectrum.',
 rules:[
  ['Overlap with the start at the end',v=>v>0.95,'The packet has reconstructed itself. Revivals happen because the levels go as n squared, so every phase returns together.'],
  ['Overlap at half the revival time',v=>v<0.05,'At half the revival time the packet is inverted rather than restored. That mirror image is the signature of the quadratic spectrum.'],
  ['Levels in the packet',v=>v<5,'Too few levels to make a pattern. A narrow packet needs many levels, and the carpet is woven out of their interference.'],
  ['Levels in the packet',v=>v>40,'Many levels in play, so the carpet is finely woven and the fractional revivals are easy to pick out.']]});

A('bloch-oscillation',{page:'quantum_dynamics',
 try:'raise the force until the swing shrinks below one lattice site.',
 ok:'A clean Bloch oscillation: a constant force makes the electron oscillate rather than accelerate, which is the surprise here.',
 start:'A clean Bloch oscillation: a constant force makes the electron oscillate rather than accelerate, which is the surprise here.',
 rules:[
  ['Swing in the simulation (sites)',(v,p,m)=>Math.abs(v-m['Swing for a wide packet (sites)'])>0.2*m['Swing for a wide packet (sites)'],'The packet is not swinging as far as a wide one would, because it is too narrow in momentum to sample the whole band.'],
  ['Swing for a wide packet (sites)',v=>v<2,'The swing is barely one site. The force is strong enough to localise the electron on a single rung of the ladder.'],
  ['Period (ps)',v=>v>100,'A period this long is hopeless in a crystal, where scattering intervenes within picoseconds. Cold atoms and superlattices are where these are seen.'],
  ['Band width (meV)',(v,p)=>p.F>v,'The energy drop per site now exceeds the whole bandwidth, so the ladder is steeper than the band is wide and transport stops.']]});

A('jaynes-cummings',{page:'quantum_dynamics',
 try:'switch the field to a fixed photon number and watch the collapse and revival disappear.',
 ok:'Collapse and revival in plain view, which only a field with a spread of photon numbers produces.',
 start:'The revival comes long after the collapse, so the two are well separated: this is the textbook picture.',
 rules:[
  ['Rabi frequency at the mean number (MHz)',(v,p)=>p.s==='Fixed number','A fixed photon number gives one Rabi frequency and so a clean oscillation that never collapses. The collapse needs a spread of photon numbers.'],
  ['First revival (\u00b5s)',(v,p,m)=>v>10*m['Collapse time \u221a2/g (\u00b5s)'],'The revival comes long after the collapse, so the two are well separated: this is the textbook picture.'],
  ['Rabi frequency at the mean number (MHz)',(v,p)=>p.n<1,'With about one photon or fewer the vacuum Rabi splitting is the whole story, and there is no classical field to speak of.'],
  ['Sum of the photon distribution',v=>Math.abs(v-1)>1e-3,'The photon distribution does not sum to one, so the truncation is cutting off states that still carry weight.']]});

A('decoherence',{page:'quantum_dynamics',
 try:'shorten the pure dephasing time and watch T\u2082 fall away from its 2T\u2081 ceiling.',
 ok:'Pure dephasing is what limits T\u2082 here, which is the usual situation in a real device.',
 start:'You are watching five coherence times, so most of the window shows a qubit that has already decayed.',
 rules:[
  ['Coherence time T\u2082 (\u00b5s)',(v,p,m)=>v>0.9*m['Upper limit 2T\u2081 (\u00b5s)'],'T\u2082 has reached its ceiling of twice T\u2081. Nothing but longer relaxation can improve it from here.'],
  ['Purity at the end',v=>v<0.55,'The state has decayed to something close to maximally mixed; there is no coherence left to use.'],
  ['Entropy at the end (bits)',(v,p,m)=>v>0.95*m['Largest entropy (bits)'],'The entropy has reached its equilibrium value, so the qubit has forgotten how it started.'],
  ['Coherence time T\u2082 (\u00b5s)',(v,p)=>p.T>5*v,'You are watching five coherence times, so most of the window shows a qubit that has already decayed.']]});

A('quantum-jumps',{page:'quantum_dynamics',
 try:'cut the number of trajectories to one and watch the smooth curve break into jumps.',
 ok:'The average of many trajectories reproduces the master equation, while each one of them jumps.',
 start:'The average of many trajectories reproduces the master equation, while each one of them jumps.',
 rules:[
  ['Mean of the trajectories at the end',(v,p,m)=>Math.abs(v-m['Steady upper population'])>0.05,'The average has not settled on the steady state, so either the window is short or there are too few trajectories.'],
  ['Clicks of the first atom',v=>v<3,'Only a handful of clicks from the single atom shown. Individual quantum jumps are rare events, which is what made them hard to see.'],
  ['Steady upper population',v=>v>0.45,'Close to the saturation value of one half: the drive is strong enough that the atom spends as much time up as down.'],
  ['Photons per atom',(v,p)=>p.n<10,'With so few trajectories the mean is itself noisy; the smooth curve needs hundreds.']]});

A('rigid-rotor',{page:'quantum_atoms',
 try:'cool the gas and watch the most populated level drop towards J = 0.',
 ok:'A warm rotor: many levels are occupied and the band peaks well away from the first line.',
 start:'A warm rotor: many levels are occupied and the band peaks well away from the first line.',
 rules:[
  ['Most populated level J',v=>v<=1,'The gas is cold enough that only the lowest rotational levels are occupied, so the band collapses to a line or two.'],
  ['Partition function',(v,p,m)=>Math.abs(v-m['High-temperature estimate k_BT/B'])>0.1*v,'The simple high-temperature estimate no longer matches the sum, because only a handful of levels are populated.'],
  ['Line distance (cm\u207b\u00b9)',(v,p)=>p.D>1000,'Centrifugal distortion this strong pulls the high lines noticeably closer together, so the spectrum is no longer a ladder of equal steps.'],
  ['Moment of inertia (u \u00c5\u00b2)',(v,p)=>typeof p.s==='string'&&p.s.indexOf('None')<0,'Nuclear spin statistics are switching lines on and off here, which is how a spectrum reveals the symmetry of the molecule.']]});

A('spherical-harmonics',{page:'quantum_atoms',
 try:'set m equal to l and watch the function flatten into the equatorial plane.',
 ok:'A clear nodal structure: l minus the absolute value of m cones, and the rest in the azimuthal phase.',
 start:'A clear nodal structure: l minus the absolute value of m cones, and the rest in the azimuthal phase.',
 rules:[
  ['L_z (\u0127)',(v,p)=>Math.abs(p.m)>p.l,'A projection larger than l does not exist, so there is nothing to draw here.'],
  ['Angle of L to the z axis (\u00b0)',(v,p)=>Math.abs(p.m)===p.l&&p.l>0,'With m at its largest, the angular momentum lies as close to the axis as quantum mechanics permits, which is still not along it.'],
  ['Nodal cones',v=>v===0,'No nodal cones, so this function does not change sign as you move from pole to pole.'],
  ['Length of L (\u0127)',(v,p)=>p.l>=8,'A high l: the function is pressed into a narrow band and the classical picture of an orbit in a plane is nearly recovered.']]});

A('hydrogen-radial',{page:'quantum_atoms',
 try:'raise the nuclear charge and watch the orbital shrink as one over Z.',
 ok:'A typical excited orbital: the mean radius goes as n squared, and the nodes count n minus l minus one.',
 start:'A typical excited orbital: the mean radius goes as n squared, and the nodes count n minus l minus one.',
 rules:[
  ['Radial nodes',v=>v===0,'No radial nodes, so this is the lowest state of its angular momentum and the function never changes sign.'],
  ['Density at the nucleus (a\u2080\u207b\u00b3)',(v,p)=>p.l>0,'Only s states reach the nucleus. That is why hyperfine coupling in a radical reports on s character.'],
  ['Probability beyond the classical limit (%)',v=>v>20,'A fifth of the electron sits beyond the classical turning point, which no planetary orbit would allow.'],
  ['Mean radius (pm)',v=>v>2000,'An orbital of thousands of picometres: a Rydberg state, large enough to be perturbed by a weak field.']]});

A('hydrogen-orbitals',{page:'quantum_atoms',
 try:'keep n and raise l to the maximum, and watch the radial nodes turn into angular ones.',
 ok:'A clean orbital with its nodes where the quantum numbers put them, and eight others at the same energy.',
 start:'Many orbitals share this energy. The degeneracy of hydrogen is larger than rotation alone demands, and that extra symmetry is special to the Coulomb potential. With l at its largest there are no spherical nodes left: every node has become angular.',
 rules:[
  ['Orbitals with this energy',v=>v>=9,'Many orbitals share this energy. The degeneracy of hydrogen is larger than rotation alone demands, and that extra symmetry is special to the Coulomb potential.'],
  ['Spherical nodes',(v,p)=>v===0&&p.l===p.n-1,'With l at its largest there are no spherical nodes left: every node has become angular.'],
  ['Energy (eV)',(v,p)=>p.l>=p.n,'An angular momentum of l needs n greater than l, so this combination does not exist.'],
  ['Nodal cones',v=>v>=3,'A heavily lobed orbital. The lobes are where chemists read bonding from, and they come from the angular nodes.']]});

A('hydrogen-spectrum',{page:'quantum_atoms',
 try:'switch the atom to positronium and watch every wavelength double.',
 ok:'A clean series: the lines crowd towards the limit, which is where the electron just escapes.',
 start:'A clean series: the lines crowd towards the limit, which is where the electron just escapes.',
 rules:[
  ['Reduced mass (m\u2091)',v=>v<0.9,'The reduced mass is far from the electron mass, so every level and every line is scaled: this is not hydrogen with a heavier nucleus.'],
  ['Ionization energy (eV)',v=>v>50,'An ionization energy far above hydrogen, because the energies go as the square of the nuclear charge.'],
  ['First line of the series (nm)',v=>v>700,'The first line is in the infrared. Only the series that ends on n = 2 falls in the visible.'],
  ['First line of the series (nm)',v=>v<200,'Deep in the ultraviolet, where the air absorbs and the spectrum has to be taken in vacuum.']]});

A('fine-structure',{page:'quantum_atoms',
 try:'raise the nuclear charge towards fifty and watch the splitting grow as the fourth power.',
 ok:'A splitting of gigahertz, which is the scale that first revealed the electron spin in atomic spectra.',
 start:'A splitting of gigahertz, which is the scale that first revealed the electron spin in atomic spectra.',
 rules:[
  ['Speed of a 1s electron / c',v=>v>0.3,'The innermost electron is moving at a third of the speed of light, so a relativistic treatment is no longer optional.'],
  ['Error of first-order theory for j = 1/2 (%)',v=>v>1,'First-order perturbation theory is now wrong by more than a per cent, which is what happens when the correction stops being small.'],
  ['Splitting (GHz)',v=>v>1e6,'A splitting of terahertz: at this nuclear charge the fine structure is a feature of the spectrum rather than a correction to it.'],
  ['Splitting of the level (\u00b5eV)',(v,p)=>p.n>=5,'A high principal quantum number, so the splitting has shrunk as n cubed and the sublevels are hard to resolve.']]});

A('stern-gerlach',{page:'quantum_atoms',
 try:'turn the second magnet to ninety degrees and watch the selected beam split evenly again.',
 ok:'Two spots from a spin of one half, which is the result that forced space quantization on physics.',
 start:'Two spots from a spin of one half, which is the result that forced space quantization on physics.',
 rules:[
  ['Number of spots',v=>v>2,'More than two spots: a larger angular momentum gives 2j + 1 of them, evenly spaced.'],
  ['Mean projection after selection (\u0127)',v=>Math.abs(v)<0.01,'The second magnet is at right angles to the first, so the selected beam splits evenly again and the mean projection is zero. The first measurement told you nothing about this axis.'],
  ['Distance of neighbouring spots (mm)',v=>v<0.3,'The spots are too close to separate. A stronger gradient or a longer magnet is what the original experiment needed.'],
  ['Speed of the atoms \u221a(3k_BT/M) (m/s)',v=>v>1500,'A hot, fast beam, which spends little time in the gradient and so splits less.']]});

A('angular-addition',{page:'quantum_atoms',
 try:'add two spins of one half and watch the singlet and triplet fall out of the same rule.',
 ok:'A coupled state built from the two uncoupled ones, with the Clebsch-Gordan weights squaring to one.',
 start:'A coupled state built from the two uncoupled ones, with the Clebsch-Gordan weights squaring to one.',
 rules:[
  ['Sum of the squares',v=>Math.abs(v-1)>1e-6,'The weights no longer sum to one, which would mean the coupled state is not normalized.'],
  ['\u27e8J\u2081\u00b7J\u2082\u27e9 in this state (\u0127\u00b2)',v=>v<0,'A negative scalar product: the two angular momenta are pointing against each other, as they do in the lowest total.'],
  ['Number of states',v=>v>=20,'A large product space. Coupling is a change of basis in it, not a reduction: the number of states never changes.'],
  ['Number of states',v=>v<=4,'The smallest interesting case: two spins of one half give four states, which split into one singlet and three triplets.']]});

A('zeeman-effect',{page:'quantum_atoms',
 try:'raise the field until the regime changes from Zeeman to Paschen-Back.',
 ok:'The weak-field regime, where each level keeps its own g factor and splits evenly.',
 start:'The two levels have very different g factors, so their sublevels fan out at different rates and the pattern is anomalous rather than normal.',
 rules:[
  ['Regime',v=>typeof v==='string'&&v.indexOf('Paschen')>=0,'The field has broken the spin-orbit coupling. Spin and orbit now follow the field separately, and the pattern rearranges into the Paschen-Back form.'],
  ['\u00b5_B B / splitting',v=>v>0.3&&v<3,'Field and spin-orbit coupling are comparable, which is the awkward middle where neither limit applies and the levels bend.'],
  ['g factor of the upper level',(v,p,m)=>Math.abs(v-m['g factor of the lower level'])>0.5,'The two levels have very different g factors, so their sublevels fan out at different rates and the pattern is anomalous rather than normal.'],
  ['Zeeman energy \u00b5_B B (cm\u207b\u00b9)',(v,p)=>p.B===0,'With no field there is nothing to split; every sublevel is degenerate.']]});

A('ring-flux',{page:'quantum_atoms',
 try:'sweep the flux through a whole quantum and watch the ground state hand over to the next level.',
 ok:'A persistent current driven by flux the electron never touches, which is the Aharonov-Bohm effect made concrete.',
 start:'A persistent current driven by flux the electron never touches, which is the Aharonov-Bohm effect made concrete.',
 rules:[
  ['Ground state angular momentum (\u0127)',(v,p)=>Math.abs(Math.abs(p.f%1)-0.5)<0.2,'You are near half a flux quantum, where two states come together and the ground state changes hands. The persistent current flips sign there.'],
  ['Persistent current (nA)',v=>Math.abs(v)<1e-3,'No current flows. At an integer number of flux quanta the ring cannot tell the flux is there at all.'],
  ['Field for one flux quantum (T)',v=>v<0.01,'A large ring needs only a tiny field for one flux quantum, which is why these experiments use micrometre rings and millitesla fields.'],
  ['Energy scale \u0127\u00b2/2mr\u00b2 (meV)',v=>v<0.01,'The level spacing is microelectronvolts, so this ring has to be held well below a kelvin for any of it to matter.']]});

A('landau-levels',{page:'quantum_atoms',
 try:'tune the field until the filling factor passes through a whole number and the Hall plateau appears.',
 ok:'A filling factor near two, which is where the first quantum Hall plateau sits in a clean sample.',
 start:'A filling factor near two, which is where the first quantum Hall plateau sits in a clean sample.',
 rules:[
  ['Filling factor',(v,p)=>Math.abs(v-Math.round(v))<0.05&&v>=1,'The filling factor is at a whole number, so the Fermi level sits in a gap. This is where the Hall resistance locks onto its plateau.'],
  ['Cyclotron energy (meV)',(v,p,m)=>v<3*p.w,'The levels are no broader than they are far apart, so disorder is smearing them into each other and the quantization is lost.'],
  ['Filling factor',v=>v>20,'Many levels are filled, so the steps are small next to the classical Hall line and the quantum effects are hard to pick out.'],
  ['Spin splitting (meV)',(v,p,m)=>v>0.3*m['Cyclotron energy (meV)'],'The spin splitting is a sizeable fraction of the cyclotron energy, so the levels of neighbouring orbits interleave.']]});

A('identical-particles',{page:'quantum_many',
 try:'switch between fermions, bosons and distinguishable particles and watch the mean distance change.',
 ok:'Antisymmetry is keeping the two particles apart, with no interaction anywhere in the calculation.',
 start:'The probability of finding the two at the same place is exactly zero. Nothing repels them; the antisymmetry does it on its own.',
 rules:[
  ['Density where x\u2081 = x\u2082',v=>v<1e-9,'The probability of finding the two at the same place is exactly zero. Nothing repels them; the antisymmetry does it on its own.'],
  ['Probability to be closer than 0.1 L (%)',v=>v>8,'These particles cluster, which is the bosonic case: symmetry draws them together as surely as it pushed the fermions apart.'],
  ['Energy (E\u2081 of the box)',(v,p)=>p.a===p.b&&typeof p.s==='string'&&p.s.indexOf('Fermi')===0,'Two fermions cannot share a level. This configuration is forbidden, and that is the exclusion principle rather than a force.'],
  ['Mean distance \u221a\u27e8(x\u2081\u2212x\u2082)\u00b2\u27e9 / L',v=>v>0.42,'A larger mean separation than distinguishable particles would show: this is the exchange hole, and it costs no energy to maintain.']]});

A('helium-atom',{page:'quantum_many',
 try:'tune the effective charge away from its best value and watch the variational energy rise.',
 ok:'The best simple trial function, still more than an electronvolt above the true energy.',
 start:'Over an electronvolt is missing. No single product of orbitals can describe two electrons that avoid each other, and that gap is what correlation methods exist to recover. Ignoring the repulsion puts the energy below the true value, which is a useful reminder that it is not a variational answer.',
 rules:[
  ['Correlation missed by the best function (eV)',v=>v>1,'Over an electronvolt is missing. No single product of orbitals can describe two electrons that avoid each other, and that gap is what correlation methods exist to recover.'],
  ['Best effective charge',(v,p)=>Math.abs(p.s-v)>0.05,'You are away from the best effective charge, so the energy is above the variational minimum. The principle guarantees it can only be above.'],
  ['Without repulsion (eV)',(v,p,m)=>v<m['Accurate non-relativistic energy (eV)'],'Ignoring the repulsion puts the energy below the true value, which is a useful reminder that it is not a variational answer.'],
  ['Triplet\u2013singlet gap of 1s2s, first order (eV)',v=>v>1,'A gap of electronvolts between triplet and singlet, from exchange alone. Magnetism in solids is built out of exactly this term.']]});

A('fermi-gas',{page:'quantum_many',
 try:'raise the temperature towards the Fermi temperature and watch the distribution finally soften.',
 ok:'A degenerate gas: room temperature is a fraction of a per cent of the Fermi temperature, so the metal is effectively cold.',
 start:'Tens of gigapascals of degeneracy pressure at absolute zero, with no temperature and no interaction behind it. The same pressure holds a white dwarf up. Electrons at the Fermi surface move at over a thousand kilometres a second, and they do so at absolute zero. That speed is pure exclusion.',
 rules:[
  ['Fermi temperature (K)',(v,p)=>p.T>0.1*v,'The temperature is a tenth of the Fermi temperature or more, so the gas is no longer degenerate and the classical picture starts to return.'],
  ['Chemical potential (eV)',(v,p,m)=>Math.abs(v-m['Fermi energy (eV)'])>0.02*m['Fermi energy (eV)'],'The chemical potential has moved noticeably below the Fermi energy, which only happens once the thermal smearing is a real fraction of it.'],
  ['Pressure at T = 0 (GPa)',v=>v>20,'Tens of gigapascals of degeneracy pressure at absolute zero, with no temperature and no interaction behind it. The same pressure holds a white dwarf up.'],
  ['Fermi velocity (10\u2076 m/s)',v=>v>1.5,'Electrons at the Fermi surface move at over a thousand kilometres a second, and they do so at absolute zero. That speed is pure exclusion.']]});

A('heisenberg-chain',{page:'quantum_many',
 try:'make the coupling ferromagnetic and watch the ground state energy and the gap change character.',
 ok:'An antiferromagnetic ring near the isotropic point, whose energy per spin is already close to the infinite-chain value.',
 start:'An antiferromagnetic ring near the isotropic point, whose energy per spin is already close to the infinite-chain value.',
 rules:[
  ['Ground state energy per spin (|J|)',(v,p)=>p.J<0,'A ferromagnetic chain: every spin aligns, the ground state is simple, and the interesting physics moves into the excitations.'],
  ['Gap to the next level (meV)',(v,p)=>v<0.05*Math.abs(p.J),'The gap has nearly closed. A gapless chain is what the Bethe ansatz predicts in the thermodynamic limit, and small rings approach it from above.'],
  ['Number of states',v=>v>=512,'A thousand states and more: this is where exact diagonalization starts to hurt, and why the field invented better methods.'],
  ['Ground state energy per spin (|J|)',(v,p)=>Math.abs(p.D)>1.5,'Strong anisotropy, so the chain is closer to an Ising magnet than to a Heisenberg one and the ground state orders.']]});

A('hubbard-dimer',{page:'quantum_many',
 try:'raise the repulsion well past the hopping and watch the bond turn into two local spins.',
 ok:'Between the two limits: partly a bond, partly a pair of spins, which is where real molecules usually sit.',
 start:'Between the two limits: partly a bond, partly a pair of spins, which is where real molecules usually sit.',
 rules:[
  ['Regime',v=>typeof v==='string'&&v.indexOf('local')>=0,'Strong repulsion has localized the electrons. What is left of the bond is an exchange coupling between two spins, close to four t squared over U.'],
  ['Regime',v=>typeof v==='string'&&v.indexOf('molecular')>=0,'Hopping dominates, so the electrons share a molecular orbital and double occupation costs them little.'],
  ['Double occupation (%)',v=>v<2,'Almost no double occupation left. The electrons are avoiding each other completely, which is what makes a Mott insulator.'],
  ['Exchange splitting singlet\u2013triplet (eV)',(v,p,m)=>Math.abs(v-m['Estimate 4t\u00b2U/(U\u00b2 \u2212 \u03b4\u00b2) (eV)'])>0.2*v,'The simple estimate for the exchange is some way off, because it assumes the repulsion is much larger than the hopping.']]});

A('bell-test',{page:'quantum_many',
 try:'lower the visibility towards 0.71 and watch the violation vanish.',
 ok:'A violation of many standard deviations, with the angles at their optimal spacing.',
 start:'A violation of many standard deviations, with the angles at their optimal spacing.',
 rules:[
  ['S measured',v=>v<=2,'No violation: this result is within reach of a local theory, so nothing here needs quantum mechanics.'],
  ['Violation in standard deviations',v=>v<3,'Under three standard deviations. With this many pairs the claim is not yet safe; collect more or improve the visibility.'],
  ['S in theory',(v,p,m)=>v>0.98*m['Quantum limit 2\u221a2'],'You are at the quantum limit, which needs both perfect pairs and the optimal angles. No theory, quantum or otherwise, goes past it.'],
  ['Visibility needed at the best angles',(v,p)=>p.V<v,'Your visibility is below what the best angles require, so no choice of angles will show a violation.']]});

A('entanglement-dynamics',{page:'quantum_many',
 try:'shorten the dephasing time and watch the entanglement die before the gate finishes.',
 ok:'The coupling builds a nearly maximal entanglement in about the time a full gate should take.',
 start:'At its most entangled, qubit A on its own is almost completely mixed. That is the trade: the pair knows everything, each half knows nothing. Nothing is left at the end of the window. Entanglement generated coherently can be undone just as coherently.',
 rules:[
  ['Largest entanglement (1 = Bell state)',v=>v<0.5,'The pair never gets close to a Bell state. Either dephasing is faster than the coupling or the starting angles do not let the interaction act.'],
  ['Length of the Bloch vector of A there',v=>v<0.1,'At its most entangled, qubit A on its own is almost completely mixed. That is the trade: the pair knows everything, each half knows nothing.'],
  ['Reached after (\u00b5s)',(v,p)=>p.T<3*v,'Dephasing time and gate time are within a factor of three, so a good part of the entanglement is lost while it is being made.'],
  ['Entanglement at the end',v=>v<0.01,'Nothing is left at the end of the window. Entanglement generated coherently can be undone just as coherently.']]});

A('quantum-eraser',{page:'quantum_many',
 try:'reduce the path marking and watch the plain fringes come back without any partner needed.',
 ok:'Marked paths, no fringes in the raw counts, and full fringes once the partner is used to sort them.',
 start:'No fringes in the raw counts, because the path is marked. Nothing has been undone yet. Sorting by the partner result recovers the fringes. Nothing travelled backwards: the subsets were always there, hidden in the sum.',
 rules:[
  ['Visibility without looking at the partner',v=>v<0.05,'No fringes in the raw counts, because the path is marked. Nothing has been undone yet.'],
  ['Visibility for partner result +',(v,p,m)=>v>0.8&&m['Visibility without looking at the partner']<0.2,'Sorting by the partner result recovers the fringes. Nothing travelled backwards: the subsets were always there, hidden in the sum.'],
  ['Path knowledge',v=>v<0.2,'The path is barely marked, so the interference was never lost and there is nothing to erase.'],
  ['Share of result + (%)',(v,p)=>p.N<500,'With so few pairs the two subsets are small, and their visibilities carry an error bar worth taking seriously.']]});

A('cat-state',{page:'quantum_many',
 try:'raise the loss and watch the fringes of the cat die far faster than its energy does.',
 ok:'A cat with its interference intact: the Wigner function is still negative, which no classical state manages.',
 start:'A cat with its interference intact: the Wigner function is still negative, which no classical state manages.',
 rules:[
  ['Fringe contrast left',v=>v<0.1,'The fringes have gone. What is left is a classical mixture of two places, which is exactly what decoherence makes of a cat.'],
  ['Loss that halves the fringes (%)',v=>v<5,'A few per cent of loss would halve the fringes. The bigger the cat, the more fragile it is, and that is why we never see large ones.'],
  ['Negative volume of the Wigner function',v=>v<0.01,'No negativity left, so nothing here is beyond a classical description.'],
  ['Distance of the two parts (units of \u0394x vacuum)',v=>v<2,'The two parts overlap, so this is hardly a cat: the distinctness of the two states is the whole point.']]});

A('perturbation-theory',{page:'quantum_approx',
 try:'raise the strength until second order is worse than first, which is how a series announces its own failure.',
 ok:'A small perturbation: both orders are close, and second order is the better of the two.',
 start:'A small perturbation: both orders are close, and second order is the better of the two.',
 rules:[
  ['Error of the second order (%)',(v,p,m)=>v>m['Error of the first order (%)'],'Second order is now worse than first. The series has stopped converging, and adding terms will not rescue it.'],
  ['Error of the first order (%)',v=>v>10,'First order is out by more than a tenth. This is no longer a small correction to the oscillator.'],
  ['Error of the first order (%)',(v,p)=>p.t.indexOf('x\u00b3')>=0,'A cubic term has no first-order shift at all by symmetry, so everything you see here comes from second order.'],
  ['Exact energy (\u0127\u03c9)',(v,p)=>p.n>=6,'A high level reaches further out, where the extra term is largest, so perturbation theory fails there first.']]});

A('stark-effect',{page:'quantum_approx',
 try:'raise the field towards the classical ionization value and watch the shift stop being linear.',
 ok:'A linear Stark effect, which only hydrogen shows at first order because its levels are degenerate.',
 start:'A linear Stark effect, which only hydrogen shows at first order because its levels are degenerate.',
 rules:[
  ['Field / ionization field',v=>v>0.3,'You are approaching the field that pulls the electron off altogether, so the level is really a resonance with a finite lifetime.'],
  ['Linear splitting of the outer states (meV)',(v,p)=>p.n===1,'The ground state has no linear Stark effect: with no degenerate partner of opposite parity, the shift starts at second order.'],
  ['States in the shell without spin',v=>v>=25,'A large shell, so the field spreads it into a wide fan of states. This is the Stark manifold that Rydberg experiments work in.'],
  ['Classical ionization field (V/\u00b5m)',(v,p)=>p.F>v,'The field is past the classical ionization threshold, so this bound state should not be thought of as bound at all.']]});

A('variational-method',{page:'quantum_approx',
 try:'move the width away from its best value and watch the energy rise, never fall.',
 ok:'Close to the best Gaussian, and still above the true energy, as the variational principle guarantees.',
 start:'Well above the best this trial function can do. Every variational energy is an upper bound, so the lowest one you find is the best one. The best function overlaps the true one by more than ninety-nine per cent, yet the energy is still off. Energies are more forgiving than wavefunctions.',
 rules:[
  ['Energy of this trial function',(v,p,m)=>v>1.2*m['Best variational energy'],'Well above the best this trial function can do. Every variational energy is an upper bound, so the lowest one you find is the best one.'],
  ['Error of the best energy (%)',v=>v>5,'Even at its best the Gaussian is several per cent high, because its shape is wrong for this potential rather than its width.'],
  ['Overlap of the best function with the true one (%)',v=>v>99,'The best function overlaps the true one by more than ninety-nine per cent, yet the energy is still off. Energies are more forgiving than wavefunctions.'],
  ['Error of the best energy (%)',v=>v<0.01,'Essentially exact, which happens when the trial shape is the right one: a Gaussian is exactly the harmonic ground state.']]});

A('wkb-method',{page:'quantum_approx',
 try:'look at the error of the ground state and of level seven, and see which one WKB is built for.',
 ok:'WKB is poor at the bottom and good further up, which is what a semiclassical method should do.',
 start:'The error falls away sharply with level number. WKB assumes the wavelength changes slowly, and that is only true once there are many nodes. The levels grow as a power of n set by the shape of the well: a box gives two, a harmonic well gives one, and a Coulomb well gives minus two.',
 rules:[
  ['Error, ground state (%)',(v,p,m)=>v>10*m['Error, level 7 (%)'],'The error falls away sharply with level number. WKB assumes the wavelength changes slowly, and that is only true once there are many nodes.'],
  ['Error, ground state (%)',v=>v<1,'Even the ground state is close, which happens for a harmonic potential: WKB is exact there, for reasons that have to do with the turning points.'],
  ['Growth of the energies',v=>typeof v==='string','The levels grow as a power of n set by the shape of the well: a box gives two, a harmonic well gives one, and a Coulomb well gives minus two.'],
  ['Error, level 7 (%)',v=>v>1,'Still out by a per cent at level seven, so this potential is a hard one for a semiclassical treatment.']]});

A('avoided-crossing',{page:'quantum_approx',
 try:'set the coupling to zero and watch the avoided crossing become a real one.',
 ok:'A clean avoided crossing: the gap at its narrowest is twice the coupling, whatever the slopes are.',
 start:'Second-order perturbation theory overshoots badly here, because the two levels are too close for it to treat one as a correction to the other.',
 rules:[
  ['Smallest gap (meV)',v=>v<1e-6,'With no coupling the levels simply cross. States that do not talk to each other are free to be degenerate.'],
  ['Share of state A in the upper level (%)',v=>Math.abs(v-50)<2,'At the centre of the crossing the two states are mixed half and half, and neither label means anything there.'],
  ['Exact shift (meV)',(v,p,m)=>Math.abs(v-m['Second-order shift (meV)'])>0.3*Math.abs(v),'Second-order perturbation theory overshoots badly here, because the two levels are too close for it to treat one as a correction to the other.'],
  ['Share of state A in the upper level (%)',v=>v>95,'Far from the crossing the levels have almost pure character again, which is why adiabatic and diabatic labels agree out here.']]});

A('driven-transition',{page:'quantum_approx',
 try:'lengthen the time until first-order theory passes one and plainly breaks.',
 ok:'A weak enough drive that first order is still a fair guide to the exact answer.',
 start:'First order is only rough here. It has no way to notice that the lower state is being emptied.',
 rules:[
  ['Perturbation theory',v=>typeof v==='string'&&v.indexOf('rough')>=0,'First order is only rough here. It has no way to notice that the lower state is being emptied.'],
  ['First-order probability',v=>v>0.5,'A first-order probability this large is a contradiction in terms: the theory assumes almost nothing has happened.'],
  ['Line width 2\u03c0\u0127/t (\u00b5eV)',(v,p)=>Math.abs(p.d)>v,'Your detuning is larger than the width the pulse length allows, so the transition is strongly suppressed.'],
  ['Exact probability (rotating wave)',(v,p,m)=>Math.abs(v-m['First-order probability'])>0.2*v,'Exact and first-order answers differ by more than a fifth, which is the honest point to stop trusting the series.']]});

A('golden-rule',{page:'quantum_approx',
 try:'widen the spacing of the levels until the decay turns back into a recurrence.',
 ok:'Exponential decay followed by a return, which is what a finite set of levels always does in the end.',
 start:'The decay turns around and comes back. A true continuum would never do this, which is the quiet assumption inside the golden rule. Your window is longer than the return time, so you are watching the recurrence rather than the decay.',
 rules:[
  ['\u0393 / level distance',v=>v<0.3,'The width is smaller than the level spacing, so the levels are resolved and there is no continuum to decay into. The golden rule needs one.'],
  ['Behaviour',v=>typeof v==='string'&&v.indexOf('return')>=0,'The decay turns around and comes back. A true continuum would never do this, which is the quiet assumption inside the golden rule.'],
  ['Return time h/\u03b4 (ps)',(v,p)=>p.t>v,'Your window is longer than the return time, so you are watching the recurrence rather than the decay.'],
  ['Lifetime (ps)',(v,p,m)=>v<0.1*m['Return time h/\u03b4 (ps)'],'The decay is over long before the recurrence, which is the window in which the golden rule is exactly right.']]});

A('moving-wall',{page:'quantum_approx',
 try:'make the change very slow and watch the particle stay in its own level.',
 ok:'Between sudden and adiabatic, where neither simple rule gives the answer.',
 start:'The particle has gained a lot of energy, which is what a fast change costs. Doing it slowly is free.',
 rules:[
  ['Probability to stay in the level',v=>v>0.98,'The change is slow enough that the particle follows its own level throughout. This is the adiabatic theorem in action.'],
  ['Probability to stay in the level',(v,p,m)=>Math.abs(v-m['Same for a sudden change'])<0.02,'As good as sudden: the wall moves faster than the particle can respond, so the wavefunction is simply reinterpreted in the new box.'],
  ['Mean final energy (initial E\u2081)',(v,p,m)=>v>2*m['Energy after a very slow change'],'The particle has gained a lot of energy, which is what a fast change costs. Doing it slowly is free.'],
  ['Sum of the probabilities',v=>Math.abs(v-1)>1e-4,'The probabilities do not add to one, which means the expansion is missing levels rather than anything physical.']]});

A('partial-waves',{page:'quantum_approx',
 try:'lower the energy until only the s wave still scatters.',
 ok:'A few partial waves in play, which is what makes the expansion worth doing at this energy.',
 start:'The s-wave phase shift is close to ninety degrees, so that channel is at its unitarity limit: no potential scatters harder in it, whatever its depth.',
 rules:[
  ['k\u00b7a',v=>v<1,'Below one, only the s wave reaches the target: the others are held off by the centrifugal barrier. Cold scattering is always s wave.'],
  ['k\u00b7a',v=>v>8,'Many partial waves contribute, so the sum converges slowly and the classical picture is the easier one.'],
  ['Phase shift l = 0 (\u00b0)',v=>Math.abs(Math.sin(v*Math.PI/180))>0.98,'The s-wave phase shift is close to ninety degrees, so that channel is at its unitarity limit: no potential scatters harder in it, whatever its depth.'],
  ['Scattering length (nm)',(v,p)=>Math.abs(v)>3*p.a,'The scattering length is far larger than the sphere, which means a bound or virtual state is sitting close to zero energy.']]});

A('born-scattering',{page:'quantum_approx',
 try:'lower the energy and watch the Born approximation drift away from the exact answer.',
 ok:'Fast enough that Born is close: the particle barely notices the potential as it passes.',
 start:'Fast enough that Born is close: the particle barely notices the potential as it passes.',
 rules:[
  ['Coupling B/k (small = Born is good)',v=>v>1,'The coupling is no longer small next to the momentum, so the first Born approximation has lost its justification.'],
  ['Born cross-section (nm\u00b2)',(v,p,m)=>Math.abs(v-m['Exact cross-section (nm\u00b2)'])>0.2*m['Exact cross-section (nm\u00b2)'],'Born and exact differ by more than a fifth here, which is the practical point at which to stop quoting it.'],
  ['Differential value at 90\u00b0 (nm\u00b2)',(v,p,m)=>Math.abs(v-m['Rutherford value at 90\u00b0 (nm\u00b2)'])>0.1*m['Rutherford value at 90\u00b0 (nm\u00b2)'],'Screening is cutting the large-angle scattering below the Rutherford value, which is how the size of the screening cloud shows up.'],
  ['k\u00b7a',v=>v<1,'The wavelength is longer than the screening length, so the collision cannot resolve the charge at all and the scattering is nearly isotropic.']]});

/* Spin Academy: pulsed EPR */

A('instantaneous-diffusion',{page:'epr_pulsed',
 try:'lower the excited fraction towards a few per cent and watch the apparent Tm climb back.',
 ok:'Instantaneous diffusion is shortening the apparent Tm here, which is why concentration and pulse angle belong in the report.',
 start:'The apparent Tm is less than half the intrinsic one, so most of what you would measure is the pulse exciting neighbouring spins rather than the sample itself.',
 rules:[
  ['Apparent Tm at 180\u00b0 (\u00b5s)',(v,p)=>v<0.5*p.Tm0,'The apparent Tm is less than half the intrinsic one, so most of what you would measure is the pulse exciting neighbouring spins rather than the sample itself.'],
  ['Contribution at \u03b8 = 180\u00b0 (\u00b5s\u207b\u00b9)',(v,p)=>v<0.02/p.Tm0,'Instantaneous diffusion is negligible at this concentration and flip angle, so the decay is the intrinsic one.'],
  ['Apparent Tm at 180\u00b0 (\u00b5s)',(v,p)=>p.C>10,'A concentration of tens of millimolar. Dilute the sample, or measure at several concentrations and extrapolate to zero.'],
  ['Contribution at \u03b8 = 180\u00b0 (\u00b5s\u207b\u00b9)',(v,p)=>p.k>0.8,'Nearly every spin is being turned, which is the worst case for instantaneous diffusion. A smaller observer pulse costs signal but buys a longer Tm.']]});

A('secsy',{page:'epr_pulsed',
 try:'raise the exchange rate and watch the cross peaks grow at the expense of the diagonal.',
 ok:'Cross peaks a third of the diagonal: exchange and nuclear flips are both moving magnetization during the mixing time.',
 start:'Cross peaks a third of the diagonal: exchange and nuclear flips are both moving magnetization during the mixing time.',
 rules:[
  ['Adjacent cross / diagonal',v=>v<0.02,'Almost no cross peaks. Nothing is moving between the lines during the mixing time, so the spectrum says only what a one-dimensional one would.'],
  ['Adjacent cross / diagonal',v=>v>0.8,'The cross peaks rival the diagonal, so the mixing time is long enough that magnetization has visited everywhere. Shorten it to see rates rather than equilibrium.'],
  ['Outer cross / diagonal',(v,p,m)=>v>0.8*m['Adjacent cross / diagonal'],'Outer and adjacent cross peaks are nearly equal, which points to Heisenberg exchange rather than nuclear relaxation: exchange does not care how far apart the lines are.'],
  ['Outer cross / diagonal',(v,p,m)=>v<0.3*m['Adjacent cross / diagonal'],'The outer cross peaks are much weaker than the adjacent ones, which is the signature of nuclear flips: they move one quantum at a time.']]});

A('chirp-echo',{page:'epr_pulsed',
 try:'shorten the chirp and watch the adiabaticity fall away with the echo.',
 ok:'A well-behaved chirp echo: the sweep covers the line and the refocusing stays adiabatic across it.',
 start:'A well-behaved chirp echo: the sweep covers the line and the refocusing stays adiabatic across it.',
 rules:[
  ['Echo / fully coherent sum',v=>v<0.5,'Half the echo or more is being lost. Either the refocusing is not adiabatic or the two chirps are mismatched.'],
  ['Echo / fully coherent sum',v=>v>0.9,'Nearly the whole line is being refocused, which is what a chirp buys you over a rectangular pulse of the same power.'],
  ['\u03bd\u2081 of chirp \u03c0 (MHz)',(v,p)=>v>100,'This needs a very strong field at the sample. Chirps trade length for power, and here the trade has gone the expensive way.'],
  ['Echo maximum at (ns after \u03c4)',v=>Math.abs(v)>200,'The echo is well away from the nominal time, so the two sweeps are not matched: the frequency that refocuses first is not the one you expect.']]});

A('spin-lock-epr',{page:'epr_pulsed',
 try:'lower the lock field below the linewidth and watch the locked fraction collapse.',
 ok:'A good lock: the drive is strong enough to hold most of the line on resonance.',
 start:'A good lock: the drive is strong enough to hold most of the line on resonance.',
 rules:[
  ['Locked fraction',v=>v<0.5,'Less than half the line is locked. The lock field has to be comparable with the linewidth, which is a hard ask in EPR.'],
  ['Locked fraction',v=>v>0.98,'Almost the whole line is locked, so what decays from here is T\u2081\u03c1 itself rather than the spins falling out of lock.'],
  ['Locked fraction',(v,p)=>p.tm>3*p.T1r,'Your window runs well past T\u2081\u03c1, so most of it shows a signal that has already gone.']]});

/* Spin Academy: continuous-wave EPR */

A('radical-hyperfine',{page:'epr_cw',
 try:'add a nitrogen and watch the line count multiply rather than add.',
 ok:'A clean multiplet: every set of equivalent nuclei multiplies the line count, and the pattern names the radical.',
 start:'A clean multiplet: every set of equivalent nuclei multiplies the line count, and the pattern names the radical.',
 rules:[
  ['Lines',v=>v>200,'Hundreds of lines. Unless the linewidth is tiny this will look like one broad envelope rather than a pattern.'],
  ['Lines',v=>v===1,'A single line: no nucleus is coupled, so the spectrum tells you where the radical is but nothing about what it is.'],
  ['Centre field (mT)',(v,p)=>p.lw>Math.min(p.a1||9,p.a2||9,p.aN||9)/2,'The linewidth is comparable with the smallest coupling, so that splitting is washed out and the pattern is already losing information.'],
  ['Centre field (mT)',(v,p)=>p.f>90,'At this frequency the g value is resolved far better than at X band, but the hyperfine pattern is unchanged: couplings do not scale with the field.']]});

A('power-saturation',{page:'epr_cw',
 try:'switch the broadening to inhomogeneous and watch P-half move for the same relaxation times.',
 ok:'A sensible saturation curve: the half-power point reports on the product of the two relaxation times.',
 start:'The simple saturation point and the measured half-power differ noticeably, which is what inhomogeneous broadening does to the curve.',
 rules:[
  ['P\u00bd (W)',v=>v<1e-3,'Saturation sets in below a milliwatt, so the usual tens of milliwatts would flatten this signal completely.'],
  ['P\u00bd (W)',v=>v>0.1,'This sample is hard to saturate, which usually means a short T\u2081: the spins return before the next photon arrives.'],
  ['Power with \u03b3\u00b2B\u2081\u00b2T\u2081T\u2082 = 1 (W)',(v,p,m)=>Math.abs(v-m['P\u00bd (W)'])>0.3*v,'The simple saturation point and the measured half-power differ noticeably, which is what inhomogeneous broadening does to the curve.'],
  ['P\u00bd (W)',(v,p)=>p.T1>100*p.T2,'T\u2081 is a hundred times T\u2082 or more. This is the regime where saturation is easy and progressive-saturation measurements of T\u2081 work well.']]});

A('field-modulation',{page:'epr_cw',
 try:'raise the modulation amplitude past the linewidth and watch the line broaden rather than grow.',
 ok:'Modulation comfortably below the linewidth, so the derivative shape is faithful and the width can be read off.',
 start:'Modulation comfortably below the linewidth, so the derivative shape is faithful and the width can be read off.',
 rules:[
  ['Extrema separation (mT)',(v,p,m)=>v>1.3*m['Undistorted \u0394Bpp (mT)'],'The modulation is broadening the line it is meant to measure. Any width read from this trace is too large.'],
  ['Extrema separation (mT)',(v,p)=>p.m<0.1*p.lw,'Very gentle modulation: the shape is faithful, but you are throwing away signal that costs nothing to recover.'],
  ['Undistorted \u0394Bpp (mT)',(v,p)=>typeof p.h==='string'&&p.h[0]!=='1','A higher harmonic sharpens the apparent features but costs signal, and the relation between its extrema and the linewidth is no longer the familiar one.'],
  ['Extrema separation (mT)',(v,p)=>p.m>p.lw,'The modulation amplitude now exceeds the whole linewidth, which is the classic way to ruin a lineshape while making the signal look stronger.']]});

A('rapid-scan',{page:'epr_cw',
 try:'slow the scan until the criterion falls below one and the signal becomes an ordinary absorption.',
 ok:'Well into the rapid-scan regime, where the sweep outruns the relaxation and the signal rings.',
 start:'Well into the rapid-scan regime, where the sweep outruns the relaxation and the signal rings.',
 rules:[
  ['Rapid-scan criterion \u03b3(dB/dt)T\u2082\u00b2\u00b72\u03c0',v=>v<1,'Below one, so this is a slow scan in disguise: what you see is the ordinary lineshape with no rapid-scan advantage.'],
  ['Rapid-scan criterion \u03b3(dB/dt)T\u2082\u00b2\u00b72\u03c0',v=>v>100,'Deep in the rapid-scan regime: the oscillations after the line are the free induction decay, not noise.'],
  ['Peak signal / \u03bd\u2081T\u2082 limit',v=>v>0.8,'Close to the signal limit, which is the whole point: rapid scan collects more signal before saturation than a slow sweep can.'],
  ['Peak signal / \u03bd\u2081T\u2082 limit',v=>v<0.1,'Little of the available signal is being collected. Raise the drive or scan faster.']]});

A('nitroxide-motion',{page:'epr_cw',
 try:'slow the tumbling past a nanosecond and watch the fast-motion theory give up.',
 ok:'Fast motion: the three lines broaden unequally, and that asymmetry is what reports the correlation time.',
 start:'The high-field line is much broader than the low-field one. That asymmetry is the signature of rotational motion, and it grows as the tumbling slows.',
 rules:[
  ['|\u0394A|\u00b7\u03c4c (should be < 1)',v=>v>1,'The fast-motion condition has failed, so these linewidths are no longer a valid way to extract a correlation time. A slow-motion simulation is needed.'],
  ['Width m = \u22121 (mT)',(v,p,m)=>v>1.5*m['Width m = +1 (mT)'],'The high-field line is much broader than the low-field one. That asymmetry is the signature of rotational motion, and it grows as the tumbling slows.'],
  ['Width m = \u22121 (mT)',(v,p,m)=>Math.abs(v-m['Width m = +1 (mT)'])<0.05*v,'All three lines have nearly the same width, so the nitroxide is tumbling fast enough to average the anisotropy away.'],
  ['Width m = 0 (mT)',(v,p)=>p.f>35,'At high frequency the g anisotropy contributes more to the widths than the hyperfine anisotropy, which changes which motion the spectrum is sensitive to.']]});

A('heisenberg-exchange',{page:'epr_cw',
 try:'raise the exchange frequency past the splitting and watch three lines collapse into one.',
 ok:'Slow exchange: the lines are broadened but still resolved, which is the regime oximetry works in.',
 start:'Slow exchange: the lines are broadened but still resolved, which is the regime oximetry works in.',
 rules:[
  ['Exchange rate / splitting',v=>v>1,'Exchange is faster than the splitting, so the lines have collapsed into one. The width now falls as exchange gets faster, which is the opposite of what you might expect.'],
  ['Exchange rate / splitting',v=>v<0.02,'Exchange is far too slow to see. Oximetry works by measuring the broadening, so it needs collisions at a rate comparable with the linewidth.'],
  ['Exchange rate / splitting',(v,p)=>p.lw>0.5,'The intrinsic line is already broad, so exchange broadening has to compete with it: oximetry wants a narrow probe radical.'],
  ['Exchange rate / splitting',v=>v>0.3&&v<1,'In the awkward middle, where the lines are broad, shifted and not yet merged. Fitting here needs the full exchange model.']]});

A('triplet-trepr',{page:'epr_cw',
 try:'change the sublevel populations and watch lines turn from emission to absorption.',
 ok:'A spin-polarized triplet spectrum, whose pattern of emission and absorption comes straight from the populations.',
 start:'A spin-polarized triplet spectrum, whose pattern of emission and absorption comes straight from the populations.',
 rules:[
  ['Full width 2|D| (mT)',v=>v>200,'A very wide powder pattern. At X band a spectrum this broad is hard to excite uniformly, which distorts the intensities.'],
  ['Full width 2|D| (mT)',(v,p)=>v<5*p.lw,'The linewidth is a sizeable fraction of the whole pattern, so the canonical turning points are smeared and D and E cannot be read off.'],
  ['Full width 2|D| (mT)',(v,p)=>p.pz>p.px,'The z sublevel is now the most populated, so the pattern inverts: lines that were emissive become absorptive. Only population differences are visible here.'],
  ['Full width 2|D| (mT)',(v,p)=>Math.abs(p.Ez)>Math.abs(p.D)/3,'E is a large fraction of D, so the molecule is far from axial and all six turning points stand well apart.']]});

A('zero-field-odmr',{page:'epr_cw',
 try:'raise the field and watch the two upper transitions separate in proportion to it.',
 ok:'A split pair from a small field, which is how an NV centre is used as a magnetometer.',
 start:'A split pair from a small field, which is how an NV centre is used as a magnetometer.',
 rules:[
  ['Transition 2 (MHz)',(v,p,m)=>Math.abs(v-m['Transition 1 (MHz)'])<2*p.lw,'The two transitions are not resolved, so the field cannot be read from their separation. More field, or a narrower line, is needed.'],
  ['Transition 1 (MHz)',(v,p)=>p.B>100,'At this field the states are strongly mixed and the simple linear reading of the splitting no longer holds.'],
  ['Transition 3 (MHz)',v=>v<50,'The third transition has come down to a frequency you could drive with an ordinary coil rather than a microwave source.'],
  ['Transition 2 (MHz)',(v,p)=>p.th>60,'The field is far from the defect axis, so the splitting underreports it: a single centre measures only the component along its own axis.']]});

A('cw-endor',{page:'epr_cw',
 try:'raise one coupling past twice the Larmor frequency and watch its pair swap sides.',
 ok:'Two pairs about the nuclear Larmor frequency, which is how ENDOR separates couplings an EPR line cannot resolve.',
 start:'This coupling is larger than twice the Larmor frequency, so its pair is centred on half the coupling instead, with the Larmor frequency as the splitting.',
 rules:[
  ['Pair 2 (MHz)',(v,p)=>p.A2>2*p.vn,'This coupling is larger than twice the Larmor frequency, so its pair is centred on half the coupling instead, with the Larmor frequency as the splitting.'],
  ['Pair 1 (MHz)',(v,p)=>p.A1<2*p.lw,'The smaller coupling is narrower than the line, so its pair is unresolved and sits on top of the Larmor frequency.'],
  ['Pair 1 (MHz)',(v,p)=>p.vn>100,'A high Larmor frequency, which is what a high-field spectrometer buys: the pairs move apart and weak couplings become readable.'],
  ['Pair 2 (MHz)',(v,p)=>p.A2>100,'A coupling of a hundred megahertz or more would be strongly anisotropic in a real sample, so a powder spreads this pair into a wide pattern rather than two lines.']]});

A('cw-triple',{page:'epr_cw',
 try:'pump the other line of the first coupling and watch the sign reading reverse.',
 ok:'The pumped line reports the relative sign of the two couplings, which plain ENDOR cannot do.',
 start:'The two couplings have opposite signs, which TRIPLE reads from which partner line changes. ENDOR alone gives only magnitudes.',
 rules:[
  ['Relative sign',v=>typeof v==='string'&&v.indexOf('opposite')>=0,'The two couplings have opposite signs, which TRIPLE reads from which partner line changes. ENDOR alone gives only magnitudes.'],
  ['Relative sign',v=>typeof v==='string'&&v.indexOf('same')>=0,'The couplings share a sign, so pumping one line raises the partner on the matching side.'],
  ['Pumped frequency (MHz)',(v,p)=>p.eff<5,'With so little intensity change there is nothing to read. TRIPLE needs the pump to saturate its line properly.'],
  ['Pumped frequency (MHz)',(v,p)=>Math.abs(p.A1)<2*p.lw,'The coupling being pumped is narrower than the line, so the pump hits both partners at once and the sign information is lost.']]});

A('spin-trap-kinetics',{page:'epr_cw',
 try:'raise the initial concentration and watch the decay change from first order to second.',
 ok:'A mixed decay: first order early, second order while the concentration is high.',
 start:'A mixed decay: first order early, second order while the concentration is high.',
 rules:[
  ['Initial half-life (s)',(v,p)=>p.k2*p.c0*1e-6>5*p.k1,'The second-order term dominates at this concentration, so the half-life depends on how much radical you made. A single rate constant will not fit it.'],
  ['Initial half-life (s)',(v,p)=>p.k1>5*p.k2*p.c0*1e-6,'Clean first-order decay: the half-life is independent of concentration, which is the easy case to fit.'],
  ['Initial half-life (s)',(v,p)=>p.tm<v,'Your window is shorter than the first half-life, so the trace is nearly a straight line and the rate is poorly determined.'],
  ['Initial half-life (s)',(v,p)=>p.tm>20*v,'You are watching twenty half-lives, so most of the trace is baseline.']]});

A('epr-imaging',{page:'epr_cw',
 try:'raise the gradient until the two tubes separate cleanly.',
 ok:'Resolution finer than the tube spacing, so the two sources are separated in the reconstruction.',
 start:'You are resolving well inside a single tube, so the image is showing the shape of the sample rather than just its position.',
 rules:[
  ['Spatial resolution \u0394B/G (mm)',(v,p)=>v>p.sep,'The resolution is coarser than the separation of the tubes, so they merge into one object however good the reconstruction is.'],
  ['Spatial resolution \u0394B/G (mm)',(v,p)=>v<0.2*p.d,'You are resolving well inside a single tube, so the image is showing the shape of the sample rather than just its position.'],
  ['Spatial resolution \u0394B/G (mm)',(v,p)=>p.G>200,'A gradient of hundreds of millitesla per centimetre is a demanding magnet, and it spreads the signal over a wide field range, which costs sensitivity.'],
  ['Spatial resolution \u0394B/G (mm)',(v,p)=>p.lw>1,'A broad line is the limit here, not the gradient. Narrow-line probes are what make EPR imaging work.']]});

/* Spin Academy: dipolar spectroscopy */

A('deer-4p',{page:'epr_dipolar',
 try:'lengthen the trace and watch how far out the reliable distance moves with the cube root.',
 ok:'A workable trace: the dipolar period fits inside the window, which is the first thing to check in any DEER experiment.',
 start:'A workable trace: the dipolar period fits inside the window, which is the first thing to check in any DEER experiment.',
 rules:[
  ['Reliable mean distance to \u2248 5\u00b7\u221b(t/2\u00b5s) (nm)',(v,p)=>p.r>v,'Your distance is beyond what this trace length supports. The width of the distribution will be an artefact of the window, not a measurement.'],
  ['Dipolar period (\u00b5s)',(v,p)=>p.tm<2*v,'The window holds barely one oscillation, so the distance is poorly defined and the background is impossible to separate.'],
  ['\u03bd_dd (MHz)',(v,p)=>p.s>0.5,'A distribution this broad washes out the oscillation after the first period. What you can report is a mean and a width, not a shape.'],
  ['\u03bd_dd (MHz)',(v,p)=>p.n>0.02,'Noise at this level will dominate the regularization: the distance distribution you get back will depend on how hard you smooth it.']]});

A('deer-3p',{page:'epr_dipolar',
 try:'raise the dead time and watch the shortest usable distance move out with it.',
 ok:'A three-pulse trace with a dead time short enough for the distances of interest.',
 start:'A three-pulse trace with a dead time short enough for the distances of interest.',
 rules:[
  ['Shortest distance with period > 4 \u00d7 dead time (nm)',(v,p)=>p.r<v,'Your distance is shorter than the dead time allows, so the first part of the oscillation is missing. This is the reason four-pulse DEER exists.'],
  ['Shortest distance with period > 4 \u00d7 dead time (nm)',(v,p)=>p.dt<10,'With almost no dead time the three-pulse experiment is the better one: it keeps the signal that the fourth pulse costs.'],
  ['Shortest distance with period > 4 \u00d7 dead time (nm)',(v,p)=>p.tm<1,'A short trace as well as a dead time, so only a narrow band of distances is accessible at all.'],
  ['Shortest distance with period > 4 \u00d7 dead time (nm)',(v,p)=>p.lam<0.1,'A shallow modulation leaves little signal above the background, whatever the dead time does.']]});

A('deer-5p',{page:'epr_dipolar',
 try:'lower the inversion probability and watch the artefact pathway grow at the expense of the real one.',
 ok:'The five-pulse experiment is buying real time here: the echo survives far better than a four-pulse one of the same length.',
 start:'The extra refocusing is keeping several times more echo than a four-pulse sequence of the same length, which is what the sequence is for.',
 rules:[
  ['5-pulse, slow-bath estimate (2 refocusing periods)',(v,p,m)=>v>2*m['4-pulse echo at equal length exp[\u2212(2\u03c4/Tm)^x]'],'The extra refocusing is keeping several times more echo than a four-pulse sequence of the same length, which is what the sequence is for.'],
  ['Artefact pathway depth \u03bb(1\u2212\u03bb)',(v,p,m)=>v>0.3*m['Main pathway depth \u03bb\u00b2'],'The artefact pathway is a large fraction of the main one, so a ghost oscillation will sit in the trace. Better inversion is the only cure.'],
  ['Main pathway depth \u03bb\u00b2',v=>v<0.3,'Little depth in the main pathway. Five-pulse DEER lives or dies by how well the pump pulse inverts.'],
  ['Echo survival'.replace('Echo survival','5-pulse, slow-bath estimate (2 refocusing periods)'),v=>v<0.02,'Almost nothing is left of the echo at this length, so no pathway will help: shorten the trace or improve Tm.']]});

A('deer-cp',{page:'epr_dipolar',
 try:'add pump pulses and watch the effective evolution grow while the pathway weight shrinks.',
 ok:'Carr-Purcell DEER is extending the window here, at a cost in pathway weight that is still worth paying.',
 start:'Carr-Purcell DEER is extending the window here, at a cost in pathway weight that is still worth paying.',
 rules:[
  ['Echo survival',v=>v<0.02,'The echo has nearly gone at this total evolution. More pump pulses cannot buy time the phase memory does not have.'],
  ['Full pathway weight \u03bb^N',v=>v<0.3,'Each pump pulse multiplies the pathway weight, so imperfect inversion compounds. Beyond a few pulses the depth is what limits you.'],
  ['Effective evolution N\u00b7t_max (\u00b5s)',(v,p)=>v>3*p.Tm,'The effective evolution is several phase memories long, which is the regime this sequence was invented for.'],
  ['Effective evolution N\u00b7t_max (\u00b5s)',(v,p)=>p.N===1,'With one pump pulse this is ordinary DEER. The advantage starts at two.']]});

A('ridme',{page:'epr_dipolar',
 try:'shorten the mixing time below the partner T\u2081 and watch the depth fall away.',
 ok:'A good RIDME depth: the mixing time is long enough for the partner to flip, and no pump pulse is needed at all.',
 start:'A good RIDME depth: the mixing time is long enough for the partner to flip, and no pump pulse is needed at all.',
 rules:[
  ['Modulation depth',(v,p,m)=>v>0.8*m['Maximum depth 2S/(2S+1)'],'Close to the ceiling that the partner spin allows. A higher spin would give more depth, which is why metal centres are attractive here.'],
  ['Modulation depth',(v,p)=>p.Tmix<0.5*p.T1,'The mixing time is short next to the partner T\u2081, so most partners never flip and the depth suffers.'],
  ['Modulation depth',(v,p)=>p.p2>0.3,'A large overtone fraction, which puts a peak at half the true distance in the distribution. It is an artefact of the method, not a second conformation.'],
  ['Maximum depth 2S/(2S+1)',(v,p)=>p.bg>1,'A fast background here will swamp the modulation. RIDME backgrounds are steeper than DEER ones and need care.']]});

A('dqc',{page:'epr_dipolar',
 try:'broaden the distribution and watch the double-quantum signal lose its shape.',
 ok:'A strong double-quantum signal, which needs pulses wide enough to turn both partners.',
 start:'Close to the theoretical maximum, so the pulses are exciting the whole pair. DQC gives more depth than DEER when that is possible.',
 rules:[
  ['Maximum signal at \u03be = 0',v=>v>0.45,'Close to the theoretical maximum, so the pulses are exciting the whole pair. DQC gives more depth than DEER when that is possible.'],
  ['Maximum signal at \u03be = 0',v=>v<0.2,'Little signal: the pulses are not covering enough of the spectrum for both partners.'],
  ['Maximum signal at \u03be = 0',(v,p)=>p.s>0.6,'A broad distribution leaves only the first turn of the oscillation, so the mean distance survives but its shape does not.'],
  ['Maximum signal at \u03be = 0',(v,p)=>p.tm<0.5,'A short window for a double-quantum experiment, which needs room on both sides of the echo.']]});

A('laserimd',{page:'epr_dipolar',
 try:'raise the triplet yield and watch the depth follow it directly.',
 ok:'A deep modulation from the light-induced triplet, which needs no second spin label at all.',
 start:'A depth beyond anything a nitroxide pump pulse reaches, which is what makes light-induced dipolar spectroscopy attractive.',
 rules:[
  ['Modulation depth \u03c6(1\u2212P\u2080)',v=>v>0.5,'A depth beyond anything a nitroxide pump pulse reaches, which is what makes light-induced dipolar spectroscopy attractive.'],
  ['Modulation depth \u03c6(1\u2212P\u2080)',v=>v<0.1,'Little depth. Either the triplet yield is low or the population sits in the sublevel that does not contribute.'],
  ['Modulation depth \u03c6(1\u2212P\u2080)',(v,p)=>p.P0>0.6,'Most of the triplet population is in the sublevel that produces no modulation, so the yield is being wasted.'],
  ['Modulation depth \u03c6(1\u2212P\u2080)',(v,p)=>p.s>0.5,'A broad distribution, so the gain in depth buys precision in the mean rather than detail in the shape.']]});

A('orientation-selective-deer',{page:'epr_dipolar',
 try:'widen the angular selectivity and watch the orientation information average away.',
 ok:'A selective measurement: this field position sees a particular set of orientations, and the frequency reflects it.',
 start:'With the g axis nearly perpendicular to the distance vector, the selected frequency moves most strongly with field position, which is the easiest case to interpret.',
 rules:[
  ['\u03bd_dd (MHz)',(v,p)=>p.w>60,'The selection is so broad that all orientations contribute. That is the powder average, and it gives distances but no geometry.'],
  ['\u03bd_dd (MHz)',(v,p)=>p.w<10,'A very narrow selection: good for geometry, but little signal, and a full analysis needs traces at several field positions.'],
  ['\u03bd_dd (MHz)',(v,p)=>Math.abs(p.b-90)<10,'With the g axis nearly perpendicular to the distance vector, the selected frequency moves most strongly with field position, which is the easiest case to interpret.'],
  ['\u03bd_dd (MHz)',(v,p)=>p.tm<2/v,'The window holds less than two periods, so orientation selection cannot be separated from the distance distribution.']]});

A('multispin-deer',{page:'epr_dipolar',
 try:'lower the inversion probability and watch the pair pathways take over from the three-spin ones.',
 ok:'A three-spin system where the pair pathways still dominate, but not overwhelmingly.',
 start:'A three-spin system where the pair pathways still dominate, but not overwhelmingly.',
 rules:[
  ['Pair-pathway share of modulation',v=>v<0.6,'A large part of the modulation comes from three-spin pathways, which produce sum and difference frequencies: peaks at distances that do not exist.'],
  ['Total depth, three spins 1\u2212(1\u2212\u03bb)\u00b2',v=>v>0.8,'A deep modulation, but with three spins that depth is exactly what creates the artefact peaks. Lowering the inversion is the standard remedy.'],
  ['Pair-pathway share of modulation',(v,p)=>p.f<0.2,'A weak pump keeps the analysis clean at the cost of signal, which is the trade multispin samples force on you.'],
  ['Total depth, three spins 1\u2212(1\u2212\u03bb)\u00b2',(v,p)=>Math.abs(p.r1-p.r2)<0.3,'The two distances are nearly equal, so their sum and difference peaks will sit close to the real ones and be hard to recognise.']]});

A('deer-background',{page:'epr_dipolar',
 try:'raise the concentration and watch the background steepen until it hides the modulation.',
 ok:'A gentle background: dilute enough that the intramolecular signal is what you are fitting.',
 start:'A gentle background: dilute enough that the intramolecular signal is what you are fitting.',
 rules:[
  ['Decay constant (\u00b5s\u207b\u00b9)',(v,p)=>v*p.tm>2,'The background falls by an order of magnitude across the trace, which makes the separation of signal and background the dominant source of error.'],
  ['Decay constant (\u00b5s\u207b\u00b9)',(v,p)=>p.c>5,'A concentration of several millimolar. Dilute the sample: the background is where DEER distances go wrong.'],
  ['Decay constant (\u00b5s\u207b\u00b9)',(v,p)=>p.rex>2,'A large excluded volume changes the shape of the background as well as its rate, so the usual exponential in time will not fit it.'],
  ['Decay constant (\u00b5s\u207b\u00b9)',v=>v<0.01,'Essentially no background. Either the sample is very dilute or the inversion is weak.']]});

A('deer-tikhonov',{page:'epr_dipolar',
 try:'raise the regularization parameter and watch the two peaks merge into one.',
 ok:'A well-chosen regularization: the residual matches the noise and the distribution recovers both peaks.',
 start:'A well-chosen regularization: the residual matches the noise and the distribution recovers both peaks.',
 rules:[
  ['Fit residual (RMS)',(v,p,m)=>v>2*m['Noise \u03c3'],'The fit is worse than the noise, so the regularization is too strong: real structure is being smoothed away.'],
  ['Fit residual (RMS)',(v,p,m)=>v<0.5*m['Noise \u03c3'],'The fit is better than the noise, which means it is fitting the noise. Peaks that appear here may not be real.'],
  ['Overlap with truth',v=>v<0.7,'The recovered distribution differs substantially from the true one, whatever the trace looks like. This is why the choice of parameter belongs in the methods section.'],
  ['Overlap with truth',(v,p)=>Math.abs(p.r1-p.r2)<2.5*p.s,'The two distances are closer than their widths, so no regularization will separate them: the information is not in the trace.']]});

A('spin-counting',{page:'epr_dipolar',
 try:'lower the labelling efficiency and watch the apparent number of spins fall with it.',
 ok:'An apparent count near three, which with this labelling and inversion is consistent with a trimer.',
 start:'An apparent count near three, which with this labelling and inversion is consistent with a trimer.',
 rules:[
  ['Apparent spins per object',(v,p)=>p.f<0.7,'Incomplete labelling pulls the apparent count down. Spin counting measures labels, not subunits, and the difference matters.'],
  ['Apparent spins per object',v=>Math.abs(v-Math.round(v))<0.1,'The count is close to a whole number, which is the best evidence this method gives for an oligomeric state.'],
  ['Apparent spins per object',v=>v>6,'A large apparent count. At these depths the relation between depth and number is no longer linear and the estimate is soft.'],
  ['Apparent spins per object',(v,p)=>p.lam<0.1,'A shallow inversion makes the count extremely sensitive to the calibration of lambda, which has to come from a known dimer.']]});

A('relaxation-distance',{page:'epr_dipolar',
 try:'shorten the distance and watch the added relaxation rate climb as the inverse sixth power.',
 ok:'A measurable enhancement: the metal is shortening the radical T\u2081 enough to read a distance from it.',
 start:'A measurable enhancement: the metal is shortening the radical T₁ enough to read a distance from it.',
 rules:[
  ['Added rate (\u00b5s\u207b\u00b9)',(v,p,m)=>v<0.1/p.T0,'The enhancement is small next to the intrinsic rate, so the distance is barely constrained. Below a per cent it is not measurable at all.'],
  ['Observed T\u2081 (\u00b5s)',(v,p)=>v<0.2*p.T0,'The metal dominates the relaxation, which gives a precise rate but a distance that depends steeply on the metal parameters.'],
  ['Added rate (\u00b5s\u207b\u00b9)',(v,p)=>p.tf>1e5,'A slowly relaxing metal couples much more weakly in this mechanism, so the useful distance range shrinks.'],
  ['Observed T\u2081 (\u00b5s)',(v,p)=>p.r<1.5,'At this separation the two spins are strongly coupled and the perturbative treatment behind this estimate no longer applies.']]});

/* Spin Academy: hyperfine spectroscopy */

A('eseem-2p',{page:'epr_hyperfine',
 try:'raise the dipolar coupling and watch the modulation deepen as the states mix.',
 ok:'Visible modulation on the echo decay: the nuclear frequencies are written on an electron measurement.',
 start:'Visible modulation on the echo decay: the nuclear frequencies are written on an electron measurement.',
 rules:[
  ['Nuclear Larmor frequency (MHz)',(v,p)=>Math.abs(p.T)>v,'The anisotropic coupling is larger than the Larmor frequency, so the states are strongly mixed and the modulation is deep. Nothing mixes them when that coupling goes to zero, which is why a purely isotropic coupling gives no ESEEM at all.'],
  ['Nuclear Larmor frequency (MHz)',(v,p)=>Math.abs(p.a)>4*v,'The coupling is far larger than the Larmor frequency, which puts the lines where a two-pulse experiment struggles to see them. ENDOR is the better tool here.'],
  ['Nuclear Larmor frequency (MHz)',(v,p)=>p.Tm<0.5,'A short phase memory: the modulation is gone before even one period in places, and the resolution follows Tm directly.'],
  ['Nuclear Larmor frequency (MHz)',v=>v<4,'A low nuclear frequency, so the modulation is slow and the window has to be long. This is also where the quadrupole interaction competes with the Zeeman one and the pattern stops being a simple pair.']]});

A('eseem-3p',{page:'epr_hyperfine',
 try:'change tau and watch which frequencies disappear into the blind spots.',
 ok:'A three-pulse trace: longer-lived than two-pulse, at the cost of blind spots set by tau.',
 start:'A three-pulse trace: longer-lived than two-pulse, at the cost of blind spots set by tau.',
 rules:[
  ['First blind spot 1/\u03c4 (MHz)',(v,p,m)=>Math.abs(v-m['Nuclear Larmor frequency (MHz)'])<1,'The first blind spot sits on the Larmor frequency, so the line you most want is being suppressed. Record at several values of tau.'],
  ['First blind spot 1/\u03c4 (MHz)',(v,p)=>p.tau>1000,'A long tau crowds the blind spots together, so much of the spectrum is suppressed somewhere.'],
  ['Nuclear Larmor frequency (MHz)',(v,p)=>p.Tn>5*p.tm,'The decay is far slower than your window, so the resolution is set by how long you record, not by the sample.'],
  ['Nuclear Larmor frequency (MHz)',(v,p)=>p.tm>5*p.Tn,'Most of your window is past the decay and holds only noise.']]});

A('eseem-4p',{page:'epr_hyperfine',
 try:'raise the dipolar coupling and watch the sum peak shift away from twice the Larmor frequency.',
 ok:'A sum combination peak near twice the Larmor frequency, shifted by an amount that measures the dipolar coupling.',
 start:'A sum combination peak near twice the Larmor frequency, shifted by an amount that measures the dipolar coupling.',
 rules:[
  ['Maximum sum shift 9T\u00b2/16\u03bd_I (MHz)',(v,p)=>v<0.05,'The shift is too small to measure. The sum peak is useful precisely because that shift scales with the square of the coupling.'],
  ['Maximum sum shift 9T\u00b2/16\u03bd_I (MHz)',v=>v>2,'A large shift, so the sum peak is well clear of twice the Larmor frequency and the coupling can be read straight from it.'],
  ['2\u03bd_I (MHz)',(v,p)=>p.Tn<1,'A short decay leaves the sum peak broad, and the shift is what you are trying to resolve.'],
  ['2\u03bd_I (MHz)',(v,p)=>p.tau>1000,'Blind spots affect the four-pulse experiment too. Vary tau before believing an intensity.']]});

A('hyscore',{page:'epr_hyperfine',
 try:'raise the isotropic coupling past twice the Larmor frequency and watch the ridge jump quadrants.',
 ok:'A weak-coupling pattern: the cross peaks sit in the (+,+) quadrant, where most ligand nuclei appear.',
 start:'Weak coupling: the correlation ridge stays in the (+,+) quadrant and curves away from the antidiagonal by an amount that measures the anisotropy.',
 rules:[
  ['Coupling regime',v=>typeof v==='string'&&v.indexOf('strong')>=0,'The strong-coupling case, so the ridge moves to the (\u2212,+) quadrant. Which quadrant a peak lands in is the quickest reading of the coupling strength.'],
  ['Coupling regime',v=>typeof v==='string'&&v.indexOf('weak')>=0,'Weak coupling: the correlation ridge stays in the (+,+) quadrant and curves away from the antidiagonal by an amount that measures the anisotropy.'],
  ['Nuclear Larmor frequency (MHz)',(v,p)=>Math.abs(p.T)>Math.abs(v),'The anisotropy is larger than the Larmor frequency itself, so the ridge is long and strongly curved, and a single crystal-like orientation would be needed to read it cleanly.'],
  ['Nuclear Larmor frequency (MHz)',(v,p)=>p.tau>800,'A long tau: expect missing sections of the ridge. HYSCORE spectra are normally recorded at several tau values and added.']]});

A('matched-eseem',{page:'epr_hyperfine',
 try:'tune the drive towards the nuclear frequency and watch the matched transfer grow.',
 ok:'The drive is close to matched, which transfers far more coherence than a hard pulse would.',
 start:'The drive is matched to the nuclear frequency, which is the condition this experiment is built around: weak pulses, long, and far more efficient than hard ones.',
 rules:[
  ['Non-selective \u03c0/2 pulse at this \u03bd\u2081 (ns)',(v,p)=>Math.abs(p.w1-p.vI)<0.2*p.vI,'The drive is matched to the nuclear frequency, which is the condition this experiment is built around: weak pulses, long, and far more efficient than hard ones.'],
  ['Non-selective \u03c0/2 pulse at this \u03bd\u2081 (ns)',(v,p)=>p.w1>5*p.vI,'The drive is far above the nuclear frequency, so this is an ordinary hard-pulse experiment with none of the matched enhancement.'],
  ['Non-selective \u03c0/2 pulse at this \u03bd\u2081 (ns)',(v,p)=>p.B<0.5,'With almost no pseudosecular coupling nothing can be transferred, however well matched the pulse is.'],
  ['Non-selective \u03c0/2 pulse at this \u03bd\u2081 (ns)',(v,p)=>p.tl<50,'The matched pulse needs to be long. At this length you are back in the hard-pulse regime.']]});

A('davies-endor',{page:'epr_hyperfine',
 try:'lengthen the inversion pulse and watch small couplings vanish from the spectrum.',
 ok:'A healthy Davies effect, with the inversion pulse selective enough to leave the small couplings visible.',
 start:'A healthy Davies effect, with the inversion pulse selective enough to leave the small couplings visible.',
 rules:[
  ['Coupling half-suppressed below \u2248 0.6/tp (MHz)',(v,p)=>Math.abs(p.a)<v,'This coupling is in the suppression hole of your inversion pulse, so Davies ENDOR will underreport it. Mims ENDOR is the usual answer for small couplings.'],
  ['Maximum |ENDOR effect|',v=>v<0.2,'A weak effect. Davies ENDOR is never efficient, but below a fifth it is hard to see above the noise.'],
  ['Coupling half-suppressed below \u2248 0.6/tp (MHz)',(v,p)=>p.tp>1000,'A long inversion pulse makes the experiment very selective, which suppresses everything but the largest couplings.'],
  ['Maximum |ENDOR effect|',(v,p)=>p.lw>1,'A broad radiofrequency line will merge the two partner peaks unless the coupling is large.']]});

A('mims-endor',{page:'epr_hyperfine',
 try:'set tau so that the coupling of interest sits at the optimum rather than in a blind spot.',
 ok:'A sensible tau: the coupling of interest is near the optimum and away from the first blind spot.',
 start:'A sensible tau: the coupling of interest is near the optimum and away from the first blind spot.',
 rules:[
  ['First blind spot |A| = 1/\u03c4 (MHz)',(v,p)=>Math.abs(Math.abs(p.a)-v)<0.2*v,'Your coupling is sitting on a blind spot, where Mims ENDOR gives no signal at all. Change tau.'],
  ['Optimum |A| = 1/2\u03c4 (MHz)',(v,p)=>Math.abs(Math.abs(p.a)-v)<0.3*v,'The coupling is close to the optimum for this tau, which is where Mims ENDOR is at its most sensitive.'],
  ['First blind spot |A| = 1/\u03c4 (MHz)',(v,p)=>Math.abs(p.a)>3*v,'A coupling well beyond the first blind spot: there are several suppression holes under it, and Davies ENDOR is the better choice.'],
  ['Nuclear Larmor frequency (MHz)',(v,p)=>p.B>5000,'At this field the nuclei are well separated in frequency, which is the main reason ENDOR moved to high fields.']]});

A('pulsed-triple',{page:'epr_hyperfine',
 try:'pump the other line and watch the sign reading flip with it.',
 ok:'The pumped line reports the relative sign of the two couplings, which an ENDOR spectrum alone cannot.',
 start:'Opposite signs. In a radical this often distinguishes a directly bonded nucleus from one that picks up its density through spin polarization.',
 rules:[
  ['Relative sign',v=>typeof v==='string'&&v.indexOf('opposite')>=0,'Opposite signs. In a radical this often distinguishes a directly bonded nucleus from one that picks up its density through spin polarization.'],
  ['Relative sign',v=>typeof v==='string'&&v.indexOf('same')>=0,'The same sign, so both nuclei see spin density of the same kind.'],
  ['Pumped line (MHz)',(v,p)=>Math.abs(p.A1)>2*p.vn,'The first coupling is in the strong-coupling regime, so its pair straddles half the coupling rather than the Larmor frequency: check which line you are actually pumping.'],
  ['Pumped line (MHz)',(v,p)=>Math.abs(p.A2)<2*p.lw,'The second coupling is narrower than the line, so its two partner peaks are not resolved and no sign can be read from them.']]});

A('time-domain-endor',{page:'epr_hyperfine',
 try:'move the carrier between the two lines and watch which beat dominates.',
 ok:'Two lines either side of the carrier, which Fourier transform turns into a spectrum in one shot.',
 start:'Both lines are further off resonance than the drive is strong, so neither is excited properly. Raise the drive or move the carrier between them.',
 rules:[
  ['Line 1 \u2212 carrier (MHz)',(v,p,m)=>Math.abs(v)>p.w1&&Math.abs(m['Line 2 \u2212 carrier (MHz)'])>p.w1,'Both lines are further off resonance than the drive is strong, so neither is excited properly. Raise the drive or move the carrier between them.'],
  ['Line 2 \u2212 carrier (MHz)',(v,p)=>Math.abs(v)<0.2*p.w1,'This line is essentially on resonance, so it nutates cleanly and dominates the transient.'],
  ['Line 1 \u2212 carrier (MHz)',(v,p)=>p.tm>5*p.T2,'Your window runs well past the nuclear T\u2082, so most of it is noise. Resolution is already limited by the decay.'],
  ['Line 1 \u2212 carrier (MHz)',(v,p)=>p.tm<p.T2/3,'A short window: the transform will be broadened by the truncation rather than by the sample.']]});

A('ednmr',{page:'epr_hyperfine',
 try:'raise the high-turning-angle pulse and watch the forbidden transitions saturate.',
 ok:'Clear nuclear frequencies read through forbidden electron transitions, with no radiofrequency source at all.',
 start:'Clear nuclear frequencies read through forbidden electron transitions, with no radiofrequency source at all.',
 rules:[
  ['Nuclear Larmor frequency (MHz)',(v,p)=>Math.abs(p.a)/2<p.cen,'The hyperfine lines sit under the central hole, which is the main limitation of ELDOR-detected NMR: small couplings are hidden by the hole itself.'],
  ['Nuclear Larmor frequency (MHz)',(v,p)=>p.ang>200,'A very long high-turning-angle pulse broadens everything it saturates, the central hole included.'],
  ['Nuclear Larmor frequency (MHz)',(v,p)=>p.ang<2,'Too weak a pulse to saturate the forbidden transitions, so there is little to detect.'],
  ['Nuclear Larmor frequency (MHz)',(v,p)=>p.B>8000,'A high field, which is where this experiment belongs: it needs the nuclear frequencies well separated and the forbidden transitions still accessible.']]});

A('endor-relaxation',{page:'epr_hyperfine',
 try:'lengthen the mixing time past the electron T\u2081 and watch the two lines even out.',
 ok:'An asymmetric pair: the intensities are reporting relaxation, not the couplings.',
 start:'A strongly asymmetric pair. Intensity asymmetry in ENDOR comes from relaxation during the sequence, so it says nothing about how many nuclei there are.',
 rules:[
  ['Asymmetry (\u03b1\u2212\u03b2)/(\u03b1+\u03b2)',v=>Math.abs(v)>0.3,'A strongly asymmetric pair. Intensity asymmetry in ENDOR comes from relaxation during the sequence, so it says nothing about how many nuclei there are.'],
  ['Asymmetry (\u03b1\u2212\u03b2)/(\u03b1+\u03b2)',v=>Math.abs(v)<0.05,'The two lines are balanced, so the mixing time is long enough for relaxation to have evened the manifolds out.'],
  ['\u03b1-manifold line (MHz)',(v,p)=>p.tm*p.W1>5,'The mixing time is several electron T\u2081 long, which is where the asymmetry disappears and intensities become interpretable.'],
  ['\u03b2-manifold line (MHz)',(v,p)=>p.pol>0.9,'A highly polarized electron spin, which is what makes the asymmetry large in the first place: high field and low temperature.']]});

A('endor-distance',{page:'epr_hyperfine',
 try:'move the nucleus further out and watch the splitting fall as the inverse cube.',
 ok:'A dipolar pattern wide enough to read a distance from, which is what point-dipole ENDOR is for.',
 start:'A dipolar pattern wide enough to read a distance from, which is what point-dipole ENDOR is for.',
 rules:[
  ['T (MHz)',(v,p)=>v<2*p.lw,'The dipolar coupling is comparable with the linewidth, so the pattern is unresolved and the distance cannot be read.'],
  ['A\u2225 (MHz)',(v,p)=>Math.abs(p.a)>Math.abs(v),'The isotropic coupling exceeds the dipolar one, which means real spin density on the nucleus. The point-dipole distance is then an overestimate of how far away it is.'],
  ['T (MHz)',(v,p)=>p.r<2,'At this separation the point-dipole approximation is poor: the electron density is spread over a region comparable with the distance.'],
  ['T (MHz)',(v,p)=>p.rho<0.3,'Only part of the spin density sits on the centre, so the distance you extract is to the centre of that density, not to any one atom.']]});

/* Spin Academy: NMR fundamentals */

A('one-pulse',{page:'nmr_fundamentals',
 try:'turn the flip angle past 90 degrees and watch the signal fall while magnetization keeps going.',
 ok:'A clean pulse-acquire: nearly all the magnetization is in the plane and the linewidth is set by T\u2082 star.',
 start:'A clean pulse-acquire: nearly all the magnetization is in the plane and the linewidth is set by T₂ star.',
 rules:[
  ['Transverse signal',v=>v<0.7,'Much of the magnetization is left along z. Either the angle is away from 90 degrees or the offset is too large for this pulse.'],
  ['Remaining Mz',v=>v<-0.5,'The pulse has pushed the magnetization past the plane and towards inversion, which costs signal and leaves nothing extra behind.'],
  ['Linewidth (Hz)',(v,p)=>Math.abs(p.off)>0.3*p.w1*1000,'The offset is a sizeable fraction of the pulse strength, so the effective field is tilted and the nominal flip angle is not what the spins see.'],
  ['Linewidth (Hz)',v=>v>100,'A broad line. Whatever the pulse does, the resolution here is set by T\u2082 star, which is usually the shim rather than the sample.']]});

A('nutation',{page:'nmr_fundamentals',
 try:'add radiofrequency inhomogeneity and watch the nutation decay without any relaxation at all.',
 ok:'A clean nutation curve, which is how the pulse length is calibrated before anything else is measured.',
 start:'A clean nutation curve, which is how the pulse length is calibrated before anything else is measured.',
 rules:[
  ['Effective nutation (kHz)',(v,p)=>Math.abs(v-p.w1)>0.1*p.w1,'The offset has raised the effective nutation frequency above the drive, so a pulse calibrated here is wrong on resonance. Calibrate on resonance.'],
  ['Nominal 90\u00b0 pulse (\u00b5s)',(v,p)=>p.inh>15,'With inhomogeneity this bad the nutation damps out after a few turns. The decay is instrumental, not relaxation, and it limits every multiple-pulse sequence.'],
  ['Nominal 90\u00b0 pulse (\u00b5s)',(v,p)=>p.tmax<4*v,'Your window holds less than one full turn, so the calibration rests on a single maximum rather than a fitted curve.'],
  ['Nominal 90\u00b0 pulse (\u00b5s)',v=>v<2,'A pulse of a couple of microseconds is very hard, which is good for bandwidth but demands accurate timing and a probe that can take the power.']]});

A('ernst',{page:'nmr_fundamentals',
 try:'shorten the repetition time and watch the best angle fall well below 90 degrees.',
 ok:'The Ernst angle beats a 90 degree pulse here, which is why fast experiments rarely use one.',
 start:'The Ernst angle is giving substantially more signal per unit time than a 90 degree pulse would. This is free sensitivity.',
 rules:[
  ['Signal at Ernst angle',(v,p,m)=>v>1.2*m['Signal at 90\u00b0'],'The Ernst angle is giving substantially more signal per unit time than a 90 degree pulse would. This is free sensitivity.'],
  ['Ernst angle (\u00b0)',v=>v<20,'A small flip angle, which is the right answer when the repetition time is far shorter than T\u2081: take a little signal often rather than all of it rarely.'],
  ['Ernst angle (\u00b0)',v=>v>80,'Close to 90 degrees, so the repetition time is already several T\u2081 and there is nothing to gain from a smaller pulse.'],
  ['Signal at Ernst angle',(v,p)=>p.TR<3*p.T2,'The repetition time is short next to T\u2082 star, so residual transverse magnetization will interfere from scan to scan unless it is spoiled or phase-cycled away.']]});

A('hahn-echo',{page:'nmr_fundamentals',
 try:'raise the inhomogeneous width and watch the free induction decay collapse while the echo survives.',
 ok:'The echo recovers what the inhomogeneity took, and what is left is true T\u2082 decay.',
 start:'The echo recovers what the inhomogeneity took, and what is left is true T₂ decay.',
 rules:[
  ['1/e time of the FID (ms)',(v,p,m)=>m['Echo time 2\u03c4 (ms)']>20*v,'The echo comes long after the free induction decay has gone, which is exactly the point: the dephasing was reversible and the echo brings it back.'],
  ['Echo amplitude at 2\u03c4',v=>v<0.1,'Little echo left. The delay is long next to T\u2082, and no refocusing can undo irreversible decay.'],
  ['Echo amplitude at 2\u03c4',(v,p)=>Math.abs(p.b-180)>30,'The refocusing pulse is well away from 180 degrees, so only part of the magnetization is turned and the echo is correspondingly smaller.'],
  ['Echo amplitude at 2\u03c4',(v,p)=>p.sig<1,'With almost no inhomogeneity there is nothing to refocus: the echo and the free induction decay carry the same information.']]});

A('stimulated-echo',{page:'nmr_fundamentals',
 try:'lengthen the storage time and watch the signal decay with T\u2081 rather than T\u2082.',
 ok:'Half the magnetization is stored along z, where it decays with the longer time constant.',
 start:'Storage along z is buying a large factor here. That is the whole reason for the third pulse, and it costs exactly half the signal to do.',
 rules:[
  ['Echo at T = 0',v=>v<0.2,'Little echo even at zero storage: the two tau periods alone are costing most of the signal.'],
  ['Storage gain exp(T/T\u2082\u2212T/T\u2081) at longest T',v=>v>10,'Storage along z is buying a large factor here. That is the whole reason for the third pulse, and it costs exactly half the signal to do.'],
  ['Storage gain exp(T/T\u2082\u2212T/T\u2081) at longest T',v=>v<2,'Little to gain from storage, because T\u2081 and T\u2082 are close. A Hahn echo would be simpler and twice as strong.'],
  ['Echo at T = 0',(v,p)=>p.Tm>3*p.T1,'The window runs well past T\u2081, so the later part of it holds nothing.']]});

A('cpmg',{page:'nmr_fundamentals',
 try:'raise the flip-angle error and watch how little it matters once the echoes are closely spaced.',
 ok:'A well-behaved train: the echo spacing is short enough that pulse errors compensate from echo to echo.',
 start:'A well-behaved train: the echo spacing is short enough that pulse errors compensate from echo to echo.',
 rules:[
  ['Train length (ms)',(v,p)=>v>3*p.T2,'The train runs several T\u2082 long, so most of the echoes carry nothing but noise.'],
  ['Ideal last echo',v=>v<0.05,'Nothing is left at the end of the train. Shorten it or measure a faster-relaxing sample.'],
  ['Train length (ms)',(v,p)=>Math.abs(p.err)>20&&p.tau>5,'Large flip-angle errors with widely spaced echoes. CPMG forgives such errors when the pulses come close together, because each echo undoes the last one; spaced out like this they accumulate and the apparent T\u2082 comes out short.'],
  ['Train length (ms)',(v,p)=>p.tau<0.2,'Very closely spaced pulses. That suppresses exchange broadening, which is the basis of relaxation dispersion, but it heats the sample.']]});

A('saturation-recovery',{page:'nmr_fundamentals',
 try:'lower the saturation efficiency and watch the curve start from somewhere other than zero.',
 ok:'A clean recovery curve from a saturated start, which needs no wait between scans.',
 start:'Full saturation, which is what makes this the faster T₁ method: there is no recycle delay to wait out.',
 rules:[
  ['Recovery at 5T\u2081',(v,p)=>p.sat<80,'Incomplete saturation leaves magnetization behind, so the curve starts above zero and a two-parameter fit will bias T\u2081.'],
  ['Recovery at 5T\u2081',(v,p)=>p.tm<p.T1,'Your longest delay is shorter than T\u2081, so the plateau is never reached and the fit is poorly conditioned.'],
  ['Recovery at 5T\u2081',(v,p)=>p.tm>20*p.T1,'Most of the delays are in the plateau. Spread them over the first two or three T\u2081 instead, where the curve actually changes.'],
  ['Recovery at 5T\u2081',(v,p)=>p.sat>99,'Full saturation, which is what makes this the faster T\u2081 method: there is no recycle delay to wait out.']]});

A('look-locker',{page:'nmr_fundamentals',
 try:'raise the read angle and watch the apparent T\u2081 shrink while the corrected one stays put.',
 ok:'A single-shot T\u2081: the apparent decay is faster than the true one, and the correction recovers it.',
 start:'A single-shot T₁: the apparent decay is faster than the true one, and the correction recovers it.',
 rules:[
  ['Apparent T\u2081* (s)',(v,p,m)=>v<0.5*m['Corrected T\u2081 (s)'],'The read pulses are shortening the apparent recovery by a factor of two or more. The correction handles it, but only if the read angle is known accurately.'],
  ['Steady state Mz',v=>v<0.3,'The train has driven the magnetization well down, so the later reads have little signal and contribute little to the fit.'],
  ['Apparent T\u2081* (s)',(v,p)=>p.n*p.dt<2*v,'The train is shorter than twice the apparent recovery, so the plateau is not sampled and the fit will be unstable.'],
  ['Corrected T\u2081 (s)',(v,p)=>p.b<2,'A very small read angle leaves the recovery almost undisturbed, which makes the correction trivial but gives very little signal per read.']]});

A('t1rho',{page:'nmr_fundamentals',
 try:'move off resonance and watch the tilt angle carry the decay from T\u2081\u03c1 towards T\u2081.',
 ok:'An on-resonance lock, where the decay is the pure rotating-frame relaxation time.',
 start:'An on-resonance lock, where the decay is the pure rotating-frame relaxation time.',
 rules:[
  ['Tilt angle \u03b8 (\u00b0)',v=>v<45,'The effective field is tilted well towards z, so what you are measuring is mostly T\u2081. On-resonance locking is what makes T\u2081\u03c1 meaningful.'],
  ['T\u2081\u03c1 (ms)',(v,p)=>p.tm>5*v,'Your window is several T\u2081\u03c1 long, so most of it is past the decay.'],
  ['T\u2081\u03c1 (ms)',(v,p)=>p.w1<100,'A weak lock field. T\u2081\u03c1 dispersion is measured by varying this, but below a hundred hertz the lock barely holds against the local fields.'],
  ['R\u2081\u03c1 (s\u207b\u00b9)',(v,p)=>p.w1>20000,'A very strong lock. It suppresses exchange effectively, but the duty cycle will heat the sample.']]});

A('pgse',{page:'nmr_fundamentals',
 try:'lengthen the diffusion delay and watch the attenuation deepen while T\u2082 eats the signal.',
 ok:'A well-conditioned diffusion measurement: enough attenuation to fit, with signal left at the end.',
 start:'A well-conditioned diffusion measurement: enough attenuation to fit, with signal left at the end.',
 rules:[
  ['Attenuation at largest gradient',v=>v>0.7,'Less than a third of the signal is lost at full gradient, so the diffusion coefficient is poorly determined. Longer gradients or a longer delay would fix it.'],
  ['Attenuation at largest gradient',v=>v<0.02,'The signal is gone well before the largest gradient, so most of your points carry no information. Reduce the gradient range.'],
  ['T\u2082 weighting exp(\u22122\u0394/T\u2082)',v=>v<0.2,'T\u2082 is taking most of the signal during the delay. This is the situation the stimulated-echo version was invented for.'],
  ['RMS displacement \u221a(2D\u0394) (\u00b5m)',v=>v>50,'The molecules move tens of micrometres during the delay, which is far enough that convection and restricted geometry start to matter.']]});

A('pgste',{page:'nmr_fundamentals',
 try:'raise T\u2082 and watch the advice swing back to the simpler experiment.',
 ok:'The stimulated echo wins here, which is the usual case for large molecules and viscous samples.',
 start:'The stimulated-echo version keeps more signal, because the magnetization waits out the delay along z where it decays with T₁ rather than T₂.',
 rules:[
  ['Better choice',v=>typeof v==='string'&&v.indexOf('PGSTE')>=0,'The stimulated-echo version keeps more signal, because the magnetization waits out the delay along z where it decays with T\u2081 rather than T\u2082.'],
  ['Unattenuated PGSE signal',(v,p,m)=>v>m['Unattenuated PGSTE signal'],'Here the simple spin echo keeps more signal: T\u2082 is long enough that the factor of two the stimulated echo costs is not worth paying.'],
  ['Unattenuated PGSTE signal',v=>v<0.1,'Even the stimulated echo is losing most of the signal, so the delay is too long for this sample whichever sequence you choose.'],
  ['Unattenuated PGSTE signal',(v,p)=>p.Del>0.5*p.T1,'The delay is a sizeable fraction of T\u2081, which is the limit on how long a stimulated echo can store magnetization.']]});

A('presaturation',{page:'nmr_fundamentals',
 try:'raise the saturation field and watch the solute suffer along with the solvent.',
 ok:'The solvent is well suppressed and the solute largely untouched, which is all presaturation has to do.',
 start:'The solute sits within a few hundred hertz of the solvent, which is where presaturation starts to take the signal you came for. A method that nulls the solvent rather than saturating it is the way out.',
 rules:[
  ['Remaining solute Mz',v=>v<0.7,'The saturation is reaching the solute as well. Weaker and longer is the usual compromise, or a selective method instead.'],
  ['Residual solvent Mz',v=>v>0.05,'The solvent is not properly saturated, and at these concentrations even a few per cent will dominate the spectrum.'],
  ['Saturation factor \u03b3\u00b2B\u2081\u00b2T\u2081T\u2082',v=>v<1,'Below the saturation condition, so the solvent recovers as fast as you suppress it.'],
  ['Remaining solute Mz',(v,p)=>Math.abs(p.d)<300,'The solute sits within a few hundred hertz of the solvent, which is where presaturation starts to take the signal you came for. A method that nulls the solvent rather than saturating it is the way out.']]});

A('watergate',{page:'nmr_fundamentals',
 try:'mistune the selective pulse and watch the solvent come back.',
 ok:'Deep solvent suppression, and the double version squares it without touching anything nearby.',
 start:'The double version squares the suppression, which is why excitation sculpting replaced the single gradient echo.',
 rules:[
  ['Selective flip angle (\u00b0)',(v,p)=>Math.abs(v-90)>15,'The selective pulse is not a proper 90, so the solvent is not returned to z and the suppression suffers directly.'],
  ['Solvent survival (double)',(v,p,m)=>v<Math.pow(m['Solvent survival (single)'],1.8),'The double version squares the suppression, which is why excitation sculpting replaced the single gradient echo.'],
  ['Solvent survival (single)',v=>v>0.01,'A per cent of the solvent is still there, which for water in a protein sample is still an enormous signal.'],
  ['Solvent survival (single)',(v,p)=>p.len>20,'A long selective pulse gives sharp suppression but lets relaxation and diffusion act during it.']]});

A('binomial',{page:'nmr_fundamentals',
 try:'change the delay and watch the excitation maximum move with its reciprocal.',
 ok:'A null on the solvent and a maximum where the signal is, built from hard pulses alone.',
 start:'A null on the solvent and a maximum where the signal is, built from hard pulses alone.',
 rules:[
  ['First excitation maximum (Hz)',(v,p)=>v>3000,'The maximum is far from the solvent, which is good for suppression but means nearby resonances are badly distorted in phase.'],
  ['First excitation maximum (Hz)',(v,p)=>v<200,'The excitation maximum is very close to the null, so the profile is steep and little of the spectrum is uniformly excited.'],
  ['Next null (Hz)',(v,p)=>typeof p.type==='string'&&p.type.indexOf('3')>=0,'The longer train gives a flatter excitation between the nulls, at the cost of a wider null and more time for relaxation.'],
  ['Next null (Hz)',(v,p)=>Math.abs(p.tot-180)>60,'The total nutation is well away from 180 degrees, so the pulses no longer cancel on the solvent and the null fills in.']]});

A('dante',{page:'nmr_fundamentals',
 try:'add pulses and watch the selectivity sharpen while the sidebands stay where they are.',
 ok:'A selective excitation built from hard pulses, with sidebands far enough out to ignore.',
 start:'A selective excitation built from hard pulses, with sidebands far enough out to ignore.',
 rules:[
  ['Approximate selectivity (Hz)',(v,p,m)=>v<0.05*m['Sideband spacing (Hz)'],'Very selective, and the sidebands are far away. This is the regime DANTE is used in.'],
  ['Sideband spacing (Hz)',v=>v<500,'The sidebands are close enough to excite other resonances. Shorten the spacing to push them out of the spectrum.'],
  ['Approximate selectivity (Hz)',(v,p)=>p.n<5,'With so few pulses this is barely selective: a shaped pulse would do better.'],
  ['Approximate selectivity (Hz)',(v,p)=>p.n*p.tau>50000,'The train lasts tens of milliseconds, long enough for relaxation and coupling evolution to matter during the excitation.']]});

A('selective-pulse',{page:'nmr_fundamentals',
 try:'switch the shape and watch the bandwidth change for the same duration.',
 ok:'A sensible selective pulse: the bandwidth follows the inverse of the length, as it must.',
 start:'A sensible selective pulse: the bandwidth follows the inverse of the length, as it must.',
 rules:[
  ['Duration \u00d7 bandwidth scale 1/T (Hz)',(v,p)=>p.len>100,'A very long pulse. The bandwidth is correspondingly narrow, but relaxation and coupling evolve throughout, which no shape can prevent.'],
  ['Peak \u03bd\u2081 (Hz)',v=>v>1000,'This needs a strong field for a shaped pulse, which usually means it is too short to be selective in any useful sense.'],
  ['Peak \u03bd\u2081 (Hz)',(v,p)=>typeof p.shape==='string'&&p.shape.indexOf('Rectangular')>=0,'A rectangular pulse has the worst profile of the set: its excitation rings out either side rather than falling away.'],
  ['Peak \u03bd\u2081 (Hz)',(v,p)=>typeof p.shape==='string'&&p.shape.indexOf('Sinc')>=0,'The sinc shape gives the flattest top and the sharpest edges here, which is why it is the usual choice for band-selective work.']]});

A('adiabatic-inversion',{page:'nmr_fundamentals',
 try:'shorten the pulse until the adiabaticity falls below one and the inversion fails.',
 ok:'Comfortably adiabatic: the magnetization follows the effective field and inverts across the whole sweep.',
 start:'Comfortably adiabatic: the magnetization follows the effective field and inverts across the whole sweep.',
 rules:[
  ['Adiabaticity at sweep centre',v=>v<1,'Below one, so the magnetization cannot follow the effective field and the inversion fails. The adiabatic condition is the whole design rule for these pulses.'],
  ['Adiabaticity at sweep centre',v=>v>20,'Very comfortably adiabatic. You could sweep faster or wider for the same power and cover more of the spectrum.'],
  ['Inversion at centre',v=>v>-0.9&&v<0.5,'The inversion is incomplete, which in a sequence shows up as lost signal rather than as an obvious error.'],
  ['Adiabaticity at sweep centre',(v,p)=>p.bw>200,'A very wide sweep. Adiabatic pulses are the only practical way to invert this much bandwidth at modest power, which is why they dominate broadband decoupling.']]});

A('radiation-damping',{page:'nmr_fundamentals',
 try:'shorten the damping time and watch the magnetization snap back long before T\u2082.',
 ok:'Radiation damping is returning the magnetization well before relaxation would, which is what a strong water signal does in a modern probe.',
 start:'The coil is returning the magnetization far faster than relaxation could. Any T₂ measured from a signal this strong will be wrong.',
 rules:[
  ['Predicted maximum without T\u2082 (ms)',(v,p)=>v<0.2*p.T2,'The coil is returning the magnetization far faster than relaxation could. Any T\u2082 measured from a signal this strong will be wrong.'],
  ['Predicted maximum without T\u2082 (ms)',(v,p)=>v>p.tm,'Your window ends before the damping peak, so the effect is only beginning to show.'],
  ['Predicted maximum without T\u2082 (ms)',(v,p)=>p.ang>175,'Close to a full inversion, where the damping takes longest to start: the magnetization has to wait for a transverse component to grow before the coil can act on it.'],
  ['Predicted maximum without T\u2082 (ms)',(v,p)=>p.Trd>1000,'A slow damping time, so the sample is dilute or the probe poorly coupled, and relaxation is what you are watching.']]});

A('inversion-recovery',{page:'nmr_fundamentals',
 try:'move the inversion away from 180 degrees and watch the null shift away from T\u2081 ln 2.',
 ok:'A textbook inversion recovery, with the null at T\u2081 ln 2 where it belongs.',
 start:'A textbook inversion recovery, with the null at T₁ ln 2 where it belongs.',
 rules:[
  ['Null point (s)',(v,p,m)=>Math.abs(v-m['T\u2081 ln 2 (s)'])>0.05*m['T\u2081 ln 2 (s)'],'The null has moved away from T\u2081 ln 2, which is what an imperfect inversion does. Reading T\u2081 from the null alone would be wrong here.'],
  ['Null point (s)',(v,p)=>p.tm<2*p.T1,'Your longest delay is less than two T\u2081, so the curve never reaches its plateau and the fit will trade T\u2081 against the amplitude.'],
  ['Null point (s)',(v,p)=>p.tm>20*p.T1,'Most of the delays sit in the plateau. The information is in the first few T\u2081.'],
  ['T\u2081 ln 2 (s)',(v,p)=>Math.abs(p.inv-180)>45,'The inversion is far from complete, so this is closer to a saturation recovery than an inversion recovery, with half the dynamic range.']]});

/* Spin Academy: coherence transfer, exchange and relaxation */

A('j-echo',{page:'nmr_transfer',
 try:'change the coupling and watch the null move with its reciprocal, while the shift difference does nothing.',
 ok:'A J-modulated echo: the shift refocuses and the coupling does not, which is what separates the two.',
 start:'A J-modulated echo: the shift refocuses and the coupling does not, which is what separates the two.',
 rules:[
  ['First null 2\u0394 = 1/2J (ms)',(v,p)=>p.tm<v,'Your window ends before the first null, so the modulation is barely half a cycle and J is poorly defined.'],
  ['First null 2\u0394 = 1/2J (ms)',(v,p)=>v>p.T2,'The first null comes after T\u2082, so the signal is gone before the coupling has declared itself. Small couplings need long-lived signals.'],
  ['First null 2\u0394 = 1/2J (ms)',(v,p)=>p.J<1,'With almost no coupling the echo is unmodulated. The chemical shift difference cannot help: a spin echo refocuses it exactly.'],
  ['First null 2\u0394 = 1/2J (ms)',(v,p)=>p.tm>10*v,'You are watching many modulation cycles, most of them damped away. The first two carry the information.']]});

A('inept',{page:'nmr_transfer',
 try:'detune the delay from one over twice J and watch the transfer fall away as a sine.',
 ok:'Transfer at its optimum, giving the full polarization gain from protons.',
 start:'Transfer at its optimum, giving the full polarization gain from protons.',
 rules:[
  ['Transfer sin(\u03c0J\u00b72\u0394)',v=>Math.abs(v)<0.5,'Half the transfer or more is being lost. The delay is far from one over twice J.'],
  ['Transfer sin(\u03c0J\u00b72\u0394)',v=>v<-0.5,'The transfer has gone negative: the delay is past one over J, so the antiphase term has changed sign.'],
  ['Maximum gain |\u03b3H/\u03b3S|',v=>v>9,'A gain near ten, which is nitrogen: this is why nitrogen is almost never observed directly.'],
  ['Optimum 2\u0394 = 1/2J (ms)',(v,p)=>v*p.lw>100,'The optimum delay is long next to the inverse linewidth, so relaxation will eat much of what the transfer gains.']]});

A('refocused-inept',{page:'nmr_transfer',
 try:'change the refocusing delay and watch the three multiplicities peak at different places.',
 ok:'A refocusing delay that treats the three groups reasonably, which is always a compromise.',
 start:'A refocusing delay that treats the three groups reasonably, which is always a compromise.',
 rules:[
  ['CH enhancement',(v,p,m)=>v>m['CH\u2082 enhancement']&&v>m['CH\u2083 enhancement'],'This delay favours methine carbons. No single delay is best for all three, which is why one over three J is the usual compromise.'],
  ['CH\u2083 enhancement',v=>v<0.5,'Methyl carbons are nearly nulled at this delay, which is a legitimate way to simplify a spectrum but easy to do by accident.'],
  ['CH\u2082 enhancement',v=>v<0,'The methylene signal has gone negative, so this delay is past its optimum and the multiplet has inverted.'],
  ['CH enhancement',(v,p)=>p.d2<0.3,'A short refocusing delay leaves the magnetization antiphase, so decoupled acquisition would cancel it.']]});

A('dept',{page:'nmr_transfer',
 try:'set the read angle to 90 degrees and watch everything but the methines disappear.',
 ok:'DEPT-135: methines and methyls up, methylenes down, quaternary carbons absent.',
 start:'Methines and methylenes have opposite sign, which is the editing DEPT is used for.',
 rules:[
  ['CH\u2082 enhancement',v=>Math.abs(v)<0.3,'Methylenes are nulled here, which is the DEPT-90 condition: only methines survive a 90 degree read pulse.'],
  ['CH\u2082 enhancement',(v,p,m)=>v*m['CH enhancement']<0,'Methines and methylenes have opposite sign, which is the editing DEPT is used for.'],
  ['CH\u2083 enhancement',(v,p)=>Math.abs(p.J-p.J0)>30,'The real coupling is well away from the one the delays assume, so all three intensities are wrong and the editing starts to leak between groups.'],
  ['CH enhancement',(v,p)=>p.th<20,'A small read angle gives all three groups the same sign, which is DEPT-45: useful for telling protonated from quaternary carbons and nothing more.']]});

A('apt',{page:'nmr_transfer',
 try:'detune the delay from one over J and watch the four multiplicities stop being clean.',
 ok:'A clean attached-proton test: even and odd numbers of protons come out with opposite sign.',
 start:'Clean editing: quaternary and methylene carbons up, methine and methyl down. One spectrum, four multiplicities.',
 rules:[
  ['CH',(v,p,m)=>v*m['C']<0&&Math.abs(v)>0.8,'Clean editing: quaternary and methylene carbons up, methine and methyl down. One spectrum, four multiplicities.'],
  ['CH',v=>Math.abs(v)<0.5,'The methine signal is half nulled, so the delay is away from one over J and the editing is unreliable.'],
  ['CH\u2083',(v,p,m)=>Math.abs(v)<Math.abs(m['CH'])/2,'Methyls are much weaker than methines here. With a spread of real couplings this is how APT editing fails in practice.'],
  ['C',(v,p)=>p.del<0.5,'With almost no modulation delay every carbon comes out positive, which is an ordinary spectrum rather than an edited one.']]});

A('bird',{page:'nmr_transfer',
 try:'mistune the delay and watch the filter stop separating the two kinds of proton.',
 ok:'A working BIRD filter: protons on carbon-13 and on carbon-12 end with opposite sign, which is what suppresses the unwanted ones.',
 start:'The two populations are cleanly opposite, so subtracting the two experiments leaves only the protons bound to carbon-13.',
 rules:[
  ['\u00b9\u00b3C-bound Mz (last x)',(v,p,m)=>v*m['\u00b9\u00b2C-bound Mz (last x)']<-0.5,'The two populations are cleanly opposite, so subtracting the two experiments leaves only the protons bound to carbon-13.'],
  ['\u00b9\u00b3C-bound Mz (last x)',(v,p)=>Math.abs(p.J-p.J0)>40,'The actual coupling differs substantially from the one the delay assumes, so the inversion is incomplete and the unwanted signal leaks through. A real sample has a range of couplings, which is the practical limit of this filter.'],
  ['\u00b9\u00b2C-bound Mz (last x)',(v,p,m)=>Math.abs(v-m['\u00b9\u00b2C-bound Mz (last \u2212x)'])<0.1,'The two phases of the last pulse now do the same thing to the carbon-12 protons, so the difference experiment cancels nothing.'],
  ['\u00b9\u00b3C-bound Mz (last x)',(v,p)=>p.J<20,'A small coupling needs a long delay, and the filter then loses to relaxation what it gains in selectivity.']]});

A('inadequate-1d',{page:'nmr_transfer',
 try:'detune the delay and watch the double-quantum fraction drop away.',
 ok:'Efficient double-quantum excitation, which is all that stands between you and a signal one per cent as strong.',
 start:'Nearly perfect excitation. INADEQUATE needs it: only one molecule in ten thousand has two adjacent carbon-13 nuclei.',
 rules:[
  ['Double-quantum fraction',v=>v<0.5,'Half the double-quantum signal is being lost to a mistuned delay, and this experiment starts at one part in ten thousand of the carbon signal.'],
  ['Double-quantum fraction',v=>v>0.95,'Nearly perfect excitation. INADEQUATE needs it: only one molecule in ten thousand has two adjacent carbon-13 nuclei.'],
  ['Optimum 2\u0394 = 1/2J (ms)',(v,p)=>Math.abs(p.del-v)>0.3*v,'The delay is well away from its optimum for this coupling. Carbon-carbon couplings vary enough that a compromise is normal, but not this far.'],
  ['Double-quantum fraction',(v,p)=>p.dv<50,'The two carbons are nearly coincident in shift, so the pair is hard to pick out even when the double-quantum filter works.']]});

A('ab-spectrum',{page:'nmr_transfer',
 try:'bring the two shifts together and watch the outer lines vanish into the roof effect.',
 ok:'A moderately strong AB system, with the roofing that tells you the two protons are coupled.',
 start:'A moderately strong AB system, with the roofing that tells you the two protons are coupled.',
 rules:[
  ['Coupling strength \u0394\u03bd/J',v=>v<1,'Strong coupling: the spectrum no longer looks like a doublet of doublets, and the splittings are not the couplings. First-order analysis would be wrong here.'],
  ['Coupling strength \u0394\u03bd/J',v=>v>10,'Comfortably first order: the roof effect is small and the splittings can be read as couplings directly.'],
  ['Inner / outer intensity',v=>v>5,'The outer lines are much weaker than the inner ones, so a noisy spectrum would show two lines and look like an uncoupled pair.'],
  ['Inner line splitting (Hz)',(v,p)=>v<2*p.lw,'The inner lines are not resolved at this linewidth, so the quartet collapses to something that could be mistaken for a singlet pair.']]});

A('coupled-protons',{page:'nmr_transfer',
 try:'lower the field and watch extra lines appear as the system becomes strongly coupled.',
 ok:'A spectrum where the exact and first-order line counts agree, so the multiplets can be read in the usual way.',
 start:'Strong coupling somewhere in this system, so the exact spectrum will not match the first-order one. Splittings are not couplings here.',
 rules:[
  ['Smallest \u0394\u03bd/|J|',v=>v<3,'Strong coupling somewhere in this system, so the exact spectrum will not match the first-order one. Splittings are not couplings here.'],
  ['Lines, exact',(v,p,m)=>v>m['Lines, first order'],'More lines than first-order rules predict. The extra lines come from the mixing of states that strong coupling causes, and they are real.'],
  ['Proton frequency (MHz)',(v,p)=>p.B0>20,'A very high field. Shift differences in hertz grow with it while couplings do not, which is the entire reason spectrometers got bigger.'],
  ['Lines, exact',(v,p)=>p.lw>5,'A broad line will merge much of this multiplet structure, whatever the coupling pattern is.']]});

A('decoupling',{page:'nmr_transfer',
 try:'weaken the decoupling field and watch the continuous-wave residual grow much faster than the composite one.',
 ok:'WALTZ leaves far less residual splitting than continuous-wave decoupling at the same power, which is why it replaced it.',
 start:'The composite sequence is several times better than continuous wave at the same field. That gain is what made broadband decoupling practical at useful power.',
 rules:[
  ['WALTZ-4 residual splitting (Hz)',(v,p,m)=>v<0.2*m['CW residual splitting (Hz)'],'The composite sequence is several times better than continuous wave at the same field. That gain is what made broadband decoupling practical at useful power.'],
  ['WALTZ-4 residual splitting (Hz)',(v,p)=>v>p.lw,'The residual splitting is wider than the line, so the decoupling is visibly failing at this offset.'],
  ['CW residual splitting (Hz)',(v,p)=>p.w1<2*p.J,'The decoupling field is barely larger than the coupling, which is nowhere near enough: it has to beat the offset range as well.'],
  ['WALTZ-4 residual splitting (Hz)',(v,p)=>p.w1>20000,'A very strong decoupling field. The spectrum will be clean and the sample will get hot.']]});

A('noe-steady',{page:'nmr_transfer',
 try:'slow the tumbling past the zero crossing and watch the enhancement change sign.',
 ok:'A positive enhancement, the small-molecule regime where the NOE builds up through double-quantum relaxation.',
 start:'A positive enhancement, the small-molecule regime where the NOE builds up through double-quantum relaxation.',
 rules:[
  ['Enhancement \u03b7',v=>v<-0.1,'A negative enhancement: the molecule is tumbling slowly enough that zero-quantum relaxation dominates. This is the usual case for proteins.'],
  ['Enhancement \u03b7',v=>Math.abs(v)<0.05,'The enhancement has nearly vanished, which happens near the zero crossing. Medium-sized molecules sit here and need the rotating-frame experiment instead.'],
  ['Cross-relaxation \u03c3 (s\u207b\u00b9)',(v,p)=>p.leak>5*Math.abs(v),'Leakage is far larger than the cross-relaxation, so most of the saturation is going nowhere useful and the enhancement is diluted.'],
  ['Zero crossing \u03c4c (ns)',(v,p)=>p.r>5,'Beyond five \u00e5ngstr\u00f6m the enhancement falls as the inverse sixth power and is hard to detect at all, which is what makes the NOE a short-range measurement.']]});

A('noe-transient',{page:'nmr_transfer',
 try:'slow the tumbling and watch the rotating-frame rate stay positive while the laboratory-frame one changes sign.',
 ok:'A build-up whose initial slope is what carries the distance, before spin diffusion sets in.',
 start:'A build-up whose initial slope is what carries the distance, before spin diffusion sets in.',
 rules:[
  ['\u03c3 NOE (s\u207b\u00b9)',(v,p,m)=>v<0&&m['\u03c3 ROE (s\u207b\u00b9)']>0,'The laboratory-frame rate has gone negative while the rotating-frame one has not. That is exactly why ROESY exists: it never passes through zero.'],
  ['\u03c3 NOE (s\u207b\u00b9)',(v,p)=>Math.abs(v)<0.01,'Cross-relaxation has nearly vanished near the zero crossing, so this molecule gives almost no NOE at this field.'],
  ['Initial slope 2\u03c3 (s\u207b\u00b9)',(v,p)=>p.tm*Math.abs(v)>1,'Your longest mixing time is well past the linear regime, where spin diffusion routes magnetization through third spins and distances come out too short.'],
  ['Initial slope 2\u03c3 (s\u207b\u00b9)',(v,p)=>p.tm*Math.abs(v)<0.05,'The build-up has barely started across your window, so there is little signal to fit.']]});

A('std-nmr',{page:'nmr_transfer',
 try:'tighten the binding and watch the amplification fall as the ligand stops exchanging off.',
 ok:'Good conditions for saturation transfer: weak binding, fast exchange, and ligand in large excess.',
 start:'Strong amplification, because each protein site saturates many ligand molecules in turn. This is what makes the experiment sensitive at low protein concentration.',
 rules:[
  ['koff (s\u207b\u00b9)',(v,p)=>v<1,'The ligand comes off too slowly to carry saturation into solution. Saturation transfer needs weak binding: a nanomolar ligand gives no signal at all.'],
  ['STD amplification factor',v=>v>5,'Strong amplification, because each protein site saturates many ligand molecules in turn. This is what makes the experiment sensitive at low protein concentration.'],
  ['Bound ligand (%)',v=>v>20,'A large bound fraction, which sounds good but is not: the excess of free ligand is what carries the saturation to the detector.'],
  ['STD at longest saturation (%)',(v,p)=>p.ts<p.T1f,'The saturation time is shorter than the free-ligand T\u2081, so the build-up has barely started.']]});

A('exchange-lineshape',{page:'nmr_transfer',
 try:'raise the exchange rate through coalescence and watch two lines become one.',
 ok:'Slow exchange: two separate lines, broadened by the exchange but still distinct.',
 start:'Slow exchange: two separate lines, broadened by the exchange but still distinct.',
 rules:[
  ['kex / \u0394\u03c9',v=>v>3,'Fast exchange: one line at the population-weighted average position, narrowing as the exchange gets faster.'],
  ['kex / \u0394\u03c9',v=>v<0.2,'Slow exchange: two lines at their own positions, each broadened by its own lifetime.'],
  ['Coalescence kex for equal populations (s\u207b\u00b9)',(v,p)=>Math.abs(p.kex-v)<0.4*v,'Close to coalescence, the hardest case to fit and the one that gives the rate most directly.'],
  ['kex / \u0394\u03c9',(v,p)=>p.pB<5,'A small minor population. Its line is weak and broad, and in a real spectrum it would probably be invisible: this is what the dispersion experiments were invented to reach.']]});

A('cpmg-dispersion',{page:'nmr_transfer',
 try:'raise the exchange rate well past the shift difference and watch the dispersion flatten out.',
 ok:'A measurable dispersion: the effective rate falls as the pulses come faster, and the size of that fall gives the exchange.',
 start:'A measurable dispersion: the effective rate falls as the pulses come faster, and the size of that fall gives the exchange.',
 rules:[
  ['Rex at lowest \u03bdCPMG (s\u207b\u00b9)',(v,p,m)=>v<0.1*m['R\u2082eff at highest \u03bdCPMG (s\u207b\u00b9)'],'There is almost no dispersion to measure. Either the exchange is too fast or too slow for CPMG, or the minor state is too sparse.'],
  ['Rex at lowest \u03bdCPMG (s\u207b\u00b9)',v=>v>50,'A large exchange contribution, which gives a well-determined fit but may broaden the minor state beyond detection in the spectrum itself.'],
  ['R\u2082eff at highest \u03bdCPMG (s\u207b\u00b9)',(v,p)=>p.kex>20000,'Exchange this fast is beyond what pulse repetition can suppress. The rotating-frame experiment reaches further.'],
  ['Rex at lowest \u03bdCPMG (s\u207b\u00b9)',(v,p)=>p.T*p.R2/1000>2,'The relaxation period is long next to the lifetime of the signal, so the later points have little left to measure.']]});

A('cest',{page:'nmr_transfer',
 try:'raise the saturation field and watch the minor dip broaden until it merges with the major one.',
 ok:'A clean minor dip, which is what makes CEST able to see states a few per cent populated.',
 start:'A clean minor dip, which is what makes CEST able to see states a few per cent populated.',
 rules:[
  ['Minor dip near (Hz)',(v,p)=>Math.abs(v)<2*p.w1,'The minor dip is within the width of the saturation field, so it will not be resolved from the main one. A weaker field is the usual remedy.'],
  ['Minor dip near (Hz)',(v,p)=>p.kex>2000,'Exchange this fast averages the dip away. CEST works best in the slow to intermediate regime, where the minor state keeps its own frequency.'],
  ['Major dip at (Hz)',(v,p)=>p.T*p.kex*p.pB/100<0.5,'Little saturation reaches the major state during the irradiation, so the dip will be shallow whatever the populations are.'],
  ['Minor dip near (Hz)',(v,p)=>p.pB<0.5,'A minor state below half a per cent is at the edge of what this experiment can see.']]});

A('r1rho-dispersion',{page:'nmr_transfer',
 try:'slow the exchange and watch the weak-lock estimate stop being valid.',
 ok:'Fast exchange with a measurable rotating-frame contribution, which is where this experiment reaches furthest.',
 start:'Fast exchange with a measurable rotating-frame contribution, which is where this experiment reaches furthest.',
 rules:[
  ['Rex in weak-lock limit, fast exchange (s\u207b\u00b9)',(v,p)=>p.kex<2*Math.PI*p.dw,'The exchange is not fast on the shift scale, so the fast-exchange formula overstates the contribution. A full numerical fit is needed here.'],
  ['Rex in weak-lock limit, fast exchange (s\u207b\u00b9)',v=>v<1,'Little exchange broadening to measure, so the dispersion will be flat and the parameters poorly determined.'],
  ['Rex in weak-lock limit, fast exchange (s\u207b\u00b9)',(v,p)=>p.kex>100000,'Exchange this fast leaves almost nothing even for the rotating frame: the two states are averaged long before any lock field can compete.'],
  ['Rex in weak-lock limit, fast exchange (s\u207b\u00b9)',(v,p)=>p.pB>30,'With populations this even the two states are better treated as a genuine two-site system than as a major state with a minor excursion.']]});

A('hetnoe-relaxation',{page:'nmr_transfer',
 try:'lower the order parameter and watch the heteronuclear NOE fall away.',
 ok:'A well-ordered site: the ratio of the two rates reports the tumbling time and the NOE is high.',
 start:'A well-ordered site: the ratio of the two rates reports the tumbling time and the NOE is high.',
 rules:[
  ['Steady-state NOE',v=>v<0.4,'A low heteronuclear NOE, the signature of fast internal motion. This residue is moving on its own, not just with the molecule.'],
  ['Steady-state NOE',v=>v<0,'A negative NOE, which means motion on the sub-nanosecond scale dominates: a disordered tail rather than a folded site.'],
  ['R\u2082/R\u2081',v=>v>15,'A large ratio, which means slow tumbling, a big molecule, or exchange adding to R\u2082. The three are not distinguishable from this number alone.'],
  ['R\u2082/R\u2081',(v,p)=>p.tc>30,'A correlation time of tens of nanoseconds. Spin relaxation in this regime is dominated by the slow tumbling and the NOE saturates near its limit.']]});

A('pre',{page:'nmr_transfer',
 try:'move the label closer and watch the intensity ratio collapse as the inverse sixth power.',
 ok:'A usable paramagnetic enhancement: the signal is reduced but not gone, which is where the distance is best determined.',
 start:'A usable paramagnetic enhancement: the signal is reduced but not gone, which is where the distance is best determined.',
 rules:[
  ['I(para)/I(dia)',v=>v<0.05,'The signal is essentially bleached, so this distance is below the useful range: all you learn is that the spin is close.'],
  ['I(para)/I(dia)',v=>v>0.9,'Barely any effect, so the label is too far away to constrain this distance.'],
  ['\u0393\u2082 (s\u207b\u00b9)',(v,p)=>v<0.1*p.R2,'The paramagnetic contribution is small next to the diamagnetic rate, so the measurement rests on a difference of two large numbers.'],
  ['I(para)/I(dia)',(v,p)=>p.r<10,'Within ten \u00e5ngstr\u00f6m the effect is very steep, and the flexibility of the label itself becomes the dominant uncertainty in the distance.']]});

/* Spin Academy: imaging and hyperpolarization */

A('spin-echo-mri',{page:'nmr_imaging',
 try:'lengthen the echo time and watch the weighting change from T\u2081 to T\u2082.',
 ok:'A T\u2081-weighted spin echo, the workhorse of anatomical imaging.',
 start:'A T₁-weighted spin echo, the workhorse of anatomical imaging.',
 rules:[
  ['Weighting',v=>typeof v==='string'&&v.indexOf('T\u2082')>=0,'T\u2082 weighting, which needs a long repetition time as well as a long echo: fluid is bright and the scan is slow.'],
  ['Weighting',v=>typeof v==='string'&&v.indexOf('proton')>=0,'Proton-density weighting: long repetition, short echo, so neither relaxation time dominates and the image shows how much water is there.'],
  ['Scan time, 64 lines (s)',v=>v>300,'A scan of several minutes for one slice. This is why nobody uses a plain spin echo when speed matters.'],
  ['Scan time, 64 lines (s)',(v,p)=>p.keep<60,'Much of k-space is being skipped. The image keeps its contrast and loses resolution, which is a reasonable trade but should be deliberate.']]});

A('bssfp',{page:'nmr_imaging',
 try:'lengthen the repetition time and watch the off-resonance bands crowd into the image.',
 ok:'A strong balanced steady state, whose contrast is the ratio of the two relaxation times.',
 start:'A strong balanced steady state, whose contrast is the ratio of the two relaxation times.',
 rules:[
  ['Band spacing (Hz)',v=>v<100,'The banding artefacts are close together in frequency, so at any real field inhomogeneity they will cross the image. A short repetition time is the only defence.'],
  ['On-resonance signal',(v,p,m)=>Math.abs(p.a-m['Optimum angle, TR \u226a T\u2082 (\u00b0)'])>20,'The flip angle is well away from its optimum for this tissue, which costs signal directly.'],
  ['On-resonance signal',v=>v>0.3,'A very strong steady state. Balanced sequences give more signal per unit time than anything else, which is why they survive their artefacts.'],
  ['On-resonance signal',(v,p)=>p.TR>0.2*p.T2,'The repetition time is a sizeable fraction of T\u2082, so the balanced condition is no longer being met well and the signal falls away.']]});

A('inversion-prep',{page:'nmr_imaging',
 try:'set the inversion time to one of the null points and watch that tissue vanish.',
 ok:'An inversion time close to the fluid null, which is what FLAIR is for.',
 start:'Close to the fluid null: this is FLAIR, used to see lesions that would otherwise be hidden next to bright fluid.',
 rules:[
  ['CSF null TI (ms)',(v,p)=>Math.abs(p.TI-v)<0.1*v,'Close to the fluid null: this is FLAIR, used to see lesions that would otherwise be hidden next to bright fluid.'],
  ['Fat null TI (ms)',(v,p)=>Math.abs(p.TI-v)<0.15*v,'Close to the fat null: this is STIR, which suppresses fat without relying on chemical shift and so tolerates a poor shim.'],
  ['White matter null TI (ms)',(v,p)=>p.TR<3*v,'The repetition time is short next to the recovery, so the inversion starts from a partly recovered state and these null times are only approximate.'],
  ['CSF null TI (ms)',(v,p)=>p.TE>150,'A long echo time on top of the inversion, so the image is heavily T\u2082 weighted as well. Both contrasts are in play.']]});

A('epi',{page:'nmr_imaging',
 try:'lengthen the echo spacing and watch the fat shift grow in proportion.',
 ok:'A workable echo-planar readout, with the usual price in distortion and ghosting.',
 start:'Fat is displaced by ten pixels or more along the phase direction. This is why echo-planar imaging is almost always run with fat suppression. A ghost at ten per cent of the image. Odd and even lines are being read in opposite directions, and any timing mismatch between them puts a copy of the object half a field of view away.',
 rules:[
  ['Fat shift (pixels)',v=>Math.abs(v)>10,'Fat is displaced by ten pixels or more along the phase direction. This is why echo-planar imaging is almost always run with fat suppression.'],
  ['Ghost amplitude',v=>v>0.1,'A ghost at ten per cent of the image. Odd and even lines are being read in opposite directions, and any timing mismatch between them puts a copy of the object half a field of view away.'],
  ['Readout duration (ms)',(v,p)=>v>60,'A long readout, so off-resonance has a long time to act: distortion scales with exactly this.'],
  ['Fat shift (pixels)',(v,p)=>Math.abs(p.b0)>100,'A large field inhomogeneity. In echo-planar imaging that appears as geometric distortion rather than as blurring, which is harder to correct afterwards.']]});

A('radial',{page:'nmr_imaging',
 try:'reduce the number of spokes and watch the streaks appear instead of aliasing.',
 ok:'Reasonably sampled radial imaging, whose artefacts are streaks rather than folding.',
 start:'Fewer than half the spokes needed for full sampling. Radial undersampling gives streaks rather than fold-over, which is why it tolerates it so well.',
 rules:[
  ['Spokes for full sampling (\u03c0/2\u00b7N)',(v,p)=>p.sp<0.5*v,'Fewer than half the spokes needed for full sampling. Radial undersampling gives streaks rather than fold-over, which is why it tolerates it so well.'],
  ['Spokes for full sampling (\u03c0/2\u00b7N)',(v,p)=>p.sp>v,'Fully sampled, so there is no undersampling artefact left to trade against scan time.'],
  ['Spokes for full sampling (\u03c0/2\u00b7N)',(v,p)=>p.TE<0.05,'A very short echo time, which is the other reason to go radial: every spoke starts at the centre of k-space, so tissues with very short T\u2082 can still be seen.'],
  ['Spokes for full sampling (\u03c0/2\u00b7N)',(v,p)=>p.TE>20,'A long echo time wastes the main advantage of a centre-out trajectory.']]});

A('slice-selection',{page:'nmr_imaging',
 try:'ask for a thinner slice and watch the gradient demand climb.',
 ok:'A sensible slice: the gradient and the radiofrequency amplitude are both within what a normal system provides.',
 start:'A sensible slice: the gradient and the radiofrequency amplitude are both within what a normal system provides.',
 rules:[
  ['Gradient (mT/m)',v=>v>40,'This needs a gradient beyond what most clinical systems deliver. Thin slices and short pulses both push this number up.'],
  ['Peak B\u2081 (\u00b5T)',v=>v>25,'A demanding radiofrequency amplitude. Shorter pulses need more power for the same angle, and the limit is usually the deposited energy rather than the amplifier.'],
  ['Bandwidth (Hz)',(v,p)=>p.rw<80||p.rw>120,'The rewinder is not half the slice gradient area, so the spins across the slice are left with a phase spread and the signal is reduced.'],
  ['Bandwidth (Hz)',(v,p)=>p.tbw<3,'A low time-bandwidth product gives a poor slice profile: the edges are soft, and in a multislice scan neighbouring slices will interfere.']]});

A('diffusion-mri',{page:'nmr_imaging',
 try:'bring the two diffusivities together and watch the anisotropy fall to zero.',
 ok:'Strongly anisotropic diffusion, which is what lets fibre directions be mapped at all.',
 start:'Strongly anisotropic diffusion, which is what lets fibre directions be mapped at all.',
 rules:[
  ['Fractional anisotropy',v=>v<0.2,'Nearly isotropic diffusion, so no direction is defined and the tensor says only how fast water moves.'],
  ['Fractional anisotropy',v=>v>0.8,'Very high anisotropy, higher than real white matter reaches: in tissue, crossing fibres within a voxel pull this number down.'],
  ['Mean diffusivity (10\u207b\u2079 m\u00b2/s)',(v,p)=>p.b*v*1e-3>3,'The weighting is strong enough that little signal is left. Diffusion imaging is always a trade between contrast and noise.'],
  ['Mean diffusivity (10\u207b\u2079 m\u00b2/s)',(v,p)=>p.b<200,'A weak b value. Below a few hundred the signal change is dominated by perfusion rather than by diffusion.']]});

A('press-steam',{page:'nmr_imaging',
 try:'switch between the two sequences and weigh twice the signal against half the echo time.',
 ok:'A spectroscopy voxel with an echo time chosen to edit lactate, which is the usual reason to go long.',
 start:'Close to the echo time at which the lactate doublet inverts, which is how it is told apart from the lipid underneath it.',
 rules:[
  ['Lactate inversion TE = 1/J (ms)',(v,p)=>Math.abs(p.TE-v)<0.1*v,'Close to the echo time at which the lactate doublet inverts, which is how it is told apart from the lipid underneath it.'],
  ['Lactate inversion TE = 1/J (ms)',(v,p)=>typeof p.seq==='string'&&p.seq.indexOf('STEAM')>=0,'The stimulated-echo version gives half the signal of the double spin echo, and in exchange a shorter minimum echo time and cleaner localization.'],
  ['Lactate inversion TE = 1/J (ms)',(v,p)=>p.TE>300,'A very long echo time. Only the longest-lived metabolites survive, which simplifies the spectrum and loses most of it.'],
  ['Lactate inversion TE = 1/J (ms)',(v,p)=>p.lw>15,'A broad line. In vivo spectroscopy lives or dies by the shim, and at this width the metabolites overlap.']]});

A('mt-asl',{page:'nmr_imaging',
 try:'lengthen the arrival time and watch the best readout move out with it.',
 ok:'A measurable perfusion signal, which is a per cent of the blood signal at best.',
 start:'A measurable perfusion signal, which is a per cent of the blood signal at best.',
 rules:[
  ['Peak ASL signal (% of blood M\u2080)',v=>v<0.3,'Well under a per cent of the blood signal. Arterial spin labelling is always a difference of two nearly equal images, which is why it needs so many repeats.'],
  ['Best readout time (s)',(v,p)=>p.att>2,'A long arrival time, so much of the label has decayed before it arrives. This is the main difficulty in patients with narrowed vessels.'],
  ['Peak ASL signal (% of blood M\u2080)',(v,p)=>p.al<0.5,'Poor labelling efficiency halves the signal directly, and it is the hardest part of the method to verify.'],
  ['Best readout time (s)',(v,p)=>p.tau<0.5,'A short label leaves little magnetization to detect. Longer labels are better until the blood T\u2081 takes it back.']]});

A('dnp-se-ce',{page:'nmr_imaging',
 try:'raise the field and watch the electron polarization saturate while the nuclear one lags.',
 ok:'A large reservoir of electron polarization waiting to be transferred, which is the whole premise of the method.',
 start:'The thermal nuclear polarization is a hundredth of a per cent, which is the number every hyperpolarization method exists to beat. The electrons are not well polarized at this field and temperature, so the ceiling on the transfer is low. Colder is the usual answer.',
 rules:[
  ['Maximum gain \u03b3e/\u03b3H',(v,p,m)=>m['Electron polarization (%)']>50,'The electrons are already highly polarized, so the full gain is available in principle. Getting it to the nuclei is the hard part.'],
  ['Thermal \u00b9H polarization (%)',v=>v<0.01,'The thermal nuclear polarization is a hundredth of a per cent, which is the number every hyperpolarization method exists to beat.'],
  ['Electron polarization (%)',v=>v<20,'The electrons are not well polarized at this field and temperature, so the ceiling on the transfer is low. Colder is the usual answer.'],
  ['\u00b9H Larmor frequency (MHz)',(v,p)=>typeof p.mech==='string'&&p.mech.indexOf('Cross')>=0&&p.wid<2*v,'The cross effect needs two electrons separated by the nuclear frequency, so the line has to be at least that wide. Here it is not, and the mechanism will be inefficient.']]});

A('novel',{page:'nmr_imaging',
 try:'move the electron off resonance and watch the match break.',
 ok:'A matched condition: the electron nutation equals the nuclear frequency and the transfer is nearly complete.',
 start:'Nearly complete transfer, which is what the matched condition buys: pulsed DNP does in a microsecond what the continuous methods take seconds to do.',
 rules:[
  ['Nuclear polarization / electron polarization',v=>v>0.9,'Nearly complete transfer, which is what the matched condition buys: pulsed DNP does in a microsecond what the continuous methods take seconds to do.'],
  ['Nuclear polarization / electron polarization',v=>v<0.3,'Poor transfer. The electron nutation has to match the nuclear frequency closely, and here it does not.'],
  ['Optimal contact 1/B (\u00b5s)',(v,p)=>Math.abs(p.t-v)>0.5*v,'The contact time is away from its optimum, so the transfer is caught part way through its oscillation.'],
  ['Nuclear polarization / electron polarization',(v,p)=>Math.abs(p.off)>2,'An electron offset of this size tilts the effective field and breaks the match, which is why the method needs a narrow line or a swept version.']]});

A('dissolution-dnp',{page:'nmr_imaging',
 try:'raise the flip angle and watch the early scans take signal from the later ones.',
 ok:'An enhancement of tens of thousands over thermal, which is why a single pass through the magnet is worth so much.',
 start:'Four orders of magnitude over thermal polarization. The signal is not renewable, though: every pulse spends some of it.',
 rules:[
  ['Enhancement at first scan',v=>v>10000,'Four orders of magnitude over thermal polarization. The signal is not renewable, though: every pulse spends some of it.'],
  ['Angle for constant loss, arccos e^(\u2212TR/T\u2081) (\u00b0)',(v,p)=>p.a>1.5*v,'The flip angle is well above what keeps the signal even across the series, so the first images will be bright and the last ones empty.'],
  ['Angle for constant loss, arccos e^(\u2212TR/T\u2081) (\u00b0)',(v,p)=>p.a<0.5*v,'A cautious flip angle: the series will be even, but much of the polarization will decay unused.'],
  ['Thermal \u00b9\u00b3C polarization (%)',(v,p)=>p.T1<20,'A short T\u2081 for a hyperpolarized tracer. The clock starts at dissolution, and anything under about twenty seconds is hard to get into a subject in time.']]});

A('phip',{page:'nmr_imaging',
 try:'switch between the two modes and watch where the polarization ends up.',
 ok:'Near-pure parahydrogen, giving singlet order close to one and an enhancement of thousands.',
 start:'Above what liquid nitrogen alone provides, so this implies a colder converter: at twenty kelvin the equilibrium fraction is essentially one. Thousands of times the thermal signal, from a reaction rather than from a magnet.',
 rules:[
  ['Singlet order (4x\u22121)/3',v=>v<0.5,'The parahydrogen is far from pure, and the signal follows this number directly. Colder catalyst conversion is the only way up.'],
  ['Theoretical p-H\u2082 fraction at 77 K',(v,p)=>p.x>0.9,'Above what liquid nitrogen alone provides, so this implies a colder converter: at twenty kelvin the equilibrium fraction is essentially one.'],
  ['Enhancement over thermal (peak)',v=>v>5000,'Thousands of times the thermal signal, from a reaction rather than from a magnet.'],
  ['Singlet order (4x\u22121)/3',(v,p)=>typeof p.mode==='string'&&p.mode.indexOf('ALTADENA')>=0,'In the adiabatic variant the sample is moved into the field slowly, so the singlet maps onto a single populated state: the two lines come out with the same sign rather than opposite ones.']]});

A('sabre',{page:'nmr_imaging',
 try:'raise the dissociation rate and watch the polarization per event fall as the complex breaks up too soon.',
 ok:'A sensible SABRE condition, with the field matched to the couplings in the complex.',
 start:'A sensible SABRE condition, with the field matched to the couplings in the complex.',
 rules:[
  ['Optimum field (mT)',v=>v<1,'A very low matching field, which is the SHEATH regime: a shield rather than a magnet, and the target is usually nitrogen.'],
  ['Polarization per binding event',v=>v<0.01,'Little polarization per event. The transfer needs time in the complex, and the exchange is too fast for it here.'],
  ['Polarization per binding event',(v,p)=>p.kd<1,'Exchange this slow limits the throughput: the catalyst has to release the substrate for the polarization to build up in solution.'],
  ['Optimum field (mT)',(v,p)=>p.J<0.5,'A very small coupling to the substrate, so the transfer is slow and the matching field correspondingly low.']]});

A('seop',{page:'nmr_imaging',
 try:'lengthen the wall relaxation time and watch the steady state approach the rubidium polarization.',
 ok:'A good fraction of the rubidium polarization is reaching the gas, which is all this method has to do.',
 start:'The gas is approaching the rubidium polarization, so the cell walls are not the limit here. Four orders of magnitude over thermal, which is what makes imaging a gas in the lungs possible at all.',
 rules:[
  ['Steady-state polarization (%)',(v,p,m)=>v>0.8*p.PRb,'The gas is approaching the rubidium polarization, so the cell walls are not the limit here.'],
  ['Steady-state polarization (%)',(v,p)=>v<0.3*p.PRb,'Wall relaxation is taking most of the polarization. Coating the cell is what made this method practical.'],
  ['Build-up time (h)',(v,p)=>p.tm<v,'The pumping time is shorter than the build-up, so the gas is nowhere near its steady state.'],
  ['Thermal \u00b9\u00b2\u2079Xe at 3 T (%)',(v,p,m)=>m['Steady-state polarization (%)']/v>10000,'Four orders of magnitude over thermal, which is what makes imaging a gas in the lungs possible at all.']]});

A('zulf',{page:'nmr_imaging',
 try:'add a residual field and watch the clean J spectrum start to split.',
 ok:'A pure J spectrum: no magnet, and the lines are at the couplings themselves.',
 start:'A pure J spectrum: no magnet, and the lines are at the couplings themselves.',
 rules:[
  ['Predicted lines (Hz)',(v,p)=>p.B>1,'A residual field of this size splits the zero-field lines, which is what the shielding is there to prevent. Below about a nanotesla the spectrum is pure J.'],
  ['Predicted lines (Hz)',(v,p)=>v<5*p.lw,'The lines are barely wider apart than they are broad, so little structure will be resolved.'],
  ['Predicted lines (Hz)',(v,p)=>typeof p.grp==='string'&&p.grp.indexOf('A\u2083')>=0,'A methyl-like group gives a different zero-field pattern from a single proton: the number of lines counts the spin states, not the chemical shifts, because at zero field there are none.'],
  ['Predicted lines (Hz)',(v,p)=>p.J<10,'A small coupling puts the spectrum at a few hertz, where the detector bandwidth and the shielding both become the limit.']]});

A('field-cycling',{page:'nmr_imaging',
 try:'add a slow component and watch the low-field end of the profile rise.',
 ok:'A dispersion profile spanning orders of magnitude in field, which is what field cycling is for.',
 start:'The relaxation rate at low field is orders of magnitude higher. That dispersion is the measurement: a single high-field rate would miss it entirely. A very fast rate at low field, so the magnetization has to be relayed back up quickly: this is what limits how low a field-cycling instrument can go.',
 rules:[
  ['R\u2081 at 10 kHz (s\u207b\u00b9)',(v,p,m)=>v>100*m['R\u2081 at 400 MHz (s\u207b\u00b9)'],'The relaxation rate at low field is orders of magnitude higher. That dispersion is the measurement: a single high-field rate would miss it entirely.'],
  ['R\u2081 at 10 kHz (s\u207b\u00b9)',v=>v>1000,'A very fast rate at low field, so the magnetization has to be relayed back up quickly: this is what limits how low a field-cycling instrument can go.'],
  ['R\u2081 at 400 MHz (s\u207b\u00b9)',(v,p)=>p.tc>1000,'A correlation time of microseconds puts the dispersion step well below a megahertz, where the field has to be switched rather than swept.'],
  ['R\u2081 at 10 kHz (s\u207b\u00b9)',(v,p)=>p.S2>0.2,'A large slow component dominates the low-field end, which is where bound water and protein motion show up in tissue.']]});

A('singlet-state',{page:'nmr_imaging',
 try:'raise the shift difference and watch the singlet stop being protected.',
 ok:'A long-lived singlet, protected because the two spins are nearly equivalent.',
 start:'Nearly all the magnetization is reaching the singlet, which is the condition for the lifetime to be worth having.',
 rules:[
  ['Singlet population transferred',v=>v>0.95,'Nearly all the magnetization is reaching the singlet, which is the condition for the lifetime to be worth having.'],
  ['Singlet population transferred',v=>v<0.6,'Much of the magnetization is not making it into the singlet. The drive and the duration both have to match the shift difference.'],
  ['Optimal SLIC duration 1/(\u221a2\u0394\u03bd) (s)',(v,p)=>p.Ts<10*p.T1,'The singlet lifetime is less than ten times T\u2081, so the protection is modest. Near-equivalent spins are what make it long.'],
  ['Optimal SLIC duration 1/(\u221a2\u0394\u03bd) (s)',(v,p)=>p.dv>20,'A large shift difference breaks the equivalence that protects the singlet, and the drive has to be correspondingly strong to reach it.']]});

/* Spin Academy: solid-state NMR */

A('csa-static',{page:'nmr_solids',
 try:'raise the asymmetry to one and watch the pattern lose its axial shape.',
 ok:'A powder pattern whose three edges are the three principal shifts, read straight off the spectrum.',
 start:'A powder pattern whose three edges are the three principal shifts, read straight off the spectrum.',
 rules:[
  ['\u03b4\u2082\u2082\u2212\u03b4_iso (kHz)',(v,p,m)=>Math.abs(v-m['\u03b4\u2081\u2081\u2212\u03b4_iso (kHz)'])<0.05*Math.abs(m['\u03b4\u2083\u2083\u2212\u03b4_iso (kHz)']),'Two of the principal values coincide, so this is an axially symmetric site: the pattern has one step and one edge rather than two of each.'],
  ['\u03b4\u2083\u2083\u2212\u03b4_iso (kHz)',(v,p)=>Math.abs(v)<5*p.lw,'The broadening is a large fraction of the whole pattern, so the singularities are smeared and the tensor cannot be read from it.'],
  ['\u03b4\u2083\u2083\u2212\u03b4_iso (kHz)',(v,p)=>Math.abs(v)>50,'A very wide pattern. Spinning fast enough to collapse this needs a small rotor, and even then the sidebands will be spread over the spectrum.'],
  ['\u03b4\u2083\u2083\u2212\u03b4_iso (kHz)',(v,p)=>p.eta>0.9,'Fully asymmetric, so the two steps sit either side of the isotropic shift and the pattern looks nothing like the axial case most sketches show.']]});

A('mas',{page:'nmr_solids',
 try:'spin faster than the anisotropy and watch the sidebands disappear into the centre band.',
 ok:'Spinning slower than the anisotropy, so the sidebands are still there and still carry the tensor.',
 start:'Spinning slower than the anisotropy, so the sidebands are still there and still carry the tensor.',
 rules:[
  ['Centre-band intensity',v=>v>0.9,'Nearly all the intensity is in the centre band, so the spinning has averaged the anisotropy away. Fast and clean, but the tensor information has gone with it.'],
  ['Centre-band intensity',v=>v<0.3,'Most of the intensity is in the sidebands. Their pattern measures the tensor, which is why slow spinning is sometimes deliberate.'],
  ['Centre-band intensity',(v,p)=>p.vr<Math.abs(p.d)/4,'Spinning well below the anisotropy: expect a long family of sidebands, and a crowded spectrum if there is more than one site.'],
  ['Total intensity',(v,p)=>p.vr>100,'A hundred kilohertz and more. That needs a rotor a millimetre or two across, and the sample volume falls with the cube of it.']]});

A('cp',{page:'nmr_solids',
 try:'match the two fields and watch the transfer climb.',
 ok:'A working Hartmann-Hahn match, giving a useful share of the proton polarization.',
 start:'The mismatch is close to the spinning rate, which under magic-angle spinning is a match condition in its own right: the sidebands of the match replace the static one.',
 rules:[
  ['Mismatch \u03bd\u2081H\u2212\u03bd\u2081X (kHz)',(v,p)=>p.vr>0&&Math.abs(Math.abs(v)-p.vr)<0.15*p.vr,'The mismatch is close to the spinning rate, which under magic-angle spinning is a match condition in its own right: the sidebands of the match replace the static one.'],
  ['Polarization transferred',v=>v<0.2,'Little transfer. Under spinning the match is a set of narrow conditions rather than one broad one, so the fields have to be set deliberately.'],
  ['Polarization transferred',v=>v>0.8,'Efficient transfer, close to the full gain the gyromagnetic ratios allow.'],
  ['Maximum gain \u03b3H/\u03b3(\u00b9\u00b3C)',(v,p)=>p.T*p.D>20,'A long contact time for this coupling, so the transfer has passed its first maximum and is oscillating back. Shorter is usually better.']]});

A('redor',{page:'nmr_solids',
 try:'move the two nuclei apart and watch the dephasing slow as the inverse cube.',
 ok:'A well-conditioned REDOR curve: the dephasing reaches its plateau inside the window.',
 start:'A well-conditioned REDOR curve: the dephasing reaches its plateau inside the window.',
 rules:[
  ['\u03bb = N\u00b7Tr\u00b7D at end',v=>v<0.5,'The dephasing has barely started by the end of the window. The distance is too long for this recoupling time, and the fit will be poorly determined.'],
  ['\u03bb = N\u00b7Tr\u00b7D at end',v=>v>10,'The curve reaches its plateau early, so most of the window is flat. The information is in the first oscillation.'],
  ['Dipolar coupling D (Hz)',v=>v<30,'A coupling of tens of hertz means a long distance, and at that level the measurement competes with natural-abundance background.'],
  ['Dipolar coupling D (Hz)',(v,p)=>p.vr<5,'Slow spinning. REDOR assumes the pulses are synchronised with the rotor and that everything else is averaged, which needs the spinning to be fast compared with the couplings you are not recoupling.']]});

A('tedor',{page:'nmr_solids',
 try:'make the two distances more similar and watch their transfer curves overlap.',
 ok:'Two well-separated couplings, so the transfer curves peak at different mixing times and can be told apart.',
 start:'One coupling is several times the other, so the two transfers peak at well-separated mixing times and can be fitted independently. The window runs well past the first transfer maximum, where relaxation has taken over from the coupling.',
 rules:[
  ['D pair 1 (Hz)',(v,p,m)=>v>3*m['D pair 2 (Hz)'],'One coupling is several times the other, so the two transfers peak at well-separated mixing times and can be fitted independently.'],
  ['D pair 1 (Hz)',(v,p,m)=>Math.abs(v-m['D pair 2 (Hz)'])<0.2*v,'The two couplings are nearly equal, so the curves overlap and the two distances trade against each other in a fit.'],
  ['D pair 2 (Hz)',(v,p)=>p.tm>3000/v,'The window runs well past the first transfer maximum, where relaxation has taken over from the coupling.'],
  ['D pair 1 (Hz)',(v,p)=>p.T2<3,'A short T\u2082 limits the mixing time directly, and with it the longest distance this experiment can reach.']]});

A('rotational-resonance',{page:'nmr_solids',
 try:'move the spinning rate off the shift difference and watch the recoupling switch off.',
 ok:'On resonance: the spinning rate matches the shift difference and the two sites exchange magnetization.',
 start:'Well inside the condition, so the recoupling is at full strength. The match has to be held to a fraction of the coupling, which is a demanding requirement on the spinning.',
 rules:[
  ['Mismatch (kHz)',(v,p,m)=>Math.abs(v)<0.1*p.D,'Well inside the condition, so the recoupling is at full strength. The match has to be held to a fraction of the coupling, which is a demanding requirement on the spinning.'],
  ['Mismatch (kHz)',(v,p)=>Math.abs(v)>p.D,'The spinning rate is off the condition by more than the coupling itself, so the recoupling is largely switched off.'],
  ['Nearest order n',v=>v>2,'A high-order match. The recoupling is weaker at each order, so these are used only when the first is out of reach of the spinner.'],
  ['Mismatch (kHz)',(v,p)=>p.T>3*p.T2,'The mixing time is several zero-quantum relaxation times, so the exchange curve has flattened and the rate is poorly determined.']]});

A('homonuclear-decoupling',{page:'nmr_solids',
 try:'change the cycle and watch the shift scaling factor change with it.',
 ok:'A working multiple-pulse cycle: the couplings are averaged and the shifts survive, scaled.',
 start:'The cycle is slow next to the coupling, which is the condition the average-Hamiltonian treatment needs. Shorter pulses and shorter delays are the only answer.',
 rules:[
  ['Theoretical shift scaling',v=>v<0.5,'A small scaling factor, so the spectrum is compressed and the signal-to-noise per hertz of shift suffers. Every homonuclear decoupling sequence pays this.'],
  ['Expected scaled offset (kHz)',(v,p)=>Math.abs(p.off)>5,'A large offset. These cycles work well only near resonance, and the correction to the scaling grows quickly beyond a few kilohertz.'],
  ['Cycle time (\u00b5s)',(v,p)=>v*p.D>0.5,'The cycle is slow next to the coupling, which is the condition the average-Hamiltonian treatment needs. Shorter pulses and shorter delays are the only answer.'],
  ['Cycle time (\u00b5s)',(v,p)=>typeof p.seq==='string'&&p.seq.indexOf('FSLG')>=0,'Frequency-switched Lee-Goldburg decouples continuously rather than in windows, which suits fast spinning and needs a strong, stable field.']]});

A('solid-echo',{page:'nmr_solids',
 try:'lengthen tau and watch the solid echo hold up where the Hahn echo has gone.',
 ok:'The solid echo refocuses the dipolar dephasing that a Hahn echo cannot touch.',
 start:'Several times the Hahn echo. A homonuclear dipolar coupling is not refocused by a single 180 degree pulse, which is the whole reason this sequence exists.',
 rules:[
  ['Solid-echo amplitude at 2\u03c4',(v,p,m)=>v>3*m['Hahn-echo amplitude at 2\u03c4'],'Several times the Hahn echo. A homonuclear dipolar coupling is not refocused by a single 180 degree pulse, which is the whole reason this sequence exists.'],
  ['Solid-echo amplitude at 2\u03c4',v=>v<0.3,'Even the solid echo has lost most of the signal: at this coupling and delay the multi-spin terms it cannot refocus have taken over.'],
  ['Solid-echo amplitude at 2\u03c4',(v,p)=>p.tau*p.D<100,'The delay is short next to the inverse coupling, so little dephasing has happened and the two echoes look much alike.'],
  ['Hahn-echo amplitude at 2\u03c4',v=>v<0.05,'The Hahn echo has gone entirely, which in a rigid solid is the normal state of affairs.']]});

A('magic-echo',{page:'nmr_solids',
 try:'weaken the burst field and watch the echo fail.',
 ok:'A good magic echo: the burst reverses the dipolar evolution and the signal comes back at six tau.',
 start:'Nearly perfect refocusing. The magic echo reverses the sign of the dipolar Hamiltonian rather than just the offsets, which is why it reaches so much further than a solid echo.',
 rules:[
  ['Echo amplitude at 6\u03c4',v=>v>0.95,'Nearly perfect refocusing. The magic echo reverses the sign of the dipolar Hamiltonian rather than just the offsets, which is why it reaches so much further than a solid echo.'],
  ['Echo amplitude at 6\u03c4',v=>v<0.5,'Half the signal or more is lost. The burst has to be strong compared with the coupling for the time reversal to be faithful.'],
  ['Echo amplitude at 6\u03c4',(v,p)=>p.w1<10*p.D,'The burst field is less than ten times the coupling, which is about where the reversal starts to break down.'],
  ['Echo amplitude at 6\u03c4',(v,p)=>p.tau>200,'A long cycle. The refocusing is exact only to the order the average-Hamiltonian expansion is taken to, and the error grows with the cycle time.']]});

A('quadrupole-echo',{page:'nmr_solids',
 try:'switch the motion and watch the splitting shrink by the geometric factor the jump imposes.',
 ok:'A rigid deuterium pattern, whose splitting is the full quadrupole coupling.',
 start:'A rigid deuterium pattern, whose splitting is the full quadrupole coupling.',
 rules:[
  ['Splitting of the inner singularities (kHz)',(v,p)=>typeof p.mot==='string'&&p.mot.indexOf('Methyl')>=0,'Methyl rotation scales the pattern by a third, which is the classic way deuterium line shapes report motion: the splitting measures the geometry of the jump, not its rate.'],
  ['Splitting of the inner singularities (kHz)',(v,p)=>typeof p.mot==='string'&&p.mot.indexOf('flip')>=0,'A ring flip about an axis at sixty degrees scales the pattern in its own way, and the result is a line shape quite unlike the rigid one.'],
  ['90\u00b0 pulse (\u00b5s)',(v,p)=>1e3/v<2*p.Cq,'The pulse is not strong enough to excite the whole pattern uniformly, so the edges of the powder line shape will be under-represented.'],
  ['Splitting of the inner singularities (kHz)',(v,p)=>p.lw>20,'A broadening this large hides the singularities, and the singularities are what the splitting is measured between.']]});

A('quadrupolar-ct',{page:'nmr_solids',
 try:'raise the field and watch the second-order shift shrink in parts per million.',
 ok:'A central transition with a modest second-order shift, which high field keeps small.',
 start:'A central transition with a modest second-order shift, which high field keeps small.',
 rules:[
  ['Quadrupole-induced shift (ppm)',(v,p)=>Math.abs(v)>20,'A large second-order shift. It is not a chemical shift, and reading it as one is the classic mistake with quadrupolar nuclei: measure at two fields to separate them.'],
  ['Quadrupole-induced shift (ppm)',(v,p,m)=>Math.abs(v)<p.lw,'The second-order shift is smaller than the broadening, so this site behaves much like a spin-half one.'],
  ['\u03bd_Q (kHz)',(v,p)=>p.Cq>8,'A coupling of this size puts the satellite transitions megahertz away and leaves a central transition broad even at high field.'],
  ['Quadrupole-induced shift (ppm)',(v,p)=>p.v0>300,'A very high field, which is the simplest cure for second-order broadening: it falls as the inverse of the Larmor frequency.']]});

A('stmas',{page:'nmr_solids',
 try:'change the two couplings and watch the ridge separate the sites by quadrupole rather than by shift.',
 ok:'A STMAS correlation whose ridge slope is fixed by the spin, which is what makes the shearing possible.',
 start:'A STMAS correlation whose ridge slope is fixed by the spin, which is what makes the shearing possible.',
 rules:[
  ['Ridge slope before shearing',(v,p)=>Math.abs(p.Cq-p.Cq2)<0.2,'The two sites have nearly the same quadrupole coupling, so they separate only by their isotropic shifts.'],
  ['Ridge slope before shearing',(v,p)=>Math.abs(p.d1-p.d2)<2*p.lw,'The two shifts are closer than the broadening, so the sites are resolved only by their quadrupole couplings. That is exactly what this experiment is for.'],
  ['Ridge slope before shearing',(v,p)=>p.Cq>8||p.Cq2>8,'A large coupling makes the satellite transition hard to excite, and STMAS also demands the magic angle be set far more accurately than ordinary spinning does.'],
  ['Ridge slope before shearing',(v,p)=>p.v0<60,'At low field the second-order broadening dominates, which is where this family of experiments earns its keep and also where it is hardest to run.']]});

A('qcpmg',{page:'nmr_solids',
 try:'add echoes and watch the gain grow until T\u2082 stops it.',
 ok:'A useful spikelet gain, which is what makes a very wide pattern measurable at all.',
 start:'Several times the signal of a single echo, gathered by splitting the pattern into spikelets. The envelope still traces the powder line shape.',
 rules:[
  ['Peak gain over single echo',v=>v>5,'Several times the signal of a single echo, gathered by splitting the pattern into spikelets. The envelope still traces the powder line shape.'],
  ['Train length (ms)',(v,p)=>v>3*p.T2,'The train runs well past T\u2082, so the later echoes add noise rather than signal.'],
  ['Peak gain over single echo',(v,p)=>p.sp>20,'Widely spaced spikelets sample the line shape coarsely, so the envelope is poorly defined even though each spikelet is strong.'],
  ['Peak gain over single echo',(v,p)=>p.Cq>10,'A pattern megahertz wide. Even with spikelets this needs stepping the field or a frequency-swept pulse to cover it.']]});

A('quad-nutation',{page:'nmr_solids',
 try:'raise the drive past the quadrupole frequency and watch the nutation change its rate.',
 ok:'Selective nutation: the central transition turns faster than a spin-half would, by the factor the spin sets.',
 start:'Deep in the selective regime: only the central transition is being turned, and it nutates at the enhanced rate. A pulse calibrated on a liquid would be wrong here.',
 rules:[
  ['\u03bd_Q / \u03bd\u2081',v=>v>5,'Deep in the selective regime: only the central transition is being turned, and it nutates at the enhanced rate. A pulse calibrated on a liquid would be wrong here.'],
  ['\u03bd_Q / \u03bd\u2081',v=>v<0.2,'The drive is far stronger than the quadrupole interaction, so all the transitions turn together and the nutation is the ordinary one.'],
  ['\u03bd_Q / \u03bd\u2081',v=>v>0.3&&v<3,'In the intermediate regime, where the nutation frequency depends on the orientation and the powder average smears it. This is exactly why nutation spectra measure the coupling.'],
  ['Selective limit (I+\u00bd)\u03bd\u2081 (kHz)',(v,p)=>p.tm<2e3/v,'Your window holds barely one turn at the selective rate, which is too little to read a frequency from.']]});

A('codex',{page:'nmr_solids',
 try:'shorten the correlation time past the mixing time and watch the exchange appear.',
 ok:'Slow reorientation measured by the loss of an echo, on a timescale no line shape can reach.',
 start:'A large exchange amplitude, so the reorientation is wide and the method is at its most sensitive.',
 rules:[
  ['\u0394E at long mixing (one jump completed) : 0'.replace(' : 0',''),(v,p)=>v>0.4,'A large exchange amplitude, so the reorientation is wide and the method is at its most sensitive.'],
  ['\u0394E at long mixing (one jump completed)',(v,p)=>p.ang<15,'A small reorientation angle leaves the anisotropy nearly unchanged, so there is little for the experiment to detect however slow the motion is.'],
  ['\u0394E at long mixing (one jump completed)',(v,p)=>p.NT*p.d<1,'The recoupling time is short next to the anisotropy, so the orientation is not encoded strongly enough to be compared before and after.'],
  ['\u0394E at long mixing (one jump completed)',(v,p)=>p.M>8,'With many sites the jumps average towards an isotropic distribution, and the amplitude saturates whatever the angle is.']]});

/* Spin Academy: optically detected magnetic resonance */

A('odmr-cw',{page:'odmr',
 try:'raise the microwave drive and watch the line broaden as fast as the contrast grows.',
 ok:'A sensible working point: enough drive to see the dip, not enough to broaden it badly.',
 start:'A sensible working point: enough drive to see the dip, not enough to broaden it badly.',
 rules:[
  ['Saturation parameter',v=>v>5,'Well past saturation. The contrast has stopped growing and the line is broadening, which costs sensitivity on both counts.'],
  ['Saturation parameter',v=>v<0.1,'Far below saturation, so the dip is faint. There is contrast to be had here for very little broadening.'],
  ['Power-broadened linewidth (MHz)',(v,p)=>v>2*p.lw,'The line is twice its intrinsic width, which is the usual sign that the drive has been pushed too far.'],
  ['Largest change (%)',(v,p)=>Math.abs(v)<1,'Under one per cent change in fluorescence. Continuous-wave ODMR is always a small signal on a large background, and this is at the hard end of it.']]});

A('odmr-sensitivity',{page:'odmr',
 try:'sweep the drive and watch the sensitivity pass through its optimum.',
 ok:'Close to the best drive for this centre: contrast and linewidth are balanced against each other.',
 start:'Close to the best drive for this centre: contrast and linewidth are balanced against each other.',
 rules:[
  ['Sensitivity (nT/\u221aHz)',(v,p,m)=>v>1.5*m['Best sensitivity (nT/\u221aHz)'],'You are well off the optimum drive, and the sensitivity shows it. The best point is a compromise between contrast and width.'],
  ['Sensitivity (nT/\u221aHz)',v=>v<10,'Below ten nanotesla per root hertz, which needs a bright ensemble rather than a single centre.'],
  ['Sensitivity (nT/\u221aHz)',v=>v>5000,'Microtesla-level sensitivity. Either the photon rate is low or the contrast is poor; both enter as a square root and a reciprocal respectively.'],
  ['Linewidth (MHz)',(v,p)=>v>5*p.lw,'The line is several times its intrinsic width. Pulsed ODMR exists precisely to avoid this: it separates the drive from the readout in time.']]});

A('odmr-rabi',{page:'odmr',
 try:'detune the drive and watch the inversion fall short however long the pulse is.',
 ok:'A clean Rabi oscillation, which is how the pulse lengths for everything else are calibrated.',
 start:'A clean Rabi oscillation, which is how the pulse lengths for everything else are calibrated.',
 rules:[
  ['Best inversion',v=>v<0.6,'The inversion is poor. Either the drive is detuned or the coherence time is too short for a full turn.'],
  ['Nominal \u03c0 pulse (\u00b5s)',(v,p)=>v>0.2*p.T2s,'The pi pulse is a sizeable fraction of T\u2082 star, so the oscillation damps within the first turn and the calibration is soft.'],
  ['Best inversion',(v,p)=>Math.abs(p.d)>p.w1,'The detuning exceeds the drive, so the effective field is tilted well away from the plane and a full inversion is impossible at any length.'],
  ['Nominal \u03c0 pulse (\u00b5s)',(v,p)=>p.w1<Math.abs(p.A)/2,'The drive is weaker than the hyperfine splitting, so it addresses one hyperfine line at a time. That is sometimes what you want, and it halves or thirds the signal.']]});

A('odmr-ramsey',{page:'odmr',
 try:'change the detuning and watch all three fringe frequencies move together.',
 ok:'Three fringe frequencies from the three nitrogen states, beating against each other.',
 start:'Three fringe frequencies from the three nitrogen states, beating against each other.',
 rules:[
  ['Line FWHM from T\u2082* (MHz)',(v,p)=>Math.abs(p.A)<2*v,'The hyperfine lines are not resolved at this coherence time, so the beating merges into one decaying fringe.'],
  ['Line FWHM from T\u2082* (MHz)',(v,p)=>p.tm>5*p.T2s,'Your window runs well past T\u2082 star, so most of it holds no fringes at all.'],
  ['Line FWHM from T\u2082* (MHz)',(v,p)=>p.tm<p.T2s/3,'A short window for this coherence time: the frequency resolution of the transform is what limits you, not the sample.'],
  ['Fringe frequencies (MHz)',(v,p)=>Math.abs(p.d)>50,'A large detuning puts the fringes at a frequency the sampling has to keep up with: the interval between points has to resolve them.']]});

A('odmr-hahn-echo',{page:'odmr',
 try:'lower the nuclear density and watch the collapses and revivals spread out.',
 ok:'Collapses and revivals from the carbon-13 bath, spaced by the nuclear Larmor period.',
 start:'Collapses and revivals from the carbon-13 bath, spaced by the nuclear Larmor period.',
 rules:[
  ['Expected first revival 2\u03c4 = 2/\u03bd_L (\u00b5s)',(v,p)=>p.tm<v,'Your window ends before the first revival, which is the feature that identifies the bath. A longer window or a higher field would bring it in.'],
  ['Expected first revival 2\u03c4 = 2/\u03bd_L (\u00b5s)',(v,p)=>p.tm>10*v,'Many revivals fit in this window, so their decay envelope is what you are measuring rather than any single one.'],
  ['Nuclei in model',(v,p)=>p.ab<10,'A nearly isotopically pure sample. With few nuclear spins the collapses almost disappear and the coherence time is far longer, which is why such diamonds are grown.'],
  ['Transition used (MHz)',(v,p)=>p.th>20,'The field is well off the defect axis, which mixes the spin states and makes the simple two-level picture of this echo unreliable.']]});

A('odmr-decoupling',{page:'odmr',
 try:'add pulses and watch the coherence extend until the relaxation ceiling stops it.',
 ok:'Decoupling is extending the coherence well past the echo value, which is what the pulse train is for.',
 start:'Several times the echo coherence time, bought with pulses alone. The scaling with their number is what the exponent describes.',
 rules:[
  ['T\u2082 with n pulses (\u00b5s)',(v,p,m)=>v>0.5*m['Limit 2T\u2081 (\u00b5s)'],'You are approaching the relaxation ceiling. No number of pulses can take the coherence past twice T\u2081, because that limit is not dephasing but energy exchange.'],
  ['T\u2082 with n pulses (\u00b5s)',(v,p,m)=>v>5*p.T2,'Several times the echo coherence time, bought with pulses alone. The scaling with their number is what the exponent describes.'],
  ['Time needed for the pulses alone (\u00b5s)',(v,p,m)=>v>0.3*m['T\u2082 with n pulses (\u00b5s)'],'The pulses themselves take a large part of the sequence, so their imperfections matter as much as their number.'],
  ['T\u2082 with n pulses (\u00b5s)',(v,p)=>Math.pow(p.e,p.n)<0.8,'The accumulated pulse infidelity is already costing a fifth of the signal, which is where more pulses stop helping.']]});

A('odmr-t1',{page:'odmr',
 try:'change the ratio of the two rates and watch the qutrit coherence limit move.',
 ok:'A relaxation measurement with the common-mode scheme, which cancels the laser drift that plagues a plain decay.',
 start:'A relaxation measurement with the common-mode scheme, which cancels the laser drift that plagues a plain decay.',
 rules:[
  ['Decay time of |+1\u27e9\u2212|\u22121\u27e9 (\u00b5s)',(v,p,m)=>v<0.5*p.T1,'The double-quantum decay is much faster than T\u2081 itself, which is what makes the difference measurement sensitive to the rate rather than to the laser.'],
  ['Double-quantum rate \u03b3 (ms\u207b\u00b9)',(v,p,m)=>v>3*m['Single-quantum rate \u03a9 (ms\u207b\u00b9)'],'Double-quantum relaxation dominates here, which usually means a fluctuating transverse field or a nearby paramagnetic species.'],
  ['Qutrit coherence limit 2/(3\u03a9+\u03b3) (\u00b5s)',(v,p)=>p.tm>5*v,'Your window runs far past the decay, so most of the delays carry no information.'],
  ['Decay time of |+1\u27e9\u2212|\u22121\u27e9 (\u00b5s)',(v,p)=>p.f<0.8,'The pi pulse is poor, and the common-mode scheme relies on it to swap the two states cleanly.']]});

A('odmr-optical-cycle',{page:'odmr',
 try:'raise the pump rate and watch the readout window shorten as the contrast is spent faster.',
 ok:'Good polarization into the bright state and a readout window of a few hundred nanoseconds, which is the usual working point.',
 start:'Good polarization into the bright state and a readout window of a few hundred nanoseconds, which is the usual working point.',
 rules:[
  ['Polarization in m = 0',v=>v<0.5,'Poor optical polarization, which caps everything downstream: the contrast, the sensitivity and the fidelity of state preparation.'],
  ['SNR per shot',v=>v<0.05,'Well under one photon of signal per shot, so every measurement is an average over many repeats. This is the defining difficulty of single-centre work.'],
  ['Best readout window (\u00b5s)',(v,p)=>p.tm>10*v,'Your trace runs far past the useful window. After it the two spin states fluoresce alike and the extra photons only add noise.'],
  ['Contrast in that window (%)',v=>Math.abs(v)>30,'Contrast above thirty per cent, which is better than a nitrogen-vacancy centre at room temperature manages and points to one of the other platforms.']]});

A('odmr-pl-field',{page:'odmr',
 try:'misalign the field and watch the quenching dips deepen and spread.',
 ok:'Two anti-crossings in the sweep, one from the excited state and one from the ground state.',
 start:'The ground-state crossing sits at twice the excited-state one, because the zero-field splittings are in that ratio. It is a quick check that the sweep is calibrated.',
 rules:[
  ['Largest quenching (%)',(v,p)=>p.th<1,'Almost perfect alignment, so the quenching is sharp and shallow: it is the transverse component of the field that mixes the levels.'],
  ['Largest quenching (%)',(v,p)=>p.th>10,'A badly misaligned field mixes the spin states over a wide range, so the dips broaden and the fluorescence falls everywhere, not only at the crossings.'],
  ['Ground-state anti-crossing (mT)',(v,p)=>p.Bm<v,'Your sweep ends before the ground-state anti-crossing, which is the one used to polarize nearby nuclei.'],
  ['Excited-state anti-crossing (mT)',(v,p,m)=>Math.abs(m['Ground-state anti-crossing (mT)']-2*v)<0.05*v,'The ground-state crossing sits at twice the excited-state one, because the zero-field splittings are in that ratio. It is a quick check that the sweep is calibrated.']]});

A('odmr-g2',{page:'odmr',
 try:'raise the background fraction and watch the antibunching dip fill in.',
 ok:'A clear single-emitter signature: the correlation at zero delay is well under a half.',
 start:'A very deep dip, so the light is coming from one emitter and the background is small.',
 rules:[
  ['Single-emitter criterion g\u00b2(0) < \u00bd',v=>typeof v==='string'&&v.indexOf('not')>=0,'The dip is too shallow to prove a single emitter. Background light is the usual culprit, and it enters as the square of the signal fraction.'],
  ['g\u00b2(0)',v=>v<0.1,'A very deep dip, so the light is coming from one emitter and the background is small.'],
  ['Largest bunching',v=>v>1.5,'Strong bunching at longer delays. That is the shelving state at work: the emitter goes dark for a while, which bunches the photons that do arrive.'],
  ['Largest bunching',(v,p)=>p.bg>0.3,'A third of the counts are background. The antibunching will be hard to establish however good the emitter is.']]});

A('odmr-triplet-readout',{page:'odmr',
 try:'delay the pulse and watch the population difference decay before you can use it.',
 ok:'A usable readout: the sublevels are still unequally populated when the pulse arrives.',
 start:'A large contrast, far beyond what a room-temperature defect gives. Molecular triplets are polarized by their own photophysics.',
 rules:[
  ['Population difference at the pulse',v=>Math.abs(v)<0.1,'Little population difference is left to read. In a molecular triplet the polarization is created once, at intersystem crossing, and then it decays: there is no optical pumping to renew it.'],
  ['Relative contrast there (%)',v=>Math.abs(v)>25,'A large contrast, far beyond what a room-temperature defect gives. Molecular triplets are polarized by their own photophysics.'],
  ['At time (\u00b5s)',(v,p)=>p.tw>v,'The pulse comes after the best moment, so the signal is past its maximum before it is read.'],
  ['Population difference at the pulse',(v,p)=>p.ws>0.1,'Spin-lattice relaxation between the sublevels is fast here, and it is what sets the clock on this whole measurement.']]});

A('odmr-radical-pair',{page:'odmr',
 try:'raise the field and watch the resonance move while the field effect saturates.',
 ok:'A measurable radical-pair ODMR contrast on top of an ordinary magnetic field effect.',
 start:'A large field effect, so the pair lives long enough for the singlet and triplet states to interconvert many times before it reacts.',
 rules:[
  ['ODMR contrast (%)',v=>v<1,'Under one per cent. Radical-pair ODMR is a small effect on top of a small effect, which is why it took so long to see in a protein.'],
  ['Field effect at B\u2080 (%)',(v,p)=>Math.abs(v)>20,'A large field effect, so the pair lives long enough for the singlet and triplet states to interconvert many times before it reacts.'],
  ['ODMR contrast (%)',(v,p)=>p.R>p.kS,'Relaxation is faster than the singlet recombination, so the spin correlation is lost before chemistry can read it.'],
  ['Resonance (MHz)',(v,p)=>p.w1<0.05,'A weak radiofrequency drive: the resonance will be there but barely visible against the field effect itself.']]});

A('odmr-nuclear-polarization',{page:'odmr',
 try:'move the field away from the anti-crossing and watch the nuclear polarization collapse.',
 ok:'Nearly complete nuclear polarization, built up optically through the excited-state anti-crossing.',
 start:'Over ninety per cent nuclear polarization from light alone, which is far beyond anything thermal equilibrium offers at any field.',
 rules:[
  ['Nuclear polarization',v=>v>0.9,'Over ninety per cent nuclear polarization from light alone, which is far beyond anything thermal equilibrium offers at any field.'],
  ['Nuclear polarization',v=>v<0.5,'Little polarization is building up. The flips have to beat the depolarization that each optical cycle causes.'],
  ['Flip probability per cycle',(v,p)=>v<0.1,'Few flips per cycle, so the field is away from the anti-crossing or the excited-state lifetime is too short for the mixing to act.'],
  ['Anti-crossing (mT)',(v,p)=>Math.abs(p.B-v)>5,'The field is several millitesla from the anti-crossing, which is where this mechanism lives and nowhere else.']]});

A('odmr-four-point',{page:'odmr',
 try:'shorten the measurement and watch the two uncertainties grow as its square root.',
 ok:'Temperature and field separated by the four-point scheme: one from the sum of the shifts, the other from the difference.',
 start:'The field change is well resolved. Four-point readout is what keeps it separate from the temperature drift that would otherwise look the same.',
 rules:[
  ['Shot-noise \u03c3 of \u0394T (K)',(v,p,m)=>Math.abs(m['Estimated \u0394T (K)'])<2*v,'The temperature change is within twice its own uncertainty, so this measurement does not establish it. More time, or more photons.'],
  ['Shot-noise \u03c3 of \u0394B (\u00b5T)',(v,p,m)=>Math.abs(m['Estimated \u0394B (\u00b5T)'])>10*v,'The field change is well resolved. Four-point readout is what keeps it separate from the temperature drift that would otherwise look the same.'],
  ['Shot-noise \u03c3 of \u0394T (K)',v=>v<0.01,'Millikelvin resolution, which is where this method is used for thermometry inside cells.'],
  ['Shot-noise \u03c3 of \u0394B (\u00b5T)',(v,p)=>p.t<0.1,'A very short measurement. Both uncertainties fall only as the square root of the time, so patience is the cheapest improvement available.']]});

/* Spin Academy: two-dimensional NMR */

A('inadequate-2d',{page:'nmr_2d',
 try:'change a coupling away from the delay value and watch that pair lose intensity.',
 ok:'Two double-quantum rows, each at the sum of a bonded pair: the carbon skeleton read directly.',
 start:'Two double-quantum rows, each at the sum of a bonded pair: the carbon skeleton read directly.',
 rules:[
  ['A+B double-quantum (Hz)',(v,p,m)=>Math.abs(v-m['B+C double-quantum (Hz)'])<3*p.lw,'The two double-quantum frequencies nearly coincide, so the two pairs overlap in the indirect dimension and the skeleton cannot be traced.'],
  ['A+B double-quantum (Hz)',(v,p)=>Math.abs(p.Jab-p.J0)>10,'The delay is set for a coupling this pair does not have, so their cross peaks are weak. Carbon-carbon couplings vary with hybridization, which is why some pairs always come out faint.'],
  ['B+C double-quantum (Hz)',(v,p)=>p.lw>50,'A broad line in an experiment whose signal is one part in ten thousand. Resolution here is not a luxury.'],
  ['A+B double-quantum (Hz)',(v,p)=>Math.abs(p.a-p.b)<2*p.lw,'Two of the carbons are nearly coincident, so their cross peak falls on the double-quantum diagonal where it is hardest to pick out.']]});

A('noesy',{page:'nmr_2d',
 try:'lengthen the mixing time and watch the indirect peak grow through spin diffusion.',
 ok:'A NOESY in the slow-tumbling regime, with the direct peak much stronger than the relayed one.',
 start:'A positive cross-relaxation rate, so cross peaks have the opposite sign to the diagonal: the small-molecule regime.',
 rules:[
  ['A\u2013C cross / diagonal',(v,p,m)=>v>0.3*m['A\u2013B cross / diagonal'],'The long-distance peak is a large fraction of the short-distance one, which at this mixing time means spin diffusion: the magnetization has gone by way of the middle proton.'],
  ['A\u2013B cross / diagonal',v=>v<0.02,'Very weak cross peaks. Either the mixing time is short or the molecule is near the zero crossing, where the laboratory-frame NOE vanishes.'],
  ['Isolated-pair \u03c3(AB) (s\u207b\u00b9)',v=>v>0,'A positive cross-relaxation rate, so cross peaks have the opposite sign to the diagonal: the small-molecule regime.'],
  ['A\u2013B cross / diagonal',(v,p,m)=>p.tm/1000*Math.abs(m['Isolated-pair \u03c3(AB) (s\u207b\u00b9)'])>0.5,'Well past the linear build-up, so distances taken from these volumes will be systematically too short.']]});

A('roesy',{page:'nmr_2d',
 try:'slow the tumbling and watch the rotating-frame peaks keep their sign where NOESY would lose them.',
 ok:'Rotating-frame cross peaks, which stay negative at every tumbling rate.',
 start:'The rotating-frame rate is negative at every correlation time, which is the point of the experiment: a medium-sized molecule gives no NOESY peaks at all but good ROESY ones.',
 rules:[
  ['Isolated-pair \u03c3(AB) (s\u207b\u00b9)',v=>v<0,'The rotating-frame rate is negative at every correlation time, which is the point of the experiment: a medium-sized molecule gives no NOESY peaks at all but good ROESY ones.'],
  ['A\u2013B cross / diagonal',v=>Math.abs(v)<0.01,'Barely any transfer. The spin lock has to be long enough for the cross-relaxation to act, and here it is not.'],
  ['A\u2013C cross / diagonal',(v,p,m)=>v*m['A\u2013B cross / diagonal']<0,'The relayed peak has the opposite sign to the direct one, which is how ROESY distinguishes genuine contacts from relayed transfer. NOESY cannot do that.'],
  ['A\u2013B cross / diagonal',(v,p)=>p.tm>400,'A long spin lock. Sample heating and TOCSY transfer through couplings both grow with it, and the second can be mistaken for a contact.']]});

A('exsy',{page:'nmr_2d',
 try:'shorten the mixing time and watch the recovered rate hold up while the peaks shrink.',
 ok:'Clean exchange cross peaks whose volumes give back the rate they were built from.',
 start:'Clean exchange cross peaks whose volumes give back the rate they were built from.',
 rules:[
  ['Cross/diagonal A',v=>v>0.4,'The exchange has gone most of the way to equilibrium at this mixing time, so the volumes constrain the rate only weakly. Shorter mixing gives a better measurement.'],
  ['Cross/diagonal A',v=>v<0.02,'Almost no exchange during the mixing time, so there is nothing to fit.'],
  ['kex recovered from volumes (s\u207b\u00b9)',(v,p)=>Math.abs(v-p.kex)>0.1*p.kex,'The recovered rate differs from the true one, because relaxation during the mixing time is not being separated from exchange.'],
  ['kex recovered from volumes (s\u207b\u00b9)',(v,p)=>p.tm/1000>p.T1,'The mixing time is longer than T\u2081, so most of the magnetization has relaxed rather than exchanged.']]});

A('hsqc',{page:'nmr_2d',
 try:'turn the decoupling off and watch each peak split into a doublet.',
 ok:'Full transfer: the delays match the coupling, which is all a good HSQC needs.',
 start:'Full transfer: the delays match the coupling, which is all a good HSQC needs.',
 rules:[
  ['Transfer sin\u00b2(\u03c0J/2J\u2080)',v=>v<0.8,'A fifth of the transfer or more is lost because the delays assume the wrong coupling. Across a real molecule the couplings vary, so some peaks always come out weak.'],
  ['Transfer sin\u00b2(\u03c0J/2J\u2080)',(v,p)=>typeof p.dec==='string'&&p.dec.indexOf('Off')>=0,'Without decoupling each correlation is a doublet, which halves the peak height and doubles the crowding. The cost is heating the sample.'],
  ['Transfer sin\u00b2(\u03c0J/2J\u2080)',(v,p)=>p.lw>50,'A broad proton line. HSQC gets its sensitivity from detecting protons, and that advantage shrinks as they broaden.'],
  ['Transfer sin\u00b2(\u03c0J/2J\u2080)',(v,p)=>Math.abs(p.J-p.J0)>40,'The actual coupling is far from the delay setting: aromatic and aliphatic carbons differ by this much, which is why a compromise value is used.']]});

A('hmqc',{page:'nmr_2d',
 try:'raise the proton-proton coupling and watch the indirect dimension broaden.',
 ok:'Good transfer, with the usual HMQC penalty: proton couplings broaden the carbon dimension.',
 start:'Good transfer, with the usual HMQC penalty: proton couplings broaden the carbon dimension.',
 rules:[
  ['Transfer amplitude',(v,p)=>p.Jhh>10,'A large proton-proton coupling. In HMQC it broadens the indirect dimension, because proton coherence is present throughout the evolution time. HSQC does not have that problem.'],
  ['Transfer amplitude',v=>v<0.8,'The transfer is well below its maximum, so the delays do not match the coupling.'],
  ['Transfer amplitude',(v,p)=>p.Jhh<1,'With no passive coupling HMQC and HSQC give much the same result, and HMQC needs fewer pulses.'],
  ['Transfer amplitude',(v,p)=>p.lw1>20,'The indirect dimension is already broad, so the extra width from proton couplings is a smaller part of the problem here.']]});

A('hetcor-solution',{page:'nmr_2d',
 try:'compare the sensitivity with the proton-detected version and see why inverse detection won.',
 ok:'Carbon detection, with the sensitivity penalty that made it obsolete for routine work.',
 start:'Less than a fifth of the sensitivity of proton detection. That factor, which goes as the three-halves power of the gyromagnetic ratio, is why inverse detection replaced this experiment entirely.',
 rules:[
  ['Relative S/N versus \u00b9H detection (\u03b3C/\u03b3H)^{3/2}',v=>v<0.2,'Less than a fifth of the sensitivity of proton detection. That factor, which goes as the three-halves power of the gyromagnetic ratio, is why inverse detection replaced this experiment entirely.'],
  ['Relative S/N versus \u00b9H detection (\u03b3C/\u03b3H)^{3/2}',(v,p)=>p.lwC>3,'A broad carbon line. The one advantage of detecting carbon is its wide shift range, and that is lost as the lines broaden.'],
  ['Relative S/N versus \u00b9H detection (\u03b3C/\u03b3H)^{3/2}',(v,p)=>p.lwH<0.02,'A very narrow proton line in the indirect dimension, which is where carbon detection does have something to offer: the proton dimension can be sampled coarsely.'],
  ['Relative S/N versus \u00b9H detection (\u03b3C/\u03b3H)^{3/2}',(v,p)=>Math.abs(p.J0-140)>40,'The delay is set for a coupling well away from the usual one-bond value.']]});

A('hsqc-tocsy',{page:'nmr_2d',
 try:'lengthen the mixing time and watch magnetization leave the attached proton for its neighbours.',
 ok:'Most of the magnetization has moved on to the neighbour, which is what gives this experiment its reach.',
 start:'Nearly everything has moved to the neighbouring proton, so this slice reports the spin system rather than the directly bound proton.',
 rules:[
  ['Transferred to neighbour',v=>v>0.8,'Nearly everything has moved to the neighbouring proton, so this slice reports the spin system rather than the directly bound proton.'],
  ['Retained',v=>v>0.8,'Little transfer: this is behaving like a plain HSQC. The mixing time has to be comparable with one over the coupling.'],
  ['Transferred to neighbour',(v,p)=>p.J<2,'A very small coupling, so the transfer is slow and relaxation will take the magnetization before the coupling moves it.'],
  ['Retained',(v,p)=>p.tm>200,'A long mixing time. Transfer continues further along the chain, which is informative, and relaxation takes its share throughout.']]});

A('hoesy',{page:'nmr_2d',
 try:'change the nucleus and watch the cross-relaxation rate follow its gyromagnetic ratio.',
 ok:'A heteronuclear NOE strong enough to place the two nuclei relative to each other.',
 start:'The near contact dominates completely, as the inverse sixth power demands. Small distance differences produce very large intensity differences.',
 rules:[
  ['Peak ratio 1:2',v=>v>5,'The near contact dominates completely, as the inverse sixth power demands. Small distance differences produce very large intensity differences.'],
  ['\u03c3 site 1 (s\u207b\u00b9)',v=>Math.abs(v)<0.005,'Very slow cross-relaxation, so the mixing time would have to be impractically long.'],
  ['\u03c3 site 1 (s\u207b\u00b9)',(v,p)=>p.tm>3*p.T1,'The mixing time is several T\u2081, so most of the magnetization has relaxed rather than transferred.'],
  ['Peak ratio 1:2',(v,p)=>typeof p.X==='string'&&p.X.indexOf('\u2077Li')>=0,'Lithium has a small gyromagnetic ratio, so the heteronuclear NOE is correspondingly weak: this experiment is at its best with fluorine.']]});

A('pure-shift',{page:'nmr_2d',
 try:'lengthen the chunk and watch the sidebands close in on the lines.',
 ok:'A pure-shift spectrum: singlets in place of multiplets, bought with most of the signal.',
 start:'Under a tenth of the signal survives, because only a thin slice of the sample is active. That is the price of collapsing every multiplet to a singlet. The chunking sidebands are close to the lines, where they can be mistaken for real peaks. Shorter chunks push them out.',
 rules:[
  ['Sensitivity (active fraction)',v=>v<0.1,'Under a tenth of the signal survives, because only a thin slice of the sample is active. That is the price of collapsing every multiplet to a singlet.'],
  ['Chunking sidebands at \u00b1 (Hz)',(v,p,m)=>v<100,'The chunking sidebands are close to the lines, where they can be mistaken for real peaks. Shorter chunks push them out.'],
  ['Residual modulation cos(\u03c0J\u00b7chunk/2)',v=>v<0.9,'The chunk is long enough that the coupling evolves within it, so the collapse is incomplete and the lines will not be clean singlets.'],
  ['Sensitivity (active fraction)',(v,p)=>p.sel>50,'A thick active slice keeps the signal but defeats the method: protons in the same slice still couple to each other.']]});

A('nus',{page:'nmr_2d',
 try:'cut the sampled fraction and watch the reconstruction need more iterations.',
 ok:'A reasonable sampling fraction with enough iterations to reconstruct the missing points.',
 start:'A reasonable sampling fraction with enough iterations to reconstruct the missing points.',
 rules:[
  ['Points acquired',(v,p,m)=>v<0.2*m['Of full grid'],'Under a fifth of the grid. Reconstruction can work this sparsely, but weak peaks start to disappear and artefacts look like real ones.'],
  ['Points acquired',(v,p,m)=>v>0.8*m['Of full grid'],'Nearly the whole grid, so there is little time to be saved and little need for reconstruction.'],
  ['Points acquired',(v,p)=>p.it<10,'Too few iterations to reconstruct anything: the result is close to the transform of the gapped data, artefacts and all.'],
  ['Points acquired',(v,p)=>p.noise>0.1,'With noise this high the reconstruction will fit some of it. Non-uniform sampling trades time for artefacts, and noise makes that trade worse.']]});

/* Spin Academy: biomolecular NMR */

A('trosy',{page:'nmr_biomolecular',
 try:'raise the field past the optimum and watch the narrow component start to broaden again.',
 ok:'A large difference between the two components, which is what TROSY selects and what makes large proteins tractable.',
 start:'The narrow component is a fraction of the broad one. Dipolar and chemical-shift-anisotropy relaxation cancel for one line and add for the other, and TROSY keeps the one that cancels.',
 rules:[
  ['\u00b9\u2075N TROSY width (Hz)',(v,p,m)=>v<0.2*m['\u00b9\u2075N anti-TROSY width (Hz)'],'The narrow component is a fraction of the broad one. Dipolar and chemical-shift-anisotropy relaxation cancel for one line and add for the other, and TROSY keeps the one that cancels.'],
  ['\u00b9\u2075N optimum field (MHz)',(v,p)=>Math.abs(p.MHz-v)>0.3*v,'You are well away from the field at which the cancellation is best. The optimum is near a gigahertz for nitrogen, which is one reason those magnets were built.'],
  ['\u00b9H TROSY width (Hz)',(v,p)=>p.ext>50,'Other protons are broadening the line more than the relaxation TROSY cancels. Deuteration is the standard remedy, and it is what makes the method work on large systems.'],
  ['\u00b9\u2075N TROSY width (Hz)',(v,p)=>p.tc<10,'A small protein. TROSY has little to offer here: the lines are narrow anyway and the experiment throws away half the signal.']]});

A('ipap-rdc',{page:'nmr_biomolecular',
 try:'turn the bond towards the magic angle and watch the residual coupling pass through zero.',
 ok:'A residual dipolar coupling large enough to measure and small enough not to complicate the spectrum.',
 start:'A residual dipolar coupling large enough to measure and small enough not to complicate the spectrum.',
 rules:[
  ['RDC (Hz)',(v,p)=>Math.abs(v)<p.lw/4,'The coupling is small next to the linewidth, so this bond is close to the orientation where the alignment tensor has no effect. Such bonds carry little information.'],
  ['RDC (Hz)',(v,p)=>Math.abs(v)>0.3*Math.abs(p.Da)*3,'A large coupling, so this bond is near a principal axis of the alignment tensor.'],
  ['Aligned splitting \u00b9J+D (Hz)',(v,p,m)=>Math.abs(v)<Math.abs(m['Isotropic splitting (Hz)'])/2,'The alignment has changed the splitting by more than half, which is far more than the weak alignment this analysis assumes. Dilute the alignment medium.'],
  ['RDC (Hz)',(v,p)=>p.R>0.5,'A strongly rhombic tensor, so both the polar and the azimuthal angle matter and a single coupling constrains the bond much less.']]});

A('hnha',{page:'nmr_biomolecular',
 try:'change the backbone angle and watch the coupling follow the Karplus curve.',
 ok:'A coupling that places the backbone angle, read from the ratio of two peaks in one spectrum.',
 start:'A small coupling, consistent with a helical backbone. The Karplus relation is two-valued, though, so one coupling rarely settles the angle on its own.',
 rules:[
  ['\u00b3J(HN,H\u03b1) (Hz)',v=>v>8,'A large coupling, which points to an extended backbone: beta strands sit at the top of the Karplus curve.'],
  ['\u00b3J(HN,H\u03b1) (Hz)',v=>v<5,'A small coupling, consistent with a helical backbone. The Karplus relation is two-valued, though, so one coupling rarely settles the angle on its own.'],
  ['Cross / diagonal',v=>Math.abs(v)<0.05,'The cross peak is very weak, so the ratio will be dominated by noise. The dephasing delay is what sets this.'],
  ['Cross / diagonal',(v,p)=>p.zeta>25,'A long dephasing delay. The transfer is more complete, and relaxation has taken a larger share of the signal.']]});

A('hdx-nmr',{page:'nmr_biomolecular',
 try:'raise the opening free energy and watch the protection factor climb exponentially.',
 ok:'A protection factor in the hundreds, the usual range for a hydrogen bonded in a folded structure.',
 start:'A protection factor in the hundreds, the usual range for a hydrogen bonded in a folded structure.',
 rules:[
  ['Protection factor',v=>v>1e5,'Very strong protection: this proton exchanges only when the structure opens globally, which is what makes hydrogen exchange a measure of stability rather than of accessibility.'],
  ['Protection factor',v=>v<10,'Barely protected, so this proton is effectively in free solution. Such sites need the fast methods rather than a time course.'],
  ['Half-life (h)',(v,p)=>v>p.tm,'The exchange half-life is longer than your window, so the curve barely starts.'],
  ['Half-life (h)',(v,p)=>v<0.01,'Exchange in well under a minute. A conventional time course cannot catch this: it is the regime CLEANEX was designed for.']]});

A('titration',{page:'nmr_biomolecular',
 try:'raise the protein concentration above the dissociation constant and watch the curve become a straight line with a corner.',
 ok:'A titration that reaches saturation, which is what a reliable dissociation constant needs.',
 start:'A titration that reaches saturation, which is what a reliable dissociation constant needs.',
 rules:[
  ['Final bound fraction',v=>v<0.8,'The titration does not reach saturation, so the endpoint and the dissociation constant trade against each other in the fit.'],
  ['Final bound fraction',(v,p)=>p.P>10*p.Kd,'The protein concentration is well above the dissociation constant, so the binding curve is nearly a straight line to a corner. It gives the stoichiometry clearly and the affinity hardly at all.'],
  ['Combined \u0394\u03b4 at saturation (ppm)',v=>v<0.03,'A very small shift perturbation, which will be hard to distinguish from the scatter of unaffected peaks.'],
  ['Final bound fraction',(v,p)=>p.Kd>1000,'Weak binding. At millimolar dissociation constants the ligand concentrations needed start to change the sample itself.']]});

/* Spin Academy: spin chemistry, field effects */

A('mary',{page:'spin_chemistry',
 try:'raise the recombination rate past the hyperfine frequencies and watch the whole effect vanish.',
 ok:'A clear MARY curve with a low-field feature of its own sign, which is the signature of a radical pair.',
 start:'The low-field effect has the opposite sign to the high-field one. That sign change is what distinguishes a genuine radical-pair mechanism from an ordinary field dependence.',
 rules:[
  ['Low-field extremum (%)',(v,p,m)=>v*m['Effect at largest field (%)']<0,'The low-field effect has the opposite sign to the high-field one. That sign change is what distinguishes a genuine radical-pair mechanism from an ordinary field dependence.'],
  ['Effect at largest field (%)',v=>Math.abs(v)<1,'Barely a per cent of effect. Either the pair reacts before the hyperfine coupling can mix the states, or relaxation has taken the correlation.'],
  ['Weller estimate of B\u00bd (mT)',(v,p)=>p.Bm<3*v,'Your sweep ends close to the half-saturation field, so the curve has not flattened and the amplitude is underestimated.'],
  ['Weller estimate of B\u00bd (mT)',(v,p)=>p.k>10/(0.0176*Math.max(Math.abs(p.a1),0.01)),'The pair reacts much faster than the hyperfine coupling mixes the states, so there is no time for a field effect to develop.']]});

A('time-resolved-mfe',{page:'spin_chemistry',
 try:'give the two radicals a g difference and watch coherent beats appear at that frequency.',
 ok:'Quantum beats on the yield: the singlet-triplet oscillation seen directly in time rather than through a yield.',
 start:'Quantum beats on the yield: the singlet-triplet oscillation seen directly in time rather than through a yield.',
 rules:[
  ['\u0394g beat frequency (MHz)',(v,p)=>v>1&&p.tm>2/v,'The beat period fits inside the window, so the oscillation is directly visible. This is as close as chemistry comes to watching a coherence.'],
  ['\u0394g beat frequency (MHz)',(v,p)=>v>0&&p.tm<1/v,'The window is shorter than one beat period, so the oscillation cannot be seen even though it is there.'],
  ['Relaxed singlet fraction',(v,p)=>p.T2<0.05,'Dephasing is fast enough to damp the beats within the first period. Coherent effects need the pair to stay correlated.'],
  ['Relaxed singlet fraction',(v,p)=>p.th<0.2,'Most pairs are not spin correlated, so they contribute a background rather than beats and dilute everything.']]});

A('transient-absorption-mfe',{page:'spin_chemistry',
 try:'slow the escape and watch the field effect on the radical concentration grow.',
 ok:'A measurable field effect on the transient absorption, which is how most of these pairs are studied.',
 start:'The window ends before the free radicals decay, so what you are measuring is their formation rather than their fate.',
 rules:[
  ['Radical yield change at end (%)',v=>Math.abs(v)<0.5,'Under half a per cent. This is at the limit of what transient absorption can resolve, and it is why these experiments average for hours.'],
  ['Radical yield change at end (%)',v=>Math.abs(v)>10,'A large effect, which usually means the pair lives long enough for the spin states to mix many times before anything reacts.'],
  ['Radical yield change at end (%)',(v,p)=>p.ke>p.kS,'Escape is faster than recombination, so most pairs separate before the spin state can decide anything and the effect is diluted.'],
  ['Radical yield change at end (%)',(v,p)=>p.tm*p.kf<0.5,'The window ends before the free radicals decay, so what you are measuring is their formation rather than their fate.']]});

A('field-switching',{page:'spin_chemistry',
 try:'switch late and watch the yield follow whichever field the pair spent its early life in.',
 ok:'Two fields, two yields: switching between them during the pair lifetime shows when the spin evolution is decided.',
 start:'The two fields give nearly the same yield, so switching between them can show nothing. Choose fields on opposite sides of the MARY curve.',
 rules:[
  ['Yield, first field only',(v,p,m)=>Math.abs(v-m['Yield, second field only'])<0.005,'The two fields give nearly the same yield, so switching between them can show nothing. Choose fields on opposite sides of the MARY curve.'],
  ['Yield, second field only',(v,p,m)=>Math.abs(v-m['Yield, first field only'])>0.05,'A large difference between the two fields, so the switching time will map out when the spin state is settled.'],
  ['Yield, first field only',(v,p)=>p.tm*p.kS>20,'Your latest switch is long after the pair has reacted, so the last part of the curve is flat by construction.'],
  ['Yield, first field only',(v,p)=>p.tm*p.kS<0.5,'Even the latest switch happens early in the pair lifetime, so both branches look alike.']]});

A('delta-g-mechanism',{page:'spin_chemistry',
 try:'raise the field and watch the g difference take over from the hyperfine couplings.',
 ok:'At this field the g-difference mechanism is competing with the hyperfine one, and the effect changes sign.',
 start:'The total effect has the opposite sign to the hyperfine one, because the g difference mixes singlet and triplet faster than the hyperfine couplings do. That reversal at high field is the fingerprint of this mechanism.',
 rules:[
  ['Total effect at largest field (%)',(v,p,m)=>v*m['Hyperfine effect alone (%)']<0,'The total effect has the opposite sign to the hyperfine one, because the g difference mixes singlet and triplet faster than the hyperfine couplings do. That reversal at high field is the fingerprint of this mechanism.'],
  ['Mixing frequency at largest field (MHz)',(v,p)=>v<28*Math.abs(p.a1),'The g-difference mixing is slower than the hyperfine mixing even at the top of the sweep, so this mechanism never gets going. A larger g difference or a higher field is needed.'],
  ['Mixing frequency at largest field (MHz)',(v,p)=>v>1e4,'Mixing in the gigahertz, far faster than the pair lives. The spin states are averaged, and the effect saturates.'],
  ['Total effect at largest field (%)',(v,p)=>Math.abs(p.dg)>100,'A g difference of a tenth or more is far beyond any pair of organic radicals; differences that large belong to a radical and a metal centre.']]});

A('relaxation-mechanism',{page:'spin_chemistry',
 try:'raise the correlation time and watch the relaxation rate fall away with the field.',
 ok:'Relaxation is quenched by the field here, which raises the escape yield: the relaxation mechanism in action.',
 start:'The field has raised the escape yield substantially by suppressing relaxation. This mechanism works in the opposite direction to the hyperfine one and over a much wider field range.',
 rules:[
  ['Escape yield, largest field',(v,p,m)=>v>1.5*m['Escape yield, zero field'],'The field has raised the escape yield substantially by suppressing relaxation. This mechanism works in the opposite direction to the hyperfine one and over a much wider field range.'],
  ['Relaxation rate at 0.1 T (\u00b5s\u207b\u00b9)',(v,p,m)=>v<2*m['at largest field (\u00b5s\u207b\u00b9)'],'The relaxation hardly changes across the sweep, so there is no mechanism here to produce a field effect.'],
  ['Relaxation rate at 0.1 T (\u00b5s\u207b\u00b9)',(v,p)=>v>p.kr,'Relaxation is faster than recombination, so the spin correlation is gone before chemistry can use it.'],
  ['Escape yield, 0.1 T',(v,p)=>p.tc>100,'A long correlation time puts the dispersion step at a low field, so most of the sweep is past it and flat.']]});

A('j-resonance',{page:'spin_chemistry',
 try:'change the exchange coupling and watch the resonance move to twice its value.',
 ok:'A level-crossing resonance at twice the exchange coupling, which is how J is measured in a linked pair.',
 start:'A sharp resonance: the crossing brings a triplet level onto the singlet and opens a channel that is closed everywhere else.',
 rules:[
  ['Extremum at (mT)',(v,p,m)=>Math.abs(v-m['Expected resonance 2|J| (mT)'])>0.2*Math.max(v,1),'The extremum is not at twice the exchange coupling, which means the dipolar term or the spread of J is shifting it. Reading J straight off the field would be wrong here.'],
  ['Yield at extremum',(v,p,m)=>v>3*m['Yield at zero field'],'A sharp resonance: the crossing brings a triplet level onto the singlet and opens a channel that is closed everywhere else.'],
  ['Expected resonance 2|J| (mT)',(v,p)=>p.sJ>0.3*Math.abs(p.J),'The spread of exchange couplings is a large fraction of J itself, so the resonance is broad. In a flexible linker this is the usual situation.'],
  ['Expected resonance 2|J| (mT)',(v,p)=>p.Bm<v,'The sweep ends before the resonance, so the feature is outside the plot.']]});

A('rydmr',{page:'spin_chemistry',
 try:'raise the microwave field and watch the effect grow until the pair reacts before it can turn.',
 ok:'A clear resonance in the reaction yield: magnetic resonance read out by chemistry rather than by absorption.',
 start:'The Rabi frequency beats the recombination rate, so the microwave can act within the pair lifetime. That is the condition for RYDMR to work at all.',
 rules:[
  ['Effect at centre (%)',v=>Math.abs(v)<1,'A weak resonance. The microwave has to turn the spins faster than the pair reacts, which is a demanding condition.'],
  ['Effect at centre (%)',(v,p)=>p.B1*0.0176*1e3>p.kS,'The Rabi frequency beats the recombination rate, so the microwave can act within the pair lifetime. That is the condition for RYDMR to work at all.'],
  ['Resonance field (mT)',(v,p)=>p.f>100,'A high microwave frequency, which separates the two radicals by their g values and turns this into a selective experiment on one of them.'],
  ['Yield without microwaves',(v,p)=>p.ke>10*p.kS,'Nearly every pair escapes, so there is little recombination left for the microwaves to change.']]});

A('pulsed-rydmr',{page:'spin_chemistry',
 try:'set the pulse to turn one electron by 180 degrees and watch the effect peak.',
 ok:'A pulse close to a full inversion of one electron, which is where the yield change is largest.',
 start:'Close to a pi pulse on one electron, which converts singlet into triplet most effectively and gives the largest change in yield.',
 rules:[
  ['Flip angle of one electron (\u00b0)',v=>Math.abs(v-180)<20,'Close to a pi pulse on one electron, which converts singlet into triplet most effectively and gives the largest change in yield.'],
  ['Flip angle of one electron (\u00b0)',v=>v<45,'A small flip angle does little to the spin state. Either the field is weak or the pulse is short.'],
  ['Flip angle of one electron (\u00b0)',v=>v>540,'Several full turns. The pulse is long compared with its own period, and during it the pair is also reacting.'],
  ['Yield without pulse',(v,p)=>p.tp/1000*p.kS>0.5,'The pulse is a large fraction of the pair lifetime, so the spins are reacting while they turn and the simple flip-angle picture breaks down.']]});

A('rf-magnetic-field-effect',{page:'spin_chemistry',
 try:'tune the radiofrequency to the hyperfine transition and watch the yield change sharply.',
 ok:'A resonance at the hyperfine frequency, which is the effect weak radiofrequency fields have on a compass-like pair.',
 start:'A large effect from a weak radiofrequency field. This is the basis of the argument that megahertz fields could disturb a biological compass.',
 rules:[
  ['Hyperfine transition a (MHz)',(v,p)=>p.fm<v,'Your sweep ends below the hyperfine transition, so the main resonance is off the plot.'],
  ['Largest effect (%)',v=>Math.abs(v)>20,'A large effect from a weak radiofrequency field. This is the basis of the argument that megahertz fields could disturb a biological compass.'],
  ['Largest effect (%)',(v,p)=>p.B1<0.01,'A very weak drive. The effect falls with it, and the realistic environmental fields are weaker still by orders of magnitude.'],
  ['Yield without RF',(v,p)=>p.ang<20,'With the radiofrequency field nearly parallel to the static one the driving is inefficient: it is the perpendicular component that turns the spins.']]});

A('compass-anisotropy',{page:'spin_chemistry',
 try:'make the hyperfine tensor axial and watch the anisotropy appear.',
 ok:'A yield that depends on the direction of the field, which is what a radical-pair compass needs.',
 start:'A strongly directional yield, far more than any measured system reaches: real pairs are compromised by the second radical and by relaxation.',
 rules:[
  ['Relative anisotropy (%)',v=>v<2,'Almost no directional information. A compass needs an anisotropic hyperfine coupling and a field small enough not to swamp it.'],
  ['Relative anisotropy (%)',v=>v>30,'A strongly directional yield, far more than any measured system reaches: real pairs are compromised by the second radical and by relaxation.'],
  ['Anisotropy \u0394\u03a6',(v,p)=>p.B>1000,'A field far above the earth\u2019s. The anisotropy disappears at high field, which is one of the strongest arguments that the effect is a radical-pair one.'],
  ['Anisotropy \u0394\u03a6',(v,p)=>p.k>5,'The pair reacts in under a microsecond, which leaves too little time for the small earth-strength field to steer the spin evolution.']]});

A('magnetic-isotope-effect',{page:'spin_chemistry',
 try:'raise the carbon-13 coupling and watch the two yields separate.',
 ok:'A separation factor above one: the magnetic isotope reacts differently because its nucleus mixes the spin states.',
 start:'A substantial enrichment per stage. This is a mass-independent isotope effect: it depends on the nuclear spin, not the nuclear mass.',
 rules:[
  ['Single-stage separation factor S',v=>v>1.2,'A substantial enrichment per stage. This is a mass-independent isotope effect: it depends on the nuclear spin, not the nuclear mass.'],
  ['Single-stage separation factor S',v=>v<1.02,'Little separation. The magnetic isotope effect needs the pair to live long enough for the hyperfine coupling to act.'],
  ['\u00b9\u00b3C fraction at 90% conversion',(v,p)=>v>2*p.x0,'The remaining material is enriched several fold, which is what makes this a practical way to separate isotopes.'],
  ['Recombination yield with \u00b9\u00b3C',(v,p)=>p.B>100,'At high field the hyperfine mixing is restricted to one of the three triplet levels, which reduces the isotope effect rather than enhancing it.']]});

A('viscosity-cage-effect',{page:'spin_chemistry',
 try:'raise the viscosity and watch the cage hold the pair together for longer.',
 ok:'A viscous solvent keeps the pair in contact long enough for the spin state to matter.',
 start:'A viscous solvent keeps the pair in contact long enough for the spin state to matter.',
 rules:[
  ['Field effect on escape (%)',v=>Math.abs(v)<0.5,'Almost no field effect, because the pair separates before the spin states can mix.'],
  ['Cage yield, zero field',v=>v>0.8,'Most pairs recombine in the cage. A field effect needs some escape to compete with: at this extreme there is little room for one.'],
  ['Cage yield, zero field',(v,p)=>p.eta<1,'A very fluid solvent, so the radicals separate almost immediately and the cage effect is small.'],
  ['Field effect on escape (%)',(v,p)=>p.eta>1000,'Extremely viscous. The pair is held together long enough that relaxation, rather than diffusion, decides the outcome.']]});

A('reaction-zeno',{page:'spin_chemistry',
 try:'raise the recombination rate well past its optimum and watch the yield fall again.',
 ok:'Near the optimum rate: fast enough to use the singlet character, slow enough not to freeze the mixing.',
 start:'Near the optimum rate: fast enough to use the singlet character, slow enough not to freeze the mixing.',
 rules:[
  ['Optimum k_S (\u00b5s\u207b\u00b9)',(v,p)=>p.kS>10*v,'Far past the optimum. Measuring the spin state faster than it evolves freezes it: a very fast singlet channel suppresses the recombination it is meant to produce.'],
  ['Optimum k_S (\u00b5s\u207b\u00b9)',(v,p)=>p.kS<0.1*v,'Well below the optimum: the pair escapes before the singlet channel can act on it.'],
  ['Recombination yield at chosen k_S',v=>v<0.05,'Little recombination at all, so neither the mixing nor the reaction is limiting; the pair is simply leaving.'],
  ['Optimum k_S (\u00b5s\u207b\u00b9)',(v,p)=>p.B>100,'At high field only one triplet level mixes with the singlet, so the optimum shifts and the whole curve flattens.']]});

A('radical-scavenging',{page:'spin_chemistry',
 try:'raise the scavenging rate and watch it take the pairs the field effect depends on.',
 ok:'Scavenging is competing with recombination here, which changes the field effect as well as the yield.',
 start:'The scavenger has made the field effect larger, not smaller: by removing escaped radicals it sharpens the competition the field acts on.',
 rules:[
  ['Field effect with scavenger (%)',(v,p,m)=>Math.abs(v)>1.5*Math.abs(m['Field effect without scavenger (%)']),'The scavenger has made the field effect larger, not smaller: by removing escaped radicals it sharpens the competition the field acts on.'],
  ['Scavenged fraction at zero field',v=>v>0.6,'Most radicals are scavenged. Little recombination is left, and with it little of the spin chemistry.'],
  ['Scavenged fraction at zero field',v=>v<0.05,'Almost nothing is being scavenged, so this is effectively the unscavenged experiment.'],
  ['Field effect with scavenger (%)',(v,p)=>p.kx>10*p.kS,'Scavenging is an order of magnitude faster than recombination, so the pair is intercepted before its spin state can decide anything.']]});

/* Spin Academy: nuclear and electron polarization from radical pairs */

A('cidnp-net',{page:'spin_chemistry',
 try:'flip the precursor and watch the Kaptein sign reverse with it.',
 ok:'A net polarization whose sign follows Kaptein\u2019s rule from the precursor, the g difference and the hyperfine sign.',
 start:'Two orders of magnitude over thermal polarization, created by the reaction itself. This is why photo-CIDNP is detectable in a single scan.',
 rules:[
  ['Kaptein sign \u0393_n',v=>typeof v==='string'&&v.indexOf('emission')>=0,'Emission: the product of the four signs in Kaptein\u2019s rule is negative. Reverse any one of them and this line turns into absorption.'],
  ['Enhancement over \u00b9H equilibrium',v=>Math.abs(v)>100,'Two orders of magnitude over thermal polarization, created by the reaction itself. This is why photo-CIDNP is detectable in a single scan.'],
  ['Enhancement over \u00b9H equilibrium',v=>Math.abs(v)<5,'Little enhancement. Net CIDNP needs a g difference: with identical radicals there is nothing to sort the nuclear states by.'],
  ['Nuclear polarization',(v,p)=>Math.abs(p.a)<0.2,'A hyperfine coupling this small sorts the nuclear states very slowly, so little net polarization can build up during the pair lifetime.']]});

A('cidnp-multiplet',{page:'spin_chemistry',
 try:'move both couplings onto the same radical and watch the multiplet sign change.',
 ok:'A multiplet effect with no net polarization: one half of the line absorbs and the other emits.',
 start:'No net polarization at all: this is a pure multiplet effect, which integrates to zero and so is easy to miss in a poorly phased spectrum.',
 rules:[
  ['Kaptein multiplet sign \u0393_m',v=>typeof v==='string'&&v.indexOf('E/A')>=0,'Emission then absorption across the multiplet. The sign is the product of the precursor, the two hyperfine signs, the coupling sign and whether the nuclei are on the same radical.'],
  ['Net polarization of spin 1',(v,p,m)=>Math.abs(v)<0.01*Math.abs(m['Two-spin order \u27e84I\u2081zI\u2082z\u27e9']),'No net polarization at all: this is a pure multiplet effect, which integrates to zero and so is easy to miss in a poorly phased spectrum.'],
  ['Two-spin order \u27e84I\u2081zI\u2082z\u27e9',v=>Math.abs(v)<0.1,'Little two-spin order, so there is hardly any multiplet effect to see.'],
  ['Net polarization of spin 1',(v,p)=>Math.abs(p.dg)>1,'A g difference this large adds a net effect on top of the multiplet one, and the two can be hard to separate in a real spectrum.']]});

A('time-resolved-cidnp',{page:'spin_chemistry',
 try:'raise the radical concentration and watch the second-order termination take over.',
 ok:'A geminate polarization followed by a slower contribution from free encounters.',
 start:'A geminate polarization followed by a slower contribution from free encounters.',
 rules:[
  ['Final / geminate polarization',v=>v>1.5,'Free encounters are adding substantially to the geminate polarization. The two contributions have different signs in some systems, which is how they are told apart.'],
  ['Final / geminate polarization',v=>v<0.5,'Most of the geminate polarization is lost again, which nuclear relaxation in the radical does if the radicals live long enough.'],
  ['Second-order half-life (\u00b5s)',(v,p)=>v>p.T1,'The radicals live longer than the nuclear relaxation time, so the polarization decays in the radical before the products form.'],
  ['Second-order half-life (\u00b5s)',(v,p)=>p.tm<v,'Your window ends before the radicals have half decayed, so the later kinetics are not sampled.']]});

A('cidnp-low-field',{page:'spin_chemistry',
 try:'change the exchange coupling and watch the polarization peak move with twice its value.',
 ok:'A low-field CIDNP maximum near the level crossing, which is where biradicals polarize most strongly.',
 start:'The maximum sits at the level crossing, where a triplet level meets the singlet. Low-field CIDNP measures the exchange coupling this way. A very large polarization, far beyond the high-field value. Low field is where CIDNP is strongest, and also where it is hardest to detect.',
 rules:[
  ['At field (mT)',(v,p,m)=>Math.abs(v-m['Level crossing 2|J| (mT)'])<0.25*m['Level crossing 2|J| (mT)'],'The maximum sits at the level crossing, where a triplet level meets the singlet. Low-field CIDNP measures the exchange coupling this way.'],
  ['Largest polarization',v=>Math.abs(v)>0.5,'A very large polarization, far beyond the high-field value. Low field is where CIDNP is strongest, and also where it is hardest to detect.'],
  ['Level crossing 2|J| (mT)',(v,p)=>p.Bm<v,'The sweep ends before the crossing, so the feature is off the plot.'],
  ['Largest polarization',(v,p)=>Math.abs(p.J)>200,'An exchange coupling of hundreds of millitesla puts the crossing far out, where a laboratory sweep may not reach it and the pair has usually reacted before arriving.']]});

A('stimulated-nuclear-polarization',{page:'spin_chemistry',
 try:'raise the microwave field and watch the nuclear polarization appear only on resonance.',
 ok:'Microwave-induced nuclear polarization, with lines separated by the hyperfine coupling.',
 start:'No polarization at all without the microwaves, which is what makes this a clean resonance experiment: everything you see is driven.',
 rules:[
  ['Polarization without microwaves',v=>Math.abs(v)<1e-6,'No polarization at all without the microwaves, which is what makes this a clean resonance experiment: everything you see is driven.'],
  ['Line separation expected (mT)',(v,p)=>v<2*p.B1,'The microwave field is comparable with the hyperfine splitting, so the lines are power broadened into one.'],
  ['Resonance field (mT)',(v,p)=>p.f<1,'A low microwave frequency, which puts the experiment in the field range where the exchange coupling and the hyperfine terms compete.'],
  ['Line separation expected (mT)',(v,p)=>p.kS>1000,'The pair reacts in a nanosecond, which leaves the microwaves almost no time to act.']]});

A('solid-state-photo-cidnp',{page:'spin_chemistry',
 try:'tune the electron frequency difference onto the nuclear one and watch three-spin mixing switch on.',
 ok:'Three-spin mixing is producing polarization many times the thermal value, with no magnet sweep at all.',
 start:'Three-spin mixing is producing polarization many times the thermal value, with no magnet sweep at all.',
 rules:[
  ['Relative to thermal at 230 K',v=>Math.abs(v)>10,'An order of magnitude over thermal polarization in a solid, built up one photocycle at a time. This is what makes photo-CIDNP magic-angle spinning work.'],
  ['Relative to thermal at 230 K',v=>Math.abs(v)<1,'Below the thermal polarization, so the experiment would gain nothing over simply waiting.'],
  ['Polarization per photocycle',(v,p)=>p.Bp>30,'A large pseudosecular term, which drives the three-spin mixing hard. That term is what couples the nuclear spin to the electron pair; without it there would be no polarization at all.'],
  ['Polarization per photocycle',(v,p)=>p.kT>p.kS,'The triplet channel is now the faster one, which reverses the differential decay contribution. Three-spin mixing and differential decay can add or oppose, and their balance sets the sign.']]});

A('photo-cidnp-protein',{page:'spin_chemistry',
 try:'bury the tryptophan and watch its polarization disappear.',
 ok:'Most dye triplets are quenched by the protein, so the accessible residues will polarize strongly.',
 start:'Most dye triplets are quenched by the protein, so the accessible residues will polarize strongly.',
 rules:[
  ['Dye triplets quenched by protein (%)',v=>v<50,'Less than half the triplets reach the protein, so much of the light is wasted and the polarization is diluted.'],
  ['Dye triplets quenched by protein (%)',(v,p)=>p.w<0.2&&p.y<0.2,'Neither aromatic residue is accessible, so there is almost nothing to polarize: this experiment reports the surface, not the sequence.'],
  ['Dye triplets quenched by protein (%)',(v,p)=>p.c>5,'A high protein concentration quenches efficiently and broadens the lines through aggregation and viscosity.'],
  ['Dye triplets quenched by protein (%)',(v,p)=>p.lw>50,'Broad lines. Photo-CIDNP gives large enhancements, and in a large protein the linewidth is what limits what you can read.']]});

A('cidep-rpm',{page:'spin_chemistry',
 try:'change the sign of the exchange coupling and watch the pattern reverse.',
 ok:'A low-field emission, high-field absorption pattern, which Kaptein\u2019s rule predicts from the precursor and the sign of J.',
 start:'A low-field emission, high-field absorption pattern, which Kaptein’s rule predicts from the precursor and the sign of J.',
 rules:[
  ['Pattern',(v,p,m)=>v!==m['Rule: triplet precursor, J < 0 : E/A'.replace(' : E/A','')],'The pattern differs from the simple rule, because the added net polarization or the g difference is competing with the radical-pair term.'],
  ['Pattern',v=>typeof v==='string'&&v.indexOf('A/E')>=0,'Absorption then emission. Flip the precursor or the sign of the exchange coupling and this reverses: those two signs are what the rule multiplies.'],
  ['Field separation of centres (mT)',(v,p)=>v<2*p.lw,'The two radicals are not resolved from each other, so the two halves of the pattern overlap and partly cancel.'],
  ['Field separation of centres (mT)',(v,p)=>p.f>75,'At high frequency the two radicals separate by their g values, which makes the pattern easier to assign and the spectrometer much harder to build.']]});

A('cidep-triplet-mechanism',{page:'spin_chemistry',
 try:'even out the sublevel populations and watch the polarization vanish.',
 ok:'Polarization carried over from the selectively populated triplet, many times the thermal value.',
 start:'Tens of times the thermal polarization, inherited rather than generated. The triplet mechanism gives a net effect across the whole spectrum, unlike the radical-pair one.',
 rules:[
  ['Sign',v=>typeof v==='string'&&v.indexOf('emission')>=0,'Emission, which here means the upper level is the more populated: the triplet was born with its sublevels unequally filled and the radicals inherit it.'],
  ['Relative to thermal at 298 K',v=>Math.abs(v)>50,'Tens of times the thermal polarization, inherited rather than generated. The triplet mechanism gives a net effect across the whole spectrum, unlike the radical-pair one.'],
  ['Triplet spin\u2013lattice rate (\u00b5s\u207b\u00b9)',(v,p)=>v>p.kq,'The triplet relaxes faster than it reacts, so the sublevel populations are evened out before the radicals are formed and little polarization survives.'],
  ['Polarization, n(lower) \u2212 n(upper)',(v,p)=>p.px>p.pz,'The x sublevel is now the most populated, which reverses the inherited polarization: the sign comes from which sublevel the intersystem crossing fills.']]});

A('cidep-rtpm',{page:'spin_chemistry',
 try:'start from a doublet rather than a quartet and watch the sign reverse.',
 ok:'Net emission from the radical-triplet pair, which is the usual sign when a triplet is quenched by a stable radical.',
 start:'Strong polarization. The radical-triplet mechanism is efficient because the quartet and doublet states are mixed by the exchange interaction at every encounter.',
 rules:[
  ['Net sign',v=>typeof v==='string'&&v.indexOf('absorption')>=0,'Absorption, which points to the doublet precursor: quenching of an excited singlet gives the opposite sign to quenching of a triplet.'],
  ['Relative to thermal at 298 K',v=>Math.abs(v)>50,'Strong polarization. The radical-triplet mechanism is efficient because the quartet and doublet states are mixed by the exchange interaction at every encounter.'],
  ['Polarization, n(lower) \u2212 n(upper)',(v,p)=>Math.abs(p.J0)>3000,'An exchange at contact of several terahertz is far beyond any real encounter pair; the mixing saturates long before this.'],
  ['Relative to thermal at 298 K',(v,p)=>p.tj>1,'A long exchange decay time means the pair stays strongly coupled, which saturates the mixing rather than enhancing it.']]});

A('cidep-kinetics',{page:'spin_chemistry',
 try:'raise the microwave power and watch the decay rate change regime.',
 ok:'Weak microwaves, so the decay reports relaxation and chemistry rather than the drive.',
 start:'Relaxation dominates the decay, so the trace measures T₁ rather than the chemistry.',
 rules:[
  ['Regime',v=>typeof v==='string'&&v.indexOf('nutation')>=0,'The drive is strong enough to nutate the spins and broaden the line, so the decay of this trace mixes T\u2081, T\u2082 and the microwave field. A rate read from it is not a relaxation time.'],
  ['Low-power decay rate 1/T\u2081 + k (\u00b5s\u207b\u00b9)',(v,p)=>1/p.T1>5*p.kc,'Relaxation dominates the decay, so the trace measures T\u2081 rather than the chemistry.'],
  ['Low-power decay rate 1/T\u2081 + k (\u00b5s\u207b\u00b9)',(v,p)=>p.kc>5/p.T1,'Chemical decay dominates, so the polarization is lost with the radicals rather than relaxing away.'],
  ['Low-power decay rate 1/T\u2081 + k (\u00b5s\u207b\u00b9)',(v,p)=>p.tr>0.5/v,'The detector rise time is a sizeable fraction of the decay, so the early part of the trace is instrumental.']]});

A('scrp-trepr',{page:'spin_chemistry',
 try:'raise the exchange coupling and watch the four lines spread into two pairs.',
 ok:'The antiphase pattern of a spin-correlated pair, which integrates to nearly nothing.',
 start:'The spectrum integrates to almost zero, which is the signature of a spin-correlated pair: every absorptive line has an emissive partner.',
 rules:[
  ['Net intensity / absolute',v=>Math.abs(v)<0.01,'The spectrum integrates to almost zero, which is the signature of a spin-correlated pair: every absorptive line has an emissive partner.'],
  ['Polarization pattern, low to high field',v=>typeof v==='string'&&v.indexOf('E/A')>=0,'Emission then absorption, which with a singlet precursor points to the sign of the exchange and dipolar couplings taken together.'],
  ['g-shift between radicals (mT)',(v,p)=>v<2*p.lw,'The two radicals are not resolved, so the antiphase pattern partly cancels and the apparent intensity is small.'],
  ['Net intensity / absolute',(v,p)=>Math.abs(p.D)>50,'A large dipolar splitting spreads the antiphase lines well apart. As it shrinks they coincide in pairs and cancel: the splitting is what makes a spin-correlated pair visible at all.']]});

A('oop-eseem',{page:'spin_chemistry',
 try:'move the two radicals apart and watch the modulation frequency fall as the inverse cube.',
 ok:'A clean out-of-phase modulation at the dipolar frequency, which gives the distance without a pump pulse.',
 start:'A clean out-of-phase modulation at the dipolar frequency, which gives the distance without a pump pulse.',
 rules:[
  ['Best first pulse',(v,p)=>Math.abs(p.th-45)>15,'The first pulse is away from 45 degrees, which is where the out-of-phase echo is largest for a spin-correlated pair.'],
  ['Dipolar frequency \u03bd_\u22a5 (MHz)',(v,p)=>p.tm<2/v,'Your window holds less than two periods of the modulation, so the frequency and hence the distance is poorly defined.'],
  ['Dipolar frequency \u03bd_\u22a5 (MHz)',(v,p)=>p.sr>0.2,'A broad distance distribution damps the modulation after the first period, leaving a mean distance and little else.'],
  ['Dipolar frequency \u03bd_\u22a5 (MHz)',(v,p)=>Math.abs(p.J)>0.3*v,'The exchange coupling is a sizeable fraction of the dipolar one, so the frequency no longer gives the distance directly: the two have to be separated.']]});

A('ciss-trepr',{page:'spin_chemistry',
 try:'raise the CISS angle towards 90 degrees and watch the initial state leave the singlet.',
 ok:'A partly spin-polarized initial state, which is what chirality-induced spin selectivity is claimed to produce.',
 start:'A partly spin-polarized initial state, which is what chirality-induced spin selectivity is claimed to produce.',
 rules:[
  ['Singlet fraction of initial state',v=>v<0.6,'The initial state is far from a singlet, which is the whole claim of CISS: the chirality of the bridge sorts the electron spins as they transfer.'],
  ['Singlet fraction of initial state',v=>v>0.95,'Essentially a singlet initial state, so this is an ordinary spin-correlated pair and nothing here distinguishes a chiral bridge.'],
  ['Initial \u27e82S_z\u27e9 of the two electrons',(v,p)=>typeof p.hand==='string'&&p.hand.indexOf('Racemic')>=0,'A racemic mixture averages the two handednesses, which cancels the polarization that a single enantiomer would show. That comparison is the control the claim rests on.'],
  ['Singlet fraction of initial state',(v,p)=>Math.abs(p.th-90)>60,'With the chiral axis nearly along the field the pattern changes character, so the orientation has to be controlled before any CISS signature can be claimed.']]});

A('triplet-sublevel-mfe',{page:'spin_chemistry',
 try:'make the three sublevel decay rates equal and watch the field effect disappear.',
 ok:'A d-type effect: the field mixes sublevels that decay at different rates, and the radical yield follows.',
 start:'A large effect. The d-type mechanism works because the three triplet sublevels react at different rates, and the field changes which of them the molecule occupies.',
 rules:[
  ['Effect at largest field (%)',v=>Math.abs(v)>20,'A large effect. The d-type mechanism works because the three triplet sublevels react at different rates, and the field changes which of them the molecule occupies.'],
  ['Effect at largest field (%)',(v,p)=>Math.abs(p.kz-p.kx)<0.05*Math.max(p.kx,1),'The sublevels now decay at nearly the same rate, so the field has nothing to change: this mechanism needs the anisotropy of the decay, not of the energy.'],
  ['Radical yield at zero field',(v,p)=>p.kd>100,'The radicals form faster than the sublevels decay, so the branching is decided before the field can matter.'],
  ['Effect at largest field (%)',(v,p)=>Math.abs(p.D)>500,'A zero-field splitting of hundreds of gigahertz, which is the heavy-atom regime: the field has to compete with it, and at these values it barely can.']]});

/* Spin Academy: spin chemistry in materials and at interfaces */

A('spin-catalysis',{page:'spin_chemistry',
 try:'make the two exchange couplings equal and watch the catalysis switch off.',
 ok:'A third spin is changing the yield without being consumed, which is what spin catalysis means.',
 start:'The catalyst is substantially changing the yield. It takes no part in the chemistry: it only lets the pair change its spin state faster. With equal couplings to both radicals the catalyst does nothing. The mechanism needs the difference between them, which is why geometry matters so much here.',
 rules:[
  ['Recombination yield with catalyst',(v,p,m)=>v>1.3*m['Without catalyst'],'The catalyst is substantially changing the yield. It takes no part in the chemistry: it only lets the pair change its spin state faster.'],
  ['With equal couplings',(v,p,m)=>v<0.2*m['Recombination yield with catalyst'],'With equal couplings to both radicals the catalyst does nothing. The mechanism needs the difference between them, which is why geometry matters so much here.'],
  ['Recombination yield with catalyst',(v,p,m)=>Math.abs(v-m['Without catalyst'])<0.02,'The catalyst is making almost no difference at this geometry and field.'],
  ['Without catalyst',(v,p)=>p.B>1000,'At high field the catalyst can still mix the spin states, which is one way to tell spin catalysis from an ordinary hyperfine effect.']]});

A('overhauser-dnp',{page:'spin_chemistry',
 try:'switch the coupling from dipolar to scalar and watch the enhancement change sign.',
 ok:'A large negative enhancement, which is the dipolar Overhauser effect on protons.',
 start:'A large negative enhancement, which is the dipolar Overhauser effect on protons.',
 rules:[
  ['Enhancement \u03b5 = I/I\u2080',v=>v>5,'A positive enhancement, which points to a scalar coupling: the Overhauser effect changes sign between the scalar and dipolar mechanisms.'],
  ['Coupling factor \u03be',v=>Math.abs(v)<0.05,'A small coupling factor. At this field the spectral density at the electron frequency has nearly vanished, which is why Overhauser DNP is a low-field method.'],
  ['Saturation factor s',v=>v<0.5,'The electrons are not well saturated, and the enhancement is proportional to this factor directly.'],
  ['Enhancement \u03b5 = I/I\u2080',(v,p)=>p.B0>3,'Above a few tesla the translational dipolar mechanism is largely gone. This is the main reason Overhauser DNP is done at low field or in liquids with fast motion.']]});

A('alc-musr',{page:'spin_chemistry',
 try:'switch the resonance and watch it move to the field where a different pair of levels crosses.',
 ok:'A level-crossing resonance at the predicted field, which is how a muoniated radical is characterised.',
 start:'A narrow window around a field of this size: easy to miss the resonance entirely if the coupling is not already known.',
 rules:[
  ['Minimum found at (mT)',(v,p,m)=>Math.abs(v-m['Predicted resonance (mT)'])>0.02*v,'The dip is not where the simple formula puts it, which means the anisotropy is shifting it. In an oriented sample that shift is the measurement.'],
  ['Depth of dip',v=>v<0.05,'A shallow resonance. The proton flip-flop line is weak unless the two couplings are comparable.'],
  ['Depth of dip',(v,p)=>Math.abs(p.Dm)>100,'A large anisotropy broadens the resonance in a powder, which is how muon spin rotation measures molecular orientation and dynamics.'],
  ['Predicted resonance (mT)',(v,p)=>p.w<0.05*v,'A narrow window around a field of this size: easy to miss the resonance entirely if the coupling is not already known.']]});

A('triplet-triplet-annihilation',{page:'spin_chemistry',
 try:'raise the field and watch the effect change sign as the singlet character is redistributed.',
 ok:'The classic two-signed field effect: an increase at low field and a decrease at high field.',
 start:'The effect changes sign across the sweep. At low field the number of pair states with singlet character rises, and at high field it falls: that shape is the Merrifield signature. Close to one in twelve, which is what you expect when only the singlet channel reacts and the nine pair states are equally weighted.',
 rules:[
  ['Effect at largest field (%)',(v,p,m)=>v*m['Largest increase (%)']<0,'The effect changes sign across the sweep. At low field the number of pair states with singlet character rises, and at high field it falls: that shape is the Merrifield signature.'],
  ['Annihilation probability at zero field',(v,p,m)=>Math.abs(v-1/12)<0.01,'Close to one in twelve, which is what you expect when only the singlet channel reacts and the nine pair states are equally weighted.'],
  ['Effect at largest field (%)',(v,p)=>p.r>100,'Annihilation is much faster than separation, so every encounter with singlet character reacts and the field effect saturates.'],
  ['Largest increase (%)',(v,p)=>typeof p.avg==='string'&&p.avg.indexOf('Single')>=0,'A single orientation shows much sharper features than a powder, including resonances where two pair levels cross. Most real films average them away.']]});

A('singlet-fission',{page:'spin_chemistry',
 try:'raise the fission rate and watch the field effect on the prompt fluorescence shrink.',
 ok:'A field effect on fission, which is the standard evidence that the triplet pair is a spin-correlated intermediate.',
 start:'A large effect on the prompt fluorescence. Fission competes with emission, so anything that slows the spin mixing shows up as light. Fission is nearly quantitative at zero field, which is what makes these materials interesting: two triplets from one photon.',
 rules:[
  ['Change of prompt fluorescence at largest field (%)',v=>Math.abs(v)>10,'A large effect on the prompt fluorescence. Fission competes with emission, so anything that slows the spin mixing shows up as light.'],
  ['Triplet-pair yield at zero field',v=>v>0.95,'Fission is nearly quantitative at zero field, which is what makes these materials interesting: two triplets from one photon.'],
  ['Triplet-pair yield at zero field',(v,p)=>p.kf<0.1*p.kr,'Fission is slower than the other decay channels, so most of the excitation never reaches the triplet pair at all.'],
  ['Change of prompt fluorescence at largest field (%)',(v,p)=>Math.abs(p.D)>50000,'A zero-field splitting this large needs a field of tesla to compete with, so the usual laboratory sweep sees only the beginning of the effect.']]});

A('triplet-doublet-quenching',{page:'spin_chemistry',
 try:'raise the field and watch the quenching fall towards the spin-statistical limit.',
 ok:'Quenching above the spin-statistical limit at zero field, falling as the field separates the quartet states.',
 start:'Quenching well above the spin-statistical limit, because mixing between the doublet and quartet manifolds opens channels that simple counting leaves closed. A large field effect, which is the clearest evidence that the encounter pair has a spin state worth tracking.',
 rules:[
  ['Quenching probability per encounter, zero field',(v,p,m)=>v>1.5*m['Spin-statistical limit'],'Quenching well above the spin-statistical limit, because mixing between the doublet and quartet manifolds opens channels that simple counting leaves closed.'],
  ['Largest-field change (%)',v=>Math.abs(v)>20,'A large field effect, which is the clearest evidence that the encounter pair has a spin state worth tracking.'],
  ['Quenching probability per encounter, zero field',(v,p,m)=>Math.abs(v-m['Spin-statistical limit'])<0.05,'Right at the spin-statistical limit: one encounter in three is a doublet, and the spin states are not mixing on the encounter timescale.'],
  ['Largest-field change (%)',(v,p)=>p.r<0.1,'Separation is much faster than quenching, so most encounters end without reaction and the field has little to change.']]});

A('organic-magnetoresistance',{page:'spin_chemistry',
 try:'give the two components opposite signs and watch the line shape develop a shoulder.',
 ok:'Two components with opposite signs: a narrow hyperfine-scale feature and a broader high-field one.',
 start:'The two standard line shapes differ by more than a factor of two in width, which is why fitting one to the other misassigns the hyperfine scale.',
 rules:[
  ['Half-width, non-Lorentzian (mT)',(v,p,m)=>v>2*m['Half-width, Lorentzian (mT)'],'The two standard line shapes differ by more than a factor of two in width, which is why fitting one to the other misassigns the hyperfine scale.'],
  ['Half-width, Lorentzian (mT)',(v,p)=>v<1,'A width of under a millitesla, which is the hyperfine scale of an organic radical: this is the main argument that magnetoresistance in these devices is a spin-pair effect.'],
  ['Half-width, Lorentzian (mT)',(v,p)=>Math.abs(p.C)>Math.abs(p.A),'The high-field component is larger than the hyperfine one, so the curve is dominated by whatever mechanism produces it rather than by the nuclear spins.'],
  ['Half-width, non-Lorentzian (mT)',(v,p)=>Math.abs(p.dg)>5,'A large g-difference term adds a component that grows with the square root of the field, which is distinguishable only over a wide sweep.']]});

A('od-esr',{page:'spin_chemistry',
 try:'shorten the pair lifetime and watch the lines broaden past the hyperfine structure.',
 ok:'Resolved hyperfine structure read out optically, with the lifetime broadening still modest.',
 start:'Power broadening has doubled the width, which costs the resolution the pair lifetime was still allowing.',
 rules:[
  ['Lifetime-limited half-width (mT)',(v,p)=>v>Math.abs(p.a1)/2,'The lifetime broadening is comparable with the hyperfine coupling, so the structure is washed out. Optically detected ESR always works against the pair lifetime.'],
  ['Half-width with power broadening (mT)',(v,p,m)=>v>2*m['Lifetime-limited half-width (mT)'],'Power broadening has doubled the width, which costs the resolution the pair lifetime was still allowing.'],
  ['Saturation factor',v=>v>0.9,'Close to full saturation. Beyond this point more power only broadens the lines.'],
  ['Saturation factor',v=>v<0.2,'Far from saturation, so the signal is weak. The optimum is a compromise against the broadening.']]});

/* Spin Academy: the single-experiment laboratories */

A('cw_epr',{page:'cw_epr',
 try:'pick a different species and watch the whole pattern change shape, not just its width.',
 ok:'A powder pattern whose edges are the principal g values, with the hyperfine resolved along the parallel direction.',
 start:'The pattern occupies a small part of a wide sweep. Narrowing it would show the structure rather than a spike.',
 rules:[
  ['Width of the pattern (mT)',(v,p)=>v>p.span,'The pattern is wider than your sweep, so you are seeing part of it. Widen the sweep before drawing any conclusion about the shape.'],
  ['Width of the pattern (mT)',(v,p)=>v<0.1*p.span,'The pattern occupies a small part of a wide sweep. Narrowing it would show the structure rather than a spike.'],
  ['A \u2225 in field units (mT)',(v,p)=>v<p.w,'The parallel hyperfine is smaller than the linewidth, so the splitting is unresolved and only the g anisotropy survives.'],
  ['Nominal resonance (mT)',(v,p)=>p.D!==0&&p.strain>500,'A large D strain smears the outer transitions while leaving the central one sharp, which is the usual appearance of a high-spin centre in a glass.']]});

A('magnetic_isotopes',{page:'magnetic_isotopes',
 try:'step through the elements and watch how few of them offer a receptive spin.',
 ok:'A workable nucleus: this element has a magnetic isotope with usable receptivity.',
 start:'Comparable with protons, which is rare: most of the periodic table is far less generous. This nucleus resonates close to the proton frequency, which makes it awkward to observe: the proton signal is always nearby and always stronger.',
 rules:[
  ['Its receptivity vs \u00b9H',v=>v<1e-3,'Under a thousandth of the proton receptivity. Experiments on this nucleus need either enrichment, polarization transfer or a great deal of patience.'],
  ['Its receptivity vs \u00b9H',v=>v>0.5,'Comparable with protons, which is rare: most of the periodic table is far less generous.'],
  ['Magnetic isotopes listed',v=>v===1,'Only one magnetic isotope for this element, so there is no isotopic choice to make: either you have it or you do not.'],
  ['Its frequency (MHz)',(v,p,m)=>Math.abs(v-m['\u00b9H frequency here (MHz)'])<0.05*v,'This nucleus resonates close to the proton frequency, which makes it awkward to observe: the proton signal is always nearby and always stronger.']]});

A('pulse_sequences',{page:'pulse_sequences',
 try:'switch to the echo and watch the offset refocus while the coupling does not.',
 ok:'A sequence whose signal is mostly in-phase, which is what a detector can see.',
 start:'The state is well mixed, so relaxation has taken most of the coherence during the sequence.',
 rules:[
  ['A antiphase \u27e8\u03c3xA \u03c3zB\u27e9',(v,p,m)=>Math.abs(v)>Math.abs(m['A in-phase \u27e8\u03c3xA\u27e9']),'Most of the coherence is antiphase, which gives no net signal unless it is refocused or the partner is decoupled. This is where INEPT and its relatives earn their place.'],
  ['Purity',v=>v<0.3,'The state is well mixed, so relaxation has taken most of the coherence during the sequence.'],
  ['Signal at the start of acquisition',v=>Math.abs(v)<0.05,'Little signal left to acquire. Either the delays are long next to T\u2082 or the coherence has been left in an unobservable form.'],
  ['Free evolution (\u00b5s)',(v,p)=>p.tau>p.t2,'The delay is longer than T\u2082, so whatever the sequence is meant to do, relaxation will have the last word.']]});

A('quantum_gates',{page:'quantum_gates',
 try:'turn the second spin off and watch the entanglement have nowhere to go.',
 ok:'A maximally entangled pair: the concurrence is one and neither spin has a state of its own.',
 start:'Maximal entanglement. Neither spin has a state of its own any more; only the pair does.',
 rules:[
  ['Concurrence (pure state)',v=>v>0.95,'Maximal entanglement. Neither spin has a state of its own any more; only the pair does.'],
  ['Concurrence (pure state)',v=>v<0.05,'A product state: whatever the circuit did, the two spins are still independent.'],
  ['Purity',v=>v<0.95,'The state is no longer pure, so the concurrence quoted for a pure state is only an upper bound on what is really there.'],
  ['Largest probability',v=>v>0.9,'Almost all the population is in one basis state, which is a classical-looking result however the circuit got there.']]});

A('thermal_polarization',{page:'thermal_polarization',
 try:'cool the sample towards a kelvin and watch the polarization climb by orders of magnitude.',
 ok:'Polarization in the tens of parts per million, which is the ordinary state of affairs in NMR.',
 start:'A negative polarization, so this species has a negative gyromagnetic ratio and its magnetization points against the field. Hundreds of times the proton frequency, which marks the electron: the same field, a very different experiment.',
 rules:[
  ['Magnitude (ppm)',v=>v>1e5,'Above ten per cent polarization, which needs either electrons or a very cold, very high-field experiment. This is the regime dynamic nuclear polarization aims at.'],
  ['Magnitude (ppm)',v=>v<10,'Under ten parts per million. A signal this weak is the reason hyperpolarization methods exist at all.'],
  ['Signed polarization',v=>v<0,'A negative polarization, so this species has a negative gyromagnetic ratio and its magnetization points against the field.'],
  ['Frequency relative to \u00b9H',v=>v>100,'Hundreds of times the proton frequency, which marks the electron: the same field, a very different experiment.']]});

A('three_channel',{page:'three_channel',
 try:'turn the partner channel off and watch the dipolar modulation disappear with it.',
 ok:'A working three-channel experiment: the modulation depth is what the pump channel is buying you.',
 start:'A single phase-cycle step, so unwanted pathways are not being cancelled. In a real spectrometer that is where the artefacts come from.',
 rules:[
  ['Modulation depth',v=>v<0.02,'Almost no modulation. Either the pump is off resonance or the coupling it is meant to reveal is too small for this window.'],
  ['Signal at the final delay',(v,p,m)=>v<0.1*m['Signal at the start'],'Nine tenths of the signal has decayed by the end of the scan, so the last part of the trace is noise.'],
  ['Offsets sampled',(v,p)=>p.spread>2,'A wide offset spread needs many samples to average properly, and the result is only as smooth as that average.'],
  ['Phase-cycle steps',v=>v===1,'A single phase-cycle step, so unwanted pathways are not being cancelled. In a real spectrometer that is where the artefacts come from.']]});

A('triplet_zfs',{page:'triplet_zfs',
 try:'turn the field and watch the two transitions move apart and back together.',
 ok:'Three zero-field transitions set by D and E, which the field then splits by orientation.',
 start:'Three zero-field transitions set by D and E, which the field then splits by orientation.',
 rules:[
  ['Zero-field 2\u21923 (MHz)',(v,p)=>v<50,'The two upper levels are nearly degenerate, which means E is small and the molecule is close to axial.'],
  ['D in field units (mT)',(v,p)=>v>1000*p.range,'The zero-field splitting is far wider than your sweep, so at these fields the transitions have barely begun to move.'],
  ['Zero-field 1\u21923 (MHz)',(v,p,m)=>Math.abs(v-m['Zero-field 1\u21922 (MHz)'])<20,'Two of the zero-field transitions nearly coincide, so a zero-field experiment would show two lines rather than three.'],
  ['Marker 1\u21922 (MHz)',(v,p)=>p.theta>80,'With the field nearly perpendicular to the axis the transitions are at their closest, which is the orientation that dominates a powder spectrum.']]});

/* Spin Academy: quantum sensing */

A('pulsed-odmr',{page:'qis_sensing',
 try:'raise the drive and watch the hyperfine lines merge into one broad dip.',
 ok:'Three resolved hyperfine lines, which is what pulsed readout buys over the power-broadened continuous version.',
 start:'Three resolved hyperfine lines, which is what pulsed readout buys over the power-broadened continuous version.',
 rules:[
  ['Hyperfine splitting (MHz)',(v,p)=>p.w1>v/2,'The drive is comparable with the hyperfine splitting, so it covers all the lines at once and the structure is lost.'],
  ['Hyperfine splitting (MHz)',(v,p)=>p.s>v/2,'The inhomogeneous width is already half the splitting, so no amount of care with the pulse will resolve the lines.'],
  ['\u03c0 pulse (\u00b5s)',v=>v>5,'A long pi pulse. It is selective, which is good for resolving the lines, and it is also long enough for the coherence to decay during it.'],
  ['Lines at (MHz)',(v,p)=>typeof p.n==='string'&&p.n.indexOf('\u00b9\u2075')>=0,'The nitrogen-15 centre has two hyperfine lines rather than three, which puts more of the population into each and so gives more contrast per line.']]});

A('vector-magnetometry',{page:'qis_sensing',
 try:'put the field along one axis and watch the four families of centres stop disagreeing.',
 ok:'A field reconstructed in three dimensions from the four orientations a diamond lattice provides.',
 start:'A field reconstructed in three dimensions from the four orientations a diamond lattice provides.',
 rules:[
  ['|B| (mT)',(v,p)=>v>20,'A large field. Beyond about ten millitesla the transverse components mix the spin states and the simple projection analysis starts to fail.'],
  ['|B| (mT)',(v,p)=>v*28<2*p.lw,'The splitting is smaller than the linewidth, so the four families are not resolved and the direction cannot be recovered.'],
  ['|B| (mT)',(v,p)=>p.c<0.5,'Half a per cent of contrast per line. Vector reconstruction needs eight line positions, so this is eight weak measurements rather than one.'],
  ['|B| (mT)',(v,p)=>Math.abs(p.Bz)>5*Math.sqrt(p.Bx*p.Bx+p.By*p.By),'The field is almost entirely along one axis, so the four orientations see very different projections and one of them is nearly blind to it.']]});

A('dc-magnetometry',{page:'qis_sensing',
 try:'lengthen the coherence time and watch the best interrogation time follow it.',
 ok:'A Ramsey measurement near its optimum interrogation time, which is a fraction of T\u2082 star.',
 start:'A Ramsey measurement near its optimum interrogation time, which is a fraction of T₂ star.',
 rules:[
  ['Best \u03c4 (\u00b5s)',(v,p)=>v>0.9*p.T2,'The best interrogation time is nearly the whole coherence time, which happens when the overhead per shot dominates: fewer, longer measurements then win.'],
  ['Sensitivity at best \u03c4 (nT/\u221aHz)',v=>v<10,'Better than ten nanotesla per root hertz, which needs a long coherence time and a bright readout together.'],
  ['Phase at best \u03c4 (rad)',v=>Math.abs(v)>1,'The accumulated phase is approaching a radian, so the measurement is no longer in the linear regime and the simple sensitivity formula overstates it.'],
  ['Unambiguous range \u00b1 (\u00b5T)',(v,p)=>Math.abs(p.B)/1000>v,'The field is outside the unambiguous range, so the phase has wrapped and the estimate is aliased. This is what adaptive schemes are for.']]});

A('ac-magnetometry',{page:'qis_sensing',
 try:'tune the echo to half the signal period and watch the accumulated phase peak.',
 ok:'The echo is matched to the signal, so every half cycle adds phase instead of cancelling it.',
 start:'The echo is matched to the signal, so every half cycle adds phase instead of cancelling it.',
 rules:[
  ['Matched time 2\u03c4 = 1/f (\u00b5s)',(v,p)=>p.tm<v,'Your window ends before the matched time, so the sensitivity peak is off the plot.'],
  ['Matched time 2\u03c4 = 1/f (\u00b5s)',(v,p)=>v>p.T2,'The signal is too slow for this coherence time: one period does not fit inside T\u2082, and an echo cannot help with a field that barely changes.'],
  ['Peak phase at match, 4\u03b3B/f (rad)',v=>Math.abs(v)>1.5,'A large phase, so the response has left the linear regime and the measurement is ambiguous beyond this amplitude.'],
  ['Peak phase at match, 4\u03b3B/f (rad)',(v,p)=>Math.abs(p.ph-180)<30||Math.abs(p.ph-0)<30,'The signal is in the wrong phase for an echo: a field that is symmetric about the pi pulse cancels rather than accumulating. The phase has to be locked to the sequence.']]});

A('dd-nmr-sensing',{page:'qis_sensing',
 try:'bring the centre closer to the surface and watch the nuclear field grow steeply.',
 ok:'A detectable nuclear field with a filter narrow enough to pick out the Larmor frequency.',
 start:'A detectable nuclear field with a filter narrow enough to pick out the Larmor frequency.',
 rules:[
  ['B_rms at the NV (nT)',v=>v<20,'A weak nuclear field. The signal falls steeply with depth, so a few nanometres make the difference between a measurement and nothing.'],
  ['Filter width \u2248 1/(N\u03c4) (kHz)',(v,p,m)=>v>0.1*m['Larmor frequency (MHz)']*1000,'The filter is broad compared with the Larmor frequency, so different nuclei cannot be told apart. More pulses narrow it.'],
  ['Resonant spacing \u03c4 (\u00b5s)',(v,p)=>v*p.N>p.T2,'The sequence is longer than the coherence under decoupling, so the later pulses contribute nothing.'],
  ['B_rms at the NV (nT)',(v,p)=>p.d<4,'A very shallow centre. The signal is large and so is the surface noise: shallow centres have much shorter coherence times.']]});

A('correlation-spectroscopy',{page:'qis_sensing',
 try:'raise the signal frequency past the sampling limit and watch it alias to a false value.',
 ok:'A correlation measurement whose resolution is set by the nuclear coherence rather than by the sensor.',
 start:'Your delay range is shorter than the inverse linewidth, so the resolution is set by the window rather than by the sample.',
 rules:[
  ['Apparent frequency (MHz)',(v,p,m)=>Math.abs(v-p.f)>0.01*p.f,'The apparent frequency is not the real one: the signal is above the sampling limit and has aliased. The blocks sample it stroboscopically, with all that implies.'],
  ['Sampling limit (MHz)',(v,p)=>p.f>v,'The signal is beyond what this block spacing can sample unambiguously.'],
  ['Linewidth (kHz)',(v,p)=>p.tm<1/(v*1e-3)*0.5,'Your delay range is shorter than the inverse linewidth, so the resolution is set by the window rather than by the sample.'],
  ['Linewidth (kHz)',(v,p)=>p.Tn>p.T1,'The nuclear coherence outlasts the sensor, which is the point of correlation spectroscopy: the resolution escapes the sensor\u2019s own coherence time.']]});

A('qdyne',{page:'qis_sensing',
 try:'lengthen the total measurement and watch the resolution improve as its reciprocal.',
 ok:'A heterodyne measurement whose resolution is set by the clock, not by the sensor coherence.',
 start:'A heterodyne measurement whose resolution is set by the clock, not by the sensor coherence.',
 rules:[
  ['Strongest peak (Hz)',(v,p,m)=>Math.abs(v-p.df)>2*m['Resolution 1/T (Hz)'],'The peak is more than a couple of bins from the true offset, so this run has not resolved it: either the signal is too weak or the record too short.'],
  ['Resolution 1/T (Hz)',v=>v<1,'Sub-hertz resolution, which no coherence time allows directly. The sensor is used as a stroboscope against a stable clock, and the clock sets the resolution.'],
  ['Nyquist limit (Hz)',(v,p)=>Math.abs(p.df)>v,'The offset is beyond the Nyquist limit of this repetition rate, so it will appear somewhere else entirely.'],
  ['Total time (s)',(v,p)=>p.C<0.05,'A weak readout. The peak has to compete with the noise of many weak measurements, and the total time is what buys that.']]});

A('nv-deer',{page:'qis_sensing',
 try:'raise the surface spin density and watch both the contrast and the dephasing grow.',
 ok:'A measurable contrast from surface spins, which is how a nitrogen-vacancy centre counts what sits on the diamond.',
 start:'A measurable contrast from surface spins, which is how a nitrogen-vacancy centre counts what sits on the diamond.',
 rules:[
  ['Contrast on resonance',v=>v<0.05,'Little contrast. Either there are few spins within reach or the pi pulse is not inverting them.'],
  ['B_rms from surface spins (\u00b5T)',v=>v>5,'A large field from the surface layer. It gives good contrast and it is also what limits the coherence of shallow centres.'],
  ['Contrast on resonance',(v,p)=>p.tau*2>p.T2,'The sequence is comparable with T\u2082, so the echo has decayed and the contrast measured here mixes the target with the decay.'],
  ['Target resonance (MHz)',(v,p)=>p.w1<1,'A weak drive on the target. A surface spin has a broad line, so inverting it needs a strong, short pulse.']]});

A('t1-relaxometry',{page:'qis_sensing',
 try:'change the ion correlation time and watch the added rate peak when it matches the Larmor period.',
 ok:'The ions are shortening T\u2081 measurably, which is how relaxometry counts them without resolving them.',
 start:'The ions dominate the relaxation, so the measurement is sensitive but the calibration against the intrinsic rate is now the uncertainty.',
 rules:[
  ['Observed T\u2081 (ms)',(v,p)=>v<0.2*p.T0,'The ions dominate the relaxation, so the measurement is sensitive but the calibration against the intrinsic rate is now the uncertainty.'],
  ['Added rate (ms\u207b\u00b9)',(v,p)=>v<0.1/p.T0,'The added rate is small next to the intrinsic one, so this is a difference of two similar numbers.'],
  ['Added rate (ms\u207b\u00b9)',(v,p)=>p.tc>100,'A long correlation time puts the noise spectrum well below the Larmor frequency, so the ions relax the sensor far less efficiently than their number suggests.'],
  ['Observed T\u2081 (ms)',(v,p)=>p.tm<v,'Your longest delay is shorter than the decay, so the curve never flattens.']]});

A('dq-magnetometry',{page:'qis_sensing',
 try:'change the temperature and watch the double-quantum signal stay with the field.',
 ok:'The two quantities separate cleanly: the double-quantum shift follows the field and the common shift follows the temperature.',
 start:'The temperature shift is larger than the field signal, which is precisely the confusion the double-quantum scheme exists to remove.',
 rules:[
  ['Double-quantum shift (MHz)',(v,p,m)=>Math.abs(v)>2*Math.abs(m['Single-quantum shift (MHz)']),'The double-quantum shift is twice the single-quantum one, which doubles the field sensitivity and cancels the temperature shift at the same time.'],
  ['Temperature shift dD/dT\u00b7\u0394T (MHz)',(v,p,m)=>Math.abs(v)>Math.abs(m['Double-quantum shift (MHz)']),'The temperature shift is larger than the field signal, which is precisely the confusion the double-quantum scheme exists to remove.'],
  ['Single-quantum shift (MHz)',(v,p)=>p.tm>5*p.T2,'Your window runs well past the coherence time, so the later points hold no fringes.'],
  ['Double-quantum shift (MHz)',(v,p)=>Math.abs(p.B)>200,'A large field change, so the fringes are fast: the delays have to sample them finely enough not to alias.']]});

A('nuclear-dd-control',{page:'qis_sensing',
 try:'bring the two carbon couplings together and watch their resonances overlap.',
 ok:'Resolved resonances from a single carbon-13, which is how individual nuclei are addressed through a sensor.',
 start:'The two couplings have opposite signs, so their combs of resonances interleave rather than coincide. That is what lets each nucleus be addressed on its own.',
 rules:[
  ['Resonance k = 8 (\u00b5s)',(v,p)=>p.tm<v,'Your scan ends before the higher-order resonances, where the dips are sharper and the coupling is best determined.'],
  ['Resonances \u03c4_k = (2k\u22121)/(2\u00b7(2\u03bd_L+A\u2225)) (\u00b5s), k = 1',(v,p)=>p.A*p.A2<0,'The two couplings have opposite signs, so their combs of resonances interleave rather than coincide. That is what lets each nucleus be addressed on its own.'],
  ['\u00b9\u00b3C Larmor frequency (MHz)',(v,p)=>Math.abs(p.A)/1000>v,'The coupling exceeds the Larmor frequency, so this nucleus is strongly coupled: its states no longer follow the field and the resonance condition changes shape.'],
  ['\u00b9\u00b3C Larmor frequency (MHz)',(v,p)=>p.N<8,'Few pulses leave the dips broad, so weakly coupled nuclei will be missed entirely.']]});

A('nv-hartmann-hahn',{page:'qis_sensing',
 try:'detune the match and watch the transfer collapse.',
 ok:'A matched lock: the transfer per cycle is high and the polarization builds up.',
 start:'Efficient transfer. The lock field matches the nuclear Larmor frequency, so energy can move between the two in the rotating frame.',
 rules:[
  ['Transfer per cycle',v=>v>0.8,'Efficient transfer. The lock field matches the nuclear Larmor frequency, so energy can move between the two in the rotating frame.'],
  ['Transfer per cycle',v=>v<0.3,'Poor transfer. The matching condition is narrow, and a detuning of a few kilohertz is enough to break it.'],
  ['Optimal lock 1/A\u22a5 (\u00b5s)',(v,p)=>Math.abs(p.tl-v)>0.5*v,'The lock duration is away from its optimum, so the transfer is caught part way through its oscillation.'],
  ['Nuclear polarization after n cycles',(v,p)=>v<0.5*p.p0,'Less than half the sensor polarization has reached the nuclei, so the cycles are either too few or mismatched.']]});

A('pulsepol',{page:'qis_sensing',
 try:'detune the electron and watch the transfer survive where a simple lock would fail.',
 ok:'Near-complete transfer, which is what makes PulsePol robust enough for real samples.',
 start:'Nearly complete transfer. The sequence is built to tolerate detuning and pulse errors, which is why it works outside a carefully tuned single crystal.',
 rules:[
  ['Largest |transfer| in scan',v=>v>0.95,'Nearly complete transfer. The sequence is built to tolerate detuning and pulse errors, which is why it works outside a carefully tuned single crystal.'],
  ['Largest |transfer| in scan',v=>v<0.5,'Half the transfer or less, so even this robust sequence is being pushed past what it tolerates.'],
  ['Resonance \u03c4 = 3/(2\u03bd_L) (\u00b5s)',(v,p,m)=>m['Pulse time per block (\u00b5s)']>0.2*v,'The pulses occupy a large part of each block, so the finite pulse length is distorting the sequence it is meant to implement.'],
  ['Largest |transfer| in scan',(v,p)=>Math.abs(p.d)>10,'A detuning of tens of megahertz. The sequence is robust, but not to this: the pulses no longer address the transition.']]});

A('repetitive-readout',{page:'qis_sensing',
 try:'add reads and watch the signal-to-noise grow until the nuclear memory flips.',
 ok:'Repetitive readout has taken a hopeless single-shot measurement into single-shot fidelity.',
 start:'A single read tells you almost nothing. The whole scheme exists to repeat it against a nuclear memory that does not flip. Single-shot fidelity: the state can be read in one go, which is what projective measurement and feedback need.',
 rules:[
  ['SNR of one read',v=>v<0.2,'A single read tells you almost nothing. The whole scheme exists to repeat it against a nuclear memory that does not flip.'],
  ['Estimated single-shot fidelity',v=>v>0.95,'Single-shot fidelity: the state can be read in one go, which is what projective measurement and feedback need.'],
  ['SNR after M reads',(v,p)=>p.M>0.5*p.Tn,'The number of reads is approaching the nuclear flip time, so the memory is being destroyed by the reading. That is the ceiling on this method.'],
  ['SNR after M reads',(v,p,m)=>v<2,'The accumulated signal-to-noise is still under two, so the two states are not cleanly distinguishable.']]});

A('heisenberg-limit',{page:'qis_sensing',
 try:'raise the number of spins and watch the entangled advantage grow as its square root.',
 ok:'An entangled state is beating independent spins here, by about the square root of their number.',
 start:'An entangled state is beating independent spins here, by about the square root of their number.',
 rules:[
  ['Gain',(v,p)=>v>0.9*Math.sqrt(p.N),'Close to the full square-root advantage, which is the ideal entangled gain: the uncertainty falls as one over the number rather than one over its square root.'],
  ['Gain',v=>v<1.05,'No advantage left. The entangled state dephases N times faster, and beyond a certain interrogation time that cancels everything it gains.'],
  ['Uncertainty, GHZ (MHz)',(v,p)=>p.tau>p.T2/p.N,'The interrogation time is past the entangled coherence time, which is T\u2082 divided by the number of spins. This is why the Heisenberg limit is so hard to reach in practice.'],
  ['Gain',(v,p)=>p.N<3,'With one or two spins there is little to entangle and nothing much to gain.']]});

A('spin-squeezing',{page:'qis_sensing',
 try:'twist past the optimum and watch the squeezing undo itself.',
 ok:'Several decibels of squeezing, close to the best this twisting angle allows.',
 start:'More than three decibels off the best squeezing, so the twisting has gone past its optimum and the distribution is curling back on itself.',
 rules:[
  ['\u03be\u00b2 at chosen \u03bc (dB)',(v,p,m)=>v>m['Best \u03be\u00b2 (dB)']+3,'More than three decibels off the best squeezing, so the twisting has gone past its optimum and the distribution is curling back on itself.'],
  ['Best \u03be\u00b2 (dB)',v=>v<-15,'Deep squeezing, which needs many spins: the achievable squeezing improves with their number as a power law.'],
  ['Best \u03bc (rad)',(v,p,m)=>Math.abs(v-m['Kitagawa\u2013Ueda best \u03bc \u2248 24^(1/6)(N/2)^(\u22122/3)'])>0.3*v,'The numerical optimum differs noticeably from the analytic estimate, which is expected at small numbers where the asymptotic formula does not hold.'],
  ['\u03be\u00b2 at chosen \u03bc (dB)',v=>v>-0.5,'Essentially no squeezing: the state is still at the standard quantum limit.']]});

A('adaptive-phase',{page:'qis_sensing',
 try:'add doublings and watch the dynamic range grow while the resolution holds.',
 ok:'A wide dynamic range and a fine resolution at once, which a single interrogation time cannot give.',
 start:'Three orders of magnitude of dynamic range. The adaptive sequence starts coarse and refines, so the phase never wraps unnoticed.',
 rules:[
  ['Dynamic range / \u03c3',v=>v>1000,'Three orders of magnitude of dynamic range. The adaptive sequence starts coarse and refines, so the phase never wraps unnoticed.'],
  ['Estimate (\u00b5T)',(v,p,m)=>Math.abs(v-p.B)>3*m['Posterior \u03c3 (\u00b5T)'],'The estimate is several standard deviations from the true field, which means the protocol has locked onto the wrong branch: more shots at the coarse settings would prevent it.'],
  ['Range \u00b1 (\u00b5T)',(v,p)=>Math.abs(p.B)>v,'The true field is outside the range this sequence covers, so the result will be aliased whatever the resolution.'],
  ['Posterior \u03c3 (\u00b5T)',(v,p)=>p.n<5,'Very few shots per setting. The adaptive decisions are then made on poor evidence, and an early mistake propagates through every later stage.']]});

A('quantum-dot-st',{page:'qis_sensing',
 try:'turn the exchange up and watch the nuclear gradient stop dominating the dephasing.',
 ok:'A singlet-triplet qubit dephased by the nuclear gradient, which is the usual limit in gallium arsenide.',
 start:'Tens of nanoseconds, which is what a random nuclear gradient does to a singlet-triplet qubit. Silicon with its sparse nuclear spins is the usual escape. The singlet probability settles at a half, which is complete dephasing between the two states: the gradient is random from shot to shot.',
 rules:[
  ['T\u2082* (ns)',v=>v<30,'Tens of nanoseconds, which is what a random nuclear gradient does to a singlet-triplet qubit. Silicon with its sparse nuclear spins is the usual escape.'],
  ['T\u2082* (ns)',(v,p)=>p.tm*1000>50*v,'Your window is tens of coherence times long, so most of it is flat.'],
  ['Long-time singlet probability',v=>Math.abs(v-0.5)<0.05,'The singlet probability settles at a half, which is complete dephasing between the two states: the gradient is random from shot to shot.'],
  ['Long-time singlet probability',(v,p)=>p.J>100,'A strong exchange holds the qubit in its own basis, where the nuclear gradient is a transverse perturbation rather than the thing that drives it.']]});

A('donor-qubit',{page:'qis_sensing',
 try:'lower the field until the hyperfine coupling dominates the Zeeman splitting.',
 ok:'A donor in the high-field regime, where the electron and nuclear spins are good quantum numbers separately.',
 start:'A donor in the high-field regime, where the electron and nuclear spins are good quantum numbers separately.',
 rules:[
  ['Zero-field splitting A(I+\u00bd) (MHz)',(v,p)=>v>28000*p.B,'The hyperfine coupling exceeds the electron Zeeman splitting, so the states are strongly mixed. Bismuth donors are used at exactly such points, where the transition becomes insensitive to field noise.'],
  ['Strong ESR lines',v=>v>4,'Many lines, because this donor has a large nuclear spin. Each line is a separate qubit transition, which is a resource and a complication.'],
  ['Zero-field splitting A(I+\u00bd) (MHz)',(v,p)=>p.A<1,'Almost no hyperfine coupling, so the nuclear spin is no longer a usable memory for the electron.'],
  ['Strong ESR lines',(v,p)=>p.B>5,'A very high field. The electron and nuclear spins decouple completely, which simplifies the spectrum and removes the clock transitions.']]});

A('spin-photon',{page:'qis_sensing',
 try:'lower the bright-state population and watch the single-photon fidelity rise while its rate falls.',
 ok:'The two-photon scheme is giving the higher fidelity, at a rate hundreds of times lower.',
 start:'The two-photon scheme is substantially more faithful, because it is insensitive to the phase of the link. It pays for that with the square of the efficiency. The two-photon rate is a hundredth of the single-photon one, since it needs two detections rather than one. That trade is the central problem of entanglement distribution.',
 rules:[
  ['Barrett\u2013Kok fidelity',(v,p,m)=>v>m['Single-photon scheme fidelity']+0.05,'The two-photon scheme is substantially more faithful, because it is insensitive to the phase of the link. It pays for that with the square of the efficiency.'],
  ['Barrett\u2013Kok rate (Hz)',(v,p,m)=>v<0.01*m['Single-photon rate (Hz)'],'The two-photon rate is a hundredth of the single-photon one, since it needs two detections rather than one. That trade is the central problem of entanglement distribution.'],
  ['Single-photon scheme fidelity',(v,p)=>p.a>0.3,'A large bright-state population raises the rate and brings in double excitations, which the single-photon scheme cannot distinguish from the signal.'],
  ['Barrett\u2013Kok fidelity',(v,p)=>p.V<0.8,'Poor photon indistinguishability. Both schemes rely on the two photons being identical, and nothing downstream can repair it.']]});

/* Spin Academy: qubit characterization */

A('allxy',{page:'qis_characterization',
 try:'add a phase skew between X and Y and watch a different part of the pattern tilt.',
 ok:'A small but visible deviation: each kind of error has its own shape in this pattern.',
 start:'A small but visible deviation: each kind of error has its own shape in this pattern.',
 rules:[
  ['RMS deviation',v=>v<0.005,'Almost no deviation, so the pulses are well calibrated by this test. AllXY is a diagnosis rather than a measurement: it says which error you have.'],
  ['RMS deviation',(v,p)=>Math.abs(p.eps)>10,'A large amplitude error. It shows as a tilt in one part of the pattern, which is what makes this test readable by eye.'],
  ['RMS deviation',(v,p)=>Math.abs(p.d)>0.2,'A detuning this large dominates, and its signature is a different shape again: the pattern separates amplitude, phase and frequency errors.'],
  ['RMS deviation',(v,p)=>Math.abs(p.skew)>10,'A phase error between the two axes. The pattern shows it as a step where a well-calibrated pair would be flat.']]});

A('error-amplification',{page:'qis_characterization',
 try:'add pulses and watch a tiny error accumulate into something you can see.',
 ok:'The train has amplified a per-pulse error far too small to measure on its own.',
 start:'The train has amplified a per-pulse error far too small to measure on its own.',
 rules:[
  ['Accumulated angle (\u00b0)',v=>Math.abs(v)>90,'The accumulated error is past a quarter turn, so the signal has wrapped and the fit is ambiguous. Fewer pulses, or a better calibration first.'],
  ['Error of a single gate (infidelity)',v=>v<1e-4,'A gate error under a part in ten thousand. Only amplification makes such a number measurable at all.'],
  ['Accumulated angle (\u00b0)',(v,p)=>Math.abs(v)<5,'Little accumulated error even at the end of the train, so either the gate is excellent or the train is too short to tell.'],
  ['Error of a single gate (infidelity)',(v,p)=>p.n>0.3*p.T2,'The train is a sizeable fraction of the coherence time, so decay competes with the error you are trying to amplify.']]});

A('drag',{page:'qis_characterization',
 try:'tune the DRAG coefficient and watch the leakage fall to almost nothing.',
 ok:'A well-tuned DRAG pulse: the leakage to the second excited state is a part in ten thousand.',
 start:'A population error under a part in a thousand, which is what a properly tuned derivative correction buys at this gate time.',
 rules:[
  ['Leakage P(|2\u27e9)',v=>v>0.01,'A per cent of the population is leaking out of the qubit subspace. That is not an error the usual two-level description even describes, and no amount of randomized benchmarking will fix it.'],
  ['Peak Rabi frequency (MHz)',(v,p)=>v>0.5*Math.abs(p.al),'The drive is comparable with the anharmonicity, so the second level is strongly driven. Short gates and weak anharmonicity are what make leakage the limit in transmons.'],
  ['\u03c0-pulse population error',v=>v<1e-3,'A population error under a part in a thousand, which is what a properly tuned derivative correction buys at this gate time.'],
  ['Leakage P(|2\u27e9)',(v,p)=>Math.abs(p.l-0.5)>0.5,'The DRAG coefficient is well away from its usual value near one half, where the derivative term cancels the leading leakage.']]});

A('process-tomography',{page:'qis_characterization',
 try:'add damping and watch the process fidelity fall faster than the average gate fidelity.',
 ok:'A process characterised in full: the fidelity to the ideal gate and how it fails are both visible.',
 start:'The process fidelity is lower than the average gate fidelity, as it always is: the average is taken over input states and is the more forgiving number. Quoting one for the other is a common sleight of hand.',
 rules:[
  ['Process fidelity',(v,p,m)=>v<m['Average gate fidelity']-0.005,'The process fidelity is lower than the average gate fidelity, as it always is: the average is taken over input states and is the more forgiving number. Quoting one for the other is a common sleight of hand.'],
  ['Process fidelity',v=>v<0.9,'A tenth of the process is wrong. Tomography says which part, which is its advantage over benchmarking.'],
  ['Process fidelity',(v,p)=>Math.abs(p.eps)>20,'A large coherent over-rotation. Coherent errors accumulate linearly across a circuit, unlike incoherent ones, so this is worse than the same number of per cent of depolarization.'],
  ['Average gate fidelity',(v,p)=>p.g1>0.2,'Strong amplitude damping, which is not unital: it drives the state towards the ground state rather than towards the centre of the sphere.']]});

A('interleaved-rb',{page:'qis_characterization',
 try:'raise the extra error of the interleaved gate and watch the two decay curves separate.',
 ok:'The interleaved error is clearly above the reference, which is what this method is for.',
 start:'The interleaved error is clearly above the reference, which is what this method is for.',
 rules:[
  ['Interleaved gate error (1\u2212p_int/p_ref)/2',(v,p,m)=>v<2*m['Reference error'],'The interleaved error is close to the reference, so the difference is within the systematic uncertainty of the method. Interleaved benchmarking is unreliable exactly here.'],
  ['Reference error',(v,p)=>Math.abs(p.ang)>5,'A large coherent over-rotation. Randomized benchmarking turns it into an effective depolarizing rate, which hides what kind of error it is.'],
  ['Reference error',(v,p)=>p.ro>0.1,'A large readout error. It changes where the decay starts, not how fast it falls, which is why benchmarking is insensitive to it.'],
  ['Interleaved gate error (1\u2212p_int/p_ref)/2',(v,p)=>p.k<10,'Few random sequences per length, so the scatter between them will dominate the fit.']]});

A('xeb',{page:'qis_characterization',
 try:'add qubits and watch the estimate and the product of gate fidelities track each other.',
 ok:'The cross-entropy estimate matches the product of the gate fidelities, which is the assumption the method rests on.',
 start:'The cross-entropy estimate matches the product of the gate fidelities, which is the assumption the method rests on.',
 rules:[
  ['Estimated fidelity at full depth',(v,p,m)=>Math.abs(v-m['Product of gate fidelities'])>0.1,'The estimate differs noticeably from the simple product of gate fidelities, which is the digital-error assumption failing or the sampling being too thin.'],
  ['Estimated fidelity at full depth',v=>v<0.1,'Under a tenth of a circuit\u2019s worth of coherence survives. The output is close to uniform, and estimating a small fidelity needs many more shots.'],
  ['Estimated fidelity at full depth',(v,p)=>p.shots<1000,'Few shots for this many qubits: the estimator has a variance of its own and it will show.'],
  ['Product of gate fidelities',(v,p)=>p.e>0.05,'A two-qubit error of several per cent. At this rate the circuit depth that stays coherent is only a few layers.']]});

A('readout',{page:'qis_characterization',
 try:'integrate for longer and watch the discrimination improve until relaxation spoils it.',
 ok:'A good assignment fidelity, with the two errors reasonably balanced.',
 start:'Mitigation has recovered the true population from a biased measurement. It corrects averages, not individual shots, so it cannot help a feedback loop.',
 rules:[
  ['Error 1\u21920',(v,p,m)=>v>3*m['Error 0\u21921'],'The two errors are very unequal, because the excited state decays during the measurement. Integrating longer makes this worse, not better.'],
  ['Assignment fidelity',v=>v<0.9,'A tenth of the measurements land on the wrong side. At this level the readout is the dominant error in any experiment that uses it.'],
  ['Mitigated P(1)',(v,p,m)=>Math.abs(v-p.p1)<Math.abs(m['Raw measured P(1)']-p.p1)/3,'Mitigation has recovered the true population from a biased measurement. It corrects averages, not individual shots, so it cannot help a feedback loop.'],
  ['Assignment fidelity',(v,p)=>p.t>0.3*p.T1,'The integration time is a sizeable fraction of T\u2081, so the qubit decays while being measured and the fidelity is capped by that rather than by the noise.']]});

A('zeno',{page:'qis_characterization',
 try:'add measurements and watch the evolution freeze.',
 ok:'Frequent measurement is slowing the evolution, which is the Zeno effect in its simplest form.',
 start:'Selecting on the result and ignoring it give nearly the same answer here, so the freezing is not an artefact of post-selection.',
 rules:[
  ['P(|0\u27e9), selecting |0\u27e9 every time',v=>v>0.95,'Measuring often enough holds the state almost still. Each projection resets the evolution, and the survival probability goes as one minus the square of a shrinking angle.'],
  ['P(|0\u27e9), selecting |0\u27e9 every time',v=>v<0.3,'Few measurements, so the state evolves nearly freely between them.'],
  ['P(|0\u27e9), unselected',(v,p,m)=>Math.abs(v-m['P(|0\u27e9), selecting |0\u27e9 every time'])<0.02,'Selecting on the result and ignoring it give nearly the same answer here, so the freezing is not an artefact of post-selection.'],
  ['P(|0\u27e9), unselected',(v,p)=>p.n>100,'A hundred measurements and more. In any real system the measurement itself takes time, and that is what limits how far this can be pushed.']]});

A('leggett-garg',{page:'qis_characterization',
 try:'shorten the decay time and watch the inequality stop being violated.',
 ok:'A violation of the macrorealistic bound, though short of the quantum maximum.',
 start:'The bound is violated, so no theory in which the system has a definite value at all times, undisturbed by measurement, can reproduce this.',
 rules:[
  ['Largest K',(v,p,m)=>v>m['Macrorealistic bound'],'The bound is violated, so no theory in which the system has a definite value at all times, undisturbed by measurement, can reproduce this.'],
  ['Largest K',(v,p,m)=>v<m['Macrorealistic bound'],'No violation: these correlations could be explained by a system that always has a definite value. Visibility and decay are what take it below the bound.'],
  ['Largest K',(v,p,m)=>v>0.95*m['Quantum maximum'],'Close to the quantum maximum, which is as far as any quantum system can push this particular combination.'],
  ['Largest K',(v,p)=>p.v<0.7,'Poor visibility. The inequality needs a coherence that survives between the measurement times, and here it does not.']]});

A('weak-measurement',{page:'qis_characterization',
 try:'raise the coupling and watch information bought with coherence, one for one.',
 ok:'A genuinely weak measurement: a little information per shot and most of the coherence kept.',
 start:'Information and coherence satisfy a sum rule here: what you learn about the state is exactly what you take from its coherence.',
 rules:[
  ['Coherence kept per measurement',v=>v<0.5,'Each measurement is taking half the coherence, which is no longer weak: the back-action is as large as the information.'],
  ['Information per measurement (distinguishability)',v=>v<0.05,'Very little information per measurement, so many are needed. That is the trade: weak measurements disturb little and tell little.'],
  ['Information per measurement (distinguishability)',(v,p,m)=>v*v+m['Coherence kept per measurement']*m['Coherence kept per measurement']<1.01,'Information and coherence satisfy a sum rule here: what you learn about the state is exactly what you take from its coherence.'],
  ['Coherence kept per measurement',(v,p)=>p.n>200,'Many weak measurements in sequence. Together they are a strong measurement, however gentle each one is.']]});

/* Spin Academy: decoupling and control */

A('dd-scaling',{page:'qis_decoupling',
 try:'shorten the noise correlation time and watch the gain from more pulses shrink.',
 ok:'A thousand pulses buy two orders of magnitude of coherence here, which is what slow noise allows.',
 start:'More than an order of magnitude bought with pulses alone. The gain comes from the noise being slow: a sequence can only undo what does not change during it.',
 rules:[
  ['T\u2082 with 1024 pulses (\u00b5s)',(v,p,m)=>v>20*m['T\u2082 with 1 pulse (\u00b5s)'],'More than an order of magnitude bought with pulses alone. The gain comes from the noise being slow: a sequence can only undo what does not change during it.'],
  ['T\u2082 with 1024 pulses (\u00b5s)',(v,p,m)=>v<2*m['T\u2082 with 1 pulse (\u00b5s)'],'A thousand pulses are barely helping, which means the noise is fast on the scale of the pulse spacing. Decoupling cannot refocus noise that has already changed.'],
  ['T\u2082 with 1024 pulses (\u00b5s)',(v,p)=>v>0.5*p.T1,'The coherence is approaching the relaxation limit, where no sequence can take it further.'],
  ['T\u2082 with 1 pulse (\u00b5s)',(v,p)=>p.tc<1,'A short correlation time: this noise is nearly white, and white noise is the one kind decoupling cannot touch.']]});

A('spin-lock-qis',{page:'qis_decoupling',
 try:'raise the drive and watch the rotating-frame coherence follow the noise spectrum.',
 ok:'A lock strong enough to be in the regime where the usual relaxation theory applies.',
 start:'A lock strong enough to be in the regime where the usual relaxation theory applies.',
 rules:[
  ['T\u2081\u03c1 (\u00b5s)',(v,p)=>v>0.5*p.T1,'The locked coherence is approaching T\u2081 itself, which is as far as it can go: a lock suppresses dephasing, not energy exchange.'],
  ['T\u2081\u03c1 (\u00b5s)',(v,p)=>p.w<p.s,'The drive is weaker than the noise it is meant to beat, so the lock is not holding and the decay is not a rotating-frame relaxation time.'],
  ['Bloch\u2013Redfield validity \u03a9\u00b7\u03c4c, (\u03c3/\u03a9)\u00b2',(v,p)=>p.s>p.w,'The perturbative treatment behind this number needs the noise to be weak next to the drive, and here it is not.'],
  ['T\u2081\u03c1 (\u00b5s)',(v,p)=>p.w>10*p.s,'A strong lock, which pushes the filter to high frequency: this is how the noise spectrum is mapped out, one drive strength at a time.']]});

A('composite-gates',{page:'qis_decoupling',
 try:'ask for a smaller rotation and watch the composite sequence stay five times as long.',
 ok:'A composite pulse that corrects amplitude errors to second order, at five times the length.',
 start:'The composite sequence turns the spin several times further than the gate itself. That extra time is what pays for the error cancellation, and it is also time for the spin to decohere. The familiar BB1 phase of about 104 degrees, which is where the first and second order amplitude errors cancel together.',
 rules:[
  ['BB1 total rotation (\u00b0)',(v,p)=>v>4*p.th,'The composite sequence turns the spin several times further than the gate itself. That extra time is what pays for the error cancellation, and it is also time for the spin to decohere.'],
  ['BB1 phase \u03c6\u2081 (\u00b0)',(v,p)=>Math.abs(v-104.5)<1,'The familiar BB1 phase of about 104 degrees, which is where the first and second order amplitude errors cancel together.'],
  ['BB1 total rotation (\u00b0)',(v,p)=>p.th<30,'A small target rotation. Composite sequences are least economical here: the correction costs the same whatever the gate.'],
  ['BB1 phase \u03c6\u2081 (\u00b0)',(v,p)=>p.th>170,'Close to a pi pulse, the case these sequences were designed for and the one where they are most often used.']]});

A('adiabatic-passage',{page:'qis_decoupling',
 try:'sweep faster and watch both the numerical and the Landau-Zener transfer fall together.',
 ok:'Nearly complete adiabatic transfer, insensitive to the exact drive strength.',
 start:'Nearly complete adiabatic transfer, insensitive to the exact drive strength.',
 rules:[
  ['Numerical transfer',(v,p,m)=>Math.abs(v-m['Landau\u2013Zener formula'])>0.05,'The numerical result differs from the Landau-Zener formula, which assumes a sweep that is linear and unbounded. A finite sweep range is the usual reason.'],
  ['Numerical transfer',v=>v>0.99,'Transfer above ninety-nine per cent, and it does not depend on the pulse area: that insensitivity is why adiabatic passage is used where calibration is poor.'],
  ['Numerical transfer',v=>v<0.7,'The sweep is too fast for this coupling, so the state cannot follow the eigenstate it is meant to track.'],
  ['Landau\u2013Zener formula',(v,p)=>p.W<5*p.w1,'The sweep range is small next to the coupling, so the passage starts and ends in a region where the states are already mixed.']]});

A('stirap',{page:'qis_decoupling',
 try:'reverse the pulse order and watch the transfer route through the lossy middle state.',
 ok:'A counter-intuitive pulse order: nearly complete transfer with almost no population in the middle.',
 start:'Almost nothing passes through the intermediate state, which is the point of STIRAP: the dark state connects the two ends without visiting the middle.',
 rules:[
  ['Peak P\u2082',v=>v<0.02,'Almost nothing passes through the intermediate state, which is the point of STIRAP: the dark state connects the two ends without visiting the middle.'],
  ['Peak P\u2082',v=>v>0.2,'A fifth of the population is in the intermediate state, so the pulse order or the overlap is wrong and the lossy level is being used after all.'],
  ['Final P\u2083',v=>v<0.8,'Incomplete transfer. STIRAP needs the two pulses to overlap and to arrive in the counter-intuitive order.'],
  ['Lost from |2\u27e9',(v,p)=>v>0.05,'A measurable loss, so the middle state is being populated and it decays. With a strong enough coupling that loss can be made negligible however short the state\u2019s life.']]});

A('grape',{page:'qis_decoupling',
 try:'widen the detuning range and watch the optimizer need a longer pulse.',
 ok:'An optimized pulse that holds its fidelity across the whole ensemble it was designed for.',
 start:'An optimized pulse that holds its fidelity across the whole ensemble it was designed for.',
 rules:[
  ['Average fidelity over ensemble',v=>v>0.995,'A robust pulse: the same control works across the whole spread of detunings and amplitudes. That is what optimal control buys over an analytic shape.'],
  ['Average fidelity over ensemble',v=>v<0.9,'The optimizer has not found a good solution. Either the pulse is too short for the robustness asked of it, or it has stopped in a poor local optimum.'],
  ['Average fidelity over ensemble',(v,p)=>p.T<1.5,'A very short pulse. There is a limit to what any control can do in a given time, and robustness costs time above all.'],
  ['Iterations used',(v,p)=>v>=p.it&&p.it<60,'The optimizer stopped because it ran out of iterations rather than because it converged.']]});

A('geometric-gate',{page:'qis_decoupling',
 try:'add an amplitude error and watch the geometric phase survive it.',
 ok:'A phase set by the enclosed solid angle, which is a geometric property and not a dynamic one.',
 start:'The phase is exactly half the solid angle, which is the Berry phase relation for a spin one half.',
 rules:[
  ['Gate fidelity to Rz(2\u03b4)',(v,p)=>v>0.999&&Math.abs(p.eps)>5,'The gate is still faithful despite a substantial amplitude error. The phase comes from the area the state encloses, and that area is robust to how fast it is traversed.'],
  ['Solid angle enclosed (\u00b0)',(v,p,m)=>Math.abs(m['Phase on |0\u27e9 (\u00b0)'])*2-v<1e-6&&v>0,'The phase is exactly half the solid angle, which is the Berry phase relation for a spin one half.'],
  ['Gate fidelity to Rz(2\u03b4)',v=>v<0.99,'The gate is no longer faithful, so the loop is not closing properly and a dynamic phase is creeping in alongside the geometric one.'],
  ['Solid angle enclosed (\u00b0)',(v,p)=>Math.abs(p.dphi)<5,'A nearly degenerate loop encloses almost no area, so there is little geometric phase to collect.']]});

/* Spin Academy: entanglement, gates and protocols */

A('crot',{page:'qis_entanglement',
 try:'detune the pulse and watch the conditional rotation stop being conditional.',
 ok:'A synchronized selective pulse: it turns the target only when the control is in one state.',
 start:'A faithful conditional rotation. The drive is at one of the synchronized values, where the off-resonant half of the doublet comes back to where it started.',
 rules:[
  ['Average gate fidelity (local z removed)',v=>v>0.999,'A faithful conditional rotation. The drive is at one of the synchronized values, where the off-resonant half of the doublet comes back to where it started.'],
  ['Average gate fidelity (local z removed)',v=>v<0.95,'The gate is not faithful. Either the drive is away from a synchronized value or the detuning is pulling the two conditional rotations apart.'],
  ['Gate time (\u00b5s)',(v,p)=>p.w>p.J,'The drive is stronger than the coupling, so it is no longer selective: it turns the target whatever the control is doing.'],
  ['Gate time (\u00b5s)',(v,p)=>p.J<0.1,'A small coupling makes the gate slow, and the gate time is the main reason selective pulses are rare outside NMR.']]});

A('exchange-swap',{page:'qis_entanglement',
 try:'halve the pulse time and watch SWAP become its square root.',
 ok:'A clean square root of SWAP, which is the natural entangling gate of an exchange interaction.',
 start:'Right at the square root of SWAP, which is maximally entangling: two of them in a row make a full SWAP, which is not.',
 rules:[
  ['Fidelity to \u221aSWAP at pulse time',v=>v>0.999,'Right at the square root of SWAP, which is maximally entangling: two of them in a row make a full SWAP, which is not.'],
  ['Fidelity to SWAP at pulse time',(v,p,m)=>v>m['Fidelity to \u221aSWAP at pulse time'],'The pulse is closer to a full SWAP, which exchanges the two qubits without entangling them at all.'],
  ['SWAP time (ns)',(v,p)=>p.n>10,'Charge noise of this size on the exchange coupling translates directly into a phase error, which is the dominant error in exchange-coupled dots.'],
  ['SWAP time (ns)',(v,p)=>Math.abs(p.dB)>p.J,'The Zeeman difference exceeds the exchange, so the interaction no longer swaps: it becomes an Ising coupling with a conditional phase instead.']]});

A('ms-gate',{page:'qis_entanglement',
 try:'change the detuning and watch the loop close at a different time.',
 ok:'A single closed loop that gives a maximally entangling gate, with the motion disentangled at the end.',
 start:'A quarter turn of spin phase per loop, which is exactly the maximally entangling condition.',
 rules:[
  ['Loops needed for a maximally entangling gate',v=>v>1,'More than one loop is needed, so the gate takes correspondingly longer. The condition links the detuning and the coupling, and only certain combinations work in one pass.'],
  ['Spin phase per loop (\u00d7 \u03c0/2)',v=>Math.abs(v-1)<0.05,'A quarter turn of spin phase per loop, which is exactly the maximally entangling condition.'],
  ['Loop closing time (\u00b5s)',v=>v>500,'A slow gate. Mølmer-Sørensen gates trade speed against the detuning from the sideband, and at this speed heating and dephasing start to matter.'],
  ['Loop closing time (\u00b5s)',(v,p)=>p.nb>5,'A warm ion. The gate is designed to be insensitive to the phonon number, but not to this: residual spin-motion entanglement grows with it.']]});

A('cross-resonance',{page:'qis_entanglement',
 try:'raise the drive and watch the conditional rate saturate rather than keep growing.',
 ok:'A workable ZX rate, which is what drives the two-qubit gate in a fixed-frequency superconducting pair.',
 start:'A large detuning next to the coupling, which makes the conditional term weak. The straddling regime exists because of exactly this trade.',
 rules:[
  ['CNOT-equivalent time 1/(2\u00b7ZX) (\u00b5s)',v=>v>1,'A slow gate. Cross-resonance is limited by the ratio of the coupling to the detuning, and that ratio cannot be raised freely.'],
  ['ZX rate \u2248 \u03a9J/\u221a(\u0394\u00b2+\u03a9\u00b2) (MHz)',(v,p)=>p.w>p.D,'The drive exceeds the qubit detuning, so the simple picture fails: the drive is now addressing both qubits directly rather than conditionally.'],
  ['ZX rate \u2248 \u03a9J/\u221a(\u0394\u00b2+\u03a9\u00b2) (MHz)',(v,p)=>p.D>20*p.J,'A large detuning next to the coupling, which makes the conditional term weak. The straddling regime exists because of exactly this trade.'],
  ['CNOT-equivalent time 1/(2\u00b7ZX) (\u00b5s)',v=>v<0.1,'A fast gate, but the unwanted terms grow with the drive too: echoed sequences and active cancellation are what keep them in check.']]});

A('rydberg-blockade',{page:'qis_entanglement',
 try:'weaken the interaction and watch the blockade let the doubly excited state through.',
 ok:'A strong blockade and a gate fast enough that the Rydberg state barely decays.',
 start:'Decay of the Rydberg state is now the dominant error, not the blockade. The two errors pull in opposite directions, which sets an optimum gate time. The blockade is essentially perfect at this ratio, so what limits the gate is the lifetime of the Rydberg state rather than its interaction.',
 rules:[
  ['Blockade ratio V/\u03a9',v=>v<10,'A weak blockade: the doubly excited state is no longer forbidden, and the gate error from that leakage goes as the inverse square of this ratio.'],
  ['Average decay error \u2248',(v,p,m)=>v>1-m['Fidelity without decay'],'Decay of the Rydberg state is now the dominant error, not the blockade. The two errors pull in opposite directions, which sets an optimum gate time.'],
  ['Fidelity without decay',v=>v>0.999,'The blockade is essentially perfect at this ratio, so what limits the gate is the lifetime of the Rydberg state rather than its interaction.'],
  ['Gate time (\u00b5s)',(v,p)=>v>0.05*p.tau,'The gate takes a measurable fraction of the Rydberg lifetime, which is a direct error.']]});

A('refocusing',{page:'qis_entanglement',
 try:'choose a different coupling to keep and watch the refocusing pattern change.',
 ok:'One coupling kept and the others refocused away, which is how selectivity is built from always-on interactions.',
 start:'The unwanted couplings are cleanly refocused. In a spin system the interactions cannot be turned off, so they are averaged away instead.',
 rules:[
  ['Fidelity to ideal selective coupling',v=>v>0.999,'The unwanted couplings are cleanly refocused. In a spin system the interactions cannot be turned off, so they are averaged away instead.'],
  ['Evolution time (ms)',v=>v>50,'A long evolution. The selectivity is free in principle and expensive in practice: everything decoheres while you wait.'],
  ['Evolution time (ms)',(v,p)=>p.keep==='None'||typeof p.keep==='string'&&p.keep.indexOf('None')>=0,'All the couplings are refocused, which leaves the qubits free: this is the identity operation, and it is how idle qubits are protected.'],
  ['Fidelity to ideal selective coupling',(v,p)=>p.Jab<1,'The coupling between the first pair has nearly vanished, so any gate built on it would be hopelessly slow however cleanly the others are refocused.']]});

A('toffoli',{page:'qis_entanglement',
 try:'raise the error per CNOT and watch six of them compound.',
 ok:'A three-qubit gate built from six two-qubit ones, with the error roughly six times as large.',
 start:'The simple estimate of six compounding errors matches the simulation, which is the usual way a three-qubit gate is costed.',
 rules:[
  ['Success probability',(v,p,m)=>Math.abs(v-m['Estimate (1\u2212\u03b5\u00b715/16)\u2076'])<0.02,'The simple estimate of six compounding errors matches the simulation, which is the usual way a three-qubit gate is costed.'],
  ['Success probability',v=>v<0.5,'The gate fails more often than it succeeds. A Toffoli is six two-qubit gates deep, so a per-gate error of a few per cent is already fatal.'],
  ['Success probability',v=>v>0.99,'A faithful Toffoli, which needs two-qubit errors well under a per cent. This is why the decomposition cost matters so much.'],
  ['Success probability',(v,p)=>p.n<50,'Few trajectories sampled, so this estimate carries a visible statistical error of its own.']]});

A('electron-nuclear-bell',{page:'qis_entanglement',
 try:'lower the initial polarization past a third and watch the state stop being entangled.',
 ok:'A pseudo-pure state polarized enough that the pair is genuinely entangled.',
 start:'Substantial concurrence, so this is a genuinely entangled electron-nuclear pair rather than a classical imitation of one.',
 rules:[
  ['Separability threshold \u03b5 = 1/3',v=>typeof v==='string'&&v.indexOf('not')>=0,'Below the threshold the state is separable, however good the pulses are: a pseudo-pure state built from low polarization only looks entangled.'],
  ['Concurrence',v=>v>0.5,'Substantial concurrence, so this is a genuinely entangled electron-nuclear pair rather than a classical imitation of one.'],
  ['Concurrence',v=>v<0.1,'Little entanglement left. Polarization and coherence both enter directly, and in an electron-nuclear pair the electron is usually the weak link.'],
  ['Expected phase frequency (cycles/step)',(v,p)=>p.T2<1,'A coherence time of under a microsecond, which is short next to the radiofrequency pulses this experiment needs.']]});

A('ghz',{page:'qis_entanglement',
 try:'add qubits and watch the fidelity fall faster than the number of gates suggests.',
 ok:'A GHZ state above the half-fidelity threshold, so the entanglement is genuinely N-partite.',
 start:'A good GHZ state. The coherence is the fragile half of this number: it decays as the number of qubits grows.',
 rules:[
  ['Genuine N-partite entanglement (F > \u00bd)',v=>typeof v==='string'&&v.indexOf('no')>=0,'The fidelity has fallen below a half, so genuine multipartite entanglement can no longer be certified. That threshold is the usual criterion.'],
  ['GHZ fidelity (populations + coherence)/2',v=>v>0.95,'A good GHZ state. The coherence is the fragile half of this number: it decays as the number of qubits grows.'],
  ['Fringe period (\u00b0)',(v,p)=>p.n>5,'A fast parity fringe, because its period falls as one over the number of qubits. Resolving it is the measurement, and it gets harder with every qubit added.'],
  ['GHZ fidelity (populations + coherence)/2',(v,p)=>p.e>0.05,'A two-qubit error of several per cent. GHZ preparation is a chain of them, so the fidelity falls geometrically.']]});

A('w-state',{page:'qis_entanglement',
 try:'add qubits and watch the pairwise entanglement of the W state thin out.',
 ok:'A W state keeps pairwise entanglement where a GHZ state has none at all.',
 start:'None at all: trace out one qubit of a GHZ state and the rest is a classical mixture. The entanglement lives in the whole, not in the pairs. Exactly two over the number of qubits, which is the W state’s signature: entanglement spread thinly across every pair.',
 rules:[
  ['Pairwise concurrence in GHZ',v=>v<1e-9,'None at all: trace out one qubit of a GHZ state and the rest is a classical mixture. The entanglement lives in the whole, not in the pairs.'],
  ['Pairwise concurrence in W (theory 2/N)',(v,p)=>Math.abs(v-2/p.n)<0.01,'Exactly two over the number of qubits, which is the W state\u2019s signature: entanglement spread thinly across every pair.'],
  ['Pairwise concurrence in W (theory 2/N)',(v,p)=>p.n>5,'With this many qubits the pairwise entanglement is small, but it is still there, and it survives the loss of a qubit as GHZ entanglement does not.'],
  ['Pairwise concurrence in W (theory 2/N)',(v,p)=>p.n===3,'Three qubits, the smallest case where W and GHZ states are genuinely different kinds of entanglement.']]});

A('mermin-ghz',{page:'qis_entanglement',
 try:'lower the visibility and watch the violation disappear at a sharp threshold.',
 ok:'A violation of the classical bound by a wide margin, which no local model can reach.',
 start:'Above the classical bound. Unlike the two-qubit case, this test fails for local models on a single run rather than only on average: that is what makes it so stark.',
 rules:[
  ['M = \u27e8XXX\u27e9\u2212\u27e8XYY\u27e9\u2212\u27e8YXY\u27e9\u2212\u27e8YYX\u27e9',(v,p,m)=>v>m['Classical bound'],'Above the classical bound. Unlike the two-qubit case, this test fails for local models on a single run rather than only on average: that is what makes it so stark.'],
  ['M = \u27e8XXX\u27e9\u2212\u27e8XYY\u27e9\u2212\u27e8YXY\u27e9\u2212\u27e8YYX\u27e9',(v,p,m)=>v<=m['Classical bound'],'No violation at this visibility. The threshold is sharp: half the visibility is enough to lose the whole argument.'],
  ['M = \u27e8XXX\u27e9\u2212\u27e8XYY\u27e9\u2212\u27e8YXY\u27e9\u2212\u27e8YYX\u27e9',v=>v>3.9,'Close to the algebraic maximum of four, which is twice the classical bound: the largest contradiction quantum mechanics offers here.'],
  ['Classical bound',(v,p)=>p.v<0.5,'Below half visibility the state is too mixed for any such argument.']]});

A('teleportation',{page:'qis_entanglement',
 try:'depolarize the shared pair and watch the fidelity fall towards the classical limit.',
 ok:'Teleportation well above the classical limit, so the shared pair is doing real work.',
 start:'Well above the classical limit. The state is reconstructed without ever travelling, and no copy of it exists along the way.',
 rules:[
  ['Output fidelity',(v,p,m)=>v<=m['Classical limit'],'At or below two thirds, which is what guessing and sending a classical description achieves. Below this threshold the entanglement has bought nothing.'],
  ['Output fidelity',v=>v>0.95,'Well above the classical limit. The state is reconstructed without ever travelling, and no copy of it exists along the way.'],
  ['Average over inputs',(v,p,m)=>Math.abs(v-m['Output fidelity'])>0.02,'This particular input does better or worse than the average, which says the channel is not symmetric: a depolarizing channel would treat every input alike.'],
  ['Output fidelity',(v,p)=>p.e>0.5,'The shared pair is more noise than entanglement at this point.']]});

A('dense-coding',{page:'qis_entanglement',
 try:'add channel noise and watch the capacity fall below the classical one bit.',
 ok:'Two bits carried by one qubit, which only a shared entangled pair makes possible.',
 start:'Above one bit per qubit, which is the classical ceiling. The second bit rides on the entanglement that was shared in advance.',
 rules:[
  ['Capacity (bits per qubit)',v=>v>1,'Above one bit per qubit, which is the classical ceiling. The second bit rides on the entanglement that was shared in advance.'],
  ['Capacity (bits per qubit)',v=>v<1,'Below one bit per qubit, so the noise has taken the advantage away: sending the bit classically would do better.'],
  ['Decoding success',v=>v>0.99,'Almost perfect decoding. The four Bell states are orthogonal, so with a clean channel the two bits are read without ambiguity.'],
  ['Decoding success',(v,p)=>p.e>0.3,'Heavy depolarization. The Bell states are no longer distinguishable, and the protocol degrades to guessing.']]});

A('entanglement-swapping',{page:'qis_entanglement',
 try:'lower the quality of the Bell measurement and watch the swapped pair suffer most.',
 ok:'Two pairs swapped into one, with the output quality the product of what went in.',
 start:'The output is worse than the product of the two inputs, which is the Bell measurement taking its share. In a repeater chain this is what accumulates. A usable swapped pair, which is what a repeater node has to deliver before the next link can be built on it.',
 rules:[
  ['Output Werner parameter',(v,p)=>v<p.v1*p.v2,'The output is worse than the product of the two inputs, which is the Bell measurement taking its share. In a repeater chain this is what accumulates.'],
  ['Concurrence',v=>v<0.01,'The swapped pair is no longer entangled. A repeater chain fails exactly here, which is why distillation is part of every realistic scheme.'],
  ['Output fidelity (1+3w)/4',v=>v>0.9,'A usable swapped pair, which is what a repeater node has to deliver before the next link can be built on it.'],
  ['Output Werner parameter',(v,p)=>p.m<0.9,'A poor Bell measurement. It sits at the centre of the protocol, so its quality enters the output directly.']]});

A('distillation',{page:'qis_entanglement',
 try:'start below a half and watch no number of rounds help.',
 ok:'Distillation is working: a few rounds take a middling pair close to pure, at a cost in pairs.',
 start:'The DEJMPS protocol converges faster than the original one, because it uses the structure of the state rather than first twirling it to a Werner form. A hundred pairs for one. Distillation buys quality with quantity, and the exchange rate is steep.',
 rules:[
  ['DEJMPS fidelity',(v,p,m)=>v>m['BBPSSW fidelity']+0.02,'The DEJMPS protocol converges faster than the original one, because it uses the structure of the state rather than first twirling it to a Werner form.'],
  ['Pairs consumed per output (DEJMPS)',v=>v>100,'A hundred pairs for one. Distillation buys quality with quantity, and the exchange rate is steep.'],
  ['DEJMPS fidelity',v=>v>0.999,'Essentially pure, which is what makes a long repeater chain possible at all.'],
  ['BBPSSW fidelity',(v,p)=>p.F<0.55,'Starting barely above a half. Distillation needs a fidelity above the threshold to work at all, and near it the yield collapses.']]});

A('qkd',{page:'qis_entanglement',
 try:'let an eavesdropper intercept a fraction and watch the error rate rise with it.',
 ok:'A low error rate and a healthy secret fraction, with the Bell parameter still violating its bound.',
 start:'A low error rate and a healthy secret fraction, with the Bell parameter still violating its bound.',
 rules:[
  ['Secret fraction 1\u22122h(Q)',v=>v<=0,'No secret key can be extracted at this error rate. Around eleven per cent the protocol gives up, which is the whole point: it fails safely rather than silently.'],
  ['Quantum bit error rate',(v,p)=>p.eve>20,'A large intercepted fraction, and the error rate shows it. Eavesdropping cannot be hidden, because measuring the states disturbs them.'],
  ['CHSH S for E91 at this error',v=>v<2,'The Bell parameter is below the classical bound, so the entanglement-based version can no longer certify the channel.'],
  ['Sifted bits',(v,p)=>v<200,'Few sifted bits. Finite-size effects then dominate the security analysis, and the asymptotic secret fraction overstates what you really have.']]});

A('swap-test',{page:'qis_entanglement',
 try:'make the two states orthogonal and watch the test become a coin toss.',
 ok:'A clean overlap measurement, whose precision is set by the number of shots.',
 start:'A clean overlap measurement, whose precision is set by the number of shots.',
 rules:[
  ['P(0)',v=>Math.abs(v-0.5)<0.02,'The two states are orthogonal, so the test is a fair coin. That is how it reports zero overlap.'],
  ['P(0)',v=>v>0.99,'The two states are nearly identical, and the test says so without ever measuring either of them directly.'],
  ['Shot-noise error of overlap',(v,p,m)=>v>0.1*m['Overlap |\u27e8\u03c8|\u03c6\u27e9|\u00b2'],'The uncertainty is a tenth of the overlap itself, so this estimate is coarse. The shot noise falls only as the square root of the number of shots.'],
  ['Shot-noise error of overlap',(v,p)=>p.n<100,'Very few shots for a probability measurement.']]});

A('electron-nuclear-memory',{page:'qis_entanglement',
 try:'lower the transfer fidelity and watch the break-even time move out.',
 ok:'The nuclear memory outlives the electron by a wide margin, which is what makes the transfer worth its cost.',
 start:'Break-even comes early, so almost the whole nuclear coherence time is usable. The two transfers cost a fixed fraction, and the storage repays it quickly. The nucleus holds coherence orders of magnitude longer than the electron. That difference is why hybrid registers are built this way: the electron talks, the nucleus remembers.',
 rules:[
  ['Break-even storage time (ms)',(v,p,m)=>v<0.01*p.T2n,'Break-even comes early, so almost the whole nuclear coherence time is usable. The two transfers cost a fixed fraction, and the storage repays it quickly.'],
  ['Storage gain T\u2082n/T\u2082e',v=>v>100,'The nucleus holds coherence orders of magnitude longer than the electron. That difference is why hybrid registers are built this way: the electron talks, the nucleus remembers.'],
  ['Round-trip coherence at t = 0',v=>v<0.6,'The two transfers alone cost nearly half the coherence, so the memory has to be very long-lived to be worth using.'],
  ['Break-even storage time (ms)',(v,p)=>p.tm<v,'Your longest storage is shorter than break-even, so the memory loses to simply keeping the state on the electron.']]});

/* Spin Academy: algorithms and error correction */

A('pseudopure',{page:'qis_algorithms',
 try:'switch to the heteronuclear pair and watch the usable excess change with the ratio.',
 ok:'A pseudo-pure state: three levels flattened to a background, with the excess carrying the computation.',
 start:'The three background levels are exactly equal, which is the condition for the state to behave like a pure one under any unitary.',
 rules:[
  ['Spread of the three background levels',v=>Math.abs(v)<1e-6,'The three background levels are exactly equal, which is the condition for the state to behave like a pure one under any unitary.'],
  ['Spread of the three background levels',v=>Math.abs(v)>0.01,'The background is not flat, so this is not a proper pseudo-pure state: the residue will appear as spurious signal.'],
  ['Pseudo-pure excess / thermal |00\u27e9 deviation',v=>v<0.5,'Half the available deviation or less survives the preparation, which is the usual cost of making an ensemble look pure.'],
  ['Pseudo-pure excess / thermal |00\u27e9 deviation',(v,p)=>p.J<10,'A small coupling makes the preparation slow, and this state has to be built before the computation even starts.']]});

A('temporal-averaging',{page:'qis_algorithms',
 try:'change one population and watch the averaged excess follow.',
 ok:'Three experiments averaged into one effective pure state, with no spatial labelling needed.',
 start:'A larger excess than any single experiment carries, gathered by cycling the populations and adding the results.',
 rules:[
  ['Pure-state excess',v=>v>1,'A larger excess than any single experiment carries, gathered by cycling the populations and adding the results.'],
  ['Pure-state excess',v=>v<0.1,'Little excess left. Temporal averaging cannot create polarization: it only rearranges what is there.'],
  ['Pure-state excess',(v,p)=>Math.abs(p.a+p.b)>0.5,'The two populations do not cancel, so the average will keep a residue that behaves like an extra signal.'],
  ['Pure-state excess',(v,p)=>p.c<0.2,'The starting deviation is small, and everything downstream is proportional to it.']]});

A('deutsch-jozsa',{page:'qis_algorithms',
 try:'choose a constant function and watch the all-zeros outcome become certain.',
 ok:'One query decides what a classical computer would need many to settle.',
 start:'One query decides what a classical computer would need many to settle.',
 rules:[
  ['Decision',v=>typeof v==='string'&&v.indexOf('constant')>=0,'Constant: all the amplitude returns to the all-zeros state. One query suffices, where a classical worst case needs more than half the inputs.'],
  ['P(all zeros)',(v,p)=>v>0.1&&v<0.9,'An ambiguous outcome, which should not happen in the ideal algorithm: the gate errors are large enough to blur a decision that is meant to be certain.'],
  ['Classical worst case (calls)',(v,p)=>p.n>4,'With this many inputs the classical worst case grows exponentially while the quantum cost stays at one. The promise is what makes that possible.'],
  ['P(all zeros)',(v,p)=>p.e>0.05,'An error of several per cent per two-qubit gate. The algorithm is exact in principle, so everything you see away from certainty is noise.']]});

A('bernstein-vazirani',{page:'qis_algorithms',
 try:'add qubits and watch the classical cost grow while the quantum cost stays at one.',
 ok:'The hidden string read in a single query, with the success probability set by the gate errors.',
 start:'A classical computer needs one query per bit; this needs one query in total. The separation is modest but exact. A clean single-query recovery of the whole string.',
 rules:[
  ['Success probability',v=>v<0.5,'The string is recovered less than half the time, so the noise has destroyed the interference the algorithm rests on.'],
  ['Classical queries',(v,p)=>v===p.n,'A classical computer needs one query per bit; this needs one query in total. The separation is modest but exact.'],
  ['Success probability',v=>v>0.95,'A clean single-query recovery of the whole string.'],
  ['Hidden string',(v,p)=>p.s===0,'A string of all zeros, which the algorithm returns as the all-zeros outcome: correct, and indistinguishable from the state never having been touched.']]});

A('simon',{page:'qis_algorithms',
 try:'change the hidden period and watch the allowed outcomes change with it.',
 ok:'The outcomes are confined to the strings orthogonal to the hidden period, which is what makes it recoverable.',
 start:'Exactly half the strings can appear: those orthogonal to the period. Each measurement gives one linear equation, and about n of them pin the period down.',
 rules:[
  ['Allowed outputs',(v,p)=>v===Math.pow(2,p.n-1),'Exactly half the strings can appear: those orthogonal to the period. Each measurement gives one linear equation, and about n of them pin the period down.'],
  ['Allowed outputs',(v,p)=>p.n>4,'With this many qubits the classical cost grows exponentially, which is the sharpest separation on this page.'],
  ['Hidden period',(v,p)=>p.s>=Math.pow(2,p.n),'The period does not fit in this many qubits, so it is being truncated.'],
  ['Allowed outputs',(v,p)=>p.n===2,'The smallest case, where there is little to see: the separation only becomes interesting with more qubits.']]});

A('qft',{page:'qis_algorithms',
 try:'drop the small rotations and watch the transform stay almost perfect.',
 ok:'A clean transform, with the peaks where the periodicity of the input puts them.',
 start:'A clean transform, with the peaks where the periodicity of the input puts them.',
 rules:[
  ['Fidelity of approximate QFT',v=>v<0.99,'Dropping the small rotations has cost real fidelity here. Usually it costs almost nothing, which is why the approximate transform is the one that gets implemented.'],
  ['Fidelity of approximate QFT',(v,p)=>v>0.999&&p.cut<p.n,'Rotations have been dropped and the transform is still essentially exact. The small-angle gates contribute almost nothing, and leaving them out turns a quadratic cost into something close to linear.'],
  ['Expected peak spacing N/r',(v,p)=>p.r>Math.pow(2,p.n)/2,'A period longer than half the register, so there are not enough samples to show it: the transform will not resolve this periodicity.'],
  ['Two-qubit rotations used',(v,p)=>v>20,'Many controlled rotations. The full transform costs a number that grows with the square of the register, which is the reason the approximation exists.']]});

A('phase-estimation',{page:'qis_algorithms',
 try:'add counting qubits and watch the resolution double with each one.',
 ok:'A good estimate of the phase, with the resolution set by the number of counting qubits.',
 start:'The estimate is within half a bin, which is the best this register can do without additional rounds.',
 rules:[
  ['P(within 1/2\u1d57)',v=>v<0.4,'The estimate falls in the right bin less than half the time, which is below what the algorithm promises: the noise is eating the interference.'],
  ['Error',(v,p)=>v<1/Math.pow(2,p.t+1),'The estimate is within half a bin, which is the best this register can do without additional rounds.'],
  ['Best estimate',(v,p)=>Math.abs(p.ph*Math.pow(2,p.t)-Math.round(p.ph*Math.pow(2,p.t)))<0.01,'The phase happens to be exactly representable in this many bits, so the estimate is exact and the distribution is a single spike. A general phase spreads over neighbouring bins.'],
  ['P(within 1/2\u1d57)',(v,p)=>p.e>0.05,'Several per cent of error per gate, and phase estimation is a deep circuit: the counting register accumulates all of it.']]});

A('shor',{page:'qis_algorithms',
 try:'choose a base whose order is odd and watch the run fail even when the period is found.',
 ok:'The order is found and the factors follow, which is the whole of the algorithm in one run.',
 start:'The order is found and the factors follow, which is the whole of the algorithm in one run.',
 rules:[
  ['Success probability per run',v=>v<0.4,'Less than two runs in five succeed, which is normal: a useful order has to be even and must not give a trivial factor. The algorithm is repeated until it works.'],
  ['True order r',v=>v%2===1,'An odd order, which gives no factors at all by this route. A different base is needed.'],
  ['Factors found',(v,p)=>typeof v==='string'&&v.indexOf('\u00d7')<0,'No factors from this base: the order was odd or the power turned out to be the trivial case.'],
  ['True order r',(v,p)=>p.t<2*Math.log2(p.N),'Too few counting qubits for this number. The usual rule is about twice the number of bits, so that the order can be read unambiguously.']]});

A('vqe',{page:'qis_algorithms',
 try:'cut the shots and watch the optimizer wander in the noise.',
 ok:'The variational energy is within a fraction of a millihartree of the exact one.',
 start:'Inside chemical accuracy, which is the target this whole family of algorithms is measured against.',
 rules:[
  ['Error (mHa)',v=>Math.abs(v)<1,'Inside chemical accuracy, which is the target this whole family of algorithms is measured against.'],
  ['Error (mHa)',v=>Math.abs(v)>10,'Well outside chemical accuracy. Either the optimizer has not converged or the shot noise is larger than the energy differences it is chasing.'],
  ['VQE energy (Ha)',(v,p,m)=>v<m['Exact ground energy (Ha)']-1e-9,'The variational energy has fallen below the exact one, which no true variational estimate can do: this is shot noise in the energy evaluation, not a better state.'],
  ['Error (mHa)',(v,p)=>p.n>0&&p.n<1500,'Not many shots per term. The gradient is then largely noise, and the optimizer takes a random walk rather than a descent.']]});

A('qaoa',{page:'qis_algorithms',
 try:'add layers and watch the approximation ratio climb towards one.',
 ok:'A good approximation ratio at this depth, with real probability of hitting the optimum.',
 start:'A single layer. The one-layer performance on a ring is a classic benchmark, and the gain from each additional layer falls away quickly.',
 rules:[
  ['Approximation ratio',v=>v>0.95,'Close to the maximum cut. On a small graph a shallow circuit can get very close, which is why the interesting question is how this scales.'],
  ['P(optimal cut)',v=>v<0.2,'The optimum is found rarely, so many repetitions are needed. The approximation ratio is an average, not a promise about any single shot.'],
  ['Approximation ratio',(v,p)=>p.p===1,'A single layer. The one-layer performance on a ring is a classic benchmark, and the gain from each additional layer falls away quickly.'],
  ['Maximum cut',(v,p)=>typeof p.g==='string'&&p.g.indexOf('Complete')>=0,'A complete graph, where every edge competes with every other: the hardest case here and the one where shallow circuits do worst.']]});

A('hhl',{page:'qis_algorithms',
 try:'make the matrix nearly singular and watch the success probability collapse.',
 ok:'A well-conditioned system solved with a reasonable chance of the ancilla cooperating.',
 start:'The quantum state matches the classical solution. It is a state, though, not a list of numbers: reading every component out would undo the advantage.',
 rules:[
  ['Condition number \u03ba',v=>v>10,'A poorly conditioned matrix. The runtime and the success probability both depend on this directly, and it is the main reason the algorithm\u2019s advantage is so often overstated.'],
  ['Ancilla success probability',v=>v<0.05,'The ancilla rarely succeeds, so most runs are discarded. Amplitude amplification helps, at a cost in depth.'],
  ['Fidelity with classical solution',v=>v>0.999,'The quantum state matches the classical solution. It is a state, though, not a list of numbers: reading every component out would undo the advantage.'],
  ['Fidelity with classical solution',v=>v<0.95,'The prepared state is not the solution, which at this size means the phase estimation inside is not resolving the eigenvalues.']]});

A('hamiltonian-simulation',{page:'qis_algorithms',
 try:'halve the step and watch the first-order error fall twice as fast as the second-order one.',
 ok:'A Trotter step small enough that both splittings are accurate, with second order clearly better.',
 start:'The symmetric splitting is substantially more accurate for the same number of steps, because its leading error term cancels.',
 rules:[
  ['Largest error, second order',(v,p,m)=>v<0.5*m['Largest error, first order'],'The symmetric splitting is substantially more accurate for the same number of steps, because its leading error term cancels.'],
  ['Largest error, first order',v=>v>0.3,'A large Trotter error. The step is too long for these couplings, and no amount of care elsewhere in the circuit will fix it.'],
  ['Step size',(v,p)=>v*Math.max(Math.abs(p.J),Math.abs(p.h))>1,'The step times the largest energy scale exceeds one, which is outside the regime where the Trotter expansion is controlled.'],
  ['Step size',(v,p)=>p.m>100,'Many steps, so the error is small and the circuit is deep. On real hardware that trade usually favours fewer steps than the error analysis suggests.']]});

A('quantum-walk',{page:'qis_algorithms',
 try:'add dephasing and watch the ballistic spread collapse to a diffusive one.',
 ok:'A ballistic spread, growing with the number of steps rather than with its square root.',
 start:'The quantum walk spreads several times further than the classical one. The walker amplitude interferes rather than accumulating probability, and the distance grows linearly with the steps.',
 rules:[
  ['Quantum spread \u03c3',(v,p,m)=>v>3*m['Classical spread \u221an'],'The quantum walk spreads several times further than the classical one. The walker amplitude interferes rather than accumulating probability, and the distance grows linearly with the steps.'],
  ['Quantum spread \u03c3',(v,p,m)=>v<1.5*m['Classical spread \u221an'],'The spread has fallen back to the classical scale, which is what dephasing does: each decohering step resets the interference.'],
  ['Quantum spread \u03c3',(v,p)=>p.d>0.3,'Heavy dephasing. The walk becomes diffusive after a few steps, whatever the coin does.'],
  ['Classical spread \u221an',(v,p)=>p.n<5,'Too few steps to distinguish the two behaviours: the difference only appears once the walk has had room to interfere.']]});

A('dqc1',{page:'qis_algorithms',
 try:'lower the ancilla polarization and watch the signal fall with it.',
 ok:'The normalised trace read from one clean qubit and a register in a completely mixed state.',
 start:'The measured value is the trace scaled by the ancilla polarization exactly. This is the model’s point: one clean qubit, no entanglement to speak of, and still a task with no known efficient classical algorithm.',
 rules:[
  ['Measured \u27e8X\u27e9',(v,p,m)=>Math.abs(v-p.a*m['Tr(U)/2\u207f'])<1e-6,'The measured value is the trace scaled by the ancilla polarization exactly. This is the model\u2019s point: one clean qubit, no entanglement to speak of, and still a task with no known efficient classical algorithm.'],
  ['Measured \u27e8X\u27e9',v=>Math.abs(v)<0.02,'Almost no signal. Either the trace is near zero or the ancilla carries little polarization.'],
  ['Tr(U)/2\u207f',(v,p)=>p.n>6,'With this many mixed qubits the state is almost entirely noise, which is the regime NMR computing always worked in.'],
  ['Measured \u27e8X\u27e9',(v,p)=>p.a<0.2,'Low ancilla polarization. The signal is proportional to it, so the number of repetitions goes as its square.']]});

A('repetition-code',{page:'qis_algorithms',
 try:'raise the physical error past a half and watch the code make matters worse.',
 ok:'The logical error is below the physical one, which is what a code has to do before it is worth anything.',
 start:'The logical error is below the physical one, so the code is helping. Three physical qubits buy one protected against a single bit flip.',
 rules:[
  ['Logical error probability 3p\u00b2\u22122p\u00b3',(v,p)=>v<p.p,'The logical error is below the physical one, so the code is helping. Three physical qubits buy one protected against a single bit flip.'],
  ['Logical error probability 3p\u00b2\u22122p\u00b3',(v,p)=>v>p.p,'The code is making things worse. Above a half the majority vote is wrong more often than right, and more qubits only amplify that.'],
  ['Fidelity of this encoded state',(v,p)=>typeof p.type==='string'&&p.type.indexOf('Phase')>=0,'The phase-flip code is the same circuit in the conjugate basis, which protects against the error the bit-flip code ignores. Neither protects against both, which is why Shor combined them.'],
  ['Fidelity of this encoded state',(v,p)=>Math.abs(p.th-90)<10,'An equal superposition is the state that exposes the code\u2019s blind side: a bit-flip code leaves its phase completely unprotected.']]});

A('stabilizer-codes',{page:'qis_algorithms',
 try:'raise the error rate towards the pseudo-threshold and watch the advantage disappear.',
 ok:'Well below the pseudo-threshold, so encoding is buying a real reduction in error.',
 start:'The encoded qubit fails less often than a bare one, which is the condition for error correction to be worth its overhead.',
 rules:[
  ['Logical error probability',(v,p)=>v<p.p,'The encoded qubit fails less often than a bare one, which is the condition for error correction to be worth its overhead.'],
  ['Logical error probability',(v,p)=>v>p.p,'Encoding is making things worse: above the pseudo-threshold the extra qubits and gates introduce more errors than they correct.'],
  ['Pseudo-threshold p \u2248',(v,p)=>p.p>0.5*v,'You are within a factor of two of the pseudo-threshold, where the advantage is small and the estimate itself is uncertain.'],
  ['Uncorrected single-qubit errors',v=>v>0,'Some single-qubit errors are not being corrected, which should not happen for a distance-three code unless two have landed at once.']]});

A('dfs',{page:'qis_algorithms',
 try:'raise the noise correlation towards one and watch the protected state outlive the others.',
 ok:'The decoherence-free subspace is holding coherence several times longer than a single spin.',
 start:'Several times the single-spin coherence, bought by encoding in a subspace the common noise cannot see. It needs no pulses at all. The other two-spin state decoheres faster than a single spin, because correlated noise adds for it rather than cancelling. The same noise protects one encoding and punishes the other.',
 rules:[
  ['DFS T\u2082* (\u00b5s)',(v,p,m)=>v>3*m['Single-spin T\u2082* (\u00b5s)'],'Several times the single-spin coherence, bought by encoding in a subspace the common noise cannot see. It needs no pulses at all.'],
  ['|00\u27e9+|11\u27e9 T\u2082* (\u00b5s)',(v,p,m)=>v<m['Single-spin T\u2082* (\u00b5s)'],'The other two-spin state decoheres faster than a single spin, because correlated noise adds for it rather than cancelling. The same noise protects one encoding and punishes the other.'],
  ['DFS T\u2082* (\u00b5s)',(v,p)=>p.c<0.5,'With the noise only weakly correlated there is no subspace to hide in: the protection is exactly as good as the correlation.'],
  ['DFS T\u2082* (\u00b5s)',(v,p)=>p.c<0,'Anticorrelated noise turns the protection around: the state that was protected is now the exposed one.']]});

A('zero-noise-extrapolation',{page:'qis_algorithms',
 try:'deepen the circuit and watch the extrapolation reach further and trust itself less.',
 ok:'Extrapolation recovers most of the lost signal, with the higher-order fits reaching closer to the true value.',
 start:'The higher-order extrapolation is closer to the true value than the linear one, as it should be when the noise scaling is smooth. The extrapolation has overshot past the true value. Mitigation amplifies the statistical error along with the signal, and the overshoot is how that shows.',
 rules:[
  ['Richardson',(v,p,m)=>Math.abs(v-1)<Math.abs(m['Linear']-1),'The higher-order extrapolation is closer to the true value than the linear one, as it should be when the noise scaling is smooth.'],
  ['Exponential',v=>v>1.02,'The extrapolation has overshot past the true value. Mitigation amplifies the statistical error along with the signal, and the overshoot is how that shows.'],
  ['Unmitigated \u27e8O\u27e9 (true value 1)',v=>v<0.3,'Little signal is left to extrapolate from. Beyond this point mitigation needs an impractical number of shots.'],
  ['Unmitigated \u27e8O\u27e9 (true value 1)',(v,p)=>p.n<2000,'Few shots. Zero-noise extrapolation multiplies the variance of what it is given, so it is expensive in exactly this resource.']]});

/* Optics Academy: rays */

A('snell',{page:'optics_rays',
 try:'raise the angle of incidence and watch the paraxial estimate drift away from the exact answer.',
 ok:'A clean refraction, with only a few per cent of the light turned back at the surface.',
 start:'There is no critical angle going this way: light entering the denser medium always finds a refracted direction. The critical angle exists only on the way out.',
 rules:[
  ['Critical angle (\u00b0)',v=>typeof v==='string'&&v.indexOf('none')>=0,'There is no critical angle going this way: light entering the denser medium always finds a refracted direction. The critical angle exists only on the way out.'],
  ['Paraxial estimate (\u00b0)',(v,p,m)=>Math.abs(v-m['Refraction angle (\u00b0)'])>2,'The small-angle estimate is now off by more than two degrees. Replacing the sine by the angle is what paraxial optics does, and this is where that approximation begins to cost.'],
  ['Reflected, unpolarized (%)',v=>v>20,'A fifth of the light or more is reflected rather than refracted. Near grazing incidence a surface becomes a mirror, whatever it is made of.'],
  ['Refraction angle (\u00b0)',(v,p)=>p.n2<p.n1,'Going from dense to rare, so the ray bends away from the normal and there is an angle beyond which it cannot leave at all.']]});

A('fermat',{page:'optics_rays',
 try:'move the crossing point by hand and watch every other path take longer.',
 ok:'The path that the light takes is the quickest one, and Snell\u2019s law falls out of it.',
 start:'The two invariants agree to six figures. Snell’s law is not an extra assumption here: it is what minimizing the travel time gives. The bent path beats the straight one. The straight line is shorter in distance but spends more of itself in the slow medium.',
 rules:[
  ['n\u2082 sin \u03b8\u2082',(v,p,m)=>Math.abs(v-m['n\u2081 sin \u03b8\u2081'])<1e-6,'The two invariants agree to six figures. Snell\u2019s law is not an extra assumption here: it is what minimizing the travel time gives.'],
  ['Travel time (ps)',(v,p,m)=>v<m['Straight line (ps)'],'The bent path beats the straight one. The straight line is shorter in distance but spends more of itself in the slow medium.'],
  ['Crossing point (mm)',(v,p)=>v<0.1*p.d||v>0.9*p.d,'The crossing has moved close to one end, which happens when the two media differ strongly or the geometry is lopsided.'],
  ['Travel time (ps)',(v,p)=>Math.abs(p.n1-p.n2)<0.01,'With the two indices almost equal there is nothing to bend for, and the quickest path is very nearly the straight one.']]});

A('total-internal-reflection',{page:'optics_rays',
 try:'close the gap towards nothing and watch the frustrated reflection hand the light across.',
 ok:'Beyond the critical angle, yet a quarter of the light still crosses the gap: the evanescent wave reaches the far side.',
 start:'The reflection is total and light crosses the gap all the same. The field outside does not stop at the surface; it falls away over a fraction of a wavelength, and a second surface inside that reach picks it up.',
 rules:[
  ['Tunnelled through the gap, s (%)',(v,p,m)=>v>10&&p.th>m['Critical angle (\u00b0)'],'The reflection is total and light crosses the gap all the same. The field outside does not stop at the surface; it falls away over a fraction of a wavelength, and a second surface inside that reach picks it up.'],
  ['Tunnelled through the gap, p (%)',(v,p,m)=>Math.abs(v-m['Tunnelled through the gap, s (%)'])>5,'The two polarizations cross the gap by noticeably different amounts, which is what makes frustrated reflection useful for polarizing beam splitters.'],
  ['Intensity penetration depth (nm)',(v,p)=>p.g>4*v,'The gap is several penetration depths wide, so almost nothing gets across: the transmission falls exponentially with the gap.'],
  ['Critical angle (\u00b0)',(v,p)=>p.th<v,'Below the critical angle, so this is ordinary refraction and the reflection is not total at all.']]});

A('plane-plate',{page:'optics_rays',
 try:'tilt the plate further and watch the small-angle estimate fall behind.',
 ok:'A tilted plate shifts the beam sideways without changing its direction.',
 start:'The small-angle estimate is more than a fifth out. It assumes the tilt is gentle, and at this angle the exact expression is the one to use. A plate in a converging beam pushes the focus back by about a third of its thickness, and that shift carries spherical aberration with it.',
 rules:[
  ['Small-angle estimate (mm)',(v,p,m)=>Math.abs(v-m['Lateral displacement (mm)'])>0.2*v,'The small-angle estimate is more than a fifth out. It assumes the tilt is gentle, and at this angle the exact expression is the one to use.'],
  ['Lateral displacement (mm)',(v,p)=>v>0.5*p.t,'The sideways shift is a large fraction of the plate thickness, which is the regime where a tilted window stops being a harmless piece of glass in a beam path.'],
  ['Focus shift, paraxial (mm)',(v,p)=>v>0.3*p.t,'A plate in a converging beam pushes the focus back by about a third of its thickness, and that shift carries spherical aberration with it.'],
  ['Refractive index',(v,p)=>p.th<5,'Almost normal incidence: the plate shifts the focus but hardly displaces the beam.']]});

A('prism',{page:'optics_rays',
 try:'sweep the angle of incidence and watch the deviation pass through its minimum.',
 ok:'Working within a degree of minimum deviation, where the ray passes symmetrically through the prism.',
 start:'Within a twentieth of a degree of minimum deviation. This is where the prism is least sensitive to how it is aligned, which is why spectrometers are set up here. A low Abbe number means strong dispersion: this glass spreads the spectrum widely, which is what a dispersing prism wants and what a lens does not.',
 rules:[
  ['Deviation at 587.6 nm (\u00b0)',(v,p,m)=>Math.abs(v-m['Minimum deviation (\u00b0)'])<0.05,'Within a twentieth of a degree of minimum deviation. This is where the prism is least sensitive to how it is aligned, which is why spectrometers are set up here.'],
  ['Deviation at 587.6 nm (\u00b0)',(v,p,m)=>v>m['Minimum deviation (\u00b0)']+2,'More than two degrees above the minimum, so the prism is being used off its symmetric setting and the beam is distorted as well as deviated.'],
  ['Abbe number',v=>v<30,'A low Abbe number means strong dispersion: this glass spreads the spectrum widely, which is what a dispersing prism wants and what a lens does not.'],
  ['Index n_d',(v,p)=>p.A>Math.asin(1/v)*2*180/Math.PI-1,'The apex angle is close to the limit for this glass. Beyond it the ray strikes the second face past its critical angle and never leaves.']]});

A('spherical-mirror',{page:'optics_rays',
 try:'bring the object inside the focal length and watch the image turn virtual.',
 ok:'A real inverted image, half the size, formed between the focus and the centre of curvature.',
 start:'A real inverted image, half the size, formed between the focus and the centre of curvature.',
 rules:[
  ['Image',v=>typeof v==='string'&&v.indexOf('virtual')>=0,'A virtual image: the rays diverge after the mirror and only appear to come from behind it. No screen will catch this one.'],
  ['Magnification',v=>Math.abs(v)>2,'The image is more than twice the object. A concave mirror used this close is a magnifier, and the price is that the image is virtual or very far away.'],
  ['Image distance (mm)',(v,p)=>Math.abs(v)>5000,'The image has run off almost to infinity, which means the object is sitting very near the focal point.'],
  ['Focal length (mm)',(v,p)=>p.H>0.3*Math.abs(p.R),'The aperture is a large fraction of the radius, so the paraxial focal length is only part of the story: the outer rays of a spherical mirror cross nearer the surface.']]});

A('thin-lens',{page:'optics_rays',
 try:'move the object inside the focal length and watch the magnifier appear.',
 ok:'A real inverted image, reduced, at the distance the thin-lens equation gives.',
 start:'A real inverted image, reduced, at the distance the thin-lens equation gives.',
 rules:[
  ['Image',(v,p)=>typeof v==='string'&&v.indexOf('virtual')>=0&&p.so<p.f,'Inside the focal length the image is virtual, upright and enlarged. This is the magnifying glass, and the eye does the rest of the work.'],
  ['Magnification',(v,p)=>Math.abs(Math.abs(v)-1)<0.02,'Unit magnification, which happens when object and image each sit two focal lengths away: the shortest possible distance between them for a single lens.'],
  ['Power (dioptre)',v=>Math.abs(v)>50,'A very short focal length. Such a lens bends the light hard, and with it comes aberration out of all proportion to its size.'],
  ['Image distance (mm)',(v,p)=>typeof p.ty==='string'&&p.ty.indexOf('Diverging')>=0,'A diverging lens gives a virtual, upright, reduced image wherever the object is: there is no case in which it forms a real one from a real object.']]});

A('ray-matrices',{page:'optics_rays',
 try:'separate the lenses by the sum of their focal lengths and watch the system become a telescope.',
 ok:'A two-lens system with its principal planes well outside the glass, which is what a telephoto does.',
 start:'The focus sits much closer than the effective focal length suggests, which is the telephoto trick: a long focal length in a short barrel. The principal plane is a long way from the glass. It is a construction, not a place: rays do not bend there, but the thin-lens formulas work if measured from it.',
 rules:[
  ['Determinant',v=>Math.abs(v-1)>1e-6,'The determinant has drifted from one, which should not happen in air: the matrix of any lossless system between media of the same index has unit determinant.'],
  ['Effective focal length (mm)',(v,p)=>!Number.isFinite(v)||Math.abs(v)>1e5,'The system has no focus: parallel light leaves parallel. Separating the lenses by the sum of their focal lengths makes an afocal telescope.'],
  ['Back focal distance (mm)',(v,p,m)=>Math.abs(v)<0.5*Math.abs(m['Effective focal length (mm)']),'The focus sits much closer than the effective focal length suggests, which is the telephoto trick: a long focal length in a short barrel.'],
  ['Rear principal plane from lens 2 (mm)',v=>Math.abs(v)>100,'The principal plane is a long way from the glass. It is a construction, not a place: rays do not bend there, but the thin-lens formulas work if measured from it.']]});

A('thick-lens',{page:'optics_rays',
 try:'thicken the lens and watch the thin-lens value drift away from the real focal length.',
 ok:'A thick lens whose focal length differs from the thin-lens formula by a couple of per cent.',
 start:'A thick lens whose focal length differs from the thin-lens formula by a couple of per cent.',
 rules:[
  ['Thin-lens value (mm)',(v,p,m)=>Math.abs(v-m['Focal length (mm)'])>0.05*v,'The thin-lens formula is more than five per cent out. The centre thickness matters once it is no longer small next to the radii.'],
  ['Exact, lowest ray (mm)',(v,p,m)=>Math.abs(v-m['Back focal distance (mm)'])>0.01*Math.abs(v),'The real ray crosses the axis away from the paraxial focus, which is spherical aberration: the outer zones of a single lens focus short.'],
  ['Focal length (mm)',(v,p)=>Math.abs(v)>1000,'A nearly flat lens with very little power, where small errors in the radii change the focal length enormously.'],
  ['Refractive index',(v,p)=>p.R1>0&&p.R2>0||p.R1<0&&p.R2<0,'Both surfaces curve the same way, so this is a meniscus. Its power comes from the difference between the radii, which makes it a gentle corrector rather than a strong lens.']]});

A('spherical-aberration',{page:'optics_rays',
 try:'find the best shape factor and watch the spot shrink without changing the focal length.',
 ok:'A lens close to its best bending, though still far from the diffraction limit at this aperture.',
 start:'The spot is an order of magnitude larger than the Airy disc: this is a geometrical blur, and no amount of refocusing will remove it.',
 rules:[
  ['Smallest RMS spot radius (\u00b5m)',(v,p,m)=>v<2*m['Airy radius (\u00b5m)'],'The spot is within a factor of two of the diffraction limit, so this lens is nearly as good as its aperture allows.'],
  ['Smallest RMS spot radius (\u00b5m)',(v,p,m)=>v>10*m['Airy radius (\u00b5m)'],'The spot is an order of magnitude larger than the Airy disc: this is a geometrical blur, and no amount of refocusing will remove it.'],
  ['Best shape factor',(v,p)=>Math.abs(p.q-v)>0.5,'The lens is bent well away from its best shape. Bending a lens changes its aberration without changing its power, which is the cheapest correction there is.'],
  ['Longitudinal aberration at the edge (mm)',(v,p)=>Math.abs(v)>0.02*p.f,'The edge of the beam focuses a long way from the centre of it, which is why fast single lenses are stopped down before they are trusted.']]});

A('chromatic-aberration',{page:'optics_rays',
 try:'pair the glasses differently and watch the doublet\u2019s colour error vanish.',
 ok:'An achromatic pair: the blue and red foci are brought together, and the focal length is unchanged.',
 start:'The doublet has cancelled the colour error of the singlet almost entirely. Two glasses of different dispersion, one positive and one negative, is all it takes. The singlet’s blue and red foci differ by more than a per cent of the focal length, which is visible as coloured fringes on anything with contrast.',
 rules:[
  ['Doublet focus shift F\u2013C (mm)',(v,p,m)=>Math.abs(v)<0.01*Math.abs(m['Singlet focus shift F\u2013C (mm)']),'The doublet has cancelled the colour error of the singlet almost entirely. Two glasses of different dispersion, one positive and one negative, is all it takes.'],
  ['Singlet focus shift F\u2013C (mm)',(v,p)=>Math.abs(v)>0.01*p.f,'The singlet\u2019s blue and red foci differ by more than a per cent of the focal length, which is visible as coloured fringes on anything with contrast.'],
  ['Abbe number, crown',(v,p,m)=>v-m['Abbe number, flint']<20,'The two glasses are too alike in dispersion: achromatizing them needs strong, opposite powers, and those bring their own aberrations.'],
  ['Flint focal length (mm)',(v,p)=>Math.abs(v)<Math.abs(p.f),'The negative element is stronger than the pair as a whole, which is normal: the achromat works by overcorrecting with the flint and letting the crown win on power.']]});

A('seidel-aberrations',{page:'optics_rays',
 try:'add defocus to a spherically aberrated wavefront and watch the spot tighten.',
 ok:'A wavefront error of about half a wave, which is around the limit of what the eye calls sharp.',
 start:'A wavefront error of about half a wave, which is around the limit of what the eye calls sharp.',
 rules:[
  ['RMS wavefront error (waves)',v=>v<0.075,'Inside the Mar\u00e9chal criterion of a fourteenth of a wave: this system is diffraction-limited, and the spot is set by the aperture rather than by the aberration.'],
  ['RMS spot radius (\u00b5m)',(v,p,m)=>v<m['Airy radius (\u00b5m)'],'The geometrical spot is smaller than the Airy disc, so ray tracing no longer describes what is seen: the diffraction pattern does.'],
  ['Centroid shift (\u00b5m)',v=>Math.abs(v)>1,'The spot has moved off axis as well as spread, which is the signature of coma and distortion rather than spherical aberration.'],
  ['RMS spot radius (\u00b5m)',(v,p)=>Math.abs(p.W)>8,'A large wavefront coefficient. The primary aberrations are a low-order description, and at this size the higher orders matter too.']]});

A('grin-lens',{page:'optics_rays',
 try:'set the length to a quarter pitch and watch the rod collimate from its own face.',
 ok:'A quarter-pitch rod: light from the front face leaves collimated, which is why these are used on fibre ends.',
 start:'The working distance is zero, so the focus sits on the end face itself. That is the quarter-pitch condition, and it is why these rods butt straight against a fibre.',
 rules:[
  ['Working distance (mm)',v=>Math.abs(v)<1e-6,'The working distance is zero, so the focus sits on the end face itself. That is the quarter-pitch condition, and it is why these rods butt straight against a fibre.'],
  ['NA on axis (approx.)',v=>v>0.5,'A high numerical aperture for a rod of this kind, which gathers light well and limits how far the gradient stays parabolic.'],
  ['Rod length (mm)',(v,p)=>p.P>0.5,'More than half a pitch: the ray has crossed the axis and is on its way back, so the rod relays an image rather than forming one.'],
  ['Focal length (mm)',(v,p)=>p.g*p.R>1,'The gradient times the radius is large, so the outer rays see a profile that is no longer well described by the parabolic approximation.']]});

A('mirage',{page:'optics_rays',
 try:'raise the temperature excess at the ground and watch the mirage come closer.',
 ok:'A hot layer deep enough to turn grazing rays back up: the road ahead carries a reflection of the sky.',
 start:'The mirage begins well inside the distance shown, which is what makes the far road look wet on a hot day.',
 rules:[
  ['Mirage starts at about (m)',(v,p)=>v<0.5*p.d,'The mirage begins well inside the distance shown, which is what makes the far road look wet on a hot day.'],
  ['Largest grazing angle reflected (\u00b0)',v=>v<0.1,'Only rays within a tenth of a degree of horizontal are turned back. A mirage is always a grazing effect, which is why it vanishes as you walk up to it.'],
  ['Index drop at the ground (10\u207b\u2076)',(v,p)=>p.dT<2,'With almost no temperature excess there is no index gradient to bend the rays, and the road looks like a road.'],
  ['Mirage starts at about (m)',(v,p)=>v>p.d,'The mirage would start beyond the distance shown: either the ground is not hot enough or the eye is too high.']]});

A('rainbow',{page:'optics_rays',
 try:'add a second internal reflection and watch the secondary bow appear, wider and reversed.',
 ok:'The primary bow at about forty-two degrees, two degrees wide across the visible spectrum.',
 start:'The familiar forty-two degrees. The angle comes from the ray that is stationary against the impact parameter, which is why the light piles up there at all.',
 rules:[
  ['Bow radius from the antisolar point (\u00b0)',(v,p)=>p.k===1&&Math.abs(v-42)<1,'The familiar forty-two degrees. The angle comes from the ray that is stationary against the impact parameter, which is why the light piles up there at all.'],
  ['Bow radius from the antisolar point (\u00b0)',(v,p)=>p.k===2,'The secondary bow, near fifty-one degrees and with its colours reversed. The extra reflection costs light, which is why it is the fainter one.'],
  ['Width 400\u2013700 nm (\u00b0)',v=>v>3,'A wide bow: with this many reflections the dispersion has been multiplied and the colours are spread over several degrees.'],
  ['Impact parameter of the bow ray',v=>v>0.95,'The bow ray strikes very near the edge of the drop, where the geometry is most sensitive and very little light is involved.']]});

/* Optics Academy: beams and lasers */

A('gaussian-beam',{page:'optics_beams',
 try:'spoil the beam quality and watch the divergence grow while the waist stays put.',
 ok:'A beam some way past its Rayleigh range, spreading into the far field.',
 start:'A beam some way past its Rayleigh range, spreading into the far field.',
 rules:[
  ['Radius at the distance (mm)',(v,p,m)=>p.z>3*m['Rayleigh range (m)'],'Well into the far field, where the beam has forgotten its waist and simply spreads at a fixed angle.'],
  ['Beam parameter product (mm mrad)',(v,p)=>p.M2>2,'The beam parameter product has grown with M², which is the whole point of that number: a poor beam cannot be focused as tightly as a good one, however good the lens.'],
  ['Gouy phase (\u00b0)',v=>Math.abs(v)>80,'The Gouy phase has nearly reached its ninety degrees, the half-turn of extra phase a focused beam picks up on its way through the waist.'],
  ['Rayleigh range (m)',(v,p)=>p.z<0.3*v,'Still inside the Rayleigh range, where the beam is close to collimated and the wavefront is nearly flat.']]});

A('beam-focusing',{page:'optics_beams',
 try:'move the input waist closer to the lens and watch the focus move off the focal plane.',
 ok:'A tight focus about one focal length behind the lens, close to the simple estimate.',
 start:'A tight focus about one focal length behind the lens, close to the simple estimate.',
 rules:[
  ['Power lost at the lens edge (%)',v=>v>1,'More than a per cent of the beam is clipped by the lens. Truncation costs power and adds diffraction rings, and the usual rule is an aperture of at least twice the beam diameter.'],
  ['Simple estimate \u03bbf/\u03c0w (\u00b5m)',(v,p,m)=>Math.abs(v-m['Focused waist radius (\u00b5m)'])>0.1*v,'The simple estimate is more than a tenth out, because it assumes the lens is far beyond the Rayleigh range of the input beam.'],
  ['Depth of focus 2z_R (mm)',v=>v<0.1,'A depth of focus under a tenth of a millimetre: at this numerical aperture, focusing is a matter of microns.'],
  ['Focused waist radius (\u00b5m)',(v,p)=>p.M2>2,'The focus is larger than a perfect beam would give, in proportion to M². Beam quality is the one thing a lens cannot fix.']]});

A('beam-expander',{page:'optics_beams',
 try:'shrink the pinhole and watch the ripple go, taking some of the main beam with it.',
 ok:'A tenfold expansion with the pinhole cleaning the beam and almost all the power through.',
 start:'The pinhole has removed the ripple: a spatial filter works because structure on the beam lands away from the axis at the focus, where an aperture can take it out.',
 rules:[
  ['Ripple after the filter',v=>typeof v==='string'&&v.indexOf('removed')>=0,'The pinhole has removed the ripple: a spatial filter works because structure on the beam lands away from the axis at the focus, where an aperture can take it out.'],
  ['Main beam passed (%)',v=>v<90,'A tenth of the beam is being lost at the pinhole. That is too small a hole: it diffracts the main beam as well as cleaning it.'],
  ['Ripple focused at (\u00b5m off axis)',(v,p)=>v<p.ph/2,'The ripple focuses inside the pinhole, so it passes straight through. A finer ripple lands further out and is easier to remove.'],
  ['Expansion',(v,p)=>typeof p.ty==='string'&&p.ty.indexOf('Galilean')>=0,'A Galilean expander has no internal focus, so it cannot be spatially filtered, but it also will not break down the air at high power.']]});

A('knife-edge',{page:'optics_beams',
 try:'raise the noise and watch the fitted radius wander away from the true one.',
 ok:'The fit recovers the beam radius to better than a per cent.',
 start:'The sixteen to eighty-four per cent distance equals the beam radius for a Gaussian, which is why that odd-looking pair of levels is the one to measure. The ten to ninety distance is about 1.28 times the radius, not equal to it. Mixing the two conventions is a common way to misreport a beam size.',
 rules:[
  ['Fitted radius (\u00b5m)',(v,p,m)=>Math.abs(v-m['True radius (\u00b5m)'])>0.05*m['True radius (\u00b5m)'],'The fit is more than five per cent out. The knife-edge method is robust, but noise on the power reading translates directly into an error on the width.'],
  ['16\u201384 % distance (\u00b5m)',(v,p,m)=>Math.abs(v-m['True radius (\u00b5m)'])<0.02*m['True radius (\u00b5m)'],'The sixteen to eighty-four per cent distance equals the beam radius for a Gaussian, which is why that odd-looking pair of levels is the one to measure.'],
  ['10\u201390 % distance (\u00b5m)',(v,p,m)=>v>1.2*m['16\u201384 % distance (\u00b5m)'],'The ten to ninety distance is about 1.28 times the radius, not equal to it. Mixing the two conventions is a common way to misreport a beam size.'],
  ['Fitted centre (\u00b5m)',(v,p)=>p.N<15,'Few positions measured. The fit has little to work with, and the width is the parameter that suffers first.']]});

A('hermite-gauss',{page:'optics_beams',
 try:'raise one order and watch M² grow with it in that direction only.',
 ok:'A rectangular mode whose beam quality is worse than a fundamental beam in both directions.',
 start:'The horizontal order is higher, so the beam is worse in that direction alone. A Hermite-Gauss mode carries its quality separately in each axis.',
 rules:[
  ['M\u00b2 horizontal',(v,p,m)=>v>m['M\u00b2 vertical'],'The horizontal order is higher, so the beam is worse in that direction alone. A Hermite-Gauss mode carries its quality separately in each axis.'],
  ['M\u00b2 horizontal',v=>v===1,'Fundamental in the horizontal direction, with M² of one there whatever the other axis does: a mode can be perfect in one direction and poor in the other.'],
  ['Gouy phase factor',v=>v>6,'A high-order mode picks up several times the Gouy phase of the fundamental, which is what separates the transverse modes of a cavity in frequency.'],
  ['Width 2\u03c3 horizontal (mm)',(v,p)=>p.x0>1.5,'A Gaussian offset this far from the axis is mostly higher-order modes, which is how a misaligned cavity ends up oscillating on them.']]});

A('laguerre-gauss',{page:'optics_beams',
 try:'change the sign of the azimuthal index and watch the fork in the interferogram flip.',
 ok:'A ring-shaped mode carrying two units of orbital angular momentum for every photon.',
 start:'The ring sits exactly where the simple expression puts it, which holds only when the radial index is zero.',
 rules:[
  ['Angular momentum per photon (\u0127)',v=>v===0,'No orbital angular momentum: with the azimuthal index at zero there is no phase screw and no dark core on the axis.'],
  ['Angular momentum per photon (\u0127)',v=>Math.abs(v)>4,'A steep phase screw. The hole on the axis grows with it, because no amplitude can survive where the phase is undefined.'],
  ['Radius of the brightest ring (mm)',(v,p,m)=>p.p===0&&Math.abs(v-m['Value for p = 0, w\u221a(l/2) (mm)'])<0.01*v,'The ring sits exactly where the simple expression puts it, which holds only when the radial index is zero.'],
  ['M\u00b2',(v,p)=>p.p>0,'A radial index above zero adds rings, and each one costs beam quality: M² counts both indices.']]});

A('bessel-beam',{page:'optics_beams',
 try:'put an obstacle in the core and watch the beam rebuild itself behind it.',
 ok:'A focal line hundreds of times longer than a Gaussian spot of the same size would allow.',
 start:'The focal line is tens of times longer than the Rayleigh range of an equivalent Gaussian spot. That is the bargain an axicon offers: depth of focus bought with power spread into rings.',
 rules:[
  ['Length of the focal line (mm)',(v,p,m)=>v>50*m['Rayleigh range of a similar Gaussian spot (mm)'],'The focal line is tens of times longer than the Rayleigh range of an equivalent Gaussian spot. That is the bargain an axicon offers: depth of focus bought with power spread into rings.'],
  ['Self-healing distance behind the obstacle (mm)',(v,p)=>p.ob>0&&v<0.5*p.w,'The beam rebuilds itself within a short distance of the obstacle, because the core is continually refilled by light travelling in from the cone.'],
  ['Core radius to first zero (\u00b5m)',v=>v<5,'A very fine core, which is what makes these beams useful for writing and for light-sheet work.'],
  ['Cone angle (\u00b0)',(v,p)=>p.a<0.5,'A shallow axicon gives a narrow cone, so the focal line is long and the core wide.']]});

A('resonator-stability',{page:'optics_beams',
 try:'push the mirrors towards the edge of the stability diagram and watch the mode swell.',
 ok:'A stable resonator well inside the diagram, with a waist a fraction of a millimetre across.',
 start:'Close to the edge of the stability range, where the mode size changes very fast with alignment and length. Useful for a large mode, uncomfortable to keep.',
 rules:[
  ['Resonator',v=>typeof v==='string'&&v.indexOf('unstable')>=0,'Unstable: the ray walks out of the cavity instead of returning. Such resonators are used on purpose for high gain, where the escaping beam is the output.'],
  ['g\u2081g\u2082',v=>v<0.05||v>0.95,'Close to the edge of the stability range, where the mode size changes very fast with alignment and length. Useful for a large mode, uncomfortable to keep.'],
  ['g\u2081g\u2082',v=>Math.abs(v-0.25)<0.05,'Near the middle of the stability range, which is where a resonator is least fussy about its mirrors.'],
  ['Waist radius (mm)',(v,p)=>v>0.5,'A large waist, which fills more of the gain medium and extracts more power, at the cost of holding higher-order modes too.']]});

A('cavity-modes',{page:'optics_beams',
 try:'narrow the gain and watch the laser drop to a single longitudinal mode.',
 ok:'Three longitudinal modes above threshold, spaced by the free spectral range.',
 start:'Three longitudinal modes above threshold, spaced by the free spectral range.',
 rules:[
  ['Modes above threshold',v=>v===1,'A single longitudinal mode: the gain is narrow enough, or the cavity short enough, that only one fits.'],
  ['Modes above threshold',v=>v>10,'Many modes oscillate at once. A broad gain over a long cavity is exactly the condition for mode locking, if their phases can be tied together.'],
  ['Transverse mode spacing (GHz)',(v,p,m)=>v>0.4*m['Free spectral range (GHz)'],'The transverse modes fall close to halfway between the longitudinal ones, so the spectrum looks denser than the free spectral range suggests.'],
  ['Mode linewidth (MHz)',(v,p)=>p.F>1000,'A high finesse gives a linewidth far below the mode spacing, which is what a reference cavity needs.']]});

A('laser-threshold',{page:'optics_beams',
 try:'pump harder and watch the relaxation oscillation rise in frequency.',
 ok:'Well above threshold, with a relaxation oscillation in the tens of kilohertz.',
 start:'A spiking turn-on: the inversion overshoots before the field can catch up, and the first spike is many times the steady output. Shortening the photon lifetime makes it worse. The inversion settles at threshold whatever the pump, which is the clamping that makes a laser’s output linear in the pump above it.',
 rules:[
  ['Highest spike / steady value',v=>v>5,'A spiking turn-on: the inversion overshoots before the field can catch up, and the first spike is many times the steady output. Shortening the photon lifetime makes it worse.'],
  ['Relaxation oscillation (kHz)',(v,p)=>p.r<1.05,'At or below threshold there is no oscillation to speak of: the output is spontaneous emission, and it responds to the pump without ringing.'],
  ['Relaxation oscillation (kHz)',v=>v>500,'A fast relaxation oscillation, which is typical of a semiconductor laser: short photon lifetime and short upper-state lifetime together.'],
  ['Final inversion / threshold',v=>Math.abs(v-1)<0.02,'The inversion settles at threshold whatever the pump, which is the clamping that makes a laser\u2019s output linear in the pump above it.']]});

A('q-switching',{page:'optics_beams',
 try:'raise the initial inversion and watch the pulse shorten and the peak power climb.',
 ok:'Nearly all the stored energy extracted in a pulse of about ten nanoseconds.',
 start:'The simulation matches the analytic peak, which is reassuring: the Q-switch equations have a closed form for exactly this quantity. The pulse is only a few photon lifetimes long, which is as short as this cavity can make it.',
 rules:[
  ['Peak photon number, simulated',(v,p,m)=>Math.abs(v-m['Peak photon number, analytic'])<0.01*v,'The simulation matches the analytic peak, which is reassuring: the Q-switch equations have a closed form for exactly this quantity.'],
  ['Energy extraction (%)',v=>v<60,'Less than two thirds of the stored energy comes out. The initial inversion is too close to threshold, and the pulse cannot drive it far below.'],
  ['Pulse width, FWHM (ns)',(v,p)=>v<3*p.tc,'The pulse is only a few photon lifetimes long, which is as short as this cavity can make it.'],
  ['Peak power (MW)',v=>v>100,'Over a hundred megawatts. This is where optics starts to damage itself, and why such lasers are built around large, clean apertures.']]});

A('mode-locking',{page:'optics_beams',
 try:'randomize the phases and watch the pulse collapse into noise of the same spectrum.',
 ok:'Locked phases: a pulse near the transform limit, repeating once per cavity round trip.',
 start:'Close to the transform limit, which is the best a pulse of this bandwidth can do. The peak is a large fraction of the number of modes times the average, which is the signature of properly locked phases: N modes in step give N times the power.',
 rules:[
  ['Time\u2013bandwidth product',(v,p,m)=>v>2*m['Gaussian limit'],'Several times the transform limit, so this is not a clean pulse: the phases are not doing what mode locking requires.'],
  ['Time\u2013bandwidth product',(v,p,m)=>Math.abs(v-m['Gaussian limit'])<0.3*m['Gaussian limit'],'Close to the transform limit, which is the best a pulse of this bandwidth can do.'],
  ['Peak / average power',(v,p)=>v>0.5*p.N,'The peak is a large fraction of the number of modes times the average, which is the signature of properly locked phases: N modes in step give N times the power.'],
  ['Peak / average power',v=>v<3,'Hardly any peak at all. With the phases unrelated the modes beat into noise rather than a pulse, though the spectrum looks the same.']]});

A('pulse-dispersion',{page:'optics_beams',
 try:'dial in the compressor until the pulse comes back to its original width.',
 ok:'A short pulse stretched by group-velocity dispersion to about half again its width.',
 start:'A short pulse stretched by group-velocity dispersion to about half again its width.',
 rules:[
  ['Output width, FWHM (fs)',(v,p)=>Math.abs(v-p.t)<0.02*p.t,'The pulse comes out as it went in: the compressor has cancelled the material dispersion exactly.'],
  ['Output width, FWHM (fs)',(v,p)=>v>3*p.t,'The pulse has stretched several times over. Dispersion costs nothing in energy and everything in peak power, which is why chirped-pulse amplification stretches on purpose.'],
  ['Dispersion length (mm)',(v,p)=>p.L>3*v,'The glass is several dispersion lengths thick, so the pulse leaves it strongly chirped whatever happens next.'],
  ['Group-velocity dispersion (fs\u00b2/mm)',v=>v<0,'Anomalous dispersion: the red travels slower than the blue here, which is the regime where a pulse and self-phase modulation can balance into a soliton.']]});

A('autocorrelation',{page:'optics_beams',
 try:'chirp the pulse and watch the autocorrelation stay narrow while the pulse is not.',
 ok:'An autocorrelation about 1.41 times the pulse width, as a Gaussian should give.',
 start:'The classic eight-to-one ratio of an interferometric autocorrelation: anything else means the interferometer is not balanced.',
 rules:[
  ['Pulse width recovered (fs)',(v,p,m)=>Math.abs(v-m['Bandwidth-limited width for this spectrum (fs)'])>0.1*v,'The recovered width is well above what the spectrum allows, so the pulse is chirped: an autocorrelation alone cannot tell you that, which is why FROG and similar methods exist.'],
  ['Expected ratio to the pulse width',(v,p)=>typeof p.ty==='string'&&p.ty.indexOf('Sech')>=0,'A sech² pulse has a deconvolution factor of 1.54, not 1.41. Assuming the wrong shape is a standard way to misreport a pulse width by ten per cent.'],
  ['Peak to background, interferometric',v=>Math.abs(v-8)<0.01,'The classic eight-to-one ratio of an interferometric autocorrelation: anything else means the interferometer is not balanced.'],
  ['Autocorrelation width (fs)',(v,p)=>Math.abs(p.ch)>5,'A strongly chirped pulse. Its autocorrelation narrows as the chirp grows in one sense and broadens in the other, which is deceptive on its own.']]});

A('second-harmonic',{page:'optics_beams',
 try:'detune the phase matching and watch the conversion collapse into its oscillation.',
 ok:'A well-matched crystal converting most of the fundamental, where the undepleted formula no longer applies.',
 start:'The undepleted-pump formula has passed a hundred per cent, which is its way of saying it no longer applies: the real conversion saturates as the fundamental is used up. Exactly the hyperbolic-tangent form of perfect phase matching, which is the depleted-pump solution.',
 rules:[
  ['Low-depletion formula (%)',v=>v>100,'The undepleted-pump formula has passed a hundred per cent, which is its way of saying it no longer applies: the real conversion saturates as the fundamental is used up.'],
  ['Conversion efficiency (%)',(v,p,m)=>Math.abs(v-m['Perfect matching, tanh\u00b2 (%)'])<0.01,'Exactly the hyperbolic-tangent form of perfect phase matching, which is the depleted-pump solution.'],
  ['Conversion efficiency (%)',(v,p)=>Math.abs(p.dk)>10&&v<10,'The phase mismatch has killed the conversion. Fundamental and harmonic slip out of step, and the light already converted turns back into the fundamental.'],
  ['Poling period 2\u03c0/\u0394k (\u00b5m)',(v,p)=>typeof p.qp==='string'&&p.qp.indexOf('Quasi')>=0,'Quasi-phase matching reverses the crystal every coherence length, so the mismatch is reset before it can undo the conversion. It costs a factor of about 0.4 in efficiency and buys any wavelength the material transmits.']]});

A('optical-tweezers',{page:'optics_beams',
 try:'lower the power and watch the trap depth fall towards what Brownian motion can beat.',
 ok:'A trap tens of thermal energies deep, holding the particle to a few tens of nanometres.',
 start:'A trap tens of thermal energies deep, holding the particle to a few tens of nanometres.',
 rules:[
  ['Trap depth (k_BT)',v=>v<10,'Below the usual rule of ten thermal energies, so the particle will escape on its own before long. Trap depth is what decides whether a trap holds, not stiffness.'],
  ['Trap along the axis',v=>typeof v==='string'&&v.indexOf('pushed')>=0,'The axial gradient cannot overcome the scattering force, so the particle is pushed out along the beam. This is the usual failure of a trap at too low a numerical aperture.'],
  ['Position spread \u221a(k_BT/\u03ba) (nm)',(v,p)=>v>p.a,'The particle wanders further than its own radius, which makes position measurements hard and says the trap is soft for this size.'],
  ['Corner frequency in water (Hz)',v=>v>5000,'A high corner frequency: the particle follows the trap quickly, and the detector must be faster still to see its motion.']]});

A('fibre-coupling',{page:'optics_beams',
 try:'offset the beam by a micron at a time and watch the coupling fall away.',
 ok:'Over ninety per cent coupled, close to the limit the mode sizes allow.',
 start:'Almost everything the mode mismatch allows is being coupled, so alignment is no longer what limits this.',
 rules:[
  ['Coupling efficiency (%)',(v,p,m)=>v>0.95*m['Limit from mode sizes (%)'],'Almost everything the mode mismatch allows is being coupled, so alignment is no longer what limits this.'],
  ['Loss (dB)',v=>v>3,'More than half the light is lost. At this point it is worth checking the mode size before touching the alignment further.'],
  ['Offset for 1 dB extra loss (\u00b5m)',v=>v<1,'A micron of movement costs a decibel. Single-mode coupling is a sub-micron business, which is why these things are glued.'],
  ['Limit from mode sizes (%)',v=>v<80,'The mode sizes are too different for good coupling, however well aligned: a lens of the right magnification is the fix, not a finer stage.']]});

/* Optics Academy: components */

A('metal-mirror',{page:'optics_components',
 try:'turn the mirror towards grazing incidence and watch the two polarizations separate.',
 ok:'A good metal mirror: over ninety-eight per cent in both polarizations, with some retardance between them.',
 start:'A good metal mirror: over ninety-eight per cent in both polarizations, with some retardance between them.',
 rules:[
  ['Retardance between p and s (\u00b0)',v=>Math.abs(v)>30,'A large phase difference between the polarizations. A metal mirror at a steep angle turns linear light elliptical, which is why periscopes are built in pairs that undo each other.'],
  ['Reflectance p (%)',(v,p,m)=>m['Reflectance s (%)']-v>3,'The two polarizations now differ by several per cent, so the mirror is partly a polarizer as well.'],
  ['Reflectance s (%)',v=>v<80,'Less than four fifths reflected. At this wavelength the metal is a poor mirror, and most of what is lost ends up as heat in the first few nanometres.'],
  ['1/e intensity depth (nm)',(v,p)=>p.d<3*v,'The film is only a few skin depths thick, so an appreciable amount leaks through: a mirror this thin is partly a beamsplitter.']]});

A('parabolic-mirror',{page:'optics_components',
 try:'move off axis by a degree and watch the parabola\u2019s perfect focus break up.',
 ok:'On axis a parabola focuses perfectly, with the spot set by diffraction alone.',
 start:'The geometrical spot is far smaller than the Airy disc, so this focus is diffraction-limited: a parabola has no spherical aberration at all. A very fast mirror. There is no spherical aberration to worry about, but the alignment tolerances tighten as the square of the speed.',
 rules:[
  ['RMS width in the focal plane (\u00b5m)',(v,p,m)=>v<0.2*m['Airy radius (\u00b5m)'],'The geometrical spot is far smaller than the Airy disc, so this focus is diffraction-limited: a parabola has no spherical aberration at all.'],
  ['RMS width in the focal plane (\u00b5m)',(v,p,m)=>v>3*m['Airy radius (\u00b5m)'],'Several times the Airy radius. Off axis a parabola suffers coma badly, which is why off-axis instruments use more than one mirror.'],
  ['f-number',v=>v<1.5,'A very fast mirror. There is no spherical aberration to worry about, but the alignment tolerances tighten as the square of the speed.'],
  ['RMS width in the focal plane (\u00b5m)',(v,p)=>typeof p.ty==='string'&&p.ty.indexOf('Spherical')>=0&&v>0,'A sphere, not a parabola: the outer zones focus short, and that difference is spherical aberration.']]});

A('beamsplitter',{page:'optics_components',
 try:'change the relative phase of the two inputs and watch the power swap between the ports.',
 ok:'An even split with the power conserved between the two outputs.',
 start:'Full visibility: the two inputs are matched in power, so they can cancel completely at one port and add at the other.',
 rules:[
  ['Sum (mW)',(v,p)=>Math.abs(v-(p.I1+p.I2))>0.01*(p.I1+p.I2)&&p.l>0,'Power is missing from the outputs, which is the loss you specified. A lossless splitter must conserve it, whatever the phase.'],
  ['Visibility at port A',v=>v>0.99,'Full visibility: the two inputs are matched in power, so they can cancel completely at one port and add at the other.'],
  ['Visibility at port A',v=>v<0.5,'Poor visibility, because the two inputs are unequal or the split is uneven. Interference needs the interfering amplitudes to match, not merely to meet.'],
  ['Port A (mW)',(v,p,m)=>Math.abs(v-m['Port B (mW)'])>0.5*Math.max(v,m['Port B (mW)']),'Almost everything has gone to one port. That is interference, not splitting: the phase decides which port, and the other one goes dark.']]});

A('ar-coating',{page:'optics_components',
 try:'switch between the coating designs and watch what each one costs in reflectance.',
 ok:'A single layer taking the surface from four per cent down to about one.',
 start:'The outer layer is not at the ideal index, which is the square root of the substrate’s. Magnesium fluoride at 1.38 is the usual compromise, because nothing durable sits lower.',
 rules:[
  ['Reflectance at design wavelength, 0\u00b0 (%)',v=>v<0.1,'Under a tenth of a per cent: as good as a coating gets at one wavelength, which is what a V-coat is for.'],
  ['Ideal single-layer index',(v,p,m)=>Math.abs(p.n1-v)>0.1,'The outer layer is not at the ideal index, which is the square root of the substrate\u2019s. Magnesium fluoride at 1.38 is the usual compromise, because nothing durable sits lower.'],
  ['Reflectance at design wavelength, 0\u00b0 (%)',(v,p,m)=>v>=m['Bare surface (%)'],'The coating is making the surface worse than bare glass, which a quarter-wave layer of too high an index will do.'],
  ['Reflectance at design wavelength, 0\u00b0 (%)',(v,p)=>p.th>45,'At this angle the layers no longer look a quarter wave thick, and the coating drifts away from its design. Coatings are specified for an angle as much as a wavelength.']]});

A('bragg-mirror',{page:'optics_components',
 try:'add pairs and watch the reflectance climb towards one while the stop band stays put.',
 ok:'Eight pairs give better than 99.9 per cent, over a stop band some two hundred nanometres wide.',
 start:'Eight pairs give better than 99.9 per cent, over a stop band some two hundred nanometres wide.',
 rules:[
  ['Peak reflectance (%)',v=>v>99.99,'Better than any metal mirror can manage. The reflectance approaches one geometrically with the number of pairs, which is how cavity mirrors reach parts per million of loss.'],
  ['Peak reflectance (%)',v=>v<90,'Too few pairs, or too little contrast between the indices: both enter the same ratio, and the reflectance follows it.'],
  ['Analytic value (%)',(v,p,m)=>Math.abs(v-m['Peak reflectance (%)'])>0.01,'The layer-by-layer calculation and the analytic formula no longer agree, which happens away from normal incidence or the design wavelength.'],
  ['Total thickness (\u00b5m)',(v,p)=>p.N>25,'A thick stack. Each pair adds reflectance and also stress and absorption, so very high reflectors are a balance rather than a count.']]});

A('bandpass-filter',{page:'optics_components',
 try:'tilt the filter and watch the pass band walk towards the blue.',
 ok:'A narrow pass band a few nanometres wide, with most of the light through at the peak.',
 start:'A narrow pass band a few nanometres wide, with most of the light through at the peak.',
 rules:[
  ['Peak wavelength at the tilt (nm)',(v,p)=>p.nm-v>2,'Tilting has moved the band to the blue, and it only ever moves that way. This is the standard trick for fine-tuning a filter, and the standard trap when one is used in a converging beam.'],
  ['Line width, FWHM (nm)',v=>v<1,'A sub-nanometre pass band. The mirrors are highly reflective and the spacer is thin, which is a Fabry-Perot in all but name.'],
  ['Peak transmission at 0\u00b0 (%)',v=>v<80,'A fifth of the light is lost at the peak. Narrowing the band with more pairs always costs peak transmission.'],
  ['Line width, FWHM (nm)',(v,p)=>p.m>4,'A high-order spacer narrows the band and brings its neighbours closer: the free spectral range falls as the order rises.']]});

A('polarizer',{page:'optics_components',
 try:'remove the middle polarizer and watch the light that was getting through disappear.',
 ok:'The middle polarizer lets an eighth of the unpolarized light through a crossed pair.',
 start:'The middle polarizer lets an eighth of the unpolarized light through a crossed pair.',
 rules:[
  ['Transmission of unpolarized light (%)',(v,p,m)=>typeof p.mid==='string'&&p.mid.indexOf('Removed')>=0,'With the middle polarizer gone, the crossed pair blocks almost everything. Adding a polarizer between them lets light through, which no classical picture of filters would allow.'],
  ['Ideal value (%)',(v,p,m)=>Math.abs(v-m['Transmission of unpolarized light (%)'])>0.5,'The measured transmission is noticeably below the ideal value, which is the finite extinction of real polarizers showing up.'],
  ['Leakage of crossed pair (%)',v=>v>0.1,'A tenth of a per cent leaks through the crossed pair. For imaging that is enough to wash out the contrast, which is why extinction ratios are quoted in powers of ten.'],
  ['Transmission of unpolarized light (%)',(v,p)=>Math.abs(Math.abs(p.a2-p.a1)-45)>20&&p.mid.indexOf('Present')>=0,'The middle polarizer is away from forty-five degrees, which is where the three-polarizer trick works best: each step turns the polarization halfway.']]});

A('wave-plate',{page:'optics_components',
 try:'use the plate away from its design wavelength and watch the circular light go elliptical.',
 ok:'A quarter-wave plate at forty-five degrees: linear light in, circular light out.',
 start:'Exactly circular, which needs both a quarter wave of retardance and a fast axis at forty-five degrees. Either one wrong and the light is elliptical.',
 rules:[
  ['Orientation of ellipse (\u00b0)',v=>typeof v==='string'&&v.indexOf('circular')>=0,'Exactly circular, which needs both a quarter wave of retardance and a fast axis at forty-five degrees. Either one wrong and the light is elliptical.'],
  ['Retardance at used wavelength (waves)',(v,p)=>Math.abs(v-0.25)>0.03&&Math.abs(v-0.5)>0.03&&Math.abs(v-Math.round(v))>0.03,'The retardance is not a useful fraction at this wavelength. A plate is cut for one colour, and a high-order plate drifts fastest.'],
  ['Plate thickness (\u00b5m)',(v,p)=>p.m>0&&v>200,'A thick, high-order plate. It is easier to make and far more sensitive to wavelength and temperature than a true zero-order one.'],
  ['Power still in input polarization (%)',(v,p)=>v>95&&Math.abs(p.th)<5,'With the fast axis along the input polarization the plate does nothing at all: retardance needs both components to act on.']]});

A('fresnel-rhomb',{page:'optics_components',
 try:'move the internal angle to the maximum and watch the retardance peak.',
 ok:'Two internal reflections giving ninety degrees of retardance, a quarter-wave plate made of glass alone.',
 start:'Within two degrees of a quarter wave, and unlike a wave plate this is nearly independent of wavelength: the retardance comes from total internal reflection, not from a thickness.',
 rules:[
  ['Total retardance (\u00b0)',v=>Math.abs(v-90)<2,'Within two degrees of a quarter wave, and unlike a wave plate this is nearly independent of wavelength: the retardance comes from total internal reflection, not from a thickness.'],
  ['Retardance per reflection (\u00b0)',(v,p,m)=>Math.abs(v-m['Largest per reflection (\u00b0)'])<0.5,'Working at the maximum, where the retardance is least sensitive to the angle of the rhomb.'],
  ['Critical angle (\u00b0)',(v,p)=>p.th<v,'Below the critical angle there is no total internal reflection, so the light simply leaves and there is no retardance to speak of.'],
  ['Largest per reflection (\u00b0)',(v,p)=>p.N*v<90,'Even at its best this glass cannot reach a quarter wave in this many reflections: a higher index or another bounce is needed.']]});

A('diffraction-grating',{page:'optics_components',
 try:'widen the illuminated patch and watch the resolving power grow with the number of grooves.',
 ok:'A first-order spectrum with a resolving power of fifteen thousand across this width.',
 start:'A first-order spectrum with a resolving power of fifteen thousand across this width.',
 rules:[
  ['Resolving power, order 1',v=>v>100000,'A resolving power above a hundred thousand, which is set by nothing more than the number of illuminated grooves times the order.'],
  ['Smallest line separation (nm)',v=>v<0.01,'Separating lines a hundredth of a nanometre apart: this is the regime of atomic spectroscopy.'],
  ['Littrow blaze wavelength (nm)',(v,p)=>Math.abs(v-p.nm)>0.3*p.nm,'The grating is blazed well away from the wavelength in use, so most of the light goes into orders you are not looking at.'],
  ['First-order angle (\u00b0)',(v,p)=>p.g*p.nm*1e-6>1,'The groove spacing is close to the wavelength: the first order is near grazing and the higher orders have gone altogether.']]});

A('optical-fibre',{page:'optics_components',
 try:'widen the core and watch the fibre stop being single-mode.',
 ok:'A single-mode fibre at this wavelength, with three quarters of the power inside the core.',
 start:'Single mode: the V number is below 2.405, so only the fundamental is guided and the fibre has no modal dispersion at all.',
 rules:[
  ['Guided LP modes',v=>v===1,'Single mode: the V number is below 2.405, so only the fundamental is guided and the fibre has no modal dispersion at all.'],
  ['Guided LP modes',v=>v>5,'Several modes are guided. A multimode fibre carries more light and smears a pulse, because each mode travels its own path length.'],
  ['Power in the core (%)',v=>v<60,'Much of the light travels in the cladding, which happens near cut-off: the mode is weakly bound and sensitive to bending.'],
  ['Single-mode above (nm)',(v,p)=>p.nm<v,'Below the cut-off wavelength this fibre is no longer single-mode, however it is spliced.']]});

A('optical-isolator',{page:'optics_components',
 try:'detune the field and watch the isolation collapse while the forward path barely notices.',
 ok:'Forty decibels of isolation with almost no insertion loss: a one-way street for light.',
 start:'Better than thirty-five decibels backwards. Faraday rotation is not reciprocal, so the return path adds to the rotation instead of undoing it.',
 rules:[
  ['Isolation (dB)',v=>v>35,'Better than thirty-five decibels backwards. Faraday rotation is not reciprocal, so the return path adds to the rotation instead of undoing it.'],
  ['Isolation (dB)',v=>v<25,'Poor isolation. Either the rotation is off forty-five degrees or the polarizers cannot extinguish what reaches them.'],
  ['Faraday rotation (\u00b0)',v=>Math.abs(Math.abs(v)-45)>3,'The rotation has drifted from forty-five degrees, which is the one angle at which the output polarizer can pass the forward beam and block the return.'],
  ['Insertion loss (dB)',v=>v>0.5,'Half a decibel lost going forward, which matters when an isolator sits inside a cavity or in front of an amplifier.']]});

A('acousto-optic',{page:'optics_components',
 try:'shorten the interaction length and watch the Bragg regime turn into Raman-Nath.',
 ok:'The Bragg regime, with most of the light in a single first order and shifted by the drive frequency.',
 start:'The drive is well past what full diffraction needs, so the light is being driven back out of the first order.',
 rules:[
  ['Regime',v=>typeof v==='string'&&v.indexOf('Raman')>=0,'The Raman-Nath regime: the sound column is thin, so the light sees a phase grating and spreads into many orders rather than one.'],
  ['Efficiency at the Bragg angle (%)',v=>v>90,'Nearly all the light is deflected. Driving past this point pumps it back into the zero order, which is why the acoustic power has a best value rather than a biggest one.'],
  ['Rise time 10\u201390 % (ns)',(v,p)=>v>200,'A slow modulator: the switching time is the sound\u2019s crossing of the optical beam, so a tighter focus is what makes one fast.'],
  ['Power for full diffraction (W)',(v,p)=>p.P>1.5*v,'The drive is well past what full diffraction needs, so the light is being driven back out of the first order.']]});

A('electro-optic',{page:'optics_components',
 try:'move the bias away from the quadrature point and watch the second harmonic appear.',
 ok:'Biased at quadrature, where the modulation is linear and the mean transmission is a half.',
 start:'Sitting at quadrature, the steepest and most linear part of the curve. This is where an amplitude modulator is biased and held. A high half-wave voltage. In the longitudinal geometry it does not depend on the crystal length at all, which is why a transverse device is used when volts matter.',
 rules:[
  ['Mean transmission',v=>Math.abs(v-0.5)<0.01,'Sitting at quadrature, the steepest and most linear part of the curve. This is where an amplitude modulator is biased and held.'],
  ['Third to first harmonic',v=>v>0.05,'Visible distortion: the drive is a large fraction of the half-wave voltage, and a sinusoidal curve cannot follow it linearly.'],
  ['Half-wave voltage (V)',(v,p)=>v>2000&&typeof p.ty==='string'&&p.ty.indexOf('Longitudinal')>=0,'A high half-wave voltage. In the longitudinal geometry it does not depend on the crystal length at all, which is why a transverse device is used when volts matter.'],
  ['Modulation depth',v=>v<0.05,'Barely any modulation. Below a few per cent the drive is doing little more than dithering the transmission.']]});

A('slm',{page:'optics_components',
 try:'drop to a handful of phase levels and watch the light leak into the other orders.',
 ok:'Eight phase levels put most of the light into the first order, close to the quantization limit.',
 start:'Eight phase levels put most of the light into the first order, close to the quantization limit.',
 rules:[
  ['First-order efficiency (%)',(v,p,m)=>v>0.95*m['Quantized-step limit sinc\u00b2(1/M) (%)'],'Almost everything the quantization allows is going into the wanted order; the number of phase levels is now what limits it.'],
  ['Undiffracted light (%)',v=>v>5,'A noticeable zero order. An incomplete phase stroke leaves light undeflected, and it lands in the middle of the pattern where it is least welcome.'],
  ['First-order efficiency (%)',(v,p)=>p.q<=2,'Two phase levels is a binary grating: it cannot tell the first order from the minus-first, so at best a fifth of the light goes where you want.'],
  ['Steering angle (\u00b0)',(v,p)=>p.P<4,'Only a few pixels per period, which is the steepest grating this pitch allows and the least efficient one.']]});

A('microlens-array',{page:'optics_components',
 try:'add defocus until the spots leave their cells and watch the fit break down.',
 ok:'The spot shifts stay well inside their cells, and the fitted wavefront matches what went in.',
 start:'The spot shifts stay well inside their cells, and the fitted wavefront matches what went in.',
 rules:[
  ['Largest spot shift (\u00b5m)',(v,p,m)=>v>0.5*m['Dynamic range (\u00b5m)'],'The spots have moved more than halfway to their cell boundaries. Beyond the boundary a Shack-Hartmann sensor cannot tell which lenslet a spot came from, and the measurement fails outright.'],
  ['RMS wavefront error, fit (\u00b5m)',(v,p)=>Math.abs(v-Math.hypot(p.Wd,p.Wa,p.Wc))>0.2*Math.max(1e-9,Math.hypot(p.Wd,p.Wa,p.Wc)),'The fitted wavefront differs from what was put in by more than a fifth, so the sampling or the noise is limiting what this sensor can see.'],
  ['Fresnel number of a lenslet',v=>v<1,'A Fresnel number below one: the lenslet is diffracting rather than focusing, and the spot fills much of its cell.'],
  ['RMS wavefront error, fit (\u00b5m)',(v,p)=>p.s>1,'Centroid noise of a micron or more. The wavefront error follows it directly, because a Shack-Hartmann sensor measures nothing but spot positions.']]});

A('retroreflector',{page:'optics_components',
 try:'spoil one of the right angles and watch the returned beam split away from the source.',
 ok:'Three reflections send the light back where it came from, with an error of a few arcseconds.',
 start:'The deviation follows the rule of thumb: an angle error is multiplied by about 1.6 in the returned beam, whichever face carries it.',
 rules:[
  ['Largest deviation from retroreflection (arcsec)',(v,p,m)=>Math.abs(v-m['Estimate 2\u00b7\u221a(2/3)\u00b7\u03b5 (arcsec)'])<0.2*m['Estimate 2\u00b7\u221a(2/3)\u00b7\u03b5 (arcsec)'],'The deviation follows the rule of thumb: an angle error is multiplied by about 1.6 in the returned beam, whichever face carries it.'],
  ['Offset at the given distance (m)',(v,p)=>v>0.1*p.D*1e-3,'The return beam misses the source by a long way. Over the distance to the Moon, a corner cube made to arcsecond tolerances spreads its return over kilometres.'],
  ['Largest deviation from retroreflection (arcsec)',v=>Math.abs(v)<2,'A couple of arcseconds: the beam comes back along itself whatever direction it arrived from, which is the whole purpose of the thing.'],
  ['Offset at the given distance (m)',(v,p)=>Math.abs(p.a)>25||Math.abs(p.b)>25,'Near the edge of the acceptance angle. Beyond it a ray misses one of the three faces and does not come back at all.']]});

A('photodetector',{page:'optics_components',
 try:'raise the load resistance and watch thermal noise give way to the shot noise of the light.',
 ok:'Forty decibels of signal to noise, limited by the thermal noise of the load.',
 start:'Forty decibels of signal to noise, limited by the thermal noise of the load.',
 rules:[
  ['Limited by',v=>typeof v==='string'&&v.indexOf('shot')>=0,'Shot-noise limited: the noise now comes from the arrival statistics of the photons themselves, which is as quiet as direct detection gets.'],
  ['Limited by',v=>typeof v==='string'&&v.indexOf('dark')>=0,'The dark current dominates. Cooling the detector is the usual answer, and it is why low-light detectors are cold.'],
  ['Signal-to-noise ratio (dB)',v=>v<0,'The noise exceeds the signal. Narrowing the bandwidth buys signal to noise as its square root, which is why slow measurements see faint things.'],
  ['Responsivity (A/W)',(v,p)=>p.nm>1100&&v<0.1,'Little response left at this wavelength: beyond the band gap the photon cannot make a pair, whatever the quantum efficiency says.']]});

/* Optics Academy: interference, coherence and polarization */

A('double-slit',{page:'optics_interference',
 try:'widen the source and watch the fringes fade without the pattern moving.',
 ok:'Full visibility: two matched slits, a point source, and fringes a couple of millimetres apart.',
 start:'Full visibility: two matched slits, a point source, and fringes a couple of millimetres apart.',
 rules:[
  ['Visibility',(v,p)=>v<0.5&&p.s>0,'The source is too wide for these slits. Each point of it makes its own fringe pattern in a slightly different place, and the sum washes them out: this is spatial coherence, not a fault of the slits.'],
  ['Visibility',(v,p)=>v<0.9&&p.r<0.5,'The two slits pass unequal amounts of light, so the dark fringes can no longer be dark. Visibility needs matched amplitudes, not merely two paths.'],
  ['Fringes in the central peak',v=>v<3,'Only a couple of fringes fit under the single-slit envelope, because the slits are wide next to their separation. The envelope is diffraction, the fringes interference, and the two are never separable.'],
  ['Fresnel number d\u00b2/\u03bbL',v=>v>1,'The screen is close enough that this is no longer a far-field pattern, so the simple fringe spacing is an approximation here.']]});

A('michelson',{page:'optics_interference',
 try:'broaden the line and watch the fringes vanish as the path difference passes the coherence length.',
 ok:'Crisp fringes: the path difference is a tiny fraction of the coherence length.',
 start:'Crisp fringes: the path difference is a tiny fraction of the coherence length.',
 rules:[
  ['Visibility',(v,p,m)=>v<0.5&&p.d*2>0.5*m['Coherence length (\u00b5m)'],'The path difference is approaching the coherence length, and the fringes are going with it. This is how a Michelson measures a spectrum: the visibility against path is its Fourier transform.'],
  ['Tilt fringes across the beam',v=>v>5,'Several straight fringes across the beam, which means the mirrors are tilted rather than parallel. Those fringes are useful for alignment and a nuisance for anything else.'],
  ['Rings in the view',v=>v>10,'Many circular fringes. With parallel mirrors the pattern is rings of equal inclination, and their number grows with the path difference.'],
  ['Coherence length (\u00b5m)',(v,p)=>p.dl>1,'A broad line, so the coherence length is short: white light gives fringes only within a few microns of zero path, which is what makes that position findable at all.']]});

A('mach-zehnder',{page:'optics_interference',
 try:'bias the interferometer at quadrature and watch the sensitivity to the sample peak.',
 ok:'Biased at quadrature, with the shot-noise limit on the index change a part in a hundred million.',
 start:'A part in a hundred thousand of a part per million. An interferometer measures phase, and phase is the quantity optics does best.',
 rules:[
  ['Smallest index change (10\u207b\u2076)',v=>v<1e-5,'A part in a hundred thousand of a part per million. An interferometer measures phase, and phase is the quantity optics does best.'],
  ['Phase from the sample (rad)',v=>Math.abs(v)>Math.PI,'More than a half turn of phase: the output has wrapped, and a single reading can no longer say which fringe it is on.'],
  ['Balanced signal A \u2212 B (mW)',(v,p)=>Math.abs(p.b)<10||Math.abs(Math.abs(p.b)-180)<10,'Biased at a fringe peak, where the output is flat against phase. The signal is largest here and the sensitivity is worst: quadrature is the place to sit.'],
  ['Shot-noise phase error, balanced (rad)',(v,p)=>p.V<0.8,'Visibility well below one. Everything the interferometer can resolve scales with it, so the fringe contrast is worth more than extra power.']]});

A('sagnac',{page:'optics_interference',
 try:'add fibre turns and watch the rotation sensitivity grow with the enclosed area.',
 ok:'A fibre gyroscope that resolves hundredths of a degree per hour in a second of averaging.',
 start:'Better than a hundredth of a degree an hour, which is navigation grade: good enough to find north from the Earth’s own rotation.',
 rules:[
  ['Shot-noise resolution (\u00b0/h)',v=>v<0.01,'Better than a hundredth of a degree an hour, which is navigation grade: good enough to find north from the Earth\u2019s own rotation.'],
  ['Phase shift (rad)',v=>Math.abs(v)>Math.PI,'Past half a turn of phase, so the reading has wrapped. A gyroscope at this rate needs its fringe counted, not merely measured.'],
  ['Fibre length (m)',v=>v>2000,'Kilometres of fibre. The Sagnac phase grows with length times diameter, which is why these coils are wound rather than widened.'],
  ['Shot-noise resolution (\u00b0/h)',(v,p)=>p.t<0.01,'A very short averaging time. The resolution improves as its square root, so a gyroscope is quoted in degrees per hour per root hertz for good reason.']]});

A('fabry-perot',{page:'optics_interference',
 try:'raise the reflectance and watch the finesse and the resolving power climb together.',
 ok:'A finesse of sixty: narrow transmission peaks spaced by thirty gigahertz.',
 start:'A finesse of sixty: narrow transmission peaks spaced by thirty gigahertz.',
 rules:[
  ['Resolving power',v=>v>1e6,'A resolving power above a million, which is what a cavity can do and a grating cannot: the light makes hundreds of passes instead of one.'],
  ['Peak transmission',v=>v<0.5,'Half the light or more is lost at the peak. Absorption in the mirrors costs transmission in proportion to the finesse, which is why a high-finesse cavity needs very clean mirrors.'],
  ['Finesse',v=>v<10,'A low finesse: the peaks are broad and overlap, and the cavity is behaving more like a thick etalon than a spectrometer.'],
  ['Photon lifetime (ns)',v=>v>100,'The light stays inside for hundreds of nanoseconds, which is tens of metres of path in a cavity a few centimetres long.']]});

A('newton-rings',{page:'optics_interference',
 try:'lift the lens off the flat and watch the dark centre turn bright.',
 ok:'A dark centre and rings that grow as the square root of their order.',
 start:'The squared radii fall exactly on a straight line against order, with a slope of the wavelength times the radius of curvature. That is how the curvature is measured from the rings.',
 rules:[
  ['Radius of dark ring 1 (mm)',(v,p)=>p.g>0&&p.g<300,'The centre is no longer dark: a gap of a fraction of a wavelength is enough to change the order at the middle, which is how this test measures flatness to nanometres.'],
  ['Slope r\u00b2 against m (mm\u00b2)',(v,p,m)=>Math.abs(v-p.nm*1e-6*p.R*1e3/p.n)<0.01*v,'The squared radii fall exactly on a straight line against order, with a slope of the wavelength times the radius of curvature. That is how the curvature is measured from the rings.'],
  ['Dark rings in the view',v=>v>40,'Dozens of rings crowd the view, which happens with a shallow curve: they bunch towards the edge and become hard to count.'],
  ['Dark rings in the view',v=>v<3,'Barely any rings. The surfaces are too flat, or the view too small, to build up a wavelength of gap.']]});

A('thin-film',{page:'optics_interference',
 try:'thin the film towards nothing and watch a soap film go black before it breaks.',
 ok:'A film a few hundred nanometres thick, reflecting one colour strongly out of the white.',
 start:'One reflection flips in phase and the other does not, which adds half a wave to the sum. A film much thinner than the wavelength is then dark, not bright: that is why a draining soap film goes black just before it bursts.',
 rules:[
  ['Extra half-wave from the surfaces',v=>typeof v==='string'&&v.indexOf('yes')>=0,'One reflection flips in phase and the other does not, which adds half a wave to the sum. A film much thinner than the wavelength is then dark, not bright: that is why a draining soap film goes black just before it bursts.'],
  ['Extra half-wave from the surfaces',v=>typeof v==='string'&&v.indexOf('no')>=0,'Both reflections behave the same way, so there is no extra half wave and a vanishingly thin film is bright. Oil on water and oxide on silicon differ in exactly this.'],
  ['Highest reflectance (%)',v=>v>20,'A strongly reflecting film, which is the regime where the two-beam picture starts to understate the reflectance: later round trips matter too.'],
  ['Optical path difference (nm)',(v,p)=>p.th>60,'At this angle the path through the film is much shorter than at normal incidence, which is why the colours of a film shift towards the blue as it is tilted.']]});

A('temporal-coherence',{page:'optics_interference',
 try:'choose two lines and watch the visibility come back after it has gone.',
 ok:'A coherence time of some ninety femtoseconds: about forty fringes before the contrast is lost.',
 start:'A coherence time of some ninety femtoseconds: about forty fringes before the contrast is lost.',
 rules:[
  ['Path between visibility minima (\u00b5m)',v=>typeof v==='number','The visibility recovers at a regular path difference: two lines beat against each other, so the fringes die and return rather than simply fading.'],
  ['Fringes within the coherence time',v=>v<5,'Only a few fringes before coherence is lost. This is white-light interferometry, where finding zero path difference is the measurement.'],
  ['Coherence length c\u00b7\u03c4 (\u00b5m)',v=>v>1000,'A coherence length of millimetres or more, which is a narrow line by any standard and the minimum for comfortable interferometry.'],
  ['Bandwidth (THz)',(v,p)=>typeof p.ty==='string'&&p.ty.indexOf('Lorentzian')>=0,'A Lorentzian line gives an exponential decay of coherence, with wings that persist far longer than a Gaussian of the same width.']]});

A('spatial-coherence',{page:'optics_interference',
 try:'lengthen the baseline to the first zero and watch the fringes disappear.',
 ok:'Partial visibility at this baseline, which is what gives the angular size of the source.',
 start:'Partial visibility at this baseline, which is what gives the angular size of the source.',
 rules:[
  ['Visibility at the baseline',v=>v<0.05,'The fringes have gone. The baseline has reached the first zero of the visibility, and that zero is the measurement: it gives the angular diameter directly.'],
  ['Visibility at the baseline',v=>v>0.95,'Nearly full visibility, so the source is unresolved at this baseline. A longer one is needed before its size can be seen at all.'],
  ['First zero of visibility (m)',v=>v>1000,'A baseline of kilometres would be needed, which is why radio astronomy resolves what optical interferometry cannot.'],
  ['Coherence area, \u03bb\u00b2/\u03a9 (m\u00b2)',(v,p)=>v<1e-6,'A coherence area smaller than a square millimetre: this source is wide, and its light cannot interfere across a pinhole pair of any useful spacing.']]});

A('fresnel-equations',{page:'optics_interference',
 try:'sweep the angle through Brewster\u2019s and watch the p reflection vanish.',
 ok:'At Brewster\u2019s angle the p reflection is gone and what comes back is purely s polarized.',
 start:'The p reflection has vanished while the s reflection has not. At Brewster’s angle the reflected and refracted rays are at right angles, and a dipole cannot radiate along its own axis. The reflected light is essentially fully polarized, which is how a pile of plates or a window becomes a polarizer, and why glare off water yields to sunglasses.',
 rules:[
  ['Reflectance p (%)',(v,p,m)=>v<0.01&&m['Reflectance s (%)']>1,'The p reflection has vanished while the s reflection has not. At Brewster\u2019s angle the reflected and refracted rays are at right angles, and a dipole cannot radiate along its own axis.'],
  ['Polarization of the reflected light (%)',v=>v>99,'The reflected light is essentially fully polarized, which is how a pile of plates or a window becomes a polarizer, and why glare off water yields to sunglasses.'],
  ['Reflectance s (%)',(v,p)=>p.th>85,'Near grazing incidence almost everything reflects, in both polarizations: any surface becomes a mirror if you look along it.'],
  ['Brewster angle (\u00b0)',(v,p)=>p.k>0.5,'With an absorbing medium there is no true Brewster angle, only a pseudo-Brewster minimum that never reaches zero.']]});

A('stokes-mueller',{page:'optics_interference',
 try:'add a depolarizer and watch the degree of polarization fall while the direction stays.',
 ok:'A fully polarized output, turned by the wave plate into circular light.',
 start:'Completely polarized: the three components fill the sphere exactly, which is the Poincaré surface rather than its interior.',
 rules:[
  ['Degree of polarization',v=>v<0.5,'More than half of this light is unpolarized. The Stokes vector handles that naturally, which is the advantage it has over Jones vectors.'],
  ['Output S\u2083',v=>Math.abs(v)>0.95,'Essentially circular. The third Stokes parameter is the circular component, and a quarter-wave plate at forty-five degrees is what fills it.'],
  ['Degree of polarization',v=>v>0.999,'Completely polarized: the three components fill the sphere exactly, which is the Poincaré surface rather than its interior.'],
  ['Output S\u2081',(v,p)=>typeof p.ty==='string'&&p.ty.indexOf('Unpolarized')>=0,'Unpolarized light in: no wave plate can change that, because retardance acts on a phase relation that is not there.']]});

A('liquid-crystal',{page:'optics_interference',
 try:'tune the cell gap to the first Gooch-Tarry minimum and watch the leakage fall away.',
 ok:'A twisted cell that guides the polarization through ninety degrees and passes almost everything.',
 start:'The cell is not comfortably in the adiabatic regime, so the polarization does not simply follow the twist: the leakage depends on wavelength, which is what makes cheap displays coloured at the edges. Essentially all the light is passed. The polarization is guided by the twist, which is the waveguiding regime a display relies on.',
 rules:[
  ['Mauguin limit',v=>typeof v==='string'&&v.indexOf('not')>=0,'The cell is not comfortably in the adiabatic regime, so the polarization does not simply follow the twist: the leakage depends on wavelength, which is what makes cheap displays coloured at the edges.'],
  ['Transmission without voltage',v=>v>0.99,'Essentially all the light is passed. The polarization is guided by the twist, which is the waveguiding regime a display relies on.'],
  ['Transmission without voltage',v=>v<0.9,'A tenth of the light or more is lost. The cell gap is away from a Gooch-Tarry minimum, where the residual ellipticity cancels.'],
  ['First minimum of leakage, u = \u221a3: d (\u00b5m)',(v,p)=>Math.abs(p.d-v)>0.5,'The gap is half a micron or more from the first minimum, and the display\u2019s dark state suffers for it.']]});

A('optical-activity',{page:'optics_interference',
 try:'raise the concentration and watch the rotation grow while the dissymmetry stays fixed.',
 ok:'A few degrees of rotation and a dissymmetry factor of a few parts in ten thousand, which is typical.',
 start:'The band is almost opaque. Above an absorbance of about two the measurement runs out of light, and the dichroism signal with it.',
 rules:[
  ['Dissymmetry factor g',v=>Math.abs(v)>0.01,'An unusually large dissymmetry. Most molecules manage a few parts in ten thousand, which is why circular dichroism needs a modulator and lock-in detection.'],
  ['Peak absorbance',v=>v>2,'The band is almost opaque. Above an absorbance of about two the measurement runs out of light, and the dichroism signal with it.'],
  ['Rotation at the sodium line (\u00b0)',v=>Math.abs(v)>180,'More than a half turn, so the rotation has wrapped: a polarimeter cannot tell this from the same angle less a hundred and eighty degrees without changing the path or the concentration.'],
  ['Rotation at the sodium line (\u00b0)',(v,p)=>p.C<0.005,'Very dilute. The rotation is proportional to concentration and path, so a longer cell buys exactly what more sample would.']]});

A('photoelasticity',{page:'optics_interference',
 try:'switch to a plane polariscope and watch the isoclinic bands appear across the fringes.',
 ok:'A circular polariscope showing the stress fringes alone, almost three orders at the centre.',
 start:'The vertical compression is about three times the horizontal tension at the centre, which is the classic result for a disk squeezed across a diameter.',
 rules:[
  ['Fringe order at the centre',v=>v>10,'Ten or more orders: the fringes crowd together and the pattern becomes hard to count, which is where a lower-sensitivity material or a thinner sample helps.'],
  ['Fringe order at the centre',v=>v<0.5,'Less than half an order, so there is hardly a fringe to see. Photoelasticity needs either more load or a more sensitive material.'],
  ['Vertical stress at the centre (MPa)',(v,p,m)=>Math.abs(v)>2.5*Math.abs(m['Horizontal stress at the centre (MPa)']),'The vertical compression is about three times the horizontal tension at the centre, which is the classic result for a disk squeezed across a diameter.'],
  ['Fringe order at the centre',(v,p)=>typeof p.po==='string'&&p.po.indexOf('Plane')>=0,'A plane polariscope shows the isoclinics as well: dark bands where the principal stress follows the polarizer. They tell you the directions, and they get in the way of counting orders.']]});

A('fourier-spectroscopy',{page:'optics_interference',
 try:'shorten the scan and watch the two lines merge into one.',
 ok:'A scan long enough to resolve the two lines, with the instrument width well below their separation.',
 start:'With no apodization the line shape is a sinc, whose side lobes ring either side of every feature. Apodizing removes them and widens the line, which is the trade.',
 rules:[
  ['Instrument width, FWHM (cm\u207b\u00b9)',(v,p,m)=>v>0.8*m['Line separation (cm\u207b\u00b9)'],'The instrument is as wide as the separation, so the two lines are no longer resolved. In a Fourier spectrometer the resolution is simply the reciprocal of the scan length.'],
  ['Instrument width, FWHM (cm\u207b\u00b9)',(v,p)=>typeof p.ap==='string'&&p.ap.indexOf('None')>=0,'With no apodization the line shape is a sinc, whose side lobes ring either side of every feature. Apodizing removes them and widens the line, which is the trade.'],
  ['Samples',v=>v>100000,'A very long interferogram. The scan length sets the resolution and the sampling sets the highest wavenumber, and both have to be paid for in points.'],
  ['Largest wavenumber (cm\u207b\u00b9)',(v,p)=>v<Math.max(p.a,p.b),'The sampling cannot reach the lines themselves, so they will alias into the spectrum at the wrong place.']]});

A('photon-correlation',{page:'optics_interference',
 try:'add background and watch the antibunching dip fill in.',
 ok:'Clearly antibunched: the correlation at zero delay is well under a half, so this is one emitter.',
 start:'Under a half, which no classical light can manage: the source emits one photon at a time, and a beamsplitter cannot send one photon both ways.',
 rules:[
  ['Single emitter criterion < 0.5',v=>typeof v==='string'&&v.indexOf('not')<0,'Under a half, which no classical light can manage: the source emits one photon at a time, and a beamsplitter cannot send one photon both ways.'],
  ['Single emitter criterion < 0.5',v=>typeof v==='string'&&v.indexOf('not')>=0,'Above a half, so a single emitter can no longer be claimed. Background and detector jitter both push this number up, and neither is a property of the source.'],
  ['g\u207d\u00b2\u207e(0) with jitter',(v,p,m)=>v>m['g\u207d\u00b2\u207e(0), ideal']+0.1,'Jitter has filled the dip appreciably. The detector is averaging over a time comparable with the emitter\u2019s lifetime, and the dip is not resolved.'],
  ['Statistics',v=>typeof v==='string'&&v.indexOf('bunched')>=0&&v.indexOf('anti')<0,'Bunched: photons arrive in clumps, which is what thermal light does and what a laser does not.']]});

A('hong-ou-mandel',{page:'optics_interference',
 try:'spoil the mode overlap and watch the dip rise past the classical limit.',
 ok:'A dip far below the classical limit: the two photons leave together whichever port they choose.',
 start:'Above the classical bound of a half. Two indistinguishable photons meeting at a balanced splitter always leave by the same port, and no classical light does that.',
 rules:[
  ['Dip visibility',(v,p,m)=>v>m['Classical limit'],'Above the classical bound of a half. Two indistinguishable photons meeting at a balanced splitter always leave by the same port, and no classical light does that.'],
  ['Dip visibility',(v,p,m)=>v<=m['Classical limit'],'At or below the classical limit, which distinguishable photons or an unbalanced splitter will give. The quantum part of the effect has gone.'],
  ['Dip width in path (\u00b5m)',v=>v<50,'A dip only tens of microns wide in path, which is set by the filter: the narrower the spectrum, the longer the photons and the wider the dip.'],
  ['Dip visibility',(v,p)=>Math.abs(p.R-50)>10,'The splitter is away from balance. The dip depth depends on it quadratically, so a sixty-forty splitter already costs a visible amount.']]});

/* Optics Academy: diffraction */

A('single-slit',{page:'optics_diffraction',
 try:'narrow the slit and watch the pattern spread the other way.',
 ok:'A far-field pattern: a central peak a few millimetres wide with weak side maxima.',
 start:'The first side lobe is 4.7 per cent of the peak, which is a property of the sinc function and of nothing else: it does not depend on the slit, the wavelength or the distance.',
 rules:[
  ['First side maximum (%)',v=>Math.abs(v-4.72)<0.1,'The first side lobe is 4.7 per cent of the peak, which is a property of the sinc function and of nothing else: it does not depend on the slit, the wavelength or the distance.'],
  ['Fresnel number',v=>v>1,'The Fresnel number has passed one, so this is no longer the far field. The pattern here is the slit\u2019s shadow with fringes, not its Fourier transform.'],
  ['First minimum (\u00b0)',v=>v>30,'The pattern has spread over tens of degrees. The slit is only a few wavelengths wide, which is where diffraction stops being a correction and becomes the whole story.'],
  ['First minimum on the screen (mm)',(v,p)=>p.a>1000,'A wide slit casts a nearly geometric shadow, and the diffraction is confined to its edges.']]});

A('n-slits',{page:'optics_diffraction',
 try:'add slits and watch the orders sharpen while their positions stay put.',
 ok:'Five slits: the orders are where two slits would put them, but narrower, with three side maxima between.',
 start:'There are always two fewer side maxima than slits between neighbouring orders. Counting them is a way of counting the slits. A low order is missing, because a zero of the single-slit envelope falls exactly on it. The ratio of spacing to width decides which, and no amount of light will bring it back.',
 rules:[
  ['Side maxima between orders',(v,p)=>v===p.N-2,'There are always two fewer side maxima than slits between neighbouring orders. Counting them is a way of counting the slits.'],
  ['Order missing',(v,p)=>typeof v==='number'&&v<=12,'A low order is missing, because a zero of the single-slit envelope falls exactly on it. The ratio of spacing to width decides which, and no amount of light will bring it back.'],
  ['Resolving power, order 1',(v,p)=>v>=100,'A resolving power of a hundred or more, which is the number of slits times the order and nothing else.'],
  ['Peak width \u03bb/(N d) (\u00b0)',(v,p,m)=>v<0.05*m['First order (\u00b0)'],'The orders are now very narrow next to their spacing, which is what a grating is for: many slits make sharp lines, two slits make broad fringes.']]});

A('aperture-diffraction',{page:'optics_diffraction',
 try:'change the shape and watch the pattern take on its symmetry.',
 ok:'A circular aperture gives the Airy pattern, with 84 per cent of the power in the first disc.',
 start:'About 84 per cent of the light falls inside the first dark ring, which is the familiar figure for a circular aperture and the reason the Airy radius is used as a resolution.',
 rules:[
  ['Power inside that radius (%)',v=>Math.abs(v-83.8)<3,'About 84 per cent of the light falls inside the first dark ring, which is the familiar figure for a circular aperture and the reason the Airy radius is used as a resolution.'],
  ['Fresnel number without a lens',v=>v>1,'Without a lens this distance is inside the near field, so what is drawn here needs a lens to be the true far field.'],
  ['Airy radius for a circle of this size (mm)',(v,p)=>typeof p.sh==='string'&&p.sh.indexOf('Circle')<0,'A shape other than a circle: the pattern keeps the symmetry of the aperture, with a lobe along each direction the edge is straight. The Airy radius is only a scale for comparison here.'],
  ['Airy radius for a circle of this size (mm)',(v,p)=>p.a<20,'A very small aperture spreads the light widely, which is how a pinhole camera trades sharpness against brightness.']]});

A('fresnel-edge',{page:'optics_diffraction',
 try:'move in close to the edge and watch the fringes crowd towards it.',
 ok:'A quarter of the intensity at the geometric edge, with fringes just inside the lit region.',
 start:'Exactly a quarter at the shadow boundary, whatever the distance or wavelength: half the amplitude, squared. It is the one number in edge diffraction that never moves. The first fringe is brighter than the unobstructed beam by nearly forty per cent. Blocking half the wave makes part of the screen brighter than no obstacle at all.',
 rules:[
  ['Intensity at the geometric edge',v=>Math.abs(v-0.25)<0.01,'Exactly a quarter at the shadow boundary, whatever the distance or wavelength: half the amplitude, squared. It is the one number in edge diffraction that never moves.'],
  ['Highest intensity',v=>v>1.3,'The first fringe is brighter than the unobstructed beam by nearly forty per cent. Blocking half the wave makes part of the screen brighter than no obstacle at all.'],
  ['Fresnel length \u221a(\u03bbz) (mm)',v=>v<0.05,'The fringes are packed within a few tens of microns of the edge, which is what makes near-field diffraction hard to see without magnification.'],
  ['Position of first maximum (mm)',(v,p)=>p.z>10000,'Metres from the edge, so the fringes are spread wide and easy to see, but faint.']]});

A('fresnel-slit',{page:'optics_diffraction',
 try:'take the Fresnel number past ten and watch the pattern become a shadow with fringes.',
 ok:'A Fresnel number of one: the awkward middle ground where neither limit applies.',
 start:'A Fresnel number of one: the awkward middle ground where neither limit applies.',
 rules:[
  ['Region',v=>typeof v==='string'&&v.indexOf('far field')>=0,'The far field, where the pattern is the Fourier transform of the slit and only its scale changes with distance.'],
  ['Region',v=>typeof v==='string'&&v.indexOf('near field')>=0,'Deep in the near field: the pattern is the slit\u2019s shadow with fringes near its edges, and the two edges hardly know about each other.'],
  ['Distance shown (mm)',(v,p)=>p.F<0.2,'A Fresnel number well below one, which is the far field by any definition: the distance is many times the slit\u2019s own diffraction length.'],
  ['Distance with F = 1 (mm)',v=>v>1000,'The transition to the far field happens metres away, because the aperture is wide next to the wavelength.']]});

A('arago-spot',{page:'optics_diffraction',
 try:'change the disk for a hole and watch the bright centre become a dark one.',
 ok:'A bright spot in the middle of the disk\u2019s shadow, at the full intensity of the unobstructed beam.',
 start:'The centre of the shadow is as bright as no obstacle at all. Poisson produced this as a reductio against the wave theory, and Arago went and saw it.',
 rules:[
  ['Intensity in the centre',(v,p)=>typeof p.ty==='string'&&p.ty.indexOf('disk')>=0&&v>0.9,'The centre of the shadow is as bright as no obstacle at all. Poisson produced this as a reductio against the wave theory, and Arago went and saw it.'],
  ['Intensity in the centre',(v,p,m)=>Math.abs(v-m['Analytic value'])>0.05,'The computed centre differs from the analytic value, which happens when the geometry strays from the idealization behind it.'],
  ['Fresnel number',v=>v>20,'A large Fresnel number: the spot is tiny and the shadow nearly geometric, which is why the effect needs a clean, round edge to be seen at all.'],
  ['Spot radius to first dark ring (mm)',v=>v<0.05,'A spot of a few tens of microns. The real experiment needs the disk truly circular, because a rough edge smears it away.']]});

A('angular-spectrum',{page:'optics_diffraction',
 try:'propagate past the sampling limit and watch the grid begin to lie.',
 ok:'A well-sampled propagation with almost all the power still on the grid.',
 start:'Past the distance this grid can represent: the transfer function now oscillates faster than the sampling, which aliases into artefacts that look like real structure.',
 rules:[
  ['Power on the grid (%)',v=>v<95,'Light is leaving the computational window, and in a Fourier method it wraps round to the other side rather than disappearing. The window needs to be wider than the diffraction.'],
  ['Distance well sampled up to (mm)',(v,p)=>p.z>v,'Past the distance this grid can represent: the transfer function now oscillates faster than the sampling, which aliases into artefacts that look like real structure.'],
  ['Fresnel number',v=>v<0.5,'Effectively the far field, where the angular-spectrum result and the simple Fourier transform agree.'],
  ['Pixel size (\u00b5m)',(v,p)=>v>p.a/4,'Only a handful of pixels across the aperture itself, which is too coarse to represent its edges.']]});

A('zone-plate',{page:'optics_diffraction',
 try:'change to a phase plate and watch the efficiency jump fourfold.',
 ok:'An amplitude zone plate: a real focus, at about a tenth of the light in first order.',
 start:'An amplitude zone plate: a real focus, at about a tenth of the light in first order.',
 rules:[
  ['Efficiency, first order (%)',v=>v>35,'About forty per cent, which is what a phase zone plate manages against roughly ten for an amplitude one: nothing is absorbed, it is only redirected.'],
  ['Focus at used wavelength (mm)',(v,p)=>Math.abs(v-p.f)>0.05*p.f,'The focus has moved, because a zone plate\u2019s focal length is inversely proportional to the wavelength. Its chromatic aberration is enormous, which is why it is used with monochromatic light, and in X-ray optics where lenses do not exist.'],
  ['Resolution 1.22 \u0394r (\u00b5m)',v=>v<1,'Sub-micron resolution, set by the width of the outermost zone alone. Making that zone narrower is the whole business of X-ray zone-plate fabrication.'],
  ['Focus intensity (incident = 1)',(v,p)=>p.n<=1,'A single zone is a pinhole, not a lens: there is no focus to speak of, only a diffracted blur.']]});

A('talbot',{page:'optics_diffraction',
 try:'step to half a Talbot length and watch the image reappear shifted by half a period.',
 ok:'Halfway along the Talbot length, where the grating reappears displaced by half a period.',
 start:'The half-Talbot plane, where the self-image returns shifted by half a period. Between these planes lie the fractional images, with two, three or more lines for every one of the grating.',
 rules:[
  ['Distance shown (mm)',(v,p)=>Math.abs(p.z-Math.round(p.z))<0.02&&p.z>0,'A whole Talbot length: the grating has imaged itself exactly, with no lens anywhere. The effect is pure interference between the diffracted orders.'],
  ['Distance shown (mm)',(v,p)=>Math.abs(p.z-0.5)<0.02,'The half-Talbot plane, where the self-image returns shifted by half a period. Between these planes lie the fractional images, with two, three or more lines for every one of the grating.'],
  ['Talbot length 2d\u00b2/\u03bb (mm)',v=>v>500,'A Talbot length of half a metre or more, which a coarse grating gives: the effect scales with the square of the period.'],
  ['First-order angle (\u00b0)',(v,p)=>p.d<5,'A fine grating diffracts widely, so few orders propagate and the self-images are correspondingly simple.']]});

A('speckle',{page:'optics_diffraction',
 try:'average a few independent patterns and watch the contrast fall as one over the root.',
 ok:'Fully developed speckle: the contrast is one, as a random walk of phasors demands.',
 start:'The contrast follows one over the root of the number of patterns averaged. Speckle is not noise on the light; it is the light, and only independent realizations average it down.',
 rules:[
  ['Contrast \u03c3/\u27e8I\u27e9',(v,p,m)=>Math.abs(v-m['Theory for full speckle, 1/\u221aM'])<0.1,'The contrast follows one over the root of the number of patterns averaged. Speckle is not noise on the light; it is the light, and only independent realizations average it down.'],
  ['Contrast \u03c3/\u27e8I\u27e9',(v,p)=>v<0.3,'The speckle has been averaged away, at the cost of resolution or of time. This is why laser projectors shake their screens.'],
  ['Contrast \u03c3/\u27e8I\u27e9',(v,p)=>p.s<1&&v<0.5,'The surface is too smooth to randomize the phase, so there is little speckle: the reflection is specular rather than diffuse.'],
  ['Grain size 1.22 \u03bbL/D (mm)',v=>v<0.01,'The grains are ten microns or less, set by the illuminated area as if it were an aperture. A wider beam gives finer speckle, not less of it.']]});

/* Optics Academy: Fourier optics */

A('fourier-theorems',{page:'optics_fourier',
 try:'shift the function sideways and watch the transform keep its magnitude.',
 ok:'Parseval holds to a part in a billion, which is the arithmetic check on everything else here.',
 start:'The energy in the two domains agrees exactly. Parseval’s theorem is not a property of this function but of the transform itself.',
 rules:[
  ['\u222b|F|\u00b2 d\u03bd (Parseval)',(v,p,m)=>Math.abs(v-m['\u222b|f|\u00b2 dx'])<1e-6*Math.abs(v),'The energy in the two domains agrees exactly. Parseval\u2019s theorem is not a property of this function but of the transform itself.'],
  ['Area = F(0)',(v,p,m)=>Math.abs(v-m['\u222b|f|\u00b2 dx'])>1e-6*Math.abs(v),'The area and the energy differ, as they generally do: they agree only for a function that is its own square, which a slit of unit height is.'],
  ['Area = F(0)',(v,p)=>Math.abs(p.x0)>0.1,'The function is shifted, and the transform has only changed in phase. A shift costs a linear phase ramp and nothing else, which is why a detector measuring intensity alone cannot see it.'],
  ['Area = F(0)',(v,p)=>p.w<0.2,'A narrow function, whose transform is correspondingly wide: the product of the two widths is what the uncertainty relation is made of.']]});

A('sampling',{page:'optics_fourier',
 try:'push the signal past the Nyquist frequency and watch it come back as something slower.',
 ok:'Correctly sampled: the frequency seen is the frequency there.',
 start:'Close under the Nyquist limit, where sampling is formally correct and a few samples per cycle make for a poor picture of it.',
 rules:[
  ['Result',v=>typeof v==='string'&&v.indexOf('alias')>=0,'Aliased: the signal is above the Nyquist frequency and comes back as a lower one. Nothing downstream can tell the difference, which is why the filter has to go in front of the sampler.'],
  ['Frequency seen (1/mm)',(v,p,m)=>Math.abs(v-p.nu)>0.01*p.nu,'The frequency seen is not the frequency sent. Sampling has folded it about the Nyquist limit.'],
  ['Pixel contrast',v=>v<0.4,'The pixel is averaging most of the modulation away. Fill factor costs contrast at high frequencies even when the sampling is adequate.'],
  ['Nyquist frequency (1/mm)',(v,p)=>p.nu>0.4*v&&p.nu<=v,'Close under the Nyquist limit, where sampling is formally correct and a few samples per cycle make for a poor picture of it.']]});

A('lens-transform',{page:'optics_fourier',
 try:'move the object away from the front focal plane and watch a curved phase appear.',
 ok:'Object in the front focal plane: the focal plane holds the exact Fourier transform, phase and all.',
 start:'No extra curvature: with the object exactly one focal length in front, the lens gives the true transform rather than one multiplied by a quadratic phase.',
 rules:[
  ['Extra curved phase at the edge (rad)',v=>Math.abs(v)<1e-9,'No extra curvature: with the object exactly one focal length in front, the lens gives the true transform rather than one multiplied by a quadratic phase.'],
  ['Extra curved phase at the edge (rad)',v=>Math.abs(v)>1,'A radian or more of extra curvature. The intensity in the focal plane is still the power spectrum, but the phase is not the transform\u2019s, which matters as soon as anything is filtered.'],
  ['Light in the zero order (%)',v=>v>50,'Most of the light is in the zero order, which is the average of the object. Blocking it is what dark-field imaging does.'],
  ['Pixel in the focal plane (\u00b5m)',(v,p)=>v>50,'Coarse sampling of the spectrum, which limits how finely it can be filtered.']]});

A('spatial-filtering',{page:'optics_fourier',
 try:'swap the pinhole for a stop and watch the image turn inside out.',
 ok:'A low-pass filter keeping about half the power: the fine detail has gone and the shapes remain.',
 start:'A low-pass filter keeping about half the power: the fine detail has gone and the shapes remain.',
 rules:[
  ['Power passed (%)',v=>v<5,'Almost nothing is passed. A high-pass filter throws away the zero order, which carries most of the power, and keeps only the edges.'],
  ['Smallest detail passed (pixels)',v=>v>20,'Detail finer than twenty pixels is gone. The filter radius in the Fourier plane sets the resolution of the image directly, which is the clearest statement of what a pupil does.'],
  ['Highest image intensity',v=>v>2,'The image has brighter spots than the object itself, which filtering can do: removing frequencies changes the interference, not merely the detail.'],
  ['Power passed (%)',(v,p)=>typeof p.fl==='string'&&p.fl.indexOf('None')>=0,'No filter: a 4f system with an open Fourier plane simply relays the object, inverted. Everything interesting in this experiment happens in that plane.']]});

A('phase-contrast',{page:'optics_fourier',
 try:'compare the methods on the same object and watch each one trade contrast for honesty.',
 ok:'Zernike phase contrast turns an invisible phase object into a visible one.',
 start:'Zernike phase contrast turns an invisible phase object into a visible one.',
 rules:[
  ['Contrast (max \u2212 min)/(max + min)',v=>v<0.02,'Almost no contrast: a pure phase object is invisible in bright field, however good the optics. Something has to convert phase into amplitude.'],
  ['Contrast (max \u2212 min)/(max + min)',v=>v>0.5,'Strong contrast from a transparent object. Worth remembering that what is seen is not the phase itself: Zernike contrast is linear in phase only while the phase is small.'],
  ['Background intensity',v=>v<0.2,'A dark background, which is dark field: the undiffracted light has been removed, so only what scatters is seen. Contrast is high and intensities mean little.'],
  ['Highest intensity',(v,p)=>p.ph>3,'A large phase shift. Beyond about a radian the contrast stops following the phase and begins to reverse, which is how a thick object produces haloes.']]});

A('abbe-imaging',{page:'optics_fourier',
 try:'tilt the illumination and watch a grating that was invisible come back.',
 ok:'Three orders collected, so the grating is resolved with nearly full contrast.',
 start:'Three orders collected, so the grating is resolved with nearly full contrast.',
 rules:[
  ['Image',v=>typeof v==='string'&&v.indexOf('not')>=0,'The grating is not resolved: only one order reaches the objective, and one order carries no information about period. This is Abbe\u2019s point, and it is why a microscope\u2019s resolution is a property of its aperture.'],
  ['Orders collected',(v,p,m)=>v>=2&&p.d<m['Limit, axial light \u03bb/NA (nm)'],'Finer than axial illumination would allow, yet resolved: tilting the light brings the first order back into the aperture, which buys a factor of two.'],
  ['Contrast',(v,p)=>v<0.2&&Math.abs(p.z)>1,'The contrast has nearly gone with defocus, not with aperture. Out of focus the orders arrive with the wrong relative phase, and a resolved grating can still be invisible.'],
  ['Orders collected',v=>v>=5,'Five orders or more: the image is a faithful copy rather than a sinusoid, because the harmonics are collected too.']]});

A('coherent-imaging',{page:'optics_fourier',
 try:'change the phase between the two points and watch coherent imaging decide whether they merge.',
 ok:'Two points at the Rayleigh separation: resolved by an incoherent system, not by a coherent one.',
 start:'The incoherent cut-off is exactly twice the coherent one, because intensity is the square of the field and the autocorrelation of the pupil is twice as wide as the pupil. Incoherently resolved and coherently not. Two points in phase add their amplitudes and fill the gap between them, which is why coherent illumination is not simply better.',
 rules:[
  ['Incoherent cut-off (cycles/field)',(v,p,m)=>Math.abs(v-2*m['Coherent cut-off (cycles/field)'])<1e-6,'The incoherent cut-off is exactly twice the coherent one, because intensity is the square of the field and the autocorrelation of the pupil is twice as wide as the pupil.'],
  ['Dip between points, coherent (%)',(v,p,m)=>v<1&&m['Dip between points, incoherent (%)']>10,'Incoherently resolved and coherently not. Two points in phase add their amplitudes and fill the gap between them, which is why coherent illumination is not simply better.'],
  ['Dip between points, coherent (%)',(v,p)=>v>50&&Math.abs(p.ph-180)<30,'Out of phase, the two points cancel between themselves and the dip goes to zero. Coherent resolution depends on the object, which makes a single resolution figure meaningless.'],
  ['Dip between points, incoherent (%)',v=>v<2,'No dip at all: the points are closer than the system can separate however the light arrives.']]});

A('transfer-function',{page:'optics_fourier',
 try:'add defocus until the contrast reverses and watch fine bars come out inverted.',
 ok:'Half a wave of defocus: the contrast at mid frequencies is well down from the diffraction limit.',
 start:'The detector cuts off well below the lens, so the sampling is what limits this image: a sharper lens would only alias more.',
 rules:[
  ['Contrast reversed at some frequency',v=>typeof v==='string'&&v.indexOf('yes')>=0,'The transfer function goes negative somewhere, so bars of that spacing come out with black and white exchanged. Defocus and obstruction both do this, and no amount of sharpening will fix it.'],
  ['Pixel Nyquist limit (lines/mm)',(v,p,m)=>v<0.5*m['Cut-off frequency (lines/mm)'],'The detector cuts off well below the lens, so the sampling is what limits this image: a sharper lens would only alias more.'],
  ['Frequency at 50 % contrast (lines/mm)',(v,p,m)=>v>0.4*m['Cut-off frequency (lines/mm)'],'Half contrast is held out to a large fraction of the cut-off, which is close to the diffraction-limited curve.'],
  ['Cut-off frequency (lines/mm)',(v,p)=>p.ob>0.4,'A large central obstruction: it raises the contrast at high frequencies and takes it out of the middle, which is why a reflecting telescope and a refractor of the same aperture do not look alike.']]});

A('zernike-psf',{page:'optics_fourier',
 try:'raise the aberration past a fifth of a wave and watch the Strehl ratio fall off a cliff.',
 ok:'A Strehl ratio of about two thirds, which is visibly aberrated but still usable.',
 start:'A Strehl ratio of about two thirds, which is visibly aberrated but still usable.',
 rules:[
  ['Strehl ratio',v=>v>0.8,'Above the Strehl criterion of 0.8, the usual boundary of diffraction-limited performance: about a fourteenth of a wave RMS.'],
  ['Mar\u00e9chal estimate exp(\u2212(2\u03c0\u03c3)\u00b2)',(v,p,m)=>Math.abs(v-m['Strehl ratio'])>0.1,'The Maréchal estimate no longer matches the exact calculation, which is expected: it is an expansion for small aberrations, and this one is not small.'],
  ['Strehl ratio',v=>v<0.3,'Severely aberrated. Past this point the light is not in a core with rings but spread into a halo, and the Strehl ratio stops being a useful summary.'],
  ['Airy radius (\u00b5m)',(v,p)=>p.ob>0.5,'A heavily obstructed pupil narrows the core and throws light into the rings: the Strehl ratio falls even with no aberration at all.']]});

A('holography',{page:'optics_fourier',
 try:'lower the reference tilt towards two pixels a fringe and watch the orders overlap.',
 ok:'A clean reconstruction: the carrier separates the orders and the object comes back faithfully.',
 start:'The reconstruction matches the object closely. A hologram records phase as a fringe pattern, so one camera frame carries what an intensity image cannot.',
 rules:[
  ['Agreement with the object (correlation)',v=>v>0.95,'The reconstruction matches the object closely. A hologram records phase as a fringe pattern, so one camera frame carries what an intensity image cannot.'],
  ['Agreement with the object (correlation)',v=>v<0.7,'A poor reconstruction. Either the carrier is too coarse to separate the orders, or the propagation distance is wrong.'],
  ['Reference angle (\u00b0)',(v,p)=>p.t<3,'The reference tilt is close to the sampling limit of two pixels per fringe: any steeper and the camera cannot record the carrier at all.'],
  ['Lateral resolution (\u00b5m)',(v,p)=>Math.abs(p.e)>5,'A focus error of millimetres. In digital holography that is repairable after the fact, by propagating the recorded field: the focus is a parameter, not a setting.']]});

A('phase-retrieval',{page:'optics_fourier',
 try:'add iterations and watch the error fall, then stall.',
 ok:'The error has come down a long way from the first pass, though not to nothing.',
 start:'The error has come down a long way from the first pass, though not to nothing.',
 rules:[
  ['Final amplitude error',(v,p,m)=>v<0.5*m['Error after one pass'],'The iteration has more than halved the error. Alternating projections recover phase from intensity alone, which looks impossible until the support constraint is counted as information.'],
  ['Final amplitude error',(v,p,m)=>v>0.9*m['Error after one pass'],'Barely any progress. The algorithm has stagnated, which it does readily: a different random start or a tighter support is the usual escape.'],
  ['Light inside the target (%)',v=>v<70,'Much of the light is outside the support, so the constraint is being violated rather than satisfied.'],
  ['Final amplitude error',(v,p)=>p.it<5,'Only a few iterations. Error reduction is slow by design, and the first passes do the least.']]});

A('optical-correlator',{page:'optics_fourier',
 try:'rotate the targets and watch the matched filter stop recognizing them.',
 ok:'Both targets found, with the false peaks well below the true ones.',
 start:'Both targets found, with the false peaks well below the true ones.',
 rules:[
  ['Both targets found',v=>typeof v==='string'&&v.indexOf('no')>=0,'The targets are no longer found. A matched filter is a correlation, so it is sensitive to rotation and scale: this is why pattern recognition did not stay optical.'],
  ['Highest false peak',(v,p,m)=>v>0.7*m['Peak at target 1'],'A false peak nearly as high as a true one. The discrimination has gone, and a threshold cannot be set that keeps one without the other.'],
  ['Peak at target 2',(v,p)=>typeof p.ty==='string'&&p.ty.indexOf('Phase')>=0,'A phase-only filter gives sharper and brighter peaks than the true matched filter, which is optimal for signal to noise but not for discrimination.'],
  ['Highest false peak',(v,p)=>p.n>2,'Heavy noise. The correlation peak stands above it in proportion to the root of the number of pixels, which is what makes the method work at all.']]});

A('structured-illumination',{page:'optics_fourier',
 try:'push the stripe frequency to the cut-off and watch the resolution gain approach two.',
 ok:'Nearly twice the widefield resolution, from nine raw frames and no new optics.',
 start:'Nearly twice the widefield resolution, from nine raw frames and no new optics.',
 rules:[
  ['Resolution gain',v=>v>1.9,'Close to the factor of two, which is the limit of linear structured illumination: the stripes themselves cannot be finer than the microscope can project.'],
  ['Resolution gain',v=>v<1.3,'Little gain. The stripe frequency is well below the cut-off, so the extra information is being shifted in from a region already seen.'],
  ['Resolution gain',(v,p)=>p.m<0.4,'Poor stripe contrast. The shifted copies of the spectrum come in weak, and the reconstruction amplifies noise along with them.'],
  ['Raw frames',(v,p)=>p.w>0.1,'A heavy Wiener constant smooths the reconstruction and throws away part of the gain the frames paid for.']]});

A('deconvolution',{page:'optics_fourier',
 try:'raise the noise and watch the best regularization move with it.',
 ok:'Restoration has cut the error appreciably below the blurred image.',
 start:'Restoration has cut the error appreciably below the blurred image.',
 rules:[
  ['RMS error after restoration',(v,p,m)=>v<0.7*m['RMS error of the blurred image'],'A clear improvement on the blurred image. A Wiener filter divides by the blur where the signal is strong and leaves it alone where the noise is.'],
  ['RMS error after restoration',(v,p,m)=>v>m['RMS error of the blurred image'],'The restoration is worse than the blur it was meant to remove, which is what happens when the regularization is too small: dividing by a small number amplifies noise without limit.'],
  ['Best regularization tested (10^x)',(v,p)=>Math.abs(p.K-v)>1,'The regularization is an order of magnitude from the best value tested. It should track the noise-to-signal ratio, which is the whole content of the Wiener filter.'],
  ['RMS error after restoration',(v,p)=>p.n>10,'Very noisy data. No deconvolution recovers detail the noise has buried; it can only avoid making things worse.']]});

A('ptychography',{page:'optics_fourier',
 try:'reduce the overlap and watch the reconstruction lose its grip.',
 ok:'A faithful complex reconstruction: amplitude and phase from diffraction patterns alone.',
 start:'Both amplitude and phase recovered to a couple of per cent, from intensity measurements alone. The redundancy of overlapping probes is what makes the phase problem solvable here.',
 rules:[
  ['RMS error of the complex object',v=>v<0.02,'Both amplitude and phase recovered to a couple of per cent, from intensity measurements alone. The redundancy of overlapping probes is what makes the phase problem solvable here.'],
  ['RMS error of the complex object',v=>v>0.2,'The reconstruction has not converged. Overlap below about sixty per cent, too few photons or too few iterations will each do this.'],
  ['Scan positions',(v,p)=>p.ov<30,'Too little overlap between neighbouring probes. Ptychography lives on that redundancy, and below about a third it stops being overdetermined.'],
  ['Final Fourier error',(v,p)=>p.n<4,'Few photons per pattern. The algorithm can still converge, but to a noisier object: the information is in the counts.']]});

/* Optics Academy: instruments */

A('eye',{page:'optics_instruments',
 try:'compare the spectacle and contact lens powers and watch the vertex distance matter.',
 ok:'A short-sighted eye: the far point is a third of a metre, and three dioptres put it back to infinity.',
 start:'A short-sighted eye: the far point is a third of a metre, and three dioptres put it back to infinity.',
 rules:[
  ['Spectacle power (dioptre)',(v,p,m)=>Math.abs(v-m['Contact lens power (dioptre)'])>0.25,'Spectacle and contact lens powers differ by more than a quarter of a dioptre, because a lens held away from the eye works at a different distance. The stronger the correction, the larger that difference.'],
  ['Near point (m)',(v,p)=>p.A<2,'Almost no accommodation left, which is presbyopia: the near point has gone out beyond arm\u2019s length and reading glasses are what bring it back.'],
  ['Blur of distant objects (arcmin)',v=>v>60,'More than a degree of blur, which is severe: the letters on a chart at six metres subtend only a few minutes each.'],
  ['Far point (m)',(v,p)=>p.e>0,'A long-sighted eye has no far point in front of it at all: its relaxed focus falls behind the retina, and accommodation is spent on distance before any is left for near work.']]});

A('magnifier',{page:'optics_instruments',
 try:'push the virtual image out to infinity and watch the magnification settle at 250 over f.',
 ok:'Sixfold magnification with the image at the near point, which is the comfortable way to use a lens.',
 start:'One more than the catalogue figure, which is what you get with the image at the near point instead of at infinity. It is the same lens; the eye is doing the extra work.',
 rules:[
  ['Angular magnification',(v,p,m)=>Math.abs(v-m['With image at infinity, 250/f'])<0.1,'The magnification has settled at 250 over the focal length, which is the figure quoted on a magnifier: the image is at infinity and the eye is relaxed.'],
  ['Angular magnification',(v,p,m)=>v>m['With image at infinity, 250/f']+0.5,'One more than the catalogue figure, which is what you get with the image at the near point instead of at infinity. It is the same lens; the eye is doing the extra work.'],
  ['Angular magnification',v=>v>20,'Above about twenty, a simple lens cannot be made to work: the aberrations grow faster than the magnification, which is why this is where microscopes start.'],
  ['Visual angle (\u00b0)',(v,p)=>p.l>50,'The eye is held well back from the lens, which costs field of view: the whole point of an eyepiece is to put the pupil where the rays are.']]});

A('compound-microscope',{page:'optics_instruments',
 try:'close the condenser and watch the Abbe limit fall back to the objective alone.',
 ok:'A high-aperture objective resolving a third of a micron, at four hundred times.',
 start:'The camera undersamples what the optics deliver. Nyquist wants about two and a half pixels across the resolution, and anything less throws away resolution that the objective has already paid for.',
 rules:[
  ['Camera sampling',v=>typeof v==='string'&&v.indexOf('coarse')>=0,'The camera undersamples what the optics deliver. Nyquist wants about two and a half pixels across the resolution, and anything less throws away resolution that the objective has already paid for.'],
  ['Total visual magnification',(v,p,m)=>typeof m['Useful range']==='string'&&v>parseFloat(String(m['Useful range']).split('\u2013')[1]),'Beyond the useful range: this is empty magnification, making the image bigger without putting anything more into it.'],
  ['Abbe limit with condenser (nm)',(v,p)=>p.NAc<0.2,'With the condenser nearly closed the illumination is almost axial, and the resolution falls back towards lambda over NA. Closing it raises contrast and costs resolution, which is the oldest trade in microscopy.'],
  ['Depth of field (\u00b5m)',v=>v<0.5,'A depth of field under half a micron. At this aperture focusing is a continuous occupation, which is what drove the move to confocal sectioning.']]});

A('telescope',{page:'optics_instruments',
 try:'raise the magnification until the exit pupil is smaller than the eye can use.',
 ok:'Twenty times, with an exit pupil of three millimetres: comfortable for a daylight eye.',
 start:'Twenty times, with an exit pupil of three millimetres: comfortable for a daylight eye.',
 rules:[
  ['Exit pupil diameter (mm)',v=>v>7,'The exit pupil is wider than a dark-adapted eye, so some of the aperture is wasted: the eye becomes the stop rather than the objective.'],
  ['Exit pupil diameter (mm)',v=>v<0.7,'A very small exit pupil. The eye\u2019s own floaters and diffraction become visible, which is the practical limit on magnification whatever the aperture.'],
  ['Image',(v,p)=>typeof p.ty==='string'&&p.ty.indexOf('Galilean')>=0,'A Galilean telescope gives an upright image and a short tube, and its exit pupil lies inside the instrument where the eye cannot reach it: that is why the field is so narrow.'],
  ['Diffraction limit (arcsec)',(v,p)=>Math.abs(p.f1/p.f2)>0.5*p.D,'The magnification is past about half the aperture in millimetres, which is the usual ceiling: beyond it the view is bigger and no sharper.']]});

A('camera',{page:'optics_instruments',
 try:'stop down until diffraction catches up with the depth of field you gained.',
 ok:'A depth of field of under a metre at three, with diffraction still below the circle of confusion.',
 start:'A depth of field of under a metre at three, with diffraction still below the circle of confusion.',
 rules:[
  ['Airy disk diameter (\u00b5m)',(v,p)=>v>p.c,'Diffraction now exceeds the circle of confusion, so stopping down further costs sharpness everywhere to buy depth of field. This is the diffraction limit of the aperture, not of the lens.'],
  ['Far limit (m)',(v,p,m)=>!Number.isFinite(v)||v>1000,'The far limit has run to infinity, because the focus is at or beyond the hyperfocal distance. Focusing there is the old landscape trick.'],
  ['Near limit (m)',(v,p,m)=>m['Far limit (m)']-v<0.1,'A depth of field of a few centimetres. Close focus and a wide aperture together leave almost nothing sharp.'],
  ['Hyperfocal distance (m)',v=>v>100,'A hyperfocal distance of a hundred metres or more: a long lens at a wide aperture has effectively no depth of field at infinity.']]});

A('spectrometer',{page:'optics_instruments',
 try:'narrow the slit until diffraction, not geometry, sets the resolution.',
 ok:'A resolution of about a seventh of a nanometre, dominated by the slit width.',
 start:'The slit dominates. Narrowing it buys resolution directly until diffraction or the pixels take over, and it costs light in proportion.',
 rules:[
  ['Combined resolution (nm)',(v,p,m)=>m['Slit contribution (nm)']>2*Math.max(m['Diffraction contribution (nm)'],m['Pixel contribution (nm)']),'The slit dominates. Narrowing it buys resolution directly until diffraction or the pixels take over, and it costs light in proportion.'],
  ['Combined resolution (nm)',(v,p,m)=>m['Pixel contribution (nm)']>m['Slit contribution (nm)'],'The detector is now the limit, not the slit. A narrower slit would only throw light away.'],
  ['Resolving power',(v,p,m)=>v>0.8*p.g*p.W,'Close to the theoretical resolving power of the grating, which is the number of illuminated grooves: this instrument is being used as well as it can be.'],
  ['Combined resolution (nm)',(v,p)=>v>p.dl,'The two lines are closer than the instrument can separate. Either the slit must close, the grating grow, or the focal length lengthen.']]});

A('confocal',{page:'optics_instruments',
 try:'open the pinhole past an Airy unit and watch the sectioning go before the resolution does.',
 ok:'A one-Airy pinhole: slightly better lateral resolution than widefield, and genuine optical sectioning.',
 start:'A little better than widefield. The famous root-two improvement needs a pinhole closed so far that almost no light passes; at one Airy unit the gain is a few per cent, and the sectioning is the real prize.',
 rules:[
  ['Lateral FWHM (nm)',(v,p,m)=>v<0.95*m['Widefield lateral FWHM, 0.51 \u03bb/NA (nm)'],'A little better than widefield. The famous root-two improvement needs a pinhole closed so far that almost no light passes; at one Airy unit the gain is a few per cent, and the sectioning is the real prize.'],
  ['Axial FWHM (nm)',(v,p)=>p.ph>3,'With the pinhole this wide there is hardly any sectioning left: the microscope is collecting out-of-focus light much as a widefield one would.'],
  ['Axial FWHM (nm)',(v,p,m)=>v<3*m['Lateral FWHM (nm)'],'The axial resolution is within three times the lateral, which is about as isotropic as a single objective can manage.'],
  ['Pinhole radius in the sample (nm)',(v,p)=>p.ph<0.3,'A pinhole far inside the Airy disc. The resolution is at its best and the signal is tiny, which is a poor bargain for anything that bleaches.']]});

A('light-sheet',{page:'optics_instruments',
 try:'match the sheet thickness to the field of view and watch the edges come into focus.',
 ok:'A thin sheet over the central region, spreading towards the edges of this field.',
 start:'The sheet is more than twice as thick at the edge of the field as in the middle. A Gaussian sheet cannot be thin and long at once, which is why these instruments use Bessel or lattice beams, or scan. The sheet is away from the best thickness for this field of view. Thinner sections better in the middle and worse at the edges, and the optimum is the compromise.',
 rules:[
  ['Sheet FWHM at the edge (\u00b5m)',(v,p,m)=>v>2*m['Sheet FWHM at the centre (\u00b5m)'],'The sheet is more than twice as thick at the edge of the field as in the middle. A Gaussian sheet cannot be thin and long at once, which is why these instruments use Bessel or lattice beams, or scan.'],
  ['Best w\u2080 for this field (\u00b5m)',(v,p)=>Math.abs(p.w-v)>0.5,'The sheet is away from the best thickness for this field of view. Thinner sections better in the middle and worse at the edges, and the optimum is the compromise.'],
  ['Uniform range 2z_R (\u00b5m)',(v,p)=>v<0.5*p.L,'The uniform part of the sheet covers less than half the field, so the outer regions are illuminated by a much thicker sheet than the centre.'],
  ['Axial resolution at the centre (\u00b5m)',(v,p,m)=>v<m['Detection depth, FWHM (\u00b5m)'],'The sheet is thinner than the detection objective\u2019s own depth of field, so the illumination is what sections the sample: that is the point of the geometry.']]});

A('ellipsometer',{page:'optics_instruments',
 try:'pass the thickness through a period and watch the same angles come back.',
 ok:'A measurement good to a tenth of a nanometre in thickness, from two angles alone.',
 start:'Better than a fifth of a nanometre. Ellipsometry measures a ratio of amplitudes and a phase difference, both of which are insensitive to the lamp and the detector.',
 rules:[
  ['Thickness error (nm)',v=>v<0.2,'Better than a fifth of a nanometre. Ellipsometry measures a ratio of amplitudes and a phase difference, both of which are insensitive to the lamp and the detector.'],
  ['Thickness error (nm)',v=>v>2,'An uncertainty of nanometres. Near a multiple of the thickness period the measurement loses its grip, because the same angles recur.'],
  ['Thickness period (nm)',(v,p)=>p.d>v,'The film is thicker than one period, so this thickness cannot be told from one a period thinner. A second wavelength or angle resolves the ambiguity.'],
  ['\u03a8 (\u00b0)',(v,p)=>Math.abs(p.th-Math.atan(p.ns)*180/Math.PI)<3,'Close to the substrate\u2019s Brewster angle, which is where ellipsometry is most sensitive and where it is usually done.']]});

A('oct',{page:'optics_instruments',
 try:'broaden the source and watch the depth resolution improve while the range stays put.',
 ok:'Four microns of depth resolution over nearly a millimetre of range, with the layers resolved.',
 start:'Four microns of depth resolution over nearly a millimetre of range, with the layers resolved.',
 rules:[
  ['Layers 1 and 2',v=>typeof v==='string'&&v.indexOf('not')>=0,'The two layers are not resolved. In OCT the depth resolution comes from the bandwidth alone, not from the lens: a broader source is the only fix.'],
  ['Mirror terms',v=>typeof v==='string'&&v.indexOf('none')<0,'A mirror artefact falls inside the range. Fourier-domain OCT measures a real spectrum, so it cannot tell a layer in front of the reference from one behind it unless the phase is resolved as well.'],
  ['Largest depth (\u00b5m)',(v,p)=>Math.max(p.z1,p.z2,p.z3)>v,'A layer lies beyond the depth the spectrometer can reach, which is set by the number of spectral pixels: it will fold back into the image.'],
  ['Depth resolution in the sample (\u00b5m)',v=>v<3,'Better than three microns, which is cellular-scale sectioning and why OCT became an ophthalmic instrument.']]});

/* Microscopy Academy: pixels, cameras and noise */

A('sampling-and-nyquist',{page:'micro_pixels',
 try:'open the pixel out to 150 nm and watch two beads you could resolve become one.',
 ok:'Three pixels across the spot: sampled well enough that the two beads stay apart.',
 start:'Three pixels across the spot: sampled well enough that the two beads stay apart.',
 rules:[
  ['Pixels across the spot',v=>v<2,'Fewer than two pixels across the spot, so the camera is throwing away resolution the objective has already paid for. Nyquist asks for a pixel no larger than half the width, and about three pixels is what people actually use.'],
  ['Two beads seen apart?',v=>typeof v==='string'&&v.indexOf('no')>=0,'The two beads have merged. Check whether that is the optics or the camera: if the separation is above the Abbe limit, it is the pixel, and a pixel is the cheapest thing here to change.'],
  ['Pixels across the spot',v=>v>6,'Heavily oversampled. Nothing is lost except photons, which are spread over more pixels than they need: the picture gets noisier for no gain in detail.'],
  ['Dip between the two beads (%)',(v,p,m)=>v>26&&p.d<m['Resolution limit of Abbe, \u03bb/2NA (nm)'],'The two beads are closer than the Abbe limit and still show a dip, which is a reminder that the limit is a convention about contrast, not a wall: with enough photons a little below it is still visible.']]});

A('pixel-size-calibration',{page:'micro_pixels',
 try:'tilt the grid and watch the calibration drift away from the truth.',
 ok:'The grid gives the pixel size to within a few per cent of the truth.',
 start:'That is what the error costs in practice: an object of a known size would be reported wrong by this much, consistently, in every image from this setup.',
 rules:[
  ['Error of the calibration (%)',v=>Math.abs(v)>5,'More than five per cent out, and every size measured on this microscope carries that error. A calibration is not a detail of the method: it multiplies every number in the paper.'],
  ['Error of the calibration (%)',(v,p)=>p.tilt>10,'The grid is tilted, and a tilted grid reads as a longer period than it has. Rotate the slide, or measure along the grid rather than along the pixels.'],
  ['Periods across the picture',v=>v<3,'Only a few periods in the field. The period is found from a Fourier peak, and a peak built from three cycles is broad: more cycles in view means a better calibration.'],
  ['A 20 pixel object would be called (\u00b5m)',(v,p,m)=>Math.abs(v-m['and really is (\u00b5m)'])>0.1,'That is what the error costs in practice: an object of a known size would be reported wrong by this much, consistently, in every image from this setup.']]});

A('bit-depth-and-clipping',{page:'micro_pixels',
 try:'drop to eight bits and watch the rounding noise appear in the numbers.',
 ok:'Twelve bits with a gain of two: rounding adds far less noise than the photons do.',
 start:'Twelve bits with a gain of two: rounding adds far less noise than the photons do.',
 rules:[
  ['Pixels at the ceiling (%)',v=>v>0.5,'Pixels are hitting the ceiling. A clipped pixel has no measurable brightness at all, and nothing downstream can tell a saturated cell from a very bright one.'],
  ['Noise added by rounding (photons, RMS)',(v,p,m)=>v>0.3*m['Shot noise of the brightest pixel (photons)'],'Rounding is now a real part of the noise, which means the gain is set too coarsely: the camera is writing in steps larger than the photon noise it is trying to record.'],
  ['Smallest step in photons',v=>v>5,'Every count is worth several photons, so faint differences fall between the steps. More bits or a lower gain would record them.'],
  ['Slope of read against true (1 is perfect)',v=>Math.abs(v-1)>0.02,'The read-out is no longer proportional to the light, which is usually clipping at the top. Any ratio taken from this image is wrong by a fraction that depends on brightness.']]});

A('photon-shot-noise',{page:'micro_pixels',
 try:'raise the photons tenfold and watch the relative error fall by only about three.',
 ok:'The spread between repeats matches the square root of the mean, which is what photon noise means.',
 start:'The spread equals the square root of the mean, within the sampling error. That is the signature of counting: the noise is not in the camera, it is in the light. Four hundred photons for five per cent, which is the arithmetic of the square root and the reason bright labels and long exposures matter more than clever processing.',
 rules:[
  ['Spread between repeats',(v,p,m)=>Math.abs(v-m['Square root of the mean'])<0.15*v,'The spread equals the square root of the mean, within the sampling error. That is the signature of counting: the noise is not in the camera, it is in the light.'],
  ['Relative error of one pixel (%)',v=>v>20,'A single pixel is good to only a fifth of its value. Precision costs photons as the square, so ten times better needs a hundred times the light.'],
  ['Photons needed for 5 % precision',v=>v>=400,'Four hundred photons for five per cent, which is the arithmetic of the square root and the reason bright labels and long exposures matter more than clever processing.'],
  ['After averaging all repeats',(v,p,m)=>v>3*m['Signal to noise of one pixel'],'Averaging has bought a factor of several, as the root of the number of frames. It is the cheapest noise reduction there is, and it costs time and bleaching.']]});

A('camera-gain',{page:'micro_pixels',
 try:'use fewer pixels per level and watch the fitted gain wander.',
 ok:'The photon transfer curve recovers the gain and the read noise to within a few per cent.',
 start:'The gain comes back to within a few per cent, from nothing but the variance against the mean. This is how a camera is calibrated without ever knowing how many photons arrived.',
 rules:[
  ['Gain found (electrons per count)',(v,p,m)=>Math.abs(v-m['True gain'])<0.05*m['True gain'],'The gain comes back to within a few per cent, from nothing but the variance against the mean. This is how a camera is calibrated without ever knowing how many photons arrived.'],
  ['Gain found (electrons per count)',(v,p,m)=>Math.abs(v-m['True gain'])>0.15*m['True gain'],'The fitted gain is well off. Too few pixels per level, or too few levels, and the variance itself is noisy: the slope of a line through noisy variances is a noisy slope.'],
  ['Read noise found (electrons)',(v,p,m)=>Math.abs(v-m['True read noise'])>0.3*m['True read noise'],'The read noise is poorly recovered: it comes from the intercept, which is the hardest part of the line to pin down.'],
  ['Counts at which the two noises are equal',(v,p)=>v>50,'Read noise dominates up to a high count, so this camera needs real signal before the photons take over. Below that level it is the electronics you are measuring.']]});

A('read-noise-and-dark',{page:'micro_pixels',
 try:'shorten the exposure until the read noise is what you are measuring.',
 ok:'Within a tenth of the photon-limited ratio: the camera is barely adding anything.',
 start:'Within a tenth of the photon limit. At this signal the camera is almost transparent, and nothing but more light will improve the picture.',
 rules:[
  ['Share of the best (%)',v=>v>90,'Within a tenth of the photon limit. At this signal the camera is almost transparent, and nothing but more light will improve the picture.'],
  ['Share of the best (%)',v=>v<60,'The camera is costing nearly half the signal-to-noise. Read noise matters most where the signal is small, which is why faint work goes to a longer exposure rather than more frames.'],
  ['Dark charge (electrons)',(v,p,m)=>v>m['Read noise used (electrons)'],'Dark current now exceeds the read noise, which only happens with long exposures or a warm sensor. Cooling buys time; nothing else does.'],
  ['Exposure needed for a ratio of 5 (s)',(v,p)=>v>5,'Seconds of exposure for a modest ratio. That is the regime where bleaching and movement set the limit rather than the camera.']]});

A('flat-field',{page:'micro_pixels',
 try:'take only one flat-field picture and watch its own noise enter the data.',
 ok:'Flat fielding has removed the illumination gradient and left the object\u2019s own.',
 start:'Most of the gradient across the field is the illumination, not the sample. Without correction it would read as a real trend in brightness from the centre outwards, and it is a convincing one. After flat fielding the measured gradient matches the object’s own. The correction has done its job: what is left is the sample.',
 rules:[
  ['Brightness against distance, raw (% per field radius)',(v,p,m)=>Math.abs(v)>2*Math.abs(m['in the object itself (% per field radius)']),'Most of the gradient across the field is the illumination, not the sample. Without correction it would read as a real trend in brightness from the centre outwards, and it is a convincing one.'],
  ['after flat fielding (% per field radius)',(v,p,m)=>Math.abs(v-m['in the object itself (% per field radius)'])<0.2*Math.abs(m['in the object itself (% per field radius)'])+1,'After flat fielding the measured gradient matches the object\u2019s own. The correction has done its job: what is left is the sample.'],
  ['Noise added by the flat field (%)',v=>v>3,'The flat field is adding appreciable noise of its own, because too few flat pictures were averaged. A reference used on every image should be much quieter than the images.'],
  ['Flat pictures averaged',v=>v<4,'Only a few flats. Their noise divides into every picture, so a dozen or more is usual.']]});

A('background-and-offset',{page:'micro_pixels',
 try:'remove the offset but not the background and watch the ratio land between the two.',
 ok:'With offset and background both removed, the ratio of the two cells is nearly the true one.',
 start:'The ratio of two cells is out by more than a tenth, and nothing is wrong with the microscope. An additive pedestal under both numbers pulls every ratio towards one.',
 rules:[
  ['Error of the untreated ratio (%)',v=>Math.abs(v)>10,'The ratio of two cells is out by more than a tenth, and nothing is wrong with the microscope. An additive pedestal under both numbers pulls every ratio towards one.'],
  ['with offset and background removed',(v,p,m)=>Math.abs(v-m['true ratio of the two cells'])<0.05*m['true ratio of the two cells'],'With both the camera offset and the background light removed, the ratio is right. Ratios need a true zero, which is the whole reason this step exists.'],
  ['Background measured beside the cells',(v,p,m)=>Math.abs(v-m['Background put in'])>0.2*m['Background put in']+2,'The background measured beside the cells does not match what is there, which happens when it slopes across the field: one number cannot describe it.'],
  ['Offset written by the camera',(v,p)=>p.grad>50,'A strongly sloping background. Subtracting a single value cannot fix it; the gradient has to be estimated and removed as a surface.']]});

A('hot-pixels',{page:'micro_pixels',
 try:'repair the known bad pixels instead of filtering and watch the detail come back.',
 ok:'Repairing the known bad pixels leaves a far smaller error than a median filter does.',
 start:'Repairing the pixels you know about beats filtering the whole picture, and it leaves everything else untouched. A camera’s bad pixels are a fixed list, so they can be treated as one. A hot pixel brighter than anything real in the field. Any spot detector run on the raw picture will find it first, which is how single-molecule counts get inflated.',
 rules:[
  ['Error left by repairing the known pixels',(v,p,m)=>v<0.5*m['Error left by the median filter (RMS counts)'],'Repairing the pixels you know about beats filtering the whole picture, and it leaves everything else untouched. A camera\u2019s bad pixels are a fixed list, so they can be treated as one.'],
  ['Brightest false spot in the raw picture',(v,p)=>v>500,'A hot pixel brighter than anything real in the field. Any spot detector run on the raw picture will find it first, which is how single-molecule counts get inflated.'],
  ['Detail lost by the median filter (correlation with the true picture)',v=>v<0.98,'The median filter has cost real detail along with the bad pixels: it works on every pixel, including the good ones, and small bright features look much like noise to it.'],
  ['Share of the picture (%)',v=>v>2,'A large fraction of the sensor is bad. At this level the sensor, not the processing, is the problem.']]});

A('binning',{page:'micro_pixels',
 try:'bin by four and watch the sampling fail while the ratio improves.',
 ok:'Binning two by two beats the ideal factor of two, because read noise is paid once instead of four times.',
 start:'Binning has gone too far: the pixel is now larger than half the spot, and the resolution the objective delivers is being thrown away to buy signal to noise. Better than the square-root gain that pure photon counting would allow, because binning on the sensor pays the read noise once for the whole group rather than once per pixel.',
 rules:[
  ['Still sampled well enough?',v=>typeof v==='string'&&v.indexOf('no')>=0,'Binning has gone too far: the pixel is now larger than half the spot, and the resolution the objective delivers is being thrown away to buy signal to noise.'],
  ['Gain in signal to noise',(v,p,m)=>v>m['Best possible gain, if read noise were zero']+0.05,'Better than the square-root gain that pure photon counting would allow, because binning on the sensor pays the read noise once for the whole group rather than once per pixel.'],
  ['Gain in signal to noise',(v,p,m)=>v<m['Best possible gain, if read noise were zero']+0.02,'The gain is just the square root of the pixels joined, which means read noise is negligible here: binning is buying nothing that averaging afterwards would not.'],
  ['Pixels across the spot after binning',v=>v>=2&&v<3,'Still about two pixels across the spot, which is the Nyquist floor: any further binning crosses it.']]});

A('exposure-and-dynamic-range',{page:'micro_pixels',
 try:'join the two exposures and watch both the bright and the faint cell come out right.',
 ok:'Neither exposure alone measures both cells; the pair of them does.',
 start:'The long exposure has saturated the bright cell, so its brightness reads far too low. Saturation does not look like an error in the picture, which is what makes it dangerous. The two exposures together measure both cells correctly. This is high dynamic range by the oldest method: bracket, and stitch on the linear parts.',
 rules:[
  ['long (%)',v=>Math.abs(v)>20,'The long exposure has saturated the bright cell, so its brightness reads far too low. Saturation does not look like an error in the picture, which is what makes it dangerous.'],
  ['two exposures joined (%)',(v,p,m)=>Math.abs(v)<2,'The two exposures together measure both cells correctly. This is high dynamic range by the oldest method: bracket, and stitch on the linear parts.'],
  ['Range needed (brightest over faintest)',(v,p,m)=>v>m['Range the camera offers at best'],'The scene asks for more range than the camera has in a single frame, so no exposure can be right for both. Two exposures, or a different detector.'],
  ['Faintest cell, signal to noise, short exposure',v=>v<3,'The faint cell is barely above the noise in the short exposure. Detection and quantification have different exposure needs, and this one serves neither well.']]});

A('photobleaching',{page:'micro_pixels',
 try:'set a real rise in the signal and watch bleaching hide it completely.',
 ok:'Correcting for bleaching recovers the true change, which the raw series gets badly wrong.',
 start:'The raw series says the signal fell, and the truth is something else entirely. Bleaching is a multiplicative decay on everything in the field, so it mimics exactly the kind of result people look for. With the decay fitted and divided out, the true change comes back. The fit needs a region that should not be changing, which is the part of the protocol worth arguing about.',
 rules:[
  ['Signal change measured, raw (%)',(v,p,m)=>Math.abs(v-m['True change (%)'])>20,'The raw series says the signal fell, and the truth is something else entirely. Bleaching is a multiplicative decay on everything in the field, so it mimics exactly the kind of result people look for.'],
  ['after correcting for bleaching (%)',(v,p,m)=>Math.abs(v-m['True change (%)'])<5,'With the decay fitted and divided out, the true change comes back. The fit needs a region that should not be changing, which is the part of the protocol worth arguing about.'],
  ['Photons left in the last frame (%)',v=>v<20,'Four fifths of the signal is gone by the end of the series. Beyond that point the later frames are mostly noise, whatever the correction does to their mean.'],
  ['Rate found from the curve',(v,p,m)=>Math.abs(v-m['Bleaching rate put in (per frame)'])>0.3*m['Bleaching rate put in (per frame)']+0.002,'The fitted rate does not match the real one, usually because a fraction never bleaches: a single exponential cannot describe two populations.']]});

/* Microscopy Academy: filters */

A('convolution-and-kernels',{page:'micro_filters',
 try:'switch to the Laplacian and watch the mean go to nothing while the edges come out.',
 ok:'A smoothing kernel whose weights sum to one: the mean is untouched and the noise is down.',
 start:'The noise changes by the root of the summed squared weights, exactly. That one number tells you what any linear filter will do to independent noise, before you run it. The weights sum to one, which is what keeps the brightness honest: smoothing changes where the photons sit, not how many there are.',
 rules:[
  ['Noise changed by a factor of',(v,p,m)=>Math.abs(v-m['Square root of the sum of the squared weights'])<0.05,'The noise changes by the root of the summed squared weights, exactly. That one number tells you what any linear filter will do to independent noise, before you run it.'],
  ['Noise changed by a factor of',v=>v>1.5,'This kernel amplifies noise, as any sharpening or difference kernel must: its weights have opposite signs, so the squares add while the signal partly cancels.'],
  ['Sum of the kernel',v=>Math.abs(v)<0.01,'The weights sum to zero, so a flat region comes out at zero: this kernel measures change, not brightness. There is no meaningful intensity in its output.'],
  ['Sum of the kernel',v=>Math.abs(v-1)<1e-6,'The weights sum to one, which is what keeps the brightness honest: smoothing changes where the photons sit, not how many there are.']]});

A('gaussian-smoothing',{page:'micro_filters',
 try:'blur well past the size of the objects and watch the error rise while the ratio keeps climbing.',
 ok:'A modest blur: several times better signal to noise and the objects still their own size.',
 start:'A modest blur: several times better signal to noise and the objects still their own size.',
 rules:[
  ['Gain',(v,p,m)=>p.sig>m['Blur with the smallest error (pixels)']*1.5,'Past the blur that minimizes the error. Signal to noise keeps improving as the objects are smeared together, which is why it is a poor thing to optimize on its own.'],
  ['Blur with the smallest error (pixels)',(v,p,m)=>Math.abs(p.sig-v)<0.3,'Close to the blur that minimizes the error against the truth: about the size of the features, which is the useful rule in practice.'],
  ['Pixels averaged, about 4\u03c0\u03c3\u00b2',v=>v>150,'The filter is averaging over a hundred pixels or more, so anything smaller than the objects has gone. This is a measurement of the background with the objects removed.'],
  ['Gain',(v,p)=>p.sig<0.3,'Almost no blur, so almost no gain: the photons are where they fell. Smoothing only helps because neighbouring pixels see the same object.']]});

A('median-filter',{page:'micro_filters',
 try:'compare with the Gaussian of equal area and watch the spikes survive it.',
 ok:'The median has removed the spikes almost completely, and left the edges standing.',
 start:'The median has kept the edge sharper than the Gaussian did. That is its other virtue: it replaces a pixel with a value that actually occurs nearby, rather than a blend.',
 rules:[
  ['after the median filter',(v,p,m)=>v<0.4*m['after the comparison filter'],'The median beats the linear filter of the same size by a long way. A spike is an outlier, and a mean is not robust to outliers while a median is: no amount of averaging turns one into the other.'],
  ['Sharpest edge in the picture, raw',(v,p,m)=>m['after the median filter']>1.2*m['after the comparison filter'],'The median has kept the edge sharper than the Gaussian did. That is its other virtue: it replaces a pixel with a value that actually occurs nearby, rather than a blend.'],
  ['Pixels in the median window',v=>v>40,'A large window. The median gets slower and blunter as it grows, and it starts removing small real objects along with the spikes.'],
  ['Spike pixels put in (%)',v=>v>10,'More than a tenth of the pixels are spikes, which is past what a median window can outvote: at this density the spikes are the majority in some windows.']]});

A('edge-detection',{page:'micro_filters',
 try:'drop the threshold to a few per cent and watch the noise become edges.',
 ok:'Most of the true edge found, and most of what was found is really edge.',
 start:'The threshold is a long way from the best compromise here, which the experiment has worked out by trying them all. In real data there is no truth to compare with, which is why this is a judgement and not a calculation.',
 rules:[
  ['Share of found pixels that are really edges (%)',v=>v<60,'Most of what was found is not edge. The threshold is below what the noise produces, and the gradient of noise is everywhere.'],
  ['Share of the true edge that was found (%)',v=>v<60,'Most of the real edge was missed, so the threshold is too high or the smoothing too heavy. Detection always trades these two shares against each other.'],
  ['Best threshold by both measures (%)',(v,p)=>Math.abs(p.th-v)>20,'The threshold is a long way from the best compromise here, which the experiment has worked out by trying them all. In real data there is no truth to compare with, which is why this is a judgement and not a calculation.'],
  ['Gradient of the noise alone',(v,p,m)=>v>0.1*m['Largest gradient in the picture'],'The noise gradient is a tenth of the real one, so there is not much room between them. Smoothing first is what buys that room, at the cost of edge position.']]});

A('laplacian-of-gaussian',{page:'micro_filters',
 try:'move the filter scale away from the spot size and watch the detections fall off.',
 ok:'Every spot found and correctly placed, with no false ones.',
 start:'The scale with the strongest response matches the spot radius, which is what the Laplacian of a Gaussian is for: it is a matched filter for blobs, and its peak over scale measures their size. Every spot found and every one in the right place. That is what this detector does when its scale matches the objects and the photons are sufficient.',
 rules:[
  ['Ratio of the two',v=>Math.abs(v-1)<0.1,'The scale with the strongest response matches the spot radius, which is what the Laplacian of a Gaussian is for: it is a matched filter for blobs, and its peak over scale measures their size.'],
  ['False ones',(v,p,m)=>v>0.2*m['Spots drawn'],'A fifth of the detections or more are false. The filter is answering to noise, which happens when the scale is small: a narrow filter averages over few pixels.'],
  ['Spots found',(v,p,m)=>v<0.7*m['Spots drawn'],'Most of the spots were missed, because the filter scale is far from their size. A blob detector is deaf to the scales it is not tuned to, which is why real ones sweep several.'],
  ['Correctly placed',(v,p,m)=>v===m['Spots found']&&v===m['Spots drawn'],'Every spot found and every one in the right place. That is what this detector does when its scale matches the objects and the photons are sufficient.']]});

A('unsharp-mask',{page:'micro_filters',
 try:'push the strength past two and watch the haloes become features.',
 ok:'Sharpening at unit strength: more apparent detail, double the noise, and a halo appearing.',
 start:'A dark halo has appeared beside the objects, and there is nothing like it in the data. Anyone measuring background next to a cell on this image would measure the halo. The sharpened picture is further from the true sharp picture than the blurred one was. Sharpening does not undo blur; deconvolution tries to, and it needs a point-spread function to do it.',
 rules:[
  ['Noise multiplied by',v=>v>2,'The noise has more than doubled. Sharpening is a high-pass filter, and the noise is mostly high frequencies: there is nothing to be had here for free.'],
  ['after sharpening',(v,p,m)=>v>5*Math.max(1,m['Deepest dip beside an object, raw (counts)']),'A dark halo has appeared beside the objects, and there is nothing like it in the data. Anyone measuring background next to a cell on this image would measure the halo.'],
  ['after',(v,p,m)=>v>m['Error against the sharp truth before (RMS counts)'],'The sharpened picture is further from the true sharp picture than the blurred one was. Sharpening does not undo blur; deconvolution tries to, and it needs a point-spread function to do it.'],
  ['Strength',v=>v<0.1,'Effectively no sharpening, which is the honest setting for anything to be measured: what looks better on screen and what measures correctly are different requests.']]});

A('fourier-filtering',{page:'micro_filters',
 try:'band stop the stripe frequency and watch the pattern disappear without touching the rest.',
 ok:'The stripes are gone and most of the picture is untouched: a band stop at their own frequency.',
 start:'The stripes are gone. A periodic artefact is a point in the Fourier plane, so it can be removed with almost no effect on anything else: that is the one case where Fourier filtering is clearly the right tool.',
 rules:[
  ['after filtering',(v,p,m)=>v<0.1*m['Stripe left in the raw picture'],'The stripes are gone. A periodic artefact is a point in the Fourier plane, so it can be removed with almost no effect on anything else: that is the one case where Fourier filtering is clearly the right tool.'],
  ['after',(v,p,m)=>v>m['Error against the clean picture before (RMS counts)'],'The filter has made the picture worse against the clean truth, which a low or high pass will do if it removes more signal than noise.'],
  ['Share of the Fourier plane kept (%)',v=>v<20,'Most of the Fourier plane is gone, so a great deal more than the artefact has been removed. Ringing around every edge is the usual price.'],
  ['Smallest detail kept (pixels)',v=>v>8,'Nothing finer than eight pixels survives. This is a blur expressed in the other domain, with sharper edges to the filter and therefore more ringing.']]});

A('rolling-ball-background',{page:'micro_filters',
 try:'use a ball smaller than the objects and watch it eat into them.',
 ok:'The rolling ball has taken the glow off and left the brightnesses nearly right.',
 start:'The correction has removed most of the error the glow caused. An additive background is the easiest systematic error to fix and one of the commonest to leave in. The spread between cells has collapsed once the glow is gone. Most of what looked like variation between cells was their position in the field.',
 rules:[
  ['with the rolling ball',(v,p,m)=>Math.abs(v)<0.3*Math.abs(m['Mean brightness error without correction (counts)']),'The correction has removed most of the error the glow caused. An additive background is the easiest systematic error to fix and one of the commonest to leave in.'],
  ['Ball radius used',(v,p,m)=>v<1.5*m['Radius of the objects'],'The ball is not much larger than the objects, so it rolls up over them and removes part of their signal as if it were background. It must be larger than anything you want to keep.'],
  ['Best ball radius here',(v,p)=>Math.abs(p.rad-v)>0.5*v,'A long way from the best radius for this picture. Too small eats the objects, too large leaves the glow: the radius is the whole of this method.'],
  ['after correction (%)',(v,p,m)=>v<0.2*m['Spread of the measured brightness, raw (%)'],'The spread between cells has collapsed once the glow is gone. Most of what looked like variation between cells was their position in the field.']]});

A('edge-preserving-smoothing',{page:'micro_filters',
 try:'widen the brightness width and watch the bilateral filter turn into a plain blur.',
 ok:'The bilateral filter beats the Gaussian: quieter inside the objects and sharper at their edges.',
 start:'The bilateral filter is beating the Gaussian, because it averages only over pixels of similar brightness: the edge is not averaged across, so it survives. Notice the edge count as well as the error: the Gaussian has smeared the steep edges into many shallow ones, and the bilateral filter has not.',
 rules:[
  ['after the bilateral filter',(v,p,m)=>v<0.8*m['after a plain Gaussian'],'The bilateral filter is beating the Gaussian, because it averages only over pixels of similar brightness: the edge is not averaged across, so it survives.'],
  ['after the bilateral filter',(v,p,m)=>v>0.95*m['after a plain Gaussian'],'No better than a plain blur. With a brightness width much larger than the contrast, every neighbour counts as similar and the filter is a Gaussian.'],
  ['after a plain Gaussian',(v,p,m)=>m['after the bilateral filter']<0.8*v,'Notice the edge count as well as the error: the Gaussian has smeared the steep edges into many shallow ones, and the bilateral filter has not.'],
  ['Error against the truth, raw (RMS counts)',(v,p)=>p.si<10,'A very narrow brightness width: almost nothing counts as a neighbour, so the filter barely smooths at all and the noise stays.']]});

A('averaging-and-denoising',{page:'micro_filters',
 try:'average sixteen frames and watch the error follow the square root law exactly.',
 ok:'Averaging follows the square root law, and the patch filter is worth several frames on its own.',
 start:'The error follows the square root law, which is what independent noise does. Nothing about the microscope is being improved; the same photons are simply being counted more times. The patch filter is worth several frames of averaging, from a single frame. It works by finding repeated structure in the picture itself, so it does well on textures and badly on anything unique.',
 rules:[
  ['after averaging the frames',(v,p,m)=>Math.abs(v-m['expected from the square root law'])<0.1*v,'The error follows the square root law, which is what independent noise does. Nothing about the microscope is being improved; the same photons are simply being counted more times.'],
  ['Frames the patch filter is worth',v=>v>3,'The patch filter is worth several frames of averaging, from a single frame. It works by finding repeated structure in the picture itself, so it does well on textures and badly on anything unique.'],
  ['Agreement of the patch filter with the truth',(v,p,m)=>v>m['of a plain blur'],'The patch filter agrees with the truth better than a blur of similar strength, and it keeps the edges. What it can invent on data with no repeating structure is the thing to watch for.'],
  ['Error of one frame (RMS counts)',(v,p)=>p.fr<2,'A single frame. Everything here is about using the redundancy between frames or within one; with neither, only the photons speak.']]});

A('variance-stabilisation',{page:'micro_filters',
 try:'compare the noise in the dark and bright parts before and after the transform.',
 ok:'After the transform the noise is the same everywhere, which is what the filters assume.',
 start:'After the Anscombe transform the noise is even across the picture. Almost every denoising method assumes noise of constant size, which photon noise never is: this is how the assumption is made true. The bright parts are several times noisier than the dark ones, in absolute terms. That is counting statistics, and it means a single filter strength cannot be right everywhere.',
 rules:[
  ['Ratio after the transform',v=>Math.abs(v-1)<0.15,'After the Anscombe transform the noise is even across the picture. Almost every denoising method assumes noise of constant size, which photon noise never is: this is how the assumption is made true.'],
  ['Ratio of the two',v=>v>3,'The bright parts are several times noisier than the dark ones, in absolute terms. That is counting statistics, and it means a single filter strength cannot be right everywhere.'],
  ['of smoothing after the transform',(v,p,m)=>v<0.9*m['Error of plain smoothing (RMS counts)'],'Smoothing after the transform does better than smoothing the raw picture, and the difference is free: it is a change of variable, not of information.'],
  ['Spread after the transform, dark parts',(v,p)=>p.read>8,'With this much read noise the simple transform no longer stabilizes the dark parts: a generalized version, which knows the read noise, is what handles that case.']]});

A('contrast-and-display',{page:'micro_filters',
 try:'turn the gamma down and watch the apparent ratio of two cells change while the data do not.',
 ok:'The display shows a ratio of several times what the numbers say: the screen is not the data.',
 start:'The ratio on screen is not the ratio in the data. Black point, white point and gamma all change what the eye reads and none of them changes a single stored number, which is why display settings belong in the figure legend.',
 rules:[
  ['from what the screen shows',(v,p,m)=>Math.abs(v-m['Brightest cell over dimmest, from the numbers'])>0.3*m['Brightest cell over dimmest, from the numbers'],'The ratio on screen is not the ratio in the data. Black point, white point and gamma all change what the eye reads and none of them changes a single stored number, which is why display settings belong in the figure legend.'],
  ['Pixels shown as pure white (%)',v=>v>5,'Pixels are shown saturated that are not saturated in the data. A viewer cannot tell that kind of white from real clipping, and neither can a reader of the figure.'],
  ['Pixels shown as pure black (%)',v=>v>5,'A noticeable part of the picture is crushed to black. Faint real signal has been made invisible by the display alone, which is the commonest way a figure misleads without anyone intending it.'],
  ['Mean of the data, unchanged by any of this',(v,p)=>typeof p.eq==='string'&&p.eq.indexOf('Yes')>=0,'Histogram equalization makes every brightness equally common, so the picture shows rank rather than intensity. It is excellent for seeing faint structure and useless for comparing two images.']]});

/* Microscopy Academy: segmentation */

A('global-threshold',{page:'micro_segment',
 try:'raise the background and watch Otsu drift away from the threshold that fits the truth.',
 ok:'Otsu lands close to the best threshold, and the mask overlaps the truth by better than nine tenths.',
 start:'Otsu lands close to the best threshold, and the mask overlaps the truth by better than nine tenths.',
 rules:[
  ['Overlap with the truth (intersection over union)',v=>v<0.7,'The mask and the truth agree on less than seven tenths of their union. One threshold cannot serve a picture whose background moves or whose objects differ in brightness.'],
  ['Threshold used (counts)',(v,p,m)=>Math.abs(v-m['Threshold that fits the truth best'])>0.15*v,'The chosen threshold is well away from the one that fits the truth best. Otsu assumes two populations of similar size; a picture that is mostly background breaks that assumption.'],
  ['Error of the area (%)',v=>Math.abs(v)>10,'The area is out by more than a tenth, and the threshold alone did that. Every size and every count downstream carries it.'],
  ['Objects found',(v,p,m)=>v!==m['True number'],'The number of objects is wrong, which is the error that matters most: a count is reported as an integer and looks exact.']]});

A('local-threshold',{page:'micro_segment',
 try:'compare the global threshold in the dim and bright halves of the same field.',
 ok:'The local threshold works in both halves of the field; one global value cannot.',
 start:'The local threshold is far better, because the background slopes across the field. A threshold that follows the neighbourhood asks only whether a pixel is brighter than what is around it.',
 rules:[
  ['of the local threshold',(v,p,m)=>v>1.5*m['Overlap of one global threshold'],'The local threshold is far better, because the background slopes across the field. A threshold that follows the neighbourhood asks only whether a pixel is brighter than what is around it.'],
  ['bright half',(v,p,m)=>Math.abs(m['Global threshold, dim half']-m['bright half'])>0.3,'The global threshold works in one half of the field and fails in the other. That is the signature to look for: a result that depends on where in the image the cell happened to sit.'],
  ['Best neighbourhood radius here (pixels)',(v,p)=>Math.abs(p.rad-v)>0.5*v,'The neighbourhood is far from the best size. Too small and it follows the objects themselves, taking their middles for background; too large and it is a global threshold again.'],
  ['on the right',(v,p,m)=>v>2*m['Background on the left (counts)'],'The background is more than twice as bright on one side as the other. Flat fielding would be the better fix: this is an illumination problem being solved in the segmentation.']]});

A('threshold-bias',{page:'micro_segment',
 try:'set the threshold to a quarter and watch every object grow.',
 ok:'A half-maximum threshold, which underestimates the radius a little because of the blur.',
 start:'A half-maximum threshold, which underestimates the radius a little because of the blur.',
 rules:[
  ['Error of the area (%)',v=>Math.abs(v)>20,'The area is out by a fifth or more, consistently, in one direction. A threshold on a blurred edge does not measure the object; it measures where the blur crosses a number.'],
  ['Threshold that gives the right area (%)',(v,p)=>Math.abs(p.th-v)>10,'The threshold that would give the right area is some way from the one in use, and it depends on the object\u2019s size and the blur: there is no universally correct percentage.'],
  ['Spread of the area between repeats (%)',(v,p,m)=>v<0.3*Math.abs(m['Error of the area (%)']),'The bias is much larger than the scatter, which is the dangerous case: repeating the measurement gives the same wrong answer every time, and the error bars look excellent.'],
  ['Error of the radius (pixels)',(v,p)=>p.rad<3,'Objects only a few pixels across, where the blur is comparable with the object. Thresholding cannot measure sizes in this regime at all; fitting a model can.']]});

A('morphological-cleanup',{page:'micro_segment',
 try:'close before opening and watch the specks get joined instead of removed.',
 ok:'Opening then closing: the specks are gone, the holes are filled, the count is right.',
 start:'Filling the holes has improved the overlap appreciably. Holes inside objects come from the threshold, not from the sample, and leaving them in biases every area. Objects touch the border, and a border object is cut off: its area and shape are not measurable. Dropping them is honest and it biases the size distribution against large objects, so the count has to be area-corrected.',
 rules:[
  ['after tidying',(v,p,m)=>v===m['True number of objects']||v===m['True number of objects']+m['Objects touching the border'],'The count is right after tidying. Opening removes what is smaller than the structuring element and closing fills what is smaller than it, which is the whole of the method.'],
  ['after tidying',(v,p,m)=>v>2*m['True number of objects'],'Far too many objects still. Closing first joins the specks to the objects instead of removing them, and nothing later can tell them apart: the order of these operations is not a detail.'],
  ['after filling holes',(v,p,m)=>v>m['Overlap of the raw mask']+0.02,'Filling the holes has improved the overlap appreciably. Holes inside objects come from the threshold, not from the sample, and leaving them in biases every area.'],
  ['Objects touching the border',v=>v>0,'Objects touch the border, and a border object is cut off: its area and shape are not measurable. Dropping them is honest and it biases the size distribution against large objects, so the count has to be area-corrected.']]});

A('distance-transform',{page:'micro_segment',
 try:'push the objects together and watch the peaks of the distance map merge.',
 ok:'One peak for each object, and the distance map measures their radius directly.',
 start:'One peak for each object, even where the mask has joined them. The distance transform turns a touching pair into two hills with a saddle, which is what makes splitting possible at all. The largest distance equals the radius, as it must: the deepest point of a disc is its centre. This is how a distance map measures thickness.',
 rules:[
  ['Peaks of the distance map',(v,p,m)=>v===m['Objects drawn'],'One peak for each object, even where the mask has joined them. The distance transform turns a touching pair into two hills with a saddle, which is what makes splitting possible at all.'],
  ['Peaks of the distance map',(v,p,m)=>v>m['Objects drawn'],'More peaks than objects. The distance map is noisy at this smoothing, and every spurious peak becomes a spurious object once the watershed runs.'],
  ['Largest distance in the picture (pixels)',(v,p,m)=>Math.abs(v-m['True radius'])<1,'The largest distance equals the radius, as it must: the deepest point of a disc is its centre. This is how a distance map measures thickness.'],
  ['Mean width from the distance map (pixels)',(v,p,m)=>Math.abs(v-m['Mean width from the area'])>0.15*v,'The width from the distance map and the width from the area disagree, which means the objects are not round: the two agree only for discs.']]});

A('watershed-splitting',{page:'micro_segment',
 try:'lower the smallest distance between peaks and watch single objects split in two.',
 ok:'Every touching object separated correctly, with nothing over-split.',
 start:'Every object recovered. Worth noting how much of that depends on the objects being round and similar in size, which is the case the distance-based watershed is built for.',
 rules:[
  ['Extra pieces (over-splitting)',v=>v>0,'Objects have been split that should not have been. Over-splitting comes from extra peaks in the distance map: more smoothing, or a larger minimum distance between peaks, is the usual answer.'],
  ['Still merged with a neighbour',v=>v>0,'Some objects are still joined. Where two objects overlap deeply there is no saddle in the distance map to cut at, and no amount of tuning will find one.'],
  ['Share of the objects recovered (%)',v=>v>99,'Every object recovered. Worth noting how much of that depends on the objects being round and similar in size, which is the case the distance-based watershed is built for.'],
  ['Smallest distance between peaks used',(v,p,m)=>v>1.5*m['Radius of the objects'],'The minimum distance between peaks is larger than the objects themselves, so neighbouring objects cannot each keep a peak: they will be merged by construction.']]});

A('seeded-watershed',{page:'micro_segment',
 try:'raise the leak into the background and watch the cell boundaries wander outwards.',
 ok:'One piece per nucleus, with a mean overlap near nine tenths against the true cells.',
 start:'Exactly one piece per seed, which is the property that makes this the standard approach: the nuclei decide how many cells there are, and the cell channel only decides where the boundaries fall.',
 rules:[
  ['Pieces after the seeded watershed',(v,p,m)=>v===m['Nuclei found'],'Exactly one piece per seed, which is the property that makes this the standard approach: the nuclei decide how many cells there are, and the cell channel only decides where the boundaries fall.'],
  ['Nuclei found',(v,p,m)=>v!==m['Cells drawn'],'The seeds are already wrong, so the cell count is wrong whatever the watershed does afterwards. A seeded method is only as good as its seeds.'],
  ['Worst cell',v=>v<0.6,'At least one cell is badly wrong even though the count is right. A good mean overlap hides it, which is why the worst case is worth reporting alongside.'],
  ['Share of the field inside the cell mask (%)',(v,p)=>p.leak>50,'The cell channel leaks heavily into the background, so the mask spreads over the field: the boundaries now sit where the leak fades, not where the cells end.']]});

A('pixel-classification',{page:'micro_segment',
 try:'paint only a handful of pixels and watch the classifier overfit them.',
 ok:'The learned mask clearly beats a plain threshold on this textured background.',
 start:'The classifier beats a threshold by a wide margin, because it sees texture and scale as well as brightness. On a picture where brightness alone separates the classes it would not.',
 rules:[
  ['Overlap of the learned mask',(v,p,m)=>v>m['Overlap of a plain threshold']+0.1,'The classifier beats a threshold by a wide margin, because it sees texture and scale as well as brightness. On a picture where brightness alone separates the classes it would not.'],
  ['Overlap of the learned mask',(v,p,m)=>v<m['Overlap of a plain threshold'],'The classifier is doing worse than a threshold. With too few painted pixels it fits what was painted rather than what distinguishes the classes.'],
  ['Share of pixels labelled object (%)',(v,p,m)=>Math.abs(v-m['True share (%)'])>0.4*m['True share (%)'],'The fraction labelled object is well off the truth, so the classifier is biased rather than merely noisy. Painting more background, and painting it where mistakes happen, is what fixes that.'],
  ['Best number of scales here',(v,p)=>p.sc<v,'More filter scales would help here. The scales decide what the classifier can see; brightness alone cannot separate a textured background from an object of the same mean.']]});

A('active-contour',{page:'micro_segment',
 try:'open a gap in the edge and watch stiffness decide whether the contour bridges it.',
 ok:'The contour has settled on the edge, with its stiffness carrying it across the gap.',
 start:'The contour has settled on the edge, with its stiffness carrying it across the gap.',
 rules:[
  ['Overlap of the contour',(v,p,m)=>v>m['of a plain threshold']+0.05,'The contour beats a threshold, which is what it is for: it carries an assumption about smoothness across the places where the edge is missing.'],
  ['Error of the radius (pixels)',v=>Math.abs(v)>0.15*40,'The contour has settled well inside or outside the true boundary. A stiff contour shrinks, because curvature always pulls inwards unless something balances it.'],
  ['Roughness of the contour (pixels, RMS)',v=>v>5,'A rough contour, following the noise in the edge. That is the stiffness being too low for these photon counts.'],
  ['Size of the gap in the edge (\u00b0)',(v,p)=>v>90&&p.alpha<0.2,'A large gap in the edge and almost no stiffness: the contour has nothing to hold it together there and will leak out through the opening.']]});

A('flow-based-instances',{page:'micro_segment',
 try:'elongate the cells and watch the watershed struggle where following the arrows does not.',
 ok:'Every cell recovered by following the predicted flow to its centre.',
 start:'The watershed has made more pieces than there are cells, splitting elongated ones at their waists: an elongated object has several maxima in its distance map.',
 rules:[
  ['Share recovered (%)',(v,p,m)=>v>m['Share recovered by the watershed (%)']+5,'Following the flow beats the watershed here. The flow field points towards each cell\u2019s own centre, so it does not care about shape, while a distance-based watershed assumes something round.'],
  ['Share recovered (%)',v=>v<70,'Most cells were not recovered. Either the predicted directions are too noisy to follow, or there are too few steps to reach the centres.'],
  ['Error put into the directions (\u00b0)',(v,p,m)=>v>40,'The predicted directions are badly wrong, which is what a network does on data unlike its training set. The method is only as good as the flow it is given.'],
  ['Pieces from a watershed instead',(v,p,m)=>v>m['Cells drawn'],'The watershed has made more pieces than there are cells, splitting elongated ones at their waists: an elongated object has several maxima in its distance map.']]});

A('validation-measures',{page:'micro_segment',
 try:'merge neighbours and watch the pixel scores stay high while the object scores fall.',
 ok:'Pixel overlap near three quarters, with object precision and recall telling a sharper story.',
 start:'The worst boundary distance is many times the mean, so there is at least one badly placed object. A mean over objects hides exactly the failures a reader would care about. Neighbours have been merged. A merge costs one object from the count and leaves a double-sized object in the size distribution, so it damages two measurements at once.',
 rules:[
  ['Pixel overlap (intersection over union)',(v,p,m)=>v>0.7&&m['Object F score']<0.8,'The pixel scores look respectable and the object scores do not. Merged neighbours barely cost any pixels and cost one whole object each, which is why a count needs object-level scoring.'],
  ['Object recall',(v,p,m)=>v<m['Object precision']-0.1,'Recall is well below precision: the segmentation misses objects rather than inventing them. Which of the two matters more is a question about the biology, not the algorithm.'],
  ['Worst distance',(v,p,m)=>v>5*m['Mean distance of the predicted boundary (pixels)'],'The worst boundary distance is many times the mean, so there is at least one badly placed object. A mean over objects hides exactly the failures a reader would care about.'],
  ['Neighbours merged',v=>v>0,'Neighbours have been merged. A merge costs one object from the count and leaves a double-sized object in the size distribution, so it damages two measurements at once.']]});

A('errors-reach-the-answer',{page:'micro_segment',
 try:'grow the mask by a pixel or two and watch the measured difference move.',
 ok:'The measured difference between the groups is close to the true one, and steady across thresholds.',
 start:'The measured areas are well off the truth, chiefly from the threshold and the dilation. A ratio between groups can still survive that; an absolute size cannot. A fifth of the objects or more are never measured, dropped by the minimum size or at the border. That is a selection, and it is not random with respect to size.',
 rules:[
  ['Error of the difference (% of itself)',v=>Math.abs(v)>25,'The difference between the groups is out by a quarter or more. Segmentation choices do not cancel between groups unless the groups are segmented identically, and brightness differences make even identical settings behave differently.'],
  ['Spread of the measured difference over thresholds (%)',(v,p,m)=>v>0.3*Math.abs(m['True difference (%)']),'The answer moves a great deal as the threshold moves, which is the test worth running on any pipeline: if the conclusion depends on the threshold, the threshold is part of the result.'],
  ['Mean area, group A (pixels)',(v,p,m)=>Math.abs(v-m['True area'])>0.2*m['True area'],'The measured areas are well off the truth, chiefly from the threshold and the dilation. A ratio between groups can still survive that; an absolute size cannot.'],
  ['Objects measured, group A',(v,p,m)=>v<0.8*m['True number in each'],'A fifth of the objects or more are never measured, dropped by the minimum size or at the border. That is a selection, and it is not random with respect to size.']]});

/* Microscopy Academy: measurement */

A('counting-objects',{page:'micro_measure',
 try:'move the objects apart and watch the count come right without any splitting.',
 ok:'Touching objects are undercounted until they are split; after splitting the count is exact.',
 start:'Touching objects are being counted as one. Splitting fixes it here; in real data the question is whether you can tell a pair from a large single object at all. The count is out by more than a sixth. A count looks like the simplest measurement in the picture and it is the one most sensitive to every choice above it.',
 rules:[
  ['Error of the count (%)',(v,p,m)=>Math.abs(v)>15&&Math.abs(m['Error after splitting (%)'])<5,'Touching objects are being counted as one. Splitting fixes it here; in real data the question is whether you can tell a pair from a large single object at all.'],
  ['Error of the count (%)',v=>Math.abs(v)>15,'The count is out by more than a sixth. A count looks like the simplest measurement in the picture and it is the one most sensitive to every choice above it.'],
  ['Kept after the size filter',(v,p,m)=>v<m['Blobs found'],'The size filter is removing objects. If the smallest kept area is near the real object size, the filter is selecting on the quantity being measured.'],
  ['At the border',(v,p)=>v>0&&typeof p.border==='string'&&p.border.indexOf('Count them')>=0,'Border objects are being counted whole although only part of each is in the field. That biases the count upwards, and the usual fix is to count two edges and not the other two.']]});

A('size-distributions',{page:'micro_measure',
 try:'raise the smallest object kept and watch the distribution lose its left tail.',
 ok:'The measured distribution follows the true one, once the blur is taken off in quadrature.',
 start:'Subtracting the spot width in quadrature brings the mean back towards the truth. The microscope adds its own width to every object, and it adds it as a square, not as a length. Some objects are smaller than the microscope’s own spot. Their measured size is the spot, not the object, so the left side of this distribution is made by the optics.',
 rules:[
  ['after taking off the blur in quadrature',(v,p,m)=>Math.abs(v-m['Mean diameter, true (\u00b5m)'])<Math.abs(m['measured']-m['Mean diameter, true (\u00b5m)']),'Subtracting the spot width in quadrature brings the mean back towards the truth. The microscope adds its own width to every object, and it adds it as a square, not as a length.'],
  ['True objects below that width',v=>v>0,'Some objects are smaller than the microscope\u2019s own spot. Their measured size is the spot, not the object, so the left side of this distribution is made by the optics.'],
  ['Objects measured',(v,p,m)=>v<0.9*m['Objects drawn'],'Objects are being lost, chiefly to the minimum area. A size filter on a size distribution truncates exactly the quantity of interest.'],
  ['Smallest diameter that can be measured (\u00b5m)',(v,p)=>v>p.mu*0.5,'The measurement floor is close to the middle of the distribution, so a good part of what is reported is the floor rather than the sample.']]});

A('shape-descriptors',{page:'micro_measure',
 try:'count the perimeter along pixel edges and watch circularity go past one.',
 ok:'Area and elongation come back well; the perimeter needs its correction before circularity means anything.',
 start:'Circularity from a naive perimeter is badly wrong, and it can exceed one, which is impossible. A staircase boundary is longer than the curve it approximates, by about four over pi for a circle. The corrected perimeter is close to the truth. Perimeter is the least robust of the common descriptors: it depends on the resolution at which you look.',
 rules:[
  ['Circularity from counting boundary pixels',(v,p,m)=>Math.abs(v-m['Circularity of the true shape'])>0.1,'Circularity from a naive perimeter is badly wrong, and it can exceed one, which is impossible. A staircase boundary is longer than the curve it approximates, by about four over pi for a circle.'],
  ['Perimeter after the correction',(v,p,m)=>Math.abs(v-m['True perimeter'])<0.05*m['True perimeter'],'The corrected perimeter is close to the truth. Perimeter is the least robust of the common descriptors: it depends on the resolution at which you look.'],
  ['Error of the area (%)',v=>Math.abs(v)>5,'The area is out by more than a twentieth, which propagates straight into every shape measure built on it.'],
  ['Elongation measured',(v,p,m)=>Math.abs(v-m['True elongation'])>0.2&&p.rad<5,'The elongation is poorly recovered because the object is only a few pixels across. Second moments need pixels, and a short axis of three pixels has very little to say.']]});

A('calibration-and-units',{page:'micro_measure',
 try:'report a volume instead of a length and watch the calibration error triple.',
 ok:'A two per cent calibration error becomes four per cent in an area, exactly as the power says.',
 start:'The error is the calibration error times the power of length in the quantity. An area doubles it, a volume triples it, and a concentration has the volume in its denominator.',
 rules:[
  ['Error of the reported value (%)',(v,p,m)=>Math.abs(v-m['Error expected, error times the power (%)'])<0.5,'The error is the calibration error times the power of length in the quantity. An area doubles it, a volume triples it, and a concentration has the volume in its denominator.'],
  ['Power of length in this quantity',v=>Math.abs(v)>=3,'A quantity cubic in length, so the calibration error is tripled. Volumes and concentrations are where a careless calibration does its worst damage.'],
  ['Error of the reported value (%)',v=>Math.abs(v)>10,'More than a tenth out on the reported number, from the calibration alone. No amount of replication reduces this: it is the same error in every image.'],
  ['Error put in (%)',v=>v===0,'A perfect calibration. Worth remembering that the stage micrometre is itself a measurement, and the camera and objective can be changed without anyone recalibrating.']]});

A('intensity-and-background',{page:'micro_measure',
 try:'grow the mask and watch the total brightness rise while the mean falls.',
 ok:'With the background removed the mean no longer depends on size, and the total still does.',
 start:'The mean is independent of object size and the total is not, which is as it should be: the mean is a concentration, the total is an amount. Choosing between them is a question about the biology. The background is a large part of what is being called brightness. With a pedestal left in, the mean of a dim object is pulled towards the mean of a bright one.',
 rules:[
  ['Does the mean depend on size? (counts per pixel of area)',(v,p,m)=>Math.abs(v)<0.01*Math.abs(m['Does the total? (counts per pixel of area)']),'The mean is independent of object size and the total is not, which is as it should be: the mean is a concentration, the total is an amount. Choosing between them is a question about the biology.'],
  ['Mean brightness, nothing removed',(v,p,m)=>Math.abs(v-m['with the background removed'])>0.2*v,'The background is a large part of what is being called brightness. With a pedestal left in, the mean of a dim object is pulled towards the mean of a bright one.'],
  ['Error of the total (%)',v=>Math.abs(v)>10,'The total brightness is out by more than a tenth, mostly because the mask does not hold all of the light: a blurred object has tails outside any threshold.'],
  ['Background measured in a ring (counts)',(v,p,m)=>Math.abs(v-m['Background put in (photons)'])>0.25*m['Background put in (photons)']+2,'The ring is not measuring the background correctly, which happens when the objects are close enough that the ring contains their neighbours\u2019 light.']]});

A('saturation-and-linearity',{page:'micro_measure',
 try:'drop the full well and watch the slope bend while the faint objects stay honest.',
 ok:'Only the brightest object saturates, and the unsaturated ones remain perfectly proportional.',
 start:'The unsaturated objects are perfectly proportional, and including the saturated ones bends the line. Dropping saturated objects is the fix, and it is a selection on brightness, so it has to be reported. At least one object has pixels at the ceiling. A saturated object has no measurable brightness, only a lower bound, and it looks entirely normal in the picture.',
 rules:[
  ['using unsaturated objects only',(v,p,m)=>Math.abs(v-1)<0.01&&Math.abs(m['Slope of measured against true, all objects']-1)>0.03,'The unsaturated objects are perfectly proportional, and including the saturated ones bends the line. Dropping saturated objects is the fix, and it is a selection on brightness, so it has to be reported.'],
  ['Objects with saturated pixels',v=>v>0,'At least one object has pixels at the ceiling. A saturated object has no measurable brightness, only a lower bound, and it looks entirely normal in the picture.'],
  ['Error of the brightest object (%)',v=>Math.abs(v)>5,'The brightest object reads more than five per cent low. The error grows with brightness, which inverts comparisons: the brightest objects look closest to the others.'],
  ['Range needed by the sample',(v,p,m)=>v>m['Useful range of the camera (brightest over noise)'],'The sample needs more range than the camera offers, so some objects must be either saturated or lost in the noise. Two exposures are the way out.']]});

A('ratio-imaging',{page:'micro_measure',
 try:'leave the background in and watch the ratio drift towards one.',
 ok:'With background and bleed-through both corrected, the ratio is within a per cent of the truth.',
 start:'Correcting the bleed-through brings the ratio right. Bleed-through is a fixed fraction between channels, so it can be measured once on single-stained samples and removed arithmetically.',
 rules:[
  ['after correction (%)',(v,p,m)=>Math.abs(v)<2&&Math.abs(m['Error of the measured ratio (%)'])>3,'Correcting the bleed-through brings the ratio right. Bleed-through is a fixed fraction between channels, so it can be measured once on single-stained samples and removed arithmetically.'],
  ['Background removed?',v=>typeof v==='string'&&v.indexOf('No')>=0,'The background is still in both channels, which pulls every ratio towards one. A ratio needs a true zero in both numerator and denominator.'],
  ['Error of the measured ratio (%)',v=>Math.abs(v)>10,'The ratio is out by more than a tenth. Ratios are used because they cancel thickness and illumination; they cancel nothing additive.'],
  ['Does the ratio depend on thickness? (per unit)',v=>Math.abs(v)>0.05,'The ratio still depends on thickness, which is the thing it was supposed to be independent of. Something additive is left in one of the channels.']]});

A('colocalisation',{page:'micro_measure',
 try:'set the true sharing to nothing and watch Pearson stay above zero.',
 ok:'Pearson and Manders both report partial overlap, well above the shuffled control.',
 start:'The shuffled control is near zero while the real pair is not, which is the comparison that makes a coincidence number mean something. Without it, a Pearson value is uninterpretable.',
 rules:[
  ['Pearson correlation',(v,p,m)=>v>0.2&&m['Share truly sharing a place (%)']===0,'A correlation well above zero with nothing truly shared. Dense spots overlap by chance, and a correlation coefficient cannot tell chance overlap from association.'],
  ['of the shuffled control',(v,p,m)=>Math.abs(v)<0.1&&m['Pearson correlation']>0.3,'The shuffled control is near zero while the real pair is not, which is the comparison that makes a coincidence number mean something. Without it, a Pearson value is uninterpretable.'],
  ['expected by chance alone',(v,p,m)=>v>0.3*m['Spots of one with a partner nearby'],'A third or more of the partnerships expected by chance. At this spot density the measurement is as much about crowding as about biology.'],
  ['Manders, share of channel one over channel two',(v,p,m)=>Math.abs(v-m['share of channel two over channel one'])>0.2,'The two Manders coefficients differ substantially, which Pearson would hide: one channel can lie largely inside the other without the reverse being true.']]});

A('colocalisation-pitfalls',{page:'micro_measure',
 try:'separate the partners by 300 nm and watch colocalisation refuse to notice.',
 ok:'Partners at zero distance correlate strongly, and independent stains of the same density do not.',
 start:'Partners at zero distance correlate strongly, and independent stains of the same density do not.',
 rules:[
  ['Pearson, true partners',(v,p,m)=>v>0.8&&p.dist>1.5*m['Resolution limit (nm)'],'Strong correlation although the partners are far beyond the resolution limit apart. Colocalisation at this resolution says the two are within a few hundred nanometres, which is a long way at molecular scale.'],
  ['Spots inside one resolution spot',v=>v>0.3,'Several spots per few resolution volumes. At this density chance overlap dominates, and the honest answer is that the measurement cannot be made on this sample.'],
  ['the same for the independent stain (%)',(v,p,m)=>v>0.5*m['Share of spots with a partner nearby (%)'],'The independent stain scores more than half what the true partners do. Whatever is being measured here, most of it is density.'],
  ['Resolution limit (nm)',(v,p)=>p.dist>0&&p.dist<v,'The partners are separated by less than the resolution limit, so no light microscope of this kind can distinguish them from touching. Colocalisation is a statement about resolution, not about contact.']]});

A('line-profiles',{page:'micro_measure',
 try:'cross the structure at thirty degrees and watch the width read far too large.',
 ok:'The fitted width, with the spot taken off in quadrature, is within a few nanometres of the truth.',
 start:'The width comes back within a tenth of the truth, once the microscope’s own width is removed in quadrature and the profile is fitted rather than read off.',
 rules:[
  ['Error against the truth (nm)',(v,p,m)=>Math.abs(v)<0.1*m['True width (nm)'],'The width comes back within a tenth of the truth, once the microscope\u2019s own width is removed in quadrature and the profile is fitted rather than read off.'],
  ['Angle of the line (\u00b0)',v=>v<75,'The line crosses the structure obliquely, so the profile is stretched by one over the sine of the angle: an oblique cut always reads too wide.'],
  ['Width at half height, read off (nm)',(v,p,m)=>Math.abs(v-m['Width from a Gaussian fit (nm)'])>0.1*v,'Reading the half-height off the profile and fitting it disagree appreciably. With noise, the fit uses every point and the reading uses two.'],
  ['True width (nm)',(v,p,m)=>v<0.5*m['Width of the microscope spot (nm)'],'The structure is much narrower than the microscope\u2019s spot, so the profile is essentially the spot. Subtracting in quadrature then amounts to taking a small difference of two large numbers.']]});

A('counting-in-a-section',{page:'micro_measure',
 try:'switch to the unbiased frame and watch the large objects stop being over-counted.',
 ok:'Counting every profile over-represents the large objects; the correction brings the densities back.',
 start:'Large objects are over-represented among the profiles, because a large object has more chance of meeting the section. This is the oldest bias in stereology and it depends only on geometry. A large object is appreciably more likely to appear in the section than a small one, in proportion to its diameter plus the thickness. Counting profiles counts that, not the objects.',
 rules:[
  ['Share counted that are large (%)',(v,p,m)=>Math.abs(v-m['True share that are large (%)'])>5,'Large objects are over-represented among the profiles, because a large object has more chance of meeting the section. This is the oldest bias in stereology and it depends only on geometry.'],
  ['Chance of a large object appearing, over a small one',v=>v>1.5,'A large object is appreciably more likely to appear in the section than a small one, in proportion to its diameter plus the thickness. Counting profiles counts that, not the objects.'],
  ['Small density after the Abercrombie correction',(v,p)=>Math.abs(v-p.n1)<0.15*p.n1,'The correction brings the density back to the truth. It needs the object sizes, which is why the modern answer is a counting rule that needs no sizes at all.'],
  ['Density of the small objects, counted (per 1000 \u00b5m\u00b3)',(v,p)=>v>2*p.n1,'The counted density is several times the truth. A profile count divided by a volume is not a number density; it is a density of intersections.']]});

A('replicates-and-statistics',{page:'micro_measure',
 try:'count days rather than cells and watch the error bar grow tenfold.',
 ok:'The cells give a tiny error bar and the days give an honest one, ten times larger.',
 start:'The error bar from cells is several times smaller than the one from days. Cells in the same dish are not independent: the unit of replication is the thing you randomized, which is the day. Counting cells as repeats finds a difference most of the time when there is none. That is pseudoreplication, and it is the commonest statistical fault in microscopy papers.',
 rules:[
  ['Ratio of the two error bars',v=>v>3,'The error bar from cells is several times smaller than the one from days. Cells in the same dish are not independent: the unit of replication is the thing you randomized, which is the day.'],
  ['False differences found when there is none, counting cells (%)',v=>v>50,'Counting cells as repeats finds a difference most of the time when there is none. That is pseudoreplication, and it is the commonest statistical fault in microscopy papers.'],
  ['t value counting days as repeats',(v,p,m)=>v<2&&m['t value counting cells as repeats']>3,'Significant by cells and not by days, from the same data. Which test is right is not a matter of taste: only the days were independently prepared.'],
  ['Days',v=>v<3,'Fewer than three days. With a handful of true replicates the estimate of the between-day spread is itself very uncertain, whatever the number of cells.']]});

/* Microscopy Academy: restoration and deconvolution */

A('the-point-spread-function',{page:'micro_restore',
 try:'defocus by a micron and watch the spot widen while the peak collapses.',
 ok:'In focus: a spot about 190 nm wide, with 85 per cent of the light inside the first dark ring.',
 start:'About 85 per cent of the light inside the first dark ring, which is the Airy pattern’s own figure. The rest is in the rings, and it is what makes faint objects hard to see beside bright ones.',
 rules:[
  ['Share of the light inside the first dark ring (%)',v=>Math.abs(v-84)<3,'About 85 per cent of the light inside the first dark ring, which is the Airy pattern\u2019s own figure. The rest is in the rings, and it is what makes faint objects hard to see beside bright ones.'],
  ['Peak brightness left at this defocus (%)',v=>v<50,'More than half the peak is gone with defocus, and the light has not disappeared: it has moved into a wide halo that lands on everything nearby.'],
  ['Depth of field, about 2n\u03bb/NA\u00b2 (nm)',v=>v<500,'A depth of field under half a micron, because it falls as the square of the aperture. High aperture buys lateral resolution and costs axial tolerance.'],
  ['Width of the spot at half height (nm)',(v,p,m)=>v<m['Resolution limit of Abbe, \u03bb/2NA (nm)'],'The spot is narrower than the Abbe limit, which is not a contradiction: the limit is about separating two points, and the width of one is a different question.']]});

A('psf-from-beads',{page:'micro_restore',
 try:'use a 500 nm bead and watch its own size swamp the measurement.',
 ok:'Averaging a dozen beads gives a quiet point-spread function, a little wide from the bead size.',
 start:'The bead contributes as much width as the optics do, so this measures the two together. A bead for this purpose should be well under half the expected spot. Averaging the beads has quietened the tails appreciably, which is what matters: deconvolution divides by this function, so noise in its wings becomes structure in every restored image.',
 rules:[
  ['Width added by the size of the bead (nm)',(v,p,m)=>v>0.5*m['True width of the point spread function (nm)'],'The bead contributes as much width as the optics do, so this measures the two together. A bead for this purpose should be well under half the expected spot.'],
  ['Improvement',(v,p,m)=>v>1.5,'Averaging the beads has quietened the tails appreciably, which is what matters: deconvolution divides by this function, so noise in its wings becomes structure in every restored image.'],
  ['Width from the average (nm)',(v,p,m)=>Math.abs(v-m['Width from one bead (nm)'])>0.1*v,'The averaged width differs from the single-bead width, which means the single bead was not representative: aberration varies across the field and with depth.'],
  ['Beads averaged',v=>v<4,'Only a few beads. A measured point-spread function is used on every pixel of every image, so it deserves more averaging than the data themselves.']]});

A('optical-transfer-function',{page:'micro_restore',
 try:'take the test period below the cut-off period and watch the contrast go to nothing.',
 ok:'The measured contrast matches the transfer function: about a quarter at this period.',
 start:'The measured contrast matches the transfer function. The lens is a low-pass filter with a known shape, and that shape is what deconvolution tries to invert.',
 rules:[
  ['Is the pattern inside the cut-off?',v=>typeof v==='string'&&v.indexOf('no')>=0,'The pattern is finer than the cut-off, so it is not attenuated but absent. Nothing recovers a frequency the lens never passed, which is the hard limit deconvolution cannot cross.'],
  ['Contrast measured in the picture (%)',(v,p,m)=>Math.abs(v-m['Contrast expected from the transfer function (%)'])<0.15*v+1,'The measured contrast matches the transfer function. The lens is a low-pass filter with a known shape, and that shape is what deconvolution tries to invert.'],
  ['Pixels per period',v=>v<2,'Fewer than two pixels per period: the camera cannot represent this pattern whatever the optics do, and it will alias into something coarser.'],
  ['Contrast expected from the transfer function (%)',v=>v<10,'Less than a tenth of the contrast survives at this period. Near the cut-off the transfer function falls to zero smoothly, so fine detail fades rather than vanishing at a line.']]});

A('inverse-filter-fails',{page:'micro_restore',
 try:'keep only the lower half of the frequencies and watch the restoration become sane.',
 ok:'Dividing by the blur blows up: the restored picture is orders of magnitude out.',
 start:'Dividing by the transfer function has made the picture far worse than the blur did. Near the cut-off the transfer function is almost zero, and dividing noise by almost zero is how this explodes. With no noise at all the inverse filter works. So the problem is not the mathematics of inversion; it is that the measurement has noise, and every real one does.',
 rules:[
  ['after dividing by the blur',(v,p,m)=>v>5*m['Error of the blurred picture (RMS counts)'],'Dividing by the transfer function has made the picture far worse than the blur did. Near the cut-off the transfer function is almost zero, and dividing noise by almost zero is how this explodes.'],
  ['after dividing a picture with no noise at all',(v,p,m)=>v<0.1*m['after dividing by the blur'],'With no noise at all the inverse filter works. So the problem is not the mathematics of inversion; it is that the measurement has noise, and every real one does.'],
  ['Largest value in the restored picture',(v,p,m)=>v>3*m['Largest in the truth'],'The restored picture has values many times anything in the truth. Those spikes are amplified noise at the frequencies the lens barely passed.'],
  ['Best share of the cut-off to keep (%)',(v,p)=>Math.abs(p.keep-v)>20,'A long way from the best cut here. Throwing away the frequencies where the signal is below the noise is the crude version of what a Wiener filter does smoothly.']]});

A('wiener-deconvolution',{page:'micro_restore',
 try:'set the balance far too low and watch the noise come back.',
 ok:'The balance is near the best for this picture: less error than the blur and no explosion.',
 start:'The filter has improved on the blurred picture. It divides by the blur where the signal dominates and leaves the frequency alone where the noise does, which is the whole idea in one line. The restoration has negative values, which no amount of light can produce. A linear filter does not know that brightness cannot be negative; Richardson-Lucy does.',
 rules:[
  ['after the Wiener filter',(v,p,m)=>v<0.9*m['Error of the blurred picture (RMS counts)'],'The filter has improved on the blurred picture. It divides by the blur where the signal dominates and leaves the frequency alone where the noise does, which is the whole idea in one line.'],
  ['after the Wiener filter',(v,p,m)=>v>m['Error of the blurred picture (RMS counts)'],'The restoration is worse than the blur. The balance is too small, so the filter is behaving like an inverse filter at the frequencies where there is nothing to recover.'],
  ['Best balance for this picture',(v,p)=>Math.abs(Math.log10(p.k/v))>0.5,'The balance is some way from the best value. It should be the noise-to-signal ratio, so it belongs to the data, not to the method: more photons mean a smaller number.'],
  ['Most negative value left behind',v=>v<-1,'The restoration has negative values, which no amount of light can produce. A linear filter does not know that brightness cannot be negative; Richardson-Lucy does.']]});

A('richardson-lucy',{page:'micro_restore',
 try:'run two hundred iterations and watch smooth regions break into speckle.',
 ok:'Ten iterations: a good deal of the blur undone, the counts conserved, nothing negative.',
 start:'The total counts are conserved exactly. Richardson-Lucy moves photons about and never creates or destroys them, which is what makes it the method of choice when brightness has to be measured afterwards. Nothing negative anywhere. The multiplicative update cannot produce a negative value, which keeps the result physically meaningful however far it is run.',
 rules:[
  ['after',(v,p,m)=>Math.abs(v-m['Total counts before'])<1,'The total counts are conserved exactly. Richardson-Lucy moves photons about and never creates or destroys them, which is what makes it the method of choice when brightness has to be measured afterwards.'],
  ['Roughness inside a smooth object (%)',(v,p,m)=>v>2*m['in the blurred picture (%)'],'Smooth regions have broken into speckle, which is this algorithm\u2019s characteristic failure at high iteration counts: it is fitting the noise, and photon noise looks like faint structure.'],
  ['Iterations with the smallest error',(v,p)=>p.it>2*v,'Well past the iteration count that minimizes the error. More iterations always sharpen the picture and stop improving it, which is why the stopping point is part of the method.'],
  ['Most negative value',v=>v>=0,'Nothing negative anywhere. The multiplicative update cannot produce a negative value, which keeps the result physically meaningful however far it is run.']]});

A('wrong-psf',{page:'micro_restore',
 try:'assume a blur twice the true width and watch rings appear around everything.',
 ok:'A 30 per cent error in the assumed blur, and the restoration is visibly worse for it.',
 start:'The wrong point-spread function has added a quarter or more to the error. Deconvolution is only as good as the function it divides by, and that function is itself a measurement. Rings have appeared around the objects. Assuming too wide a blur is the usual cause, and a ring of this kind is easily read as a real structure around a cell.',
 rules:[
  ['Error added by the wrong blur (%)',v=>v>25,'The wrong point-spread function has added a quarter or more to the error. Deconvolution is only as good as the function it divides by, and that function is itself a measurement.'],
  ['Error in the ring just outside the objects, assumed blur (RMS counts)',(v,p,m)=>v>1.3*m['with the true blur'],'Rings have appeared around the objects. Assuming too wide a blur is the usual cause, and a ring of this kind is easily read as a real structure around a cell.'],
  ['Best assumed width over true, by error',(v,p)=>Math.abs(p.ratio-v)>0.15,'A long way from the width that works best here. Note that the best is not always exactly one: a slightly wide assumption is a mild regularization.'],
  ['Assumed width',(v,p,m)=>v<m['True width at half height (nm)'],'The assumed blur is narrower than the real one, so the restoration under-corrects: the picture stays blurred and no artefacts warn you about it.']]});

A('widefield-versus-confocal',{page:'micro_restore',
 try:'open the pinhole wide and watch the confocal advantage disappear.',
 ok:'A one-Airy pinhole removes most of the haze; widefield deconvolution recovers only part of it.',
 start:'The pinhole has removed most of the haze from other planes. Rejecting that light physically is not the same as removing it afterwards: the photons that never arrive add no noise. Deconvolution improves the widefield contrast and does not reach the confocal. It can redistribute the out-of-focus light but not the noise that came with it.',
 rules:[
  ['confocal',(v,p,m)=>v<0.5*m['Haze under the objects, widefield (counts)'],'The pinhole has removed most of the haze from other planes. Rejecting that light physically is not the same as removing it afterwards: the photons that never arrive add no noise.'],
  ['widefield after deconvolution',(v,p,m)=>v<m['confocal'],'Deconvolution improves the widefield contrast and does not reach the confocal. It can redistribute the out-of-focus light but not the noise that came with it.'],
  ['Light kept by the pinhole (%)',v=>v<40,'The pinhole is throwing away most of the light. Sectioning is bought with photons, and below about one Airy unit the price rises steeply for very little gain.'],
  ['Planes added in',(v,p)=>p.nz>=10,'A thick sample: many planes contribute. The haze grows with thickness while the focal-plane signal does not, which is why sectioning matters more the deeper you look.']]});

A('deconvolution-and-quantity',{page:'micro_restore',
 try:'compare Richardson-Lucy and Wiener on the slope of measured against true brightness.',
 ok:'The total is conserved and brightnesses stay proportional: this restoration is safe to measure on.',
 start:'The total is conserved to the last digit, so the restoration has moved light rather than invented it. That is the first thing to check before measuring on deconvolved data. Restoration has improved the proportionality, because the blur spreads a small object’s light outside any mask while a large object keeps more of its own.',
 rules:[
  ['Change in the total (%)',v=>Math.abs(v)<0.01,'The total is conserved to the last digit, so the restoration has moved light rather than invented it. That is the first thing to check before measuring on deconvolved data.'],
  ['Change in the total (%)',v=>Math.abs(v)>1,'The total has changed, so this restoration is not photometrically safe: brightnesses measured on it are not comparable with brightnesses measured on the raw data.'],
  ['Slope of measured against true brightness',(v,p,m)=>Math.abs(v-1)<Math.abs(m['before restoration']-1),'Restoration has improved the proportionality, because the blur spreads a small object\u2019s light outside any mask while a large object keeps more of its own.'],
  ['Worst departure from the straight line (%)',v=>v>10,'At least one object departs from the line by a tenth, so the relationship is not simply a scale factor. Ratios between bright and faint objects are where that shows.']]});

A('learned-denoising',{page:'micro_restore',
 try:'train on a second noisy picture instead of a clean one and watch it work anyway.',
 ok:'The learned filter beats a blur and a median, trained on nothing but a second noisy frame.',
 start:'The learned filter beats a blur and a median, trained on nothing but a second noisy frame.',
 rules:[
  ['after the learned filter',(v,p,m)=>v<0.85*m['after a plain blur'],'The learned filter clearly beats a blur of similar strength. It has learned what the structure in this picture looks like, which is also why it should not be trusted on a different kind of sample.'],
  ['Weight given to the central pixel',(v,p)=>v<0.05&&typeof p.pairs==='string'&&p.pairs.indexOf('second noisy')>=0,'The central pixel is given almost no weight, which is what training on independent noise forces: the noise in the target cannot be predicted from the noise in the input, so only the structure is learned.'],
  ['after the learned filter',(v,p,m)=>v>m['after a plain blur'],'The learned filter is doing worse than a plain blur, which means it has fitted its training pixels rather than the statistics of the picture.'],
  ['Sum of all the weights',v=>Math.abs(v-1)>0.1,'The weights do not sum to one, so the filter changes the mean brightness. A denoiser that shifts intensities is not safe for quantitative work.']]});

A('resolution-after-deconvolution',{page:'micro_restore',
 try:'drop the photons to fifty a bead and watch the resolution gain vanish.',
 ok:'A resolution gain of about one and a half, with these photon counts.',
 start:'A real gain of around half again, which is about what deconvolution delivers on good data. It comes from restoring contrast at frequencies the lens passed weakly, not from inventing new ones. The two beads are separated below the Abbe limit. That is legitimate here because they are known to be two point objects: prior knowledge, not extra information in the data.',
 rules:[
  ['Gain in resolution',v=>v>1.4,'A real gain of around half again, which is about what deconvolution delivers on good data. It comes from restoring contrast at frequencies the lens passed weakly, not from inventing new ones.'],
  ['Gain in resolution',v=>v<1.15,'Hardly any gain. With few photons there is nothing to recover at the high frequencies: the information was never recorded, and a gain in sharpness would be fabrication.'],
  ['after deconvolution (nm)',(v,p,m)=>v<0.9*m['Resolution limit of Abbe (nm)'],'The two beads are separated below the Abbe limit. That is legitimate here because they are known to be two point objects: prior knowledge, not extra information in the data.'],
  ['after deconvolution (%)',(v,p,m)=>v>5*Math.max(1,m['Dip in the raw picture (%)']),'The dip between the beads has gone from almost nothing to clear. Worth asking, on real data, what tells you there are two objects rather than one with a dent in it.']]});

/* Microscopy Academy: volumes, stacks and pipelines */

A('z-stacks-and-sampling',{page:'micro_volumes',
 try:'halve the step in depth and watch the axial spot become properly sampled.',
 ok:'A 300 nm step: under-sampled along the axis, where the spot is nearly four times wider.',
 start:'The step is larger than Nyquist allows along the axis, so the stack cannot represent what the objective delivers in depth. Deconvolution on an under-sampled stack produces artefacts rather than detail. The spot is three or more times longer along the axis than across it. Everything in a stack is elongated in depth, and no amount of processing changes that it was recorded that way.',
 rules:[
  ['Step in depth used (nm)',(v,p,m)=>v>m['Largest step that samples fully (nm)'],'The step is larger than Nyquist allows along the axis, so the stack cannot represent what the objective delivers in depth. Deconvolution on an under-sampled stack produces artefacts rather than detail.'],
  ['Ratio, along over across',v=>v>3,'The spot is three or more times longer along the axis than across it. Everything in a stack is elongated in depth, and no amount of processing changes that it was recorded that way.'],
  ['Voxel, is it a cube?',v=>Math.abs(v-1)>0.5,'The voxel is far from cubic, which most three-dimensional measurements and most display tools quietly assume. Either sample it as a cube or tell the software the spacing.'],
  ['Points across the axial spot',v=>v<2,'Fewer than two samples across the axial spot. The stack is a set of pictures rather than a volume, and anything measured along the axis comes from interpolation.']]});

A('axial-resolution',{page:'micro_volumes',
 try:'put the same separation side by side instead of along the axis and watch it resolve.',
 ok:'Six hundred nanometres along the axis: just resolved, where the same distance across would be easy.',
 start:'Nearly four times blunter along the axis than across. This is the single most important fact about three-dimensional light microscopy, and it is set by the aperture angle. The objects are within one depth of field of each other, which is roughly the point at which the microscope stops distinguishing depth at all.',
 rules:[
  ['Separated at a dip of 0.26?',(v,p)=>!v&&typeof p.dir==='string'&&p.dir.indexOf('axis')>=0,'Not resolved along the axis. The same separation across the field would be resolved several times over: axial resolution is the poor relation, and it is poor by a factor of three or four.'],
  ['Ratio of the two',v=>v>3.5,'Nearly four times blunter along the axis than across. This is the single most important fact about three-dimensional light microscopy, and it is set by the aperture angle.'],
  ['Points between the two objects',v=>v<2,'Barely a sample or two between the objects, so the dip is not sampled even if the optics could produce it. Resolution and sampling are separate failures and they look alike.'],
  ['Depth of field, 2n\u03bb/NA\u00b2 (nm)',(v,p,m)=>p.sep<v&&p.dir.indexOf('axis')>=0,'The objects are within one depth of field of each other, which is roughly the point at which the microscope stops distinguishing depth at all.']]});

A('out-of-focus-light',{page:'micro_volumes',
 try:'switch to confocal and watch the haze fall while the photons go with it.',
 ok:'Widefield on a thin sample: the object still dominates, though the haze is building.',
 start:'The optical section is as thick as the sample, so there is no sectioning at all: every slice contains the whole sample, differently blurred. Good contrast against the haze, which is what a thin sample or a closed pinhole buys. Worth checking how quickly this falls as the sample thickens.',
 rules:[
  ['Share of the brightness that is the object itself (%)',v=>v<60,'Most of what is measured here is light from other planes. In a thick widefield sample the haze can exceed the signal, and it varies with what happens to be above and below.'],
  ['Optical section thickness (\u00b5m)',(v,p,m)=>v>=m['Thickness of the sample (\u00b5m)'],'The optical section is as thick as the sample, so there is no sectioning at all: every slice contains the whole sample, differently blurred.'],
  ['Photons kept by the pinhole (%)',v=>v<40,'The pinhole is rejecting most of the light. That is the bargain: haze removed, photons lost, and the signal-to-noise can end up worse than widefield on a thin sample.'],
  ['Contrast of the object over the haze',v=>v>10,'Good contrast against the haze, which is what a thin sample or a closed pinhole buys. Worth checking how quickly this falls as the sample thickens.']]});

A('three-dimensional-deconvolution',{page:'micro_volumes',
 try:'run no iterations at all and compare the axial width with the restored one.',
 ok:'Twenty iterations: the axial width comes back to the truth and the counts are conserved.',
 start:'The axial width has come back to the true one. Restoration helps most along the axis, because that is where the blur is worst and where there is most to undo.',
 rules:[
  ['after restoring (nm)',(v,p,m)=>Math.abs(v-m['True width along the axis (nm)'])<0.15*m['True width along the axis (nm)'],'The axial width has come back to the true one. Restoration helps most along the axis, because that is where the blur is worst and where there is most to undo.'],
  ['Change in the total (%)',v=>Math.abs(v)>1,'The total counts have changed, so brightness measured on this restored stack is not comparable with the raw data.'],
  ['Improvement',v=>v<1.05,'Barely any improvement. Either too few iterations, or a stack too coarsely sampled in depth for restoration to have anything to work with.'],
  ['Spot width along the axis (nm)',(v,p)=>p.dz>0.5*v,'The step in depth is coarse next to the axial spot, and deconvolution of an under-sampled stack invents structure between the planes.']]});

A('projections',{page:'micro_volumes',
 try:'sum the stack instead of taking the maximum and watch brightness become measurable.',
 ok:'A maximum projection: good to look at, and the reading no longer follows the true amount.',
 start:'The maximum projection does not follow the amount of material and the sum does. A maximum reports the brightest voxel, which depends on the object’s shape and on the sampling, not on how much is there. Objects overlap in projection, so some of what looks like one object is two at different depths. A projection discards exactly the axis that would separate them.',
 rules:[
  ['Does the reading follow the true amount? (slope)',(v,p,m)=>Math.abs(v-1)>0.3&&Math.abs(m['The same for a sum projection']-1)<0.3,'The maximum projection does not follow the amount of material and the sum does. A maximum reports the brightest voxel, which depends on the object\u2019s shape and on the sampling, not on how much is there.'],
  ['Objects that overlap when seen from above',v=>v>0,'Objects overlap in projection, so some of what looks like one object is two at different depths. A projection discards exactly the axis that would separate them.'],
  ['Noise added by summing (times)',v=>v>3,'Summing adds the noise of every slice, including the ones with nothing in them. That is the cost of the sum projection\u2019s honesty about quantity.'],
  ['Objects read apart from their neighbours',(v,p,m)=>v<m['Objects'],'Not every object can be read separately in the projection, so counts and brightnesses from this view are mixtures. The stack itself still holds the answer.']]});

A('volumes-and-surfaces',{page:'micro_volumes',
 try:'count the surface from the voxel faces and watch it come out forty per cent too large.',
 ok:'The volume is good to a few per cent; the surface from voxel faces needs its correction.',
 start:'Counting voxel faces overestimates the area badly, because a staircase surface is larger than the smooth one it approximates. The classical correction is about two thirds, and marching cubes is the modern answer. The correction brings the surface area back to within a few per cent. Volume is a robust quantity in a voxel grid and surface area is not: one counts voxels, the other counts boundaries.',
 rules:[
  ['Error of that area (%)',v=>v>25,'Counting voxel faces overestimates the area badly, because a staircase surface is larger than the smooth one it approximates. The classical correction is about two thirds, and marching cubes is the modern answer.'],
  ['After the two thirds correction (%)',(v,p,m)=>Math.abs(v)<0.3*Math.abs(m['Error of that area (%)']),'The correction brings the surface area back to within a few per cent. Volume is a robust quantity in a voxel grid and surface area is not: one counts voxels, the other counts boundaries.'],
  ['Error of the volume (%)',v=>Math.abs(v)>15,'The volume is out by more than a sixth, which at this voxel size is the threshold doing the work. Volume goes as the cube of a length, so a small bias in the boundary is a large one here.'],
  ['Shape of the voxel, depth over width',v=>Math.abs(v-1)>1,'The voxel is far from cubic. Surface area in particular depends on that anisotropy, since the faces have different sizes in different directions.']]});

A('segmentation-in-three-dimensions',{page:'micro_volumes',
 try:'segment slice by slice instead and watch objects break into pieces.',
 ok:'Segmenting in the volume: one piece per object and nothing joined to a neighbour.',
 start:'Segmenting in the volume: one piece per object and nothing joined to a neighbour.',
 rules:[
  ['Pieces per object',v=>v>1.2,'Objects are breaking into several pieces, which is what happens when each slice is segmented on its own: a slice through the top of an object is faint, and nothing links the pieces afterwards.'],
  ['Objects joined to a neighbour',v=>v>0,'Objects are merged with their neighbours. In depth they are elongated by the point-spread function, so two that are clearly apart laterally can touch along the axis.'],
  ['Error of the volume (%)',v=>Math.abs(v)>20,'The volumes are out by a fifth or more, mostly from the threshold acting on an axially blurred edge: the error along the axis is the largest part of it.'],
  ['Slices across one object',v=>v<3,'Only a couple of slices across each object, which is too few to call this a three-dimensional measurement: the shape along the axis is interpolation.']]});

A('registration-rigid',{page:'micro_volumes',
 try:'make the two channels look quite different and watch cross-correlation lose the shift.',
 ok:'The refined shift is within a tenth of a pixel, and the correlation goes from nothing to high.',
 start:'Sub-pixel accuracy from a whole-picture correlation plus a refinement. Alignment between channels has to be this good before colocalisation means anything. The correlation has gone from almost nothing to high. That rise is the alignment, and it is worth remembering it would also rise if the two channels were simply blurred together.',
 rules:[
  ['Error of the refined shift (pixels)',v=>v<0.3,'Sub-pixel accuracy from a whole-picture correlation plus a refinement. Alignment between channels has to be this good before colocalisation means anything.'],
  ['Error of the refined shift (pixels)',v=>v>1,'The shift is more than a pixel out, which is enough to destroy any colocalisation measurement: the two channels are being compared at different places.'],
  ['Correlation before lining up',(v,p,m)=>m['after']>5*Math.max(0.05,v),'The correlation has gone from almost nothing to high. That rise is the alignment, and it is worth remembering it would also rise if the two channels were simply blurred together.'],
  ['Objects matched',(v,p)=>v<0.5*p.m,'Fewer than half the objects could be matched between the channels, so the point-based estimate rests on few pairs. With channels that look different, correlation of whole images is often the sturdier method.']]});

A('registration-elastic',{page:'micro_volumes',
 try:'drop the stiffness to nothing and watch the warp fit the noise.',
 ok:'The warp improves the landmark error appreciably without following every local accident.',
 start:'The landmarks, which the warp never saw, are appreciably closer afterwards. That is the only honest test of an elastic registration: the correlation it was optimizing will always improve. At least one control point is being driven by a region that does not match at all. Such points pull the whole field, and stiffness is what stops them.',
 rules:[
  ['Improvement at the landmarks',v=>v>1.5,'The landmarks, which the warp never saw, are appreciably closer afterwards. That is the only honest test of an elastic registration: the correlation it was optimizing will always improve.'],
  ['Improvement at the landmarks',v=>v<1.1,'The landmarks have barely improved although the correlation has. The warp is fitting the images rather than the deformation, which is exactly what a flexible transform does when it is unconstrained.'],
  ['Worst correlation of a control point',v=>v<0,'At least one control point is being driven by a region that does not match at all. Such points pull the whole field, and stiffness is what stops them.'],
  ['Largest shift asked of the warp (pixels)',(v,p,m)=>v>2*p.warp,'The warp is moving things further than the true deformation does, which is over-fitting: a flexible enough transform can make any two pictures agree.']]});

A('stitching-tiles',{page:'micro_volumes',
 try:'set the overlap to nothing and watch the stage error accumulate across the mosaic.',
 ok:'A tenth of overlap: the seams are measured and what is left is around a pixel.',
 start:'Measuring the seams beats trusting the stage, which is the whole reason for the overlap. The stage error accumulates across the mosaic; the measured one does not. One seam is much worse than the rest, which is usually a tile whose overlap holds nothing to match: empty regions have no alignment information.',
 rules:[
  ['Error left at a seam (pixels)',(v,p,m)=>v<0.5*m['Drift if the seams are not measured (pixels)'],'Measuring the seams beats trusting the stage, which is the whole reason for the overlap. The stage error accumulates across the mosaic; the measured one does not.'],
  ['Overlap (pixels)',v=>v<8,'Very little overlap in pixels. Below about ten there is not enough common structure to correlate, and the stitching falls back on the stage coordinates.'],
  ['Worst seam (pixels)',(v,p,m)=>v>4*Math.max(0.5,m['Error left at a seam (pixels)']),'One seam is much worse than the rest, which is usually a tile whose overlap holds nothing to match: empty regions have no alignment information.'],
  ['Brightness jump at a seam before shading correction (%)',v=>v>5,'A visible brightness step at the seams, because each tile is darker at its edge. Flat fielding each tile before stitching removes it; blending only hides it.']]});

A('batches-and-blinding',{page:'micro_volumes',
 try:'mix the groups within each day and watch the day-to-day difference stop mattering.',
 ok:'All of one group then the other: the day difference is confounded with the real one.',
 start:'No day holds both groups, so the difference between groups and the difference between days cannot be separated at all. No statistics can repair this; only the design can. The measured difference is wrong by several times the real effect, and it even has the wrong sign. That is a batch effect, and nothing in the images looks wrong.',
 rules:[
  ['Days holding both groups',v=>v===0,'No day holds both groups, so the difference between groups and the difference between days cannot be separated at all. No statistics can repair this; only the design can.'],
  ['Error of the direct comparison (%)',(v,p,m)=>typeof v==='number'&&Math.abs(v)>2*Math.abs(m['True difference (%)']),'The measured difference is wrong by several times the real effect, and it even has the wrong sign. That is a batch effect, and nothing in the images looks wrong.'],
  ['Day to day difference as a share of the true effect',v=>typeof v==='number'&&v>2,'The day-to-day variation is several times the effect being looked for. In that situation the design is the experiment: the groups must be interleaved.'],
  ['Fields chosen',v=>typeof v==='string'&&v.indexOf('eye')>=0,'The fields were chosen by eye for clarity. That is a selection on the appearance of the thing being measured, and it biases the result in whichever direction the expectation points.']]});

A('a-pipeline-that-can-be-run-again',{page:'micro_volumes',
 try:'record the settings, versions and data and watch the spread go to zero.',
 ok:'With nothing recorded, repeated attempts scatter by nearly a fifth.',
 start:'Recording settings, versions and data makes the result exactly reproducible, and recording nothing leaves a spread of many per cent. The difference is not expertise; it is bookkeeping. Fewer than a quarter of the attempts land within one per cent of the original. Anyone trying to repeat this, including its own authors in a year, would get a different number.',
 rules:[
  ['With settings, versions and data, spread (%)',(v,p,m)=>v===0&&m['With nothing recorded, spread (%)']>5,'Recording settings, versions and data makes the result exactly reproducible, and recording nothing leaves a spread of many per cent. The difference is not expertise; it is bookkeeping.'],
  ['Attempts landing within 1 per cent (%)',v=>v<25,'Fewer than a quarter of the attempts land within one per cent of the original. Anyone trying to repeat this, including its own authors in a year, would get a different number.'],
  ['With the settings, spread (%)',(v,p,m)=>v<0.6*m['With nothing recorded, spread (%)']&&v>0,'Recording the settings helps a great deal and does not finish the job: software versions change behaviour, so the versions belong in the record too.'],
  ['Worst attempt (%)',v=>v>25,'The worst attempt is a quarter away from the original. A pipeline with this much slack can produce whichever answer the analyst expects, without anybody intending it.']]});

/* Microscopy Academy: movies, tracking and dynamics */

A('spot-detection',{page:'micro_movies',
 try:'drop the threshold towards the best value and watch the missed spots come back.',
 ok:'Nine spots in ten found and nothing false, which is a conservative threshold.',
 start:'The threshold is well away from the best compromise here. There is no setting that finds everything and invents nothing; which way to err depends on what the tracks are for.',
 rules:[
  ['False',(v,p,m)=>v>0.1*m['Spots drawn'],'A tenth or more of the detections are false. In tracking, a false spot does more than add a point: it steals a link and breaks a track.'],
  ['Found share of the real spots (%)',v=>v<70,'Nearly a third of the spots are missed. Missed frames become gaps, and gaps become two short tracks where there was one molecule.'],
  ['Best threshold by both measures (%)',(v,p)=>Math.abs(p.th-v)>10,'The threshold is well away from the best compromise here. There is no setting that finds everything and invents nothing; which way to err depends on what the tracks are for.'],
  ['Signal to noise of one spot',v=>v<5,'A weak spot against the background. Below about five, detection becomes a matter of how much noise you are willing to call signal.']]});

A('localisation-precision',{page:'micro_movies',
 try:'switch to the centre of mass and watch the precision fall behind the fit.',
 ok:'A few nanometres of precision from five hundred photons: fifty times better than the spot width.',
 start:'The measured precision matches the theory, which is the spot width over the root of the photons, with background added. Localization is not resolution: a single spot can be placed far more precisely than two can be separated. The molecule is placed more than twenty times finer than the spot it makes. Every super-resolution method built on single molecules rests on this one fact.',
 rules:[
  ['Precision measured (nm)',(v,p,m)=>Math.abs(v-m['Precision expected including background (nm)'])<0.3*v,'The measured precision matches the theory, which is the spot width over the root of the photons, with background added. Localization is not resolution: a single spot can be placed far more precisely than two can be separated.'],
  ['Improvement over the spot width',v=>v>20,'The molecule is placed more than twenty times finer than the spot it makes. Every super-resolution method built on single molecules rests on this one fact.'],
  ['Precision measured (nm)',(v,p,m)=>v>2*m['Precision expected including background (nm)'],'Worse than theory allows, which is what the centre of mass gives: it is pulled by the background in the corners of the window, while a fit is not.'],
  ['Pixel in the sample (nm)',(v,p,m)=>v>m['Standard width of the spot (nm)'],'The pixel is larger than the standard width of the spot, so the position within the pixel is poorly determined: there is an optimum pixel size for localization, and it is about this width.']]});

A('linking-frame-to-frame',{page:'micro_movies',
 try:'allow a very large step and watch the links start going to the wrong molecule.',
 ok:'Nineteen links in twenty are right, with the step well below the distance between molecules.',
 start:'Nineteen links in twenty are right, with the step well below the distance between molecules.',
 rules:[
  ['Share of links that are right (%)',v=>v<90,'A tenth of the links are wrong, and a wrong link puts one molecule\u2019s path into another\u2019s track. Diffusion coefficients from mixed tracks come out too large.'],
  ['Step divided by that distance',v=>v>0.3,'The step between frames is a sizeable fraction of the distance between molecules, which is the regime where linking stops being solvable. The fix is a faster frame rate or a sparser sample, not a cleverer algorithm.'],
  ['Largest step allowed (\u00b5m)',(v,p,m)=>v>4*m['Typical step between frames (\u00b5m)'],'The search radius is several times the typical step, so the tracker is free to choose distant partners: generosity here buys wrong links rather than longer tracks.'],
  ['Spots left unlinked',(v,p,m)=>v>0.1*m['Links made correctly'],'Many spots are left unlinked, which usually means the search radius is too small for the fastest molecules: the slow ones link and the fast ones are lost, which biases the result.']]});

A('gap-closing',{page:'micro_movies',
 try:'allow gaps of several frames and watch the tracks join up again.',
 ok:'Three quarters of the tracks hold a single molecule, with gaps of one frame bridged.',
 start:'Several times more tracks than molecules, which is a movie cut into pieces. Any statistic computed per track is then a statistic about blinking.',
 rules:[
  ['Tracks holding only one molecule (%)',v=>v<70,'Nearly a third of the tracks mix molecules. Bridging gaps generously joins the wrong pieces, and the joins are invisible once the track is drawn.'],
  ['Mean length of a track (frames)',(v,p,m)=>v<0.5*m['Longest piece of each molecule, on average (frames)'],'The tracks are far shorter than the molecules\u2019 own unbroken pieces, so gap closing is not bridging what it could. Short tracks bias everything: long tracks belong to slow molecules.'],
  ['Frames a gap may span',(v,p,m)=>v===0&&m['Chance of missing a spot (%)']>10,'No gaps allowed while a fifth of the spots are missed. Every miss ends a track, and the track-length distribution then measures the detector rather than the molecule.'],
  ['Tracks built',(v,p,m)=>v>2*m['Molecules'],'Several times more tracks than molecules, which is a movie cut into pieces. Any statistic computed per track is then a statistic about blinking.']]});

A('mean-squared-displacement',{page:'micro_movies',
 try:'fit forty lags instead of four and watch the estimate get noisier, not better.',
 ok:'The diffusion coefficient comes back within a few per cent from the first four lags.',
 start:'Within a tenth of the true coefficient. The first few lags carry almost all the information, because the long lags are averages over very few independent steps. The single-track values scatter by a quarter or more about their mean, and that is not a biological spread: a track of this length cannot estimate a coefficient better than that, even for identical molecules.',
 rules:[
  ['Error (%)',v=>Math.abs(v)<10,'Within a tenth of the true coefficient. The first few lags carry almost all the information, because the long lags are averages over very few independent steps.'],
  ['Relative spread (%)',v=>v>25,'The single-track values scatter by a quarter or more about their mean, and that is not a biological spread: a track of this length cannot estimate a coefficient better than that, even for identical molecules.'],
  ['Lags used in the fit',(v,p,m)=>v>0.25*p.len,'Fitting a large fraction of the available lags. The long lags are strongly correlated with each other and nearly empty of new information, so they add noise and bias rather than precision.'],
  ['Points behind the longest lag',v=>v<30,'Few independent displacements behind the longest lag used. That point looks like data and is mostly accident.']]});

A('localisation-error-in-msd',{page:'micro_movies',
 try:'take the first lag alone with no correction and watch it read low.',
 ok:'The fitted slope is right; the first lag alone would be a quarter low.',
 start:'The uncorrected first lag is well off and the fitted slope is right. Two errors act here: localization noise adds to the displacement and motion during the exposure subtracts from it, and their sum sits in the intercept. A negative intercept, which is not an error: motion blur during the exposure removes more than the localization noise adds. It is the clearest sign that the exposure is a large part of the frame.',
 rules:[
  ['Error of the uncorrected answer (%)',(v,p,m)=>Math.abs(v)>10&&Math.abs(m['Error of the fitted slope (%)'])<5,'The uncorrected first lag is well off and the fitted slope is right. Two errors act here: localization noise adds to the displacement and motion during the exposure subtracts from it, and their sum sits in the intercept.'],
  ['Intercept measured (\u00b5m\u00b2)',(v,p,m)=>typeof v==='number'&&v<0,'A negative intercept, which is not an error: motion blur during the exposure removes more than the localization noise adds. It is the clearest sign that the exposure is a large part of the frame.'],
  ['Intercept measured (\u00b5m\u00b2)',(v,p,m)=>typeof v==='number'&&typeof m['Intercept expected, noise minus blur (\u00b5m\u00b2)']==='number'&&Math.abs(v-m['Intercept expected, noise minus blur (\u00b5m\u00b2)'])>0.5*Math.abs(v),'The intercept does not match what noise and blur predict, so something else is in it: confinement or a second population will both do that.'],
  ['Localisation error (nm)',(v,p)=>v>0.3*Math.sqrt(2*p.D*p.dt)*1000,'The localization error is approaching the step between frames. In that regime the displacement is mostly noise and the diffusion coefficient is mostly a measurement of the microscope.']]});

A('confined-and-directed',{page:'micro_movies',
 try:'choose confined motion and watch the curve flatten into a plateau.',
 ok:'Free diffusion: the curve is straight, with an exponent of one.',
 start:'The plateau implies a corral of quite the wrong size. A plateau fitted from few long lags is a poor estimator, and tracks shorter than the confinement time do not show one at all. The long lags imply a drift that is not there. Any finite set of random walks shows an apparent direction, which is why directed motion needs a test, not an eye.',
 rules:[
  ['Exponent of the curve',v=>v<0.8,'An exponent well below one. Confinement, crowding and obstacles all do this, and the mean squared displacement alone cannot say which: they differ in how the curve bends, not in that it bends.'],
  ['Exponent of the curve',v=>v>1.2,'An exponent above one, which means directed motion: flow, or a motor, or an uncorrected drift of the stage. The third of those is the one to rule out first.'],
  ['Corral size that plateau would imply (\u00b5m)',(v,p,m)=>typeof m['Corral size put in']==='number'&&m['Corral size put in']>0&&Math.abs(v-m['Corral size put in'])>0.5*m['Corral size put in'],'The plateau implies a corral of quite the wrong size. A plateau fitted from few long lags is a poor estimator, and tracks shorter than the confinement time do not show one at all.'],
  ['Speed the longest lags would imply (\u00b5m/s)',(v,p,m)=>v>0.1&&m['Speed put in']===0,'The long lags imply a drift that is not there. Any finite set of random walks shows an apparent direction, which is why directed motion needs a test, not an eye.']]});

A('cell-tracking-divisions',{page:'micro_movies',
 try:'forbid the tracks to split and watch the lineage break at every division.',
 ok:'Most divisions found, with almost every link correct and no cell left unconnected.',
 start:'Most divisions found, with almost every link correct and no cell left unconnected.',
 rules:[
  ['Share of divisions found (%)',v=>v<70,'Nearly a third of the divisions are missed, so the lineage is wrong wherever that happened. A missed division turns a mother and daughter into one continuing cell and leaves the other as a new arrival.'],
  ['Divisions found',(v,p)=>typeof p.split==='string'&&p.split.indexOf('No')>=0,'Splitting is not allowed, so a division cannot be represented at all: the tracker must either drop one daughter or start a new track. Lineage work needs a tracker that can branch.'],
  ['Links to the wrong cell',(v,p,m)=>v>0.02*m['Links made correctly'],'More than a fiftieth of the links go to the wrong cell. In a lineage an error does not stay local: everything after it belongs to the wrong ancestor.'],
  ['Doubling time (frames)',(v,p,m)=>v<m['Cells at the start'],'A doubling time of only a few frames, so the population changes faster than the tracker is sampling it: cells divide between frames and their identity cannot be followed.']]});

A('drift-correction',{page:'micro_movies',
 try:'turn the correction off and watch the drift become a diffusion coefficient.',
 ok:'The markers recover the drift to within a tenth of a pixel, and the coefficient is right.',
 start:'The drift is recovered to within half a pixel. Fixed markers are the reliable way: the whole-picture method works only while the sample itself is not moving. A fast drift. Over a long movie that is many spot widths, and a drift of one spot width is already enough to ruin a localization measurement.',
 rules:[
  ['Error of the coefficient (%)',v=>Math.abs(v)>15,'The diffusion coefficient is out by more than a sixth. Uncorrected drift adds a directed component to every track, and it inflates the coefficient while looking like motion.'],
  ['Drift found in the last frame (pixels)',(v,p,m)=>Math.abs(v-m['True drift in the last frame (pixels)'])<0.5,'The drift is recovered to within half a pixel. Fixed markers are the reliable way: the whole-picture method works only while the sample itself is not moving.'],
  ['Markers used',(v,p)=>v===0&&typeof p.meth==='string'&&p.meth.indexOf('Markers')>=0,'Marker correction with no markers in the field. Beads on the coverslip cost nothing and are the difference between a measured drift and a guessed one.'],
  ['Drift speed (\u00b5m/s)',(v,p,m)=>v>0.3,'A fast drift. Over a long movie that is many spot widths, and a drift of one spot width is already enough to ruin a localization measurement.']]});

A('intensity-steps',{page:'micro_movies',
 try:'raise the photons per fluorophore and watch the steps separate from the noise.',
 ok:'Only some of the bleaching steps are resolved, so the count from steps is low.',
 start:'Not every bleaching step is found, so the count comes out low. Counting by steps is biased downwards whenever two bleach together or a step hides in the noise. The step is only a few times the noise. Step counting needs a clear margin, which is why the method is limited to a handful of molecules rather than dozens.',
 rules:[
  ['Steps found',(v,p,m)=>v<m['Steps that really happened'],'Not every bleaching step is found, so the count comes out low. Counting by steps is biased downwards whenever two bleach together or a step hides in the noise.'],
  ['Step divided by noise',v=>v<4,'The step is only a few times the noise. Step counting needs a clear margin, which is why the method is limited to a handful of molecules rather than dozens.'],
  ['Molecules counted from the steps',(v,p,m)=>v===m['Fluorophores put in'],'The count is exactly right, which is what this method can do when the steps are clean. It has the advantage over brightness that it does not depend on how bright one fluorophore is.'],
  ['Molecules from the brightness of the first frames',(v,p,m)=>Math.abs(v-m['Molecules counted from the steps'])>1,'The two counts disagree, and that disagreement is the useful part: brightness needs a calibration for one molecule, steps need them to bleach one at a time.']]});

A('recovery-after-bleaching',{page:'micro_movies',
 try:'make part of the population immobile and watch the recovery stop short of full.',
 ok:'The half time gives the diffusion coefficient back, and the plateau gives the mobile fraction.',
 start:'The plateau recovers the mobile fraction. That is what the incomplete recovery means: the part that never returns was never free to move.',
 rules:[
  ['from the plateau (%)',(v,p,m)=>Math.abs(v-m['Share that can move, put in (%)'])<10,'The plateau recovers the mobile fraction. That is what the incomplete recovery means: the part that never returns was never free to move.'],
  ['Frames before the half time',v=>v<5,'Only a few frames before half the recovery is over, so the fast part of the curve is barely sampled. A faster frame rate, or a larger bleached spot, is what measures this properly.'],
  ['Error (%)',v=>Math.abs(v)>20,'The coefficient is well off. Recovery analysis assumes the bleaching was instantaneous and the spot sharply defined, and both assumptions fail for fast diffusion.'],
  ['Brightness just after bleaching (share)',v=>v>0.6,'A shallow bleach. There is little contrast to recover, so the fitted half time rests on a small difference between large numbers.']]});

/* Photochemistry Academy: absorption */

A('light-units',{page:'photo_absorption',
 try:'move to 300 nm and watch the photon energy pass the bond you are comparing with.',
 ok:'Blue light at 450 nm: 266 kJ per mole of photons, not enough for this bond.',
 start:'The photon is too weak to break this bond on its own. A molecule can still do the chemistry by other routes, but a one-photon homolysis needs the photon to carry the whole dissociation energy.',
 rules:[
  ['Energy compared with the bond',v=>typeof v==='string'&&v.indexOf('low')>=0,'The photon is too weak to break this bond on its own. A molecule can still do the chemistry by other routes, but a one-photon homolysis needs the photon to carry the whole dissociation energy.'],
  ['Energy compared with the bond',v=>typeof v==='string'&&v.indexOf('low')<0,'The photon carries more than the bond energy, so direct homolysis is energetically open. Whether it happens depends on where the excited state puts that energy.'],
  ['Per mole of photons (kJ/mol)',v=>v>400,'Over 400 kJ per mole of photons: deep ultraviolet, where almost any organic bond is at risk and quartz optics become necessary.'],
  ['Photon flux (\u00b5mol/s)',v=>v<1e-6,'A very small flux. Worth keeping in mind that photochemistry is bookkept in moles of photons, which is why the einstein exists as a unit at all.']]});

A('beer-lambert',{page:'photo_absorption',
 try:'raise the absorbance past two and watch stray light flatten the reading.',
 ok:'An absorbance of 0.8, which is near the sweet spot for a spectrophotometer.',
 start:'An absorbance of 0.8, which is near the sweet spot for a spectrophotometer.',
 rules:[
  ['Error of the concentration (%)',v=>Math.abs(v)>5,'The concentration is out by more than a twentieth because of stray light. At high absorbance almost no sample light reaches the detector, so the little that leaks past dominates the reading.'],
  ['Highest absorbance the instrument can show',(v,p,m)=>m['True absorbance']>v-0.3,'The true absorbance is approaching the ceiling that stray light imposes. Beyond it the instrument reports a number that depends on the instrument, not the sample.'],
  ['True absorbance',v=>v<0.05,'A very low absorbance, where the reading is a small difference between two large light levels: the noise, not the linearity, sets the limit here.'],
  ['Depth where 1/e of the light is left (cm)',v=>v<0.01,'The light is absorbed within a hundred microns. In a cuvette that means the photochemistry happens at the front face, and the back of the cell sees nothing.']]});

A('oscillator-strength',{page:'photo_absorption',
 try:'drop the absorptivity to a hundred and watch the transition become forbidden.',
 ok:'An oscillator strength near 0.4 with a 9 ns radiative lifetime: a strongly allowed band.',
 start:'An oscillator strength near 0.4 with a 9 ns radiative lifetime: a strongly allowed band.',
 rules:[
  ['Character',v=>typeof v==='string'&&v.indexOf('forbidden')>=0,'A forbidden transition. Its radiative lifetime is correspondingly long, which is why weakly absorbing states make poor fluorophores and good traps.'],
  ['Oscillator strength',v=>v>0.5,'An oscillator strength above a half, which is about as strong as a single transition gets: it cannot exceed one per electron, by the sum rule.'],
  ['Estimated radiative lifetime (ns)',v=>v>1000,'A radiative lifetime in microseconds. Anything that quenches on a faster timescale will win, so this state will not fluoresce whatever its energy.'],
  ['Transition dipole moment (D)',v=>v>10,'A transition dipole of ten debye or more, which is several ångström of charge displacement: the kind of value cyanines and long polyenes reach.']]});

A('particle-in-box',{page:'photo_absorption',
 try:'add two carbons to the chain and watch the colour move a hundred nanometres.',
 ok:'A five-carbon cyanine absorbing in the blue, with a very large transition dipole.',
 start:'An oscillator strength above one, which is why cyanines are so intensely coloured: the whole box length is available to the transition dipole.',
 rules:[
  ['Absorption maximum (nm)',v=>v>700,'Into the near infrared. Each pair of carbons in a cyanine chain moves the band about a hundred nanometres, which is the most reliable structure-colour relationship in organic chemistry.'],
  ['Oscillator strength, both electrons',v=>v>1.5,'An oscillator strength above one, which is why cyanines are so intensely coloured: the whole box length is available to the transition dipole.'],
  ['Box length (\u00c5)',v=>v>20,'A box of two nanometres. The particle-in-a-box picture gets the trend right and overestimates how far it continues: real long chains localize their excitation.'],
  ['\u03c0 electrons',v=>v<=4,'Only a few electrons in the box. With so few levels the box model is crude, and the agreement with experiment that makes it famous needs the longer chains.']]});

A('huckel-polyene',{page:'photo_absorption',
 try:'close the chain into a ring and watch the gap jump at the aromatic counts.',
 ok:'A six-carbon chain with some bond alternation: a gap of three electronvolts.',
 start:'A six-carbon chain with some bond alternation: a gap of three electronvolts.',
 rules:[
  ['Ring rule',v=>typeof v==='string'&&v.indexOf('aromatic')>=0&&v.indexOf('anti')<0,'Aromatic by the 4n+2 rule, which shows here as a large gap and a substantial delocalization energy. Hückel theory gets this much right from nothing but connectivity.'],
  ['Ring rule',v=>typeof v==='string'&&v.indexOf('anti')>=0,'Antiaromatic: the rule gives a small or vanishing gap and a half-filled level pair. Real molecules of this kind distort to escape it, which is what bond alternation represents.'],
  ['Gap (eV)',(v,p)=>p.d>0.4,'Strong bond alternation, which opens the gap. This is the Peierls picture of why long polyenes stay insulating rather than becoming metals.'],
  ['Delocalization energy (eV)',v=>v<0.2,'Almost no delocalization energy: the electrons are behaving as localized double bonds rather than as a conjugated system.']]});

A('franck-condon',{page:'photo_absorption',
 try:'raise the Huang-Rhys factor and watch the origin lose its intensity.',
 ok:'A moderate coupling: the first vibronic line is the strongest and the origin is clear.',
 start:'The strongest line is not the origin, which means the geometry changes appreciably on excitation. The vertical transition is what the spectrum reports, not the adiabatic one. The band centres differ by twice the reorganization energy, which is the Stokes shift in this model: absorption and emission are mirror images about the origin.',
 rules:[
  ['Strongest line',v=>typeof v==='string'&&v.indexOf('0\u20130')<0,'The strongest line is not the origin, which means the geometry changes appreciably on excitation. The vertical transition is what the spectrum reports, not the adiabatic one.'],
  ['0\u20130 strength at 0 K',v=>v<0.05,'Almost no intensity at the origin. With this much displacement the band is a broad envelope and the 0-0 energy has to be inferred from where absorption and emission cross.'],
  ['Difference of the band centres (cm\u207b\u00b9)',(v,p,m)=>Math.abs(v-m['Stokes shift 2S\u0127\u03c9 (cm\u207b\u00b9)'])<0.05*v+10,'The band centres differ by twice the reorganization energy, which is the Stokes shift in this model: absorption and emission are mirror images about the origin.'],
  ['Reorganization energy S\u0127\u03c9 (cm\u207b\u00b9)',v=>v>4000,'A reorganization energy of half an electronvolt. That much is lost as heat on every absorption and again on every emission, which sets a floor under the Stokes shift.']]});

A('displaced-wells',{page:'photo_absorption',
 try:'set the shift to zero and watch every intensity collect in the origin.',
 ok:'A modest displacement: the 0-1 line is the most likely transition.',
 start:'A modest displacement: the 0-1 line is the most likely transition.',
 rules:[
  ['0\u20130 overlap squared',v=>v>0.9,'Almost all the intensity is in the origin, because the two wells sit almost on top of each other. The spectrum is then a single sharp line, which is what rigid molecules like perylene approach.'],
  ['0\u20130 overlap squared',v=>v<0.02,'Vanishing origin intensity. The wells are far apart, so the vertical transition lands high in the upper well and the spectrum is broad and structureless.'],
  ['Sum of the shown strengths',v=>Math.abs(v-1)>0.02,'The strengths shown do not sum to one, so the displayed progression is truncated: there is intensity beyond the last line drawn.'],
  ['Huang\u2013Rhys factor (ground-state vibration)',(v,p)=>Math.abs(p.w1-p.w2)>300,'The two vibrations differ appreciably, so the wells have different curvature as well as different position. The simple Huang-Rhys picture assumes they do not.']]});

A('solvatochromism',{page:'photo_absorption',
 try:'move to cyclohexane and watch the Stokes shift collapse.',
 ok:'A polar solvent: a large Stokes shift, and the dipole change comes back from the slope.',
 start:'The slope of the Lippert plot returns the dipole change, which is what makes solvatochromism a measurement rather than an observation: the excited state’s dipole can be had from a set of solvents.',
 rules:[
  ['Dipole change from the slope (D)',(v,p)=>Math.abs(v-(p.e-p.g))<0.5,'The slope of the Lippert plot returns the dipole change, which is what makes solvatochromism a measurement rather than an observation: the excited state\u2019s dipole can be had from a set of solvents.'],
  ['Stokes shift (cm\u207b\u00b9)',v=>v>6000,'A very large Stokes shift. Solvent reorganization around a newly created dipole is the usual cause, and it costs exactly the energy that appears as the shift.'],
  ['Orientation polarizability \u0394f',v=>v<0.05,'A nonpolar solvent, where there is no orientation to reorganize: whatever shift is left comes from dispersion and from the molecule\u2019s own geometry change.'],
  ['Slope of the Lippert plot (cm\u207b\u00b9)',(v,p)=>p.a<3,'A small cavity radius. The Lippert equation divides by its cube, so this is where the model becomes most doubtful: the real solvent is not a continuum at that scale.']]});

A('exciton-coupling',{page:'photo_absorption',
 try:'tilt the dipoles past the magic angle and watch a J-aggregate become an H-aggregate.',
 ok:'A J-aggregate: a red-shifted band carrying nearly all the strength of the stack.',
 start:'A J-aggregate: the lowest state is bright, which gives a narrow red-shifted band and fast, strong emission. The narrowing comes from averaging the disorder over many molecules. Nearly all the oscillator strength of the whole stack is in one state. That is superradiance, and it is why J-aggregates have such short radiative lifetimes.',
 rules:[
  ['Type',v=>typeof v==='string'&&v.indexOf('H-aggregate')>=0,'An H-aggregate: the bright state is the high one, so the band shifts blue and the lowest state is dark. Such aggregates absorb strongly and hardly emit, which is how dyes self-quench.'],
  ['Type',v=>typeof v==='string'&&v.indexOf('J-aggregate')>=0,'A J-aggregate: the lowest state is bright, which gives a narrow red-shifted band and fast, strong emission. The narrowing comes from averaging the disorder over many molecules.'],
  ['Strength of the lowest state (molecules)',(v,p)=>v>0.8*p.N,'Nearly all the oscillator strength of the whole stack is in one state. That is superradiance, and it is why J-aggregates have such short radiative lifetimes.'],
  ['Exciton band width (cm\u207b\u00b9)',(v,p,m)=>v>4*p.w,'The exciton band is far wider than a single line, so the aggregate\u2019s spectrum is a band structure rather than a shifted monomer band.']]});

A('acid-base-spectra',{page:'photo_absorption',
 try:'walk the pH through the pKa and watch every curve cross at one wavelength.',
 ok:'Near the pKa: both forms present, and a clean isosbestic point between the bands.',
 start:'Close to the pKa, where the two forms are comparable. Reading the pKa off the inflection of absorbance against pH is the oldest spectrophotometric titration there is.',
 rules:[
  ['Acid form (%)',(v,p)=>Math.abs(p.pH-p.pK)<0.3,'Close to the pKa, where the two forms are comparable. Reading the pKa off the inflection of absorbance against pH is the oldest spectrophotometric titration there is.'],
  ['Acid form (%)',v=>v>99||v<1,'Essentially one form only. Two pH units from the pKa the minor form is under one per cent, which is past where a spectrum can report on it.'],
  ['Absorbance there',v=>v<0.02,'Very little absorbance at the isosbestic point, so it will be hard to find in practice: the point exists wherever the two absorptivities are equal, which can be where both are small.'],
  ['Isosbestic point (nm)',(v,p)=>Math.abs(p.l1-p.l2)<30,'The two bands nearly overlap, so the isosbestic point sits on top of both: a clean one needs the forms to differ in colour, not only in strength.']]});

A('mixture-analysis',{page:'photo_absorption',
 try:'bring the bands within a few nanometres and watch the errors explode.',
 ok:'All three concentrations recovered to better than a per cent.',
 start:'The components come back to within a per cent. A spectrum of overlapping bands is a linear system, and with distinct shapes it is a well-conditioned one.',
 rules:[
  ['Expected error of A (\u00b5M)',(v,p)=>v>0.1*p.c1,'The expected error has grown past a tenth of the concentration, which happens when the bands overlap: the normal equations become nearly singular and the noise is amplified rather than averaged.'],
  ['Fitted A (\u00b5M)',(v,p)=>Math.abs(v-p.c1)<0.02*p.c1,'The components come back to within a per cent. A spectrum of overlapping bands is a linear system, and with distinct shapes it is a well-conditioned one.'],
  ['Expected error of C (\u00b5M)',(v,p)=>p.c3>0&&v>0.3*p.c3,'The smallest component is the one the overlap hurts most: its signal is a small part of the total, so it absorbs most of the amplified noise.'],
  ['Expected error of B (\u00b5M)',(v,p)=>p.s<5,'The band separation is only a few nanometres. At that point the three spectra are nearly the same vector, and no amount of fitting recovers three numbers from one shape.']]});

A('two-photon',{page:'photo_absorption',
 try:'stretch the pulse to a nanosecond and watch the two-photon gain disappear.',
 ok:'Femtosecond pulses: a hundred-thousandfold gain over continuous light of the same average power.',
 start:'Four orders of magnitude of gain, purely from concentrating the same average power into short pulses. Two-photon absorption goes as the square of the instantaneous intensity, so the duty cycle is everything.',
 rules:[
  ['Regime',v=>typeof v==='string'&&v.indexOf('quadratic')<0,'Out of the quadratic regime: the molecule is being excited more than once per pulse, so the signal no longer goes as the square of the power and the optical sectioning degrades with it.'],
  ['Gain over continuous light (10\u00b3)',v=>v>10,'Four orders of magnitude of gain, purely from concentrating the same average power into short pulses. Two-photon absorption goes as the square of the instantaneous intensity, so the duty cycle is everything.'],
  ['Excitations per molecule and pulse',v=>v>0.3,'A sizeable fraction of a molecule excited per pulse, which is the onset of saturation: more power here buys photobleaching rather than signal.'],
  ['Peak power (W)',v=>v>10000,'Kilowatts of peak power. That is where multiphoton ionization and damage begin, and it is the practical ceiling of the technique.']]});

A('absorption-saturation',{page:'photo_absorption',
 try:'raise the triplet yield and watch the saturation intensity collapse.',
 ok:'A third of the molecules are parked in the triplet, which is what limits the emission rate.',
 start:'A quarter of the population or more is in the triplet. The molecule is dark while it sits there, so the triplet is what caps the photons per second from a single emitter. The triplet lowers the saturation intensity several times over. This is why single-molecule work uses triplet quenchers, and why the useful brightness is not the one calculated from the singlet alone.',
 rules:[
  ['In the triplet (%)',v=>v>25,'A quarter of the population or more is in the triplet. The molecule is dark while it sits there, so the triplet is what caps the photons per second from a single emitter.'],
  ['Saturation intensity with triplet (kW/cm\u00b2)',(v,p,m)=>v<0.3*m['Saturation intensity without triplet (kW/cm\u00b2)'],'The triplet lowers the saturation intensity several times over. This is why single-molecule work uses triplet quenchers, and why the useful brightness is not the one calculated from the singlet alone.'],
  ['Molecules in the ground state (%)',v=>v<20,'The ground state is depleted, so the sample has become transparent: a saturable absorber, which is how passive mode locking works.'],
  ['Highest emission rate per molecule (10\u2076 s\u207b\u00b9, unit yield)',v=>v<1,'A low ceiling on the photons a single molecule can give. Localization precision goes as the root of the photons, so this number sets what single-molecule imaging can achieve.']]});

A('hole-burning',{page:'photo_absorption',
 try:'shorten the dephasing time and watch the hole widen.',
 ok:'A hole about twice the homogeneous width: the dephasing time read from a spectrum.',
 start:'The hole is twice the homogeneous width, as weak burning predicts. That is the point of the experiment: it recovers T2 from a line a hundred times narrower than the band. Hundreds of independent frequencies hide inside this band. The inhomogeneous width is a distribution over sites, and burning a hole is how you look past it.',
 rules:[
  ['Measured hole width (cm\u207b\u00b9)',(v,p,m)=>Math.abs(v-m['Expected for weak burning: 2 \u00d7 homogeneous (cm\u207b\u00b9)'])<0.15*v,'The hole is twice the homogeneous width, as weak burning predicts. That is the point of the experiment: it recovers T2 from a line a hundred times narrower than the band.'],
  ['Measured hole width (cm\u207b\u00b9)',(v,p,m)=>v>3*m['Homogeneous width (cm\u207b\u00b9)'],'The hole is much wider than twice the homogeneous width, which is power broadening: too much burning dose saturates the centre and eats outwards.'],
  ['Independent frequencies in the band',v=>v>100,'Hundreds of independent frequencies hide inside this band. The inhomogeneous width is a distribution over sites, and burning a hole is how you look past it.'],
  ['Hole depth (%)',v=>v<5,'A very shallow hole, which will be hard to detect above the noise on a strong band. Depth and width trade against each other through the dose.']]});

/* Photochemistry Academy: emission */

A('jablonski',{page:'photo_emission',
 try:'raise the internal conversion rate and watch every yield below it fall.',
 ok:'A fluorescence yield of 0.6 with a 4 ns lifetime: a respectable dye.',
 start:'The yield is the measured lifetime divided by the radiative one, which is the most useful identity on this diagram: two measurements give the third. Plenty of triplets and almost no phosphorescence, because the triplet decays non-radiatively long before it emits. At room temperature in solution that is what usually happens.',
 rules:[
  ['Fluorescence quantum yield',(v,p,m)=>Math.abs(v-m['Fluorescence lifetime (ns)']/m['Radiative lifetime (ns)'])<0.01,'The yield is the measured lifetime divided by the radiative one, which is the most useful identity on this diagram: two measurements give the third.'],
  ['Fluorescence quantum yield',v=>v<0.05,'Almost no fluorescence. The non-radiative channels are faster than emission, which is the normal case: a bright molecule is the exception, not the rule.'],
  ['Phosphorescence quantum yield',(v,p,m)=>v<0.01&&m['Triplet quantum yield']>0.1,'Plenty of triplets and almost no phosphorescence, because the triplet decays non-radiatively long before it emits. At room temperature in solution that is what usually happens.'],
  ['Triplet lifetime (\u00b5s)',v=>v>1000,'A triplet lifetime of milliseconds, which is a long time for a reactive species: that is why triplets do photochemistry and singlets mostly emit.']]});

A('kasha-rule',{page:'photo_emission',
 try:'widen the S2-S1 gap and watch the upper state start to emit.',
 ok:'Kasha obeyed: effectively all the emission comes from the lowest excited singlet.',
 start:'Essentially all the light is from S1, however the molecule was excited. That is why excitation spectra look like absorption spectra, and why the emission wavelength is independent of the excitation.',
 rules:[
  ['Kasha\u2019s rule',v=>typeof v==='string'&&v.indexOf('obeyed')<0,'Kasha\u2019s rule is broken here. A large S2-S1 gap slows internal conversion by the energy gap law, which is why azulene emits from S2 and almost nothing else does.'],
  ['Share of S\u2081 in all emitted light (%)',v=>v>99.9,'Essentially all the light is from S1, however the molecule was excited. That is why excitation spectra look like absorption spectra, and why the emission wavelength is independent of the excitation.'],
  ['S\u2082 lifetime (ps)',v=>v<0.5,'A sub-picosecond upper state. Internal conversion between close-lying states is among the fastest processes in photochemistry.'],
  ['Emission yield from S\u2082',v=>v>0.01,'A per cent or more of the emission from the upper state, which is already enough to see as a separate band at shorter wavelength.']]});

A('energy-gap-law',{page:'photo_emission',
 try:'shrink the gap towards the infrared and watch the non-radiative rate explode.',
 ok:'A large gap and weak coupling: emission wins, and deuteration would barely matter.',
 start:'A large deuterium isotope effect, which is the signature of the energy gap law: the C-H stretch is the best acceptor available, and C-D needs more quanta to span the same gap.',
 rules:[
  ['Isotope effect k_H/k_D',v=>v>5,'A large deuterium isotope effect, which is the signature of the energy gap law: the C-H stretch is the best acceptor available, and C-D needs more quanta to span the same gap.'],
  ['Emission yield, C\u2013H',v=>v<0.1,'The yield has collapsed, because the gap is small enough for the vibrations to carry it away. This is why near-infrared emitters are so hard to make bright.'],
  ['Vibrational quanta needed (C\u2013H)',v=>v>8,'Eight or more quanta are needed to absorb the gap, and each extra one costs an order of magnitude in rate. That exponential is the energy gap law.'],
  ['Emission yield, C\u2013D',(v,p,m)=>v>2*m['Emission yield, C\u2013H'],'Deuteration more than doubles the yield. Perdeuterated and perfluorinated ligands are the standard trick for near-infrared emitters, for exactly this reason.']]});

A('radiative-rate',{page:'photo_emission',
 try:'shorten the measured lifetime and watch the consistency check fail.',
 ok:'The Strickler-Berg radiative lifetime agrees with the measurement: a consistent set.',
 start:'A predicted yield near unity, which means the measured lifetime is essentially the radiative one. Such molecules exist and are worth checking twice.',
 rules:[
  ['Check',v=>typeof v==='string'&&v.indexOf('consistent')<0,'The numbers do not hang together: the measured lifetime, the absorption strength and the yield cannot all be right. Strickler-Berg assumes the same state absorbs and emits, with little geometry change, so a failure often means that assumption is wrong.'],
  ['Predicted quantum yield',v=>v>0.95,'A predicted yield near unity, which means the measured lifetime is essentially the radiative one. Such molecules exist and are worth checking twice.'],
  ['Predicted quantum yield',v=>v<0.05,'The radiative rate accounts for only a few per cent of the decay, so the state is almost entirely quenched by other routes.'],
  ['Radiative lifetime (ns)',(v,p)=>Math.abs(p.la-p.lf)>120,'A very large Stokes shift. Strickler-Berg relates absorption and emission of the same transition, and a large geometry change between them is where it starts to fail.']]});

A('relative-yield',{page:'photo_emission',
 try:'raise both absorbances past a tenth and watch the simple ratio of A break down.',
 ok:'Low absorbances: the simple ratio is good to a per cent, with the index correction applied.',
 start:'Omitting the refractive-index correction costs an appreciable error. It goes as the square of the index, so comparing a sample in water with a standard in ethanol matters. Using the true absorbed fraction recovers the yield to within a per cent. That form is correct at any absorbance, so there is little reason to use the linear one.',
 rules:[
  ['Error of the simple ratio (%)',v=>Math.abs(v)>5,'The simple ratio of absorbances is out by more than a twentieth. It is a first-order approximation to the absorbed fraction, and it needs absorbances below about a tenth.'],
  ['Yield without index correction',(v,p,m)=>Math.abs(v-m['True yield'])>0.02*m['True yield'],'Omitting the refractive-index correction costs an appreciable error. It goes as the square of the index, so comparing a sample in water with a standard in ethanol matters.'],
  ['Yield with absorbed fraction 1 \u2212 10\u207b\u1d2c',(v,p,m)=>Math.abs(v-m['True yield'])<0.01*m['True yield'],'Using the true absorbed fraction recovers the yield to within a per cent. That form is correct at any absorbance, so there is little reason to use the linear one.'],
  ['True yield',(v,p)=>p.qr<0.1,'A standard of low yield. The uncertainty of the standard enters the answer directly, which is why the usual standards are bright and well characterized.']]});

A('tcspc',{page:'photo_emission',
 try:'fit one lifetime to a two-component decay and watch chi-squared report the failure.',
 ok:'Two components recovered, with a reduced chi-squared near one.',
 start:'One lifetime does not fit and two do, which is exactly what chi-squared is for. The single-exponential value lies between the two and means nothing physical. The two averages differ appreciably, and they answer different questions: the amplitude average is the one for quenching and energy transfer, the intensity average is what a steady-state measurement sees.',
 rules:[
  ['Reduced \u03c7\u00b2, one lifetime',(v,p,m)=>v>1.3&&m['Reduced \u03c7\u00b2, two lifetimes']<1.3,'One lifetime does not fit and two do, which is exactly what chi-squared is for. The single-exponential value lies between the two and means nothing physical.'],
  ['Two-lifetime fit, short (ns)',(v,p,m)=>Math.abs(p.t2/p.t1)<1.5,'The two lifetimes are within half of each other, which is about the limit of what counting statistics can separate: below a factor of about two the fit becomes degenerate.'],
  ['Amplitude-averaged lifetime (ns)',(v,p,m)=>Math.abs(v-m['Intensity-averaged lifetime (ns)'])>0.2*v,'The two averages differ appreciably, and they answer different questions: the amplitude average is the one for quenching and energy transfer, the intensity average is what a steady-state measurement sees.'],
  ['Reduced \u03c7\u00b2, two lifetimes',(v,p)=>p.t1<2*p.s,'A lifetime comparable with the instrument response. Deconvolution can go a little below it, and not far: this is where upconversion or streak methods take over.']]});

A('phase-modulation',{page:'photo_emission',
 try:'put the modulation frequency near one over the lifetime and watch the sensitivity peak.',
 ok:'Phase and modulation lifetimes disagree, which is how this method detects a mixture.',
 start:'Phase and modulation give different lifetimes, which cannot happen for a single exponential. That inequality is the test, and it needs no fitting at all.',
 rules:[
  ['Decay',v=>typeof v==='string'&&v.indexOf('several')>=0,'Phase and modulation give different lifetimes, which cannot happen for a single exponential. That inequality is the test, and it needs no fitting at all.'],
  ['Lifetime from the phase (ns)',(v,p,m)=>Math.abs(v-m['Lifetime from the modulation (ns)'])<0.05*v,'The two agree, so a single exponential describes this decay. For one lifetime the phasor lies on the universal semicircle, which is the quickest way to see it.'],
  ['Phase shift (\u00b0)',v=>v<10||v>80,'The phase shift is near an end of its range, where the measurement is least sensitive. The frequency should be chosen so that the shift is in the middle, near one over the lifetime.'],
  ['Modulation ratio',v=>v<0.1,'Almost no modulation left, so the frequency is far above one over the lifetime: the emission can no longer follow the light.']]});

A('fluorescence-anisotropy',{page:'photo_emission',
 try:'raise the viscosity and watch the anisotropy climb towards its limit.',
 ok:'Rotation and emission on comparable timescales, which is where anisotropy is most informative.',
 start:'Rotation and emission on comparable timescales, which is where anisotropy is most informative.',
 rules:[
  ['Steady-state anisotropy',(v,p,m)=>v>0.9*m['Fundamental anisotropy r\u2080'],'The anisotropy is near its fundamental value, so the molecule hardly rotates before it emits. Nothing about the binding can be read here: the measurement has saturated.'],
  ['Steady-state anisotropy',v=>v<0.02,'The anisotropy has gone, which means rotation is far faster than emission. A small probe on a long lifetime gives exactly this and tells you nothing.'],
  ['Best sensitivity when \u03b8 equals \u03c4',(v,p,m)=>Math.abs(m['Rotational correlation time (ns)']/p.tau-1)<0.5,'Rotation and lifetime are matched, which is where a change in size moves the anisotropy most. Choosing the probe lifetime to suit the target is half the design of such an assay.'],
  ['Fundamental anisotropy r\u2080',v=>v<0.2,'A reduced fundamental anisotropy, because the absorption and emission dipoles are not parallel. The whole dynamic range of the measurement shrinks with it.']]});

A('solvent-relaxation',{page:'photo_emission',
 try:'slow the solvent to the lifetime and watch the spectrum move while it emits.',
 ok:'Relaxation mostly finished before emission, with a visible shift during the decay.',
 start:'The spectrum moves during the emission, so the decay is not a single exponential at any wavelength: the blue edge decays fast and the red edge rises. Fitting such data without that in mind produces lifetimes that are artefacts.',
 rules:[
  ['Spectrum',v=>typeof v==='string'&&v.indexOf('moves')>=0,'The spectrum moves during the emission, so the decay is not a single exponential at any wavelength: the blue edge decays fast and the red edge rises. Fitting such data without that in mind produces lifetimes that are artefacts.'],
  ['Relaxation finished before emission (%)',v=>v>99,'Relaxation is complete long before emission, so the spectrum is static and the Stokes shift is at its full value. This is the ordinary case in fluid solvents at room temperature.'],
  ['Relaxation finished before emission (%)',v=>v<20,'Hardly any relaxation before the molecule emits, which is a glass or a very viscous medium: the emission comes from an unrelaxed environment and is correspondingly blue.'],
  ['Total shift (cm\u207b\u00b9)',v=>v>5000,'A shift of more than half an electronvolt from solvent reorganization alone. That energy is lost on every cycle and it is the reason polar dyes are so Stokes-shifted.']]});

A('intersystem-crossing',{page:'photo_emission',
 try:'switch the coupling to an n-pi* pair and watch the triplet yield jump.',
 ok:'Weak pi-pi* coupling: a modest triplet yield of about a fifth.',
 start:'The gap matches the reorganization energy, which is the top of the Marcus curve: the crossing is as fast as this coupling allows.',
 rules:[
  ['Triplet yield',v=>v>0.8,'Nearly every excited molecule crosses to the triplet. El-Sayed\u2019s rule or a heavy atom will do this: the crossing has to change orbital type to borrow spin-orbit coupling, or else borrow it from a heavy nucleus.'],
  ['Triplet yield',v=>v<0.02,'Almost no triplet. The spin-orbit coupling is small and the crossing cannot compete with fluorescence, which is the comfortable case for a dye and the useless one for a sensitizer.'],
  ['Intersystem crossing rate (s\u207b\u00b9)',(v,p)=>Math.abs(p.dE-p.l)<0.05,'The gap matches the reorganization energy, which is the top of the Marcus curve: the crossing is as fast as this coupling allows.'],
  ['Reverse crossing at equilibrium (s\u207b\u00b9, three sublevels)',v=>v>1e4,'Reverse crossing is fast enough to matter, so the triplet feeds back into the singlet. That is the basis of delayed fluorescence, and it needs a small gap.']]});

A('phosphorescence',{page:'photo_emission',
 try:'warm from 77 K to room temperature and watch the thermal channel take over.',
 ok:'At 77 K in a glass: seconds of triplet lifetime and a useful phosphorescence yield.',
 start:'A triplet lifetime of seconds. The transition is spin-forbidden, so the radiative rate is tiny and anything else that can happen, will.',
 rules:[
  ['Lost to oxygen (%)',v=>v>50,'Oxygen is taking most of the triplets. A millisecond triplet in air-saturated solution is quenched at nearly every encounter, which is why phosphorescence needs degassing or a rigid matrix.'],
  ['Temperature where thermal decay equals the rest (K)',(v,p)=>p.T>v,'Above the temperature where the activated channel takes over, so the lifetime is falling steeply with heat. That is why these measurements are made at 77 K.'],
  ['Triplet lifetime (ms)',v=>v>1000,'A triplet lifetime of seconds. The transition is spin-forbidden, so the radiative rate is tiny and anything else that can happen, will.'],
  ['Phosphorescence yield',v=>v<0.001,'Essentially no phosphorescence. Colder, more rigid, and free of oxygen are the three things that help, in that order.']]});

A('tadf',{page:'photo_emission',
 try:'widen the singlet-triplet gap and watch the delayed component disappear.',
 ok:'A 60 meV gap: a prompt and a delayed component, and over ninety per cent in total.',
 start:'A high yield even with only a quarter of the excitations arriving as singlets, because the triplets are recycled. That is the point of this mechanism: it breaks the 25 per cent ceiling without a heavy metal.',
 rules:[
  ['Total yield, electrical excitation (25 % singlets)',v=>v>0.8,'A high yield even with only a quarter of the excitations arriving as singlets, because the triplets are recycled. That is the point of this mechanism: it breaks the 25 per cent ceiling without a heavy metal.'],
  ['Delayed yield',(v,p,m)=>v<0.1*m['Prompt yield'],'Almost no delayed component. The gap is too large for thermal repopulation, so the triplets are lost and an electrically driven device would waste three quarters of its excitations.'],
  ['Delayed lifetime (\u00b5s)',v=>v>100,'A delayed lifetime of hundreds of microseconds. Long-lived excited states are what cause efficiency roll-off in a device, because they annihilate each other at high current.'],
  ['Reverse crossing rate (10\u00b3 s\u207b\u00b9)',(v,p)=>p.dE<10,'A very small gap, which makes reverse crossing fast and also mixes the states: at that point the singlet and triplet are no longer meaningfully separate.']]});

A('purcell',{page:'photo_emission',
 try:'detune the cavity by a few line widths and watch the enhancement vanish.',
 ok:'On resonance in a small mode volume: forty times the radiative rate, and the yield rescued.',
 start:'The cavity has raised the yield by speeding the radiative channel past the non-radiative one. Nothing about the molecule has changed; the density of photon modes has. Nearly all the emission goes into the cavity mode, which is what makes this useful for single-photon sources: the photon comes out where you can collect it.',
 rules:[
  ['Quantum yield in the cavity',(v,p,m)=>v>2*m['Quantum yield outside'],'The cavity has raised the yield by speeding the radiative channel past the non-radiative one. Nothing about the molecule has changed; the density of photon modes has.'],
  ['Purcell factor on resonance',v=>v>100,'A hundredfold enhancement, which needs a high quality factor and a mode volume near a cubic wavelength. Those two pull against each other in every real cavity.'],
  ['Effective factor with detuning',(v,p,m)=>v<0.5*m['Purcell factor on resonance'],'Detuning has cost most of the enhancement. The effect follows a Lorentzian in frequency, so the emitter and the cavity have to be tuned to each other.'],
  ['Light sent into the cavity mode (%)',v=>v>90,'Nearly all the emission goes into the cavity mode, which is what makes this useful for single-photon sources: the photon comes out where you can collect it.']]});

A('inner-filter',{page:'photo_emission',
 try:'drop the excitation absorbance below a tenth and watch the loss go away.',
 ok:'A loss of nearly two thirds from the inner filter, which the standard correction undoes.',
 start:'More than half the signal lost to the inner filter. The front of the cuvette absorbs the excitation before it reaches the observed region, and the emission is reabsorbed on its way out. The standard correction recovers the signal to within a couple of per cent. It assumes a uniformly illuminated centre of the cell, which is why the geometry matters as much as the absorbance.',
 rules:[
  ['Loss (%)',v=>v>50,'More than half the signal lost to the inner filter. The front of the cuvette absorbs the excitation before it reaches the observed region, and the emission is reabsorbed on its way out.'],
  ['Remaining error (%)',(v,p,m)=>Math.abs(v)<2&&m['Loss (%)']>20,'The standard correction recovers the signal to within a couple of per cent. It assumes a uniformly illuminated centre of the cell, which is why the geometry matters as much as the absorbance.'],
  ['Absorbance with the brightest signal',(v,p)=>Math.abs(p.ex-v)>0.3,'The absorbance is away from the one that gives the most signal. There is an optimum: too little absorbs no light, too much absorbs it all at the front face.'],
  ['Remaining error (%)',v=>Math.abs(v)>10,'The correction is not working here, which happens at high absorbance or when the observed region is not central. Diluting is more reliable than correcting.']]});

/* Photochemistry Academy: energy and electron transfer */

A('stern-volmer',{page:'photo_transfer',
 try:'raise the binding constant and watch intensity and lifetime part company.',
 ok:'Both dynamic and static quenching: the intensity falls further than the lifetime.',
 start:'The intensity is quenched more than the lifetime, which means part of the quenching is static: some fluorophores are bound to a quencher and never emit at all. A bound pair is dark from the start, so it removes intensity without shortening any decay.',
 rules:[
  ['F\u2080/F',(v,p,m)=>v>1.2*m['\u03c4\u2080/\u03c4'],'The intensity is quenched more than the lifetime, which means part of the quenching is static: some fluorophores are bound to a quencher and never emit at all. A bound pair is dark from the start, so it removes intensity without shortening any decay.'],
  ['\u03c4\u2080/\u03c4',(v,p,m)=>Math.abs(v-m['F\u2080/F'])<0.05*v,'Intensity and lifetime are quenched equally, which is purely dynamic quenching: every fluorophore is identical and each is caught during its excited life.'],
  ['Molecules bound in the dark (%)',v=>v>50,'Most of the fluorophores are already bound to a quencher before any light arrives. The Stern-Volmer plot then curves upwards, and a single constant cannot describe it.'],
  ['Dynamic constant K_D (M\u207b\u00b9)',(v,p)=>p.kq>10,'A quenching constant above the diffusion limit in water, which usually means static quenching is being fitted as dynamic, or the quencher is bound rather than free.']]});

A('diffusion-quenching',{page:'photo_transfer',
 try:'raise the viscosity a hundredfold and watch the quenching slow with it.',
 ok:'Near the diffusion limit: most encounters react, and the early part of the decay is non-exponential.',
 start:'Almost every encounter reacts, so the rate is set by how fast the two can find each other rather than by the chemistry. This is the diffusion-controlled limit. The transient term matters: just after excitation, quenchers already sitting nearby react at once, so the early decay is faster than any single rate constant. That is why Stern-Volmer plots curve at high quencher concentration.',
 rules:[
  ['Reactions per contact',v=>v>0.8,'Almost every encounter reacts, so the rate is set by how fast the two can find each other rather than by the chemistry. This is the diffusion-controlled limit.'],
  ['Reactions per contact',v=>v<0.2,'Only a fifth of encounters react or fewer, so the chemistry is what limits the rate. Viscosity would then matter much less than it does at the diffusion limit.'],
  ['F\u2080/F with the early part',(v,p,m)=>v>1.3*m['F\u2080/F with a constant rate'],'The transient term matters: just after excitation, quenchers already sitting nearby react at once, so the early decay is faster than any single rate constant. That is why Stern-Volmer plots curve at high quencher concentration.'],
  ['Diffusion-limited rate (10\u2079 M\u207b\u00b9 s\u207b\u00b9)',(v,p,m)=>Math.abs(v-m['Simple limit 8RT/3\u03b7 (10\u2079 M\u207b\u00b9 s\u207b\u00b9)'])<0.1*v,'The full Smoluchowski rate and the simple 8RT/3\u03b7 limit agree, which they do whenever the two partners are of similar size: the radii cancel.']]});

A('protected-sites',{page:'photo_transfer',
 try:'make the buried fraction completely inaccessible and watch the plot become a straight line.',
 ok:'The modified plot recovers the accessible fraction to within a few per cent.',
 start:'The accessible fraction comes back from the intercept of the modified plot. That is the point of plotting it this way: a curved Stern-Volmer plot becomes a line whose intercept counts the exposed fluorophores.',
 rules:[
  ['Accessible fraction from the plot',(v,p,m)=>Math.abs(v-m['True accessible fraction'])<0.05,'The accessible fraction comes back from the intercept of the modified plot. That is the point of plotting it this way: a curved Stern-Volmer plot becomes a line whose intercept counts the exposed fluorophores.'],
  ['Accessible fraction from the plot',(v,p,m)=>Math.abs(v-m['True accessible fraction'])>0.15,'The fitted fraction is well off. With a buried population that is not quite inaccessible, or too little quencher, the extrapolation to infinite quencher is poorly determined.'],
  ['Remaining intensity at the highest concentration',v=>v>0.7,'Little quenching even at the highest concentration, so the extrapolation is long and the intercept uncertain. The quencher range has to span the interesting part of the curve.'],
  ['Quenching constant from the plot (M\u207b\u00b9)',(v,p)=>Math.abs(v-p.Ka)>0.2*p.Ka,'The recovered constant is some way from the true one for the accessible sites, which is what a non-zero buried constant does: the two populations are not cleanly separable.']]});

A('fret-distance',{page:'photo_transfer',
 try:'move the pair to twice the Forster radius and watch the efficiency vanish.',
 ok:'Close to the Forster radius: an efficiency near a half, where the ruler is most sensitive.',
 start:'The two lifetime averages differ, which is the signature of a distribution of distances. Which one to use depends on the question: the amplitude average is the one that relates to the efficiency.',
 rules:[
  ['Efficiency',v=>v>0.95,'The efficiency has saturated. Above about 0.9 the distance dependence is almost flat, so FRET can say the dyes are close and not how close.'],
  ['Efficiency',v=>v<0.05,'Almost no transfer. Beyond about one and a half Forster radii the sixth-power law has run out, and the measurement reports only that the pair is far apart.'],
  ['Efficiency',(v,p,m)=>Math.abs(v-m['Efficiency at the mean distance'])>0.03,'The mean efficiency is not the efficiency at the mean distance, because the sixth power weights the short distances heavily. A distance read from a mean efficiency is biased short.'],
  ['Donor lifetime, amplitude average (ns)',(v,p,m)=>Math.abs(v-m['Donor lifetime, intensity average (ns)'])>0.1*v,'The two lifetime averages differ, which is the signature of a distribution of distances. Which one to use depends on the question: the amplitude average is the one that relates to the efficiency.']]});

A('forster-radius',{page:'photo_transfer',
 try:'detune the acceptor absorption from the donor emission and watch the radius shrink.',
 ok:'Good spectral overlap: a Forster radius of six nanometres from the spectra alone.',
 start:'The orientation factor can move the radius by a third between its extremes, which is the largest single uncertainty in any FRET distance.',
 rules:[
  ['F\u00f6rster radius (nm)',v=>v>8,'A very large Forster radius. It goes as the sixth root of everything else, so eight nanometres needs a bright donor, a strongly absorbing acceptor and excellent overlap all at once.'],
  ['F\u00f6rster radius (nm)',v=>v<2,'A small radius, so this pair only reports on contact distances. Poor overlap or a dim donor will do it, and the sixth root means a tenfold change in overlap moves the radius by only about forty per cent.'],
  ['Radius for \u03ba\u00b2 = 4 (nm)',(v,p,m)=>v>1.3*m['Radius for \u03ba\u00b2 = 2/3 (nm)'],'The orientation factor can move the radius by a third between its extremes, which is the largest single uncertainty in any FRET distance.'],
  ['Overlap integral J (10\u00b9\u2075 M\u207b\u00b9 cm\u207b\u00b9 nm\u2074)',(v,p)=>p.la<p.ld,'The acceptor absorbs to the blue of the donor\u2019s emission, which is the wrong way round: transfer needs the acceptor to accept at energies the donor can give.']]});

A('orientation-factor',{page:'photo_transfer',
 try:'set both dyes along the line between them and watch kappa squared go to four.',
 ok:'An unfavourable arrangement: kappa squared well below the dynamic average of two thirds.',
 start:'Assuming the dynamic average gives a distance well away from the truth. Orientation is the hidden variable in every FRET measurement, and it enters as the sixth root, which is the only mercy. The random average comes out at two thirds, as it must. That value is right when both dyes rotate freely in much less than the donor lifetime, and only then.',
 rules:[
  ['Apparent distance if \u03ba\u00b2 = 2/3 is assumed (nm)',(v,p)=>Math.abs(v-p.r)>0.15*p.r,'Assuming the dynamic average gives a distance well away from the truth. Orientation is the hidden variable in every FRET measurement, and it enters as the sixth root, which is the only mercy.'],
  ['Mean \u03ba\u00b2 of random pairs',(v,p,m)=>Math.abs(v-m['Expected mean'])<0.05,'The random average comes out at two thirds, as it must. That value is right when both dyes rotate freely in much less than the donor lifetime, and only then.'],
  ['\u03ba\u00b2 of this arrangement',v=>v<0.1,'An almost forbidden geometry: the dipoles are nearly perpendicular, so transfer is slow however close they are. A single rigid pair can give any value from zero to four.'],
  ['Efficiency, frozen random pairs',(v,p,m)=>Math.abs(v-m['Efficiency, fast rotation (\u03ba\u00b2 = 2/3)'])>0.05,'Frozen random pairs do not behave like freely rotating ones even on average, because the sixth power does not commute with averaging.']]});

A('forster-decay',{page:'photo_transfer',
 try:'switch to two dimensions and watch the stretching exponent change.',
 ok:'Three dimensions: a decay stretched with exponent one half, which is Forster\u2019s own result.',
 start:'The exponent is one half, which is the Forster result for randomly placed acceptors in three dimensions: d/6 with d = 3. The shape of the decay reports the dimensionality of the arrangement. The real efficiency is appreciably higher than a single average distance would give, because the nearest acceptor dominates and some donors have one very close.',
 rules:[
  ['Stretching exponent',v=>typeof v==='string'&&v.indexOf('1/2')>=0,'The exponent is one half, which is the Forster result for randomly placed acceptors in three dimensions: d/6 with d = 3. The shape of the decay reports the dimensionality of the arrangement.'],
  ['Stretching exponent',v=>typeof v==='string'&&v.indexOf('1/2')<0,'A different exponent, because the acceptors are not spread in three dimensions. A membrane gives one third and a chain one sixth, so the decay shape alone distinguishes the geometries.'],
  ['Transfer efficiency',(v,p,m)=>v>1.2*m['Efficiency without the spread of neighbours'],'The real efficiency is appreciably higher than a single average distance would give, because the nearest acceptor dominates and some donors have one very close.'],
  ['Acceptors for half transfer',v=>v<1,'Less than one acceptor within a Forster radius is enough for half the excitations to transfer, which is why FRET-based sensors work at surprisingly low labelling densities.']]});

A('dexter',{page:'photo_transfer',
 try:'pull the pair apart by half a nanometre and watch the Dexter rate fall a thousandfold.',
 ok:'Triplet donor at one nanometre: Dexter exchange only, and already slow.',
 start:'No Forster transfer at all, because a triplet-to-triplet step is doubly spin-forbidden for the dipole mechanism. Triplet energy transfer goes by exchange, and exchange needs contact. The rate falls severalfold for every ångström. That exponential is why triplet transfer and electron transfer both demand van der Waals contact or a bridge.',
 rules:[
  ['F\u00f6rster rate (s\u207b\u00b9)',(v,p)=>v===0,'No Forster transfer at all, because a triplet-to-triplet step is doubly spin-forbidden for the dipole mechanism. Triplet energy transfer goes by exchange, and exchange needs contact.'],
  ['Fall of the Dexter rate per 0.1 nm (factor)',v=>v>5,'The rate falls severalfold for every ångström. That exponential is why triplet transfer and electron transfer both demand van der Waals contact or a bridge.'],
  ['Distance where Dexter transfer equals decay (nm)',(v,p)=>p.r>v,'Beyond the distance where exchange can compete with decay, so the donor will simply decay. For triplets that distance is rarely more than a nanometre.'],
  ['Total transfer efficiency',v=>v>0.9,'Nearly complete transfer, which exchange manages only at contact. Collision, not distance, is the variable to think about here.']]});

A('triplet-sensitization',{page:'photo_transfer',
 try:'make the acceptor triplet higher than the sensitizer\u2019s and watch transfer switch off.',
 ok:'Thirty kilojoules of driving force: transfer at the diffusion limit, and essentially quantitative.',
 start:'Essentially all the triplets are passed on, which is what a few millimolar of acceptor achieves when the step is exothermic and diffusion-limited. The rate has saturated at the diffusion limit. Beyond about ten kilojoules of driving force, extra exothermicity buys nothing: every encounter already works.',
 rules:[
  ['Driving force (kJ/mol)',v=>v<0,'The acceptor triplet lies above the sensitizer\u2019s, so transfer is uphill and slow. This is how triplet energies are bracketed: a series of sensitizers, and the point where sensitization stops.'],
  ['Transfer efficiency',v=>v>0.95,'Essentially all the triplets are passed on, which is what a few millimolar of acceptor achieves when the step is exothermic and diffusion-limited.'],
  ['Transfer rate constant (10\u2079 M\u207b\u00b9 s\u207b\u00b9)',(v,p,m)=>m['Driving force (kJ/mol)']>10&&Math.abs(v-p.kd)<0.05*p.kd,'The rate has saturated at the diffusion limit. Beyond about ten kilojoules of driving force, extra exothermicity buys nothing: every encounter already works.'],
  ['Transfer efficiency',v=>v<0.3,'Most of the sensitizer triplets decay before finding an acceptor. More acceptor, or a longer-lived sensitizer triplet, is what fixes that.']]});

A('singlet-oxygen',{page:'photo_transfer',
 try:'move to heavy water and watch the singlet-oxygen lifetime grow twentyfold.',
 ok:'A yield near 0.7 in water, where the lifetime is only a few microseconds.',
 start:'Singlet oxygen travels only a couple of hundred nanometres before relaxing. In a cell that is a subcellular radius, which is why photodynamic damage is localized to wherever the sensitizer sits.',
 rules:[
  ['Singlet oxygen lifetime (\u00b5s)',v=>v>50,'A lifetime of tens of microseconds, which is what deuterated or aprotic solvents give: O-H stretches are the main acceptor for that energy, so removing them lengthens the life enormously.'],
  ['Diffusion length in water, \u221a(6D\u03c4) (nm)',v=>v<200,'Singlet oxygen travels only a couple of hundred nanometres before relaxing. In a cell that is a subcellular radius, which is why photodynamic damage is localized to wherever the sensitizer sits.'],
  ['Singlet oxygen quantum yield',v=>v<0.2,'A poor singlet-oxygen yield. Either few triplets are formed, or oxygen is not catching them, or the quenching is physical rather than energy-transferring.'],
  ['Reacting or quenched by the target (%)',v=>v>50,'The target is intercepting most of the singlet oxygen, which is the working regime for photodynamic therapy and for any quantitative assay of it.']]});

A('tta-upconversion',{page:'photo_transfer',
 try:'raise the power past the threshold and watch the yield stop growing with the square.',
 ok:'Near the threshold: the yield is a few per cent, climbing towards its quadratic limit.',
 start:'Near the threshold: the yield is a few per cent, climbing towards its quadratic limit.',
 rules:[
  ['Regime',v=>typeof v==='string'&&v.indexOf('quadratic')>=0,'Below threshold the output goes as the square of the input, because two triplets are needed for one photon. Above it the dependence becomes linear, and that is where the device should run.'],
  ['Emitter triplets that annihilate (%)',v=>v<10,'Most triplets decay before meeting another. Upconversion needs the annihilation to outrun the triplet lifetime, which means either more light or a longer-lived triplet.'],
  ['Upconversion quantum yield (highest possible 0.5)',v=>v>0.2,'Approaching the ceiling of a half: two absorbed photons give at most one emitted. The spin statistics of annihilation usually take a further large bite out of that.'],
  ['Threshold power density (mW/cm\u00b2)',v=>v<100,'A threshold at or below one sun of excitation, which is the figure that matters for solar applications: below it the output is quadratic and vanishingly small.']]});

A('exciton-migration',{page:'photo_transfer',
 try:'slow the hopping and watch the diffusion length fall below the chain.',
 ok:'About half the excitons reach the trap, with a diffusion length of fifteen nanometres.',
 start:'About half the excitons reach the trap, with a diffusion length of fifteen nanometres.',
 rules:[
  ['Diffusion length \u221a(D\u03c4) (nm)',(v,p)=>v<p.N*p.a*0.3,'The diffusion length is much shorter than the chain, so most excitons decay before reaching the trap. In an organic solar cell this is why the donor domains have to be about ten nanometres wide.'],
  ['Excitons caught by the trap (%)',v=>v>90,'Nearly every exciton is trapped, which is the regime a light-harvesting antenna needs: the trap is within a diffusion length of everywhere.'],
  ['Number of hops in one lifetime',v=>v>1000,'Thousands of hops. The exciton visits many molecules, so it samples the energetic disorder and funnels downwards as it goes.'],
  ['Excitons caught by the trap (%)',v=>v<20,'Most excitons are lost. Either the hopping is too slow, the chain too long, or the trapping at the trap itself is the bottleneck.']]});

A('light-harvesting',{page:'photo_transfer',
 try:'flatten the energy steps and watch the excitation wander back uphill.',
 ok:'A downhill funnel: over ninety per cent reaches the reaction centre in under a nanosecond.',
 start:'Almost every excitation reaches the centre. That is what the energy funnel buys: each step is downhill by a few kT, so the walk is biased rather than random.',
 rules:[
  ['Energy that reaches the reaction centre (%)',v=>v>95,'Almost every excitation reaches the centre. That is what the energy funnel buys: each step is downhill by a few kT, so the walk is biased rather than random.'],
  ['Uphill rate (10\u2079 s\u207b\u00b9)',(v,p,m)=>v>0.3*p.k,'Uphill steps are a sizeable fraction of the downhill ones, so the excitation diffuses back and forth. A step of a few kT is what makes the funnel directional without wasting much energy.'],
  ['Energy lost as heat (%)',v=>v>25,'A quarter of the photon energy is spent on making the funnel steep. There is a trade here: steeper funnels trap more reliably and deliver less energy.'],
  ['Mean time until trapping or loss (ps)',v=>v>500,'Hundreds of picoseconds to trap, which is approaching the pigment lifetime: losses then compete with the funnel.']]});

A('excimer',{page:'photo_transfer',
 try:'dilute below the half-value concentration and watch the excimer band disappear.',
 ok:'Well above the half-value concentration: the excimer band dominates the monomer.',
 start:'The excimer band dominates. Pyrene’s long monomer lifetime is what makes it such a sensitive reporter: four hundred nanoseconds is a long time to wait for a partner.',
 rules:[
  ['Ratio excimer/monomer',v=>v>3,'The excimer band dominates. Pyrene\u2019s long monomer lifetime is what makes it such a sensitive reporter: four hundred nanoseconds is a long time to wait for a partner.'],
  ['Ratio excimer/monomer',v=>v<0.1,'Almost no excimer. Below the half-value concentration the monomer decays before a partner arrives, which is why the ratio is used as a concentration or proximity sensor.'],
  ['Half-value concentration (mM)',(v,p)=>v<0.1,'The half-value concentration is below a hundred micromolar, which is what a long monomer lifetime does: excimers form at concentrations where most molecules are far apart.'],
  ['Rise time of the excimer (ns)',(v,p,m)=>v>0.5*p.te,'The excimer rises almost as slowly as it decays, so its time profile is a difference of two similar exponentials. Fitting those separately is harder than it looks.']]});

/* Photochemistry Academy: electron transfer */

A('rehm-weller',{page:'photo_electron',
 try:'make the donor harder to oxidize and watch the quenching fall off a cliff.',
 ok:'Downhill by half an electronvolt: quenching at the diffusion limit.',
 start:'Most of the photon energy is still stored in the separated charges, which is what a good photosynthetic or photovoltaic step needs: little driving force spent, much energy kept.',
 rules:[
  ['Transfer',v=>typeof v==='string'&&v.indexOf('uphill')>=0,'Charge separation is uphill, so quenching will be slow and thermally gated. The Rehm-Weller plot flattens on the exothermic side and falls steeply on this one.'],
  ['Coulomb term (eV)',(v,p)=>Math.abs(v)>0.2,'The Coulomb attraction of the ion pair is a substantial part of the driving force, which happens in a nonpolar solvent. In water it is almost negligible; in benzene it decides the outcome.'],
  ['Energy stored in the ion pair (eV)',(v,p,m)=>v>0.8*p.E0,'Most of the photon energy is still stored in the separated charges, which is what a good photosynthetic or photovoltaic step needs: little driving force spent, much energy kept.'],
  ['With the Marcus barrier (10\u2079 M\u207b\u00b9 s\u207b\u00b9)',(v,p,m)=>v<0.5*m['Quenching constant (10\u2079 M\u207b\u00b9 s\u207b\u00b9)'],'The Marcus barrier slows this appreciably below the Rehm-Weller estimate. The difference between the two is the inverted region, which Rehm-Weller\u2019s empirical form deliberately leaves out.']]});

A('marcus-theory',{page:'photo_electron',
 try:'push the driving force past the reorganization energy and watch the rate fall.',
 ok:'In the normal region: more driving force would still make this faster.',
 start:'In the normal region: more driving force would still make this faster.',
 rules:[
  ['Region',v=>typeof v==='string'&&v.indexOf('inverted')>=0,'The inverted region: the reaction is so exothermic that it has slowed down again. It took thirty years to see experimentally, and it is why charge recombination can be slower than charge separation.'],
  ['Activation energy (eV)',v=>v<0.005,'Essentially barrierless, which happens when the driving force matches the reorganization energy. That is the top of the Marcus parabola, and every natural photosynthetic step sits near it.'],
  ['Rate (s\u207b\u00b9)',(v,p,m)=>v<0.01*m['Highest rate, at \u2212\u0394G = \u03bb (s\u207b\u00b9)'],'A hundredfold below what this coupling could manage, because the driving force is far from the reorganization energy on one side or the other.'],
  ['Time constant (ps)',(v,p)=>v<0.1&&p.V>200,'Sub-picosecond transfer, with a coupling so strong that the reaction is no longer in the non-adiabatic regime the formula assumes: the rate then saturates at the rate of nuclear motion.']]});

A('marcus-jortner',{page:'photo_electron',
 try:'turn the vibrational reorganization down to zero and watch the classical rate return.',
 ok:'In the inverted region, the quantum mode speeds the transfer several times over.',
 start:'The quantum vibration speeds the reaction several times over a classical treatment. In the inverted region the product can be made in a vibrationally excited state, which removes much of the barrier.',
 rules:[
  ['Speed-up',v=>v>3,'The quantum vibration speeds the reaction several times over a classical treatment. In the inverted region the product can be made in a vibrationally excited state, which removes much of the barrier.'],
  ['Speed-up',v=>v<1.2,'Hardly any quantum enhancement, which is the normal region: there the classical and quantum treatments agree, and the vibrations only shift the effective reorganization energy.'],
  ['Main vibrational channel',v=>v>5,'The reaction proceeds mainly through a highly excited vibrational level of the product, which is the signature of a deeply inverted process: the energy has to go somewhere, and a C=C or C=O stretch is the best acceptor available.'],
  ['Huang\u2013Rhys factor S',v=>v>3,'A large Huang-Rhys factor for the quantum mode, so the geometry changes a great deal along it. That is what makes the high vibrational channels accessible.']]});

A('distance-decay',{page:'photo_electron',
 try:'stretch the bridge past thirty ångström and watch hopping take over from tunnelling.',
 ok:'Fourteen ångström through protein: tunnelling, a hundredth of a microsecond.',
 start:'The rate falls by more than a factor of two per ångström. This is why biological electron transfer is built from cofactors spaced within about fourteen ångström of each other, and no further.',
 rules:[
  ['Main mechanism',v=>typeof v==='string'&&v.indexOf('hopping')>=0,'Hopping has taken over. Tunnelling falls exponentially with distance and hopping only linearly, so beyond some length the charge is better off visiting the bridge than tunnelling past it.'],
  ['Fall of tunnelling per 1 \u00c5 (factor)',v=>v>2.5,'The rate falls by more than a factor of two per ångström. This is why biological electron transfer is built from cofactors spaced within about fourteen ångström of each other, and no further.'],
  ['Change to hopping at (\u00c5)',v=>v<15,'Hopping takes over at a short distance, because the bridge is easy to occupy. A conjugated bridge or a low-lying bridge state does that, and it is how molecular wires are made.'],
  ['Tunnelling rate (s\u207b\u00b9)',(v,p)=>v<1e3,'Tunnelling has become too slow to matter on any photochemical timescale. At this distance the excited state will simply decay.']]});

A('intervalence',{page:'photo_electron',
 try:'raise the coupling and watch the system cross from class II to class III.',
 ok:'Class II: partly localized, with a broad intervalence band in the near infrared.',
 start:'The band maximum sits at the reorganization energy, which is the Hush result: the optical transition measures directly what the thermal reaction has to overcome.',
 rules:[
  ['Robin\u2013Day class',v=>typeof v==='string'&&v.indexOf('III')>=0,'Class III: the coupling is large enough that the charge is delocalized over both sites. There is no barrier left, and the band narrows and stops following the Hush relation.'],
  ['Robin\u2013Day class',v=>typeof v==='string'&&v.indexOf('I')>=0&&v.indexOf('II')<0,'Class I: the sites are effectively uncoupled, so there is no intervalence band at all. The two oxidation states behave as separate molecules.'],
  ['Band maximum (cm\u207b\u00b9)',(v,p)=>Math.abs(v-p.l*8065.5)<0.05*v,'The band maximum sits at the reorganization energy, which is the Hush result: the optical transition measures directly what the thermal reaction has to overcome.'],
  ['Thermal barrier (eV)',(v,p,m)=>v<0.05,'The thermal barrier has almost vanished, which is what strong coupling does. The optical and thermal processes stop being distinguishable at that point.']]});

A('low-temperature',{page:'photo_electron',
 try:'cool below the change-over temperature and watch the rate stop falling.',
 ok:'Below the classical regime: nuclear tunnelling keeps the rate ten times above Marcus.',
 start:'Nuclear tunnelling is keeping the rate far above the classical prediction. The nuclei do not have to climb the barrier; they can tunnel through it, and below the change-over temperature that is all they do.',
 rules:[
  ['Rate with nuclear tunnelling (s\u207b\u00b9)',(v,p,m)=>v>3*m['Classical Marcus rate (s\u207b\u00b9)'],'Nuclear tunnelling is keeping the rate far above the classical prediction. The nuclei do not have to climb the barrier; they can tunnel through it, and below the change-over temperature that is all they do.'],
  ['Rate with nuclear tunnelling (s\u207b\u00b9)',(v,p,m)=>Math.abs(v-m['Limit at 0 K (s\u207b\u00b9)'])<0.1*v,'The rate has reached its zero-temperature limit, so cooling further changes nothing. DeVault and Chance saw exactly this in Chromatium in 1966, and it is where this whole field began.'],
  ['Change-over temperature \u0127\u03c9/2k (K)',(v,p)=>p.T>2*v,'Well above the change-over temperature, so the classical treatment is adequate here and the rate follows Arrhenius.'],
  ['Classical barrier (eV)',v=>v<0.01,'An almost vanishing barrier, so there is little for tunnelling to help with: the quantum and classical rates agree at any temperature.']]});

A('reaction-centre',{page:'photo_electron',
 try:'slow the first step and watch the excited state decay before it separates.',
 ok:'Each step outruns its own recombination: a total yield above ninety-five per cent.',
 start:'Better than ninety-five per cent overall, which is what a reaction centre achieves. Every step is faster than its recombination by orders of magnitude, and each one moves the charge further apart. A final state living for a substantial fraction of a second, which is an eternity next to the picoseconds that made it. That separation of timescales is the whole trick of photosynthesis.',
 rules:[
  ['Total quantum yield',v=>v>0.95,'Better than ninety-five per cent overall, which is what a reaction centre achieves. Every step is faster than its recombination by orders of magnitude, and each one moves the charge further apart.'],
  ['Total quantum yield',v=>v<0.5,'Half the excitations or more are lost. One step in the chain has become slower than the loss that competes with it, and the cascade only works while every link holds.'],
  ['Energy kept in the last state (%)',v=>v<30,'Less than a third of the photon energy is left in the final charge-separated state. Each step pays for its speed with driving force, and this is the bill.'],
  ['Lifetime of the final state (s)',v=>v>0.1,'A final state living for a substantial fraction of a second, which is an eternity next to the picoseconds that made it. That separation of timescales is the whole trick of photosynthesis.']]});

A('photoredox',{page:'photo_electron',
 try:'ask for the harder redox step and watch the first step go uphill.',
 ok:'A downhill first step and efficient quenching: a closed catalytic cycle.',
 start:'A downhill first step and efficient quenching: a closed catalytic cycle.',
 rules:[
  ['First step',v=>typeof v==='string'&&v.indexOf('uphill')>=0,'The first electron-transfer step is uphill, so the catalyst cannot do this directly. A different catalyst, or a sacrificial partner to reach the other redox state, is what such a scheme needs.'],
  ['Quenching efficiency',v=>v<0.3,'Most excited catalysts decay before meeting a substrate. More substrate, or a longer-lived excited state, is the fix: this is why so many photocatalysts are triplet emitters with microsecond lifetimes.'],
  ['Quantum yield of product',v=>v>1,'A quantum yield above one, which means a chain: each photon triggers more than one turnover. It is good news for the synthesis and bad news for any mechanistic conclusion drawn from the yield.'],
  ['Time for full conversion (h, constant light)',v=>v>24,'More than a day under this light. Photoredox reactions are limited by photons as much as by chemistry, and the usual remedy is a thinner vessel, not a bigger lamp.']]});

A('forster-cycle',{page:'photo_electron',
 try:'move the two 0-0 bands apart and watch the excited-state pKa swing.',
 ok:'Six units more acidic in the excited state, which is a typical photoacid.',
 start:'Several units more acidic on excitation. Excitation moves charge away from the hydroxyl, which is why naphthols and pyranine are photoacids: the proton is no longer wanted. The ground state is protonated and the excited state is not, which is the whole of photoacidity: the pH of the solution has not changed, only what the molecule wants.',
 rules:[
  ['Change of pK\u2090',v=>v<-4,'Several units more acidic on excitation. Excitation moves charge away from the hydroxyl, which is why naphthols and pyranine are photoacids: the proton is no longer wanted.'],
  ['Change of pK\u2090',v=>v>2,'More basic in the excited state, which happens when excitation moves charge towards the basic site. Acridine and quinoline do this.'],
  ['Shift of the 0\u20130 band (cm\u207b\u00b9)',v=>Math.abs(v)<300,'A small shift between the acid and base bands, so the Forster cycle gives little change in pKa. The cycle is only as good as the 0-0 energies, which are the hardest part of a spectrum to locate.'],
  ['Excited state deprotonated at equilibrium (%)',(v,p,m)=>v>90&&m['Ground state deprotonated (%)']<10,'The ground state is protonated and the excited state is not, which is the whole of photoacidity: the pH of the solution has not changed, only what the molecule wants.']]});

A('proton-transfer',{page:'photo_electron',
 try:'switch to heavy water and watch the release slow threefold.',
 ok:'Nearly all the emission from the deprotonated form: release in a hundred picoseconds.',
 start:'Almost all the light comes from the deprotonated form, so release is complete well inside the lifetime. The acid band survives only as a weak shoulder.',
 rules:[
  ['Photons emitted by the base (%)',v=>v>90,'Almost all the light comes from the deprotonated form, so release is complete well inside the lifetime. The acid band survives only as a weak shoulder.'],
  ['Release time (ps)',v=>v>1000,'Release takes a nanosecond or more, comparable with the lifetime, so both bands will be seen. The ratio of the two is then a clock rather than an equilibrium.'],
  ['pH where both emit equally',(v,p)=>Math.abs(p.pH-v)<0.5,'Close to the pH where the two bands are equal, which is the most informative place to work: both species are observable and the kinetics are not yet one-sided.'],
  ['Excited-state pK\u2090 from the rates',(v,p,m)=>m['Photons emitted by the base (%)']<10,'Hardly any deprotonation in the excited lifetime, so the kinetic pKa cannot be measured here even if the thermodynamic one is favourable: the molecule emits before the proton leaves.']]});

A('dual-fluorescence',{page:'photo_electron',
 try:'move to a nonpolar solvent and watch the twisted band disappear.',
 ok:'A polar solvent stabilizes the twisted state: most of the light comes from it.',
 start:'Most of the emission is from the twisted charge-transfer state, far to the red. Its large dipole is stabilized by the polar solvent, which is why the dual emission of DMABN appears only in polar media.',
 rules:[
  ['Light from the twisted state (%)',v=>v>80,'Most of the emission is from the twisted charge-transfer state, far to the red. Its large dipole is stabilized by the polar solvent, which is why the dual emission of DMABN appears only in polar media.'],
  ['Light from the planar state (%)',v=>v>80,'Almost all the light from the planar state. Either the solvent is too nonpolar to stabilize the twisted form, or the barrier is too high to cross within the lifetime.'],
  ['Twisting time (ps)',(v,p)=>v>1000,'Twisting takes a nanosecond or more, comparable with the lifetime: the molecule emits before it can rearrange, so the red band is weak whatever the energetics.'],
  ['Energy of twisted minus planar state (eV)',v=>v>0.1,'The twisted state lies above the planar one, so it is thermally inaccessible: no amount of time will populate it.']]});

A('dye-sensitized',{page:'photo_electron',
 try:'thicken the film past the diffusion length and watch collection fall as absorption rises.',
 ok:'An external quantum efficiency above ninety per cent: every stage is near unity.',
 start:'Over ninety per cent of incident photons become collected electrons, which is what a well-made dye cell achieves at its absorption maximum.',
 rules:[
  ['Best thickness in the plot (\u00b5m)',(v,p)=>Math.abs(p.d-v)>0.3*v,'The film is away from its best thickness. Thicker absorbs more light and collects less of it, and the optimum sits where those two curves cross.'],
  ['Collection yield (%)',v=>v<80,'A fifth of the injected electrons or more are lost on their way out. The diffusion length is short next to the film, which is the central compromise of this device.'],
  ['Injection yield (%)',v=>v<90,'Injection is leaking: the excited dye decays before it can inject. Picoseconds against nanoseconds is the usual margin, and here it has narrowed.'],
  ['External quantum efficiency, IPCE (%)',v=>v>90,'Over ninety per cent of incident photons become collected electrons, which is what a well-made dye cell achieves at its absorption maximum.']]});

/* Photochemistry Academy: reactions */

A('actinometry',{page:'photo_reactions',
 try:'change the actinometer wavelength and watch its own quantum yield change with it.',
 ok:'A flux of 0.024 micromoles of photons a second: about eight milliwatts at this wavelength.',
 start:'A flux of 0.024 micromoles of photons a second: about eight milliwatts at this wavelength.',
 rules:[
  ['Quantum yield of your sample',v=>v>1,'A quantum yield above one, which means a chain reaction: each photon causes more than one molecule to react. Worth confirming before claiming it, since an error in the actinometry gives the same answer.'],
  ['Quantum yield of your sample',v=>v<0.001,'A quantum yield below a thousandth. Either the photochemistry is very inefficient or most of the absorbed light is going somewhere else, which is the usual case.'],
  ['Optical power (mW)',v=>v<0.1,'Under a tenth of a milliwatt. Ferrioxalate is sensitive enough for this, which is why it has outlived every attempt to replace it.'],
  ['Photon flux (\u00b5mol/s)',(v,p)=>p.f<0.5,'Only part of the light is absorbed by the actinometer, so the flux depends on that fraction being right. Actinometry is usually done with total absorption for exactly this reason.']]});

A('photolysis-kinetics',{page:'photo_reactions',
 try:'raise the product absorptivity above the reactant and watch the reaction stall.',
 ok:'An intermediate regime: absorbance of 1.6, with the kinetics neither first order nor zero order.',
 start:'An intermediate regime: absorbance of 1.6, with the kinetics neither first order nor zero order.',
 rules:[
  ['Regime',v=>typeof v==='string'&&v.indexOf('zero')>=0,'Zero order: all the light is absorbed, so the rate depends on the lamp rather than on the concentration. Doubling the sample doubles the time, which is the opposite of chemical kinetics.'],
  ['Regime',v=>typeof v==='string'&&v.indexOf('first')>=0,'First order in the optically thin limit, where each molecule sees the full light. That is the only regime in which a photochemical rate constant means what it usually means.'],
  ['Photons per molecule at half conversion',v=>v>5,'Several photons per molecule converted, so most of the light is being absorbed by something that does not react, usually the product. This is the inner filter of photochemistry.'],
  ['Absorbance at the start',(v,p)=>v>2,'An absorbance above two: the light is absorbed in the first fraction of a millimetre and the rest of the vessel is dark. Stirring is then part of the kinetics.']]});

A('photostationary-state',{page:'photo_reactions',
 try:'move to the best wavelength for B and watch the composition improve.',
 ok:'Ninety-five per cent B in the photostationary state, with little thermal leakage.',
 start:'Ninety-five per cent B in the photostationary state, with little thermal leakage.',
 rules:[
  ['B at the photostationary state (%)',(v,p,m)=>Math.abs(v-m['B without the thermal reaction (%)'])>2,'The thermal back reaction is eating into the photostationary state: the composition is a balance between two photoreactions and one thermal one. A T-type switch always leaks this way.'],
  ['Best wavelength for B (nm)',(v,p)=>Math.abs(p.nm-v)>20,'A long way from the best wavelength. The photostationary ratio depends on the two absorptivities times their quantum yields, so the choice of wavelength is the main handle on the composition.'],
  ['Highest B (%)',v=>v<70,'Even at the best wavelength this switch cannot be driven past seventy per cent, because the two isomers absorb too much alike. Overlapping spectra are the usual limit on photoswitch purity.'],
  ['Time constant (s)',v=>v>600,'Minutes to reach the photostationary state at this flux. That is a lamp problem rather than a molecular one, and it scales inversely with intensity.']]});

A('photoswitch-cycles',{page:'photo_reactions',
 try:'warm the sample and watch the thermal half-life fall through the dark period.',
 ok:'A T-type switch: a half-life of days, so each dark period holds its state.',
 start:'A T-type switch: a half-life of days, so each dark period holds its state.',
 rules:[
  ['Type',v=>typeof v==='string'&&v.indexOf('P type')>=0,'A P-type switch: it does not revert thermally and has to be switched back with light. Diarylethenes are the classic example, and they are what optical memories need.'],
  ['Thermal half-life (s)',(v,p)=>v<p.off,'The switch reverts faster than the dark period lasts, so it cannot hold its state between cycles. That is useful for a sensor and useless for a memory.'],
  ['Cycles until 20 % is lost',v=>v<100,'Fatigue after fewer than a hundred cycles. Side reactions of the excited state are what destroy a switch, and a hundred cycles is far short of what any application needs.'],
  ['Thermal half-life (days)',v=>v>365,'A thermal half-life of over a year, which is bistability in practice: the molecule will sit in whichever state the light left it.']]});

A('stilbene-isomerization',{page:'photo_reactions',
 try:'raise the viscosity a thousandfold and watch fluorescence replace isomerization.',
 ok:'In a fluid solvent: twisting wins, and fluorescence is weak.',
 start:'In a rigid glass the molecule cannot twist, so it emits instead. The same molecule is a poor fluorophore in solution and an excellent one in a glass, which is the whole principle of molecular rotors.',
 rules:[
  ['Fluorescence yield in a rigid glass',(v,p,m)=>v>0.9&&m['Fluorescence yield']<0.3,'In a rigid glass the molecule cannot twist, so it emits instead. The same molecule is a poor fluorophore in solution and an excellent one in a glass, which is the whole principle of molecular rotors.'],
  ['Twisting rate (s\u207b\u00b9)',(v,p)=>p.eta>1000&&v<1e9,'A viscous solvent has slowed the twisting, which is what friction does: the barrier crossing needs the solvent to move out of the way, so the rate depends on the medium as well as the molecule.'],
  ['Isomerization yield E \u2192 Z',(v,p)=>Math.abs(v-p.b*(1-0))>0.3,'The isomerization yield is well below the branching ratio of the twisted state, because not every excited molecule reaches the twist.'],
  ['Excited-state lifetime (ps)',v=>v>2000,'A lifetime of nanoseconds, so twisting has essentially stopped. At that point the photochemistry has turned into photophysics.']]});

A('surface-crossing',{page:'photo_reactions',
 try:'raise the coupling and watch the molecule stop jumping between surfaces.',
 ok:'Weak coupling: the molecule mostly keeps its electronic character through the crossing.',
 start:'Landau-Zener agrees with the wavepacket calculation, which it does for a single well-separated crossing. It fails at a conical intersection, where the geometry is the point.',
 rules:[
  ['Motion',v=>typeof v==='string'&&v.indexOf('jumps')<0,'The molecule follows the adiabatic surface through the crossing, which is the strong-coupling limit: an avoided crossing wide enough that the nuclei cannot outrun the electrons.'],
  ['Chance to change the electronic character',v=>v>0.5,'More than an even chance of hopping surfaces, which is the non-adiabatic regime. Fast nuclei and weak coupling both favour it, and that is where conical intersections do their work.'],
  ['Landau\u2013Zener chance to keep the electronic character',(v,p,m)=>Math.abs(v-m['Wavepacket result'])<0.02,'Landau-Zener agrees with the wavepacket calculation, which it does for a single well-separated crossing. It fails at a conical intersection, where the geometry is the point.'],
  ['Speed at the crossing (\u00c5/fs)',v=>v>0.1,'A fast passage through the crossing: the nuclei cross in a few femtoseconds, which is less time than the electrons need to rearrange.']]});

A('orbital-symmetry',{page:'photo_reactions',
 try:'switch from light to heat and watch the allowed motion reverse.',
 ok:'Allowed by orbital symmetry: the right motion for this electron count and these conditions.',
 start:'A 4q system: conrotatory under heat, disrotatory under light. The photochemical and thermal rules are always opposite, because excitation moves one electron to the next orbital and changes its symmetry.',
 rules:[
  ['Result',v=>typeof v==='string'&&v.indexOf('forbidden')>=0,'Forbidden by orbital symmetry. The reaction may still happen, by a stepwise route or through a conical intersection, but not in the concerted way the rules describe.'],
  ['Rule for this electron count',(v,p)=>typeof v==='string'&&v.indexOf('4q:')>=0,'A 4q system: conrotatory under heat, disrotatory under light. The photochemical and thermal rules are always opposite, because excitation moves one electron to the next orbital and changes its symmetry.'],
  ['Highest filled orbital of the open chain',v=>typeof v==='string'&&v.indexOf('A')>=0,'The highest occupied orbital is antisymmetric, so conrotatory closure conserves symmetry. Reading the rule from that orbital is the shortest route to it.'],
  ['Kept symmetry element',v=>typeof v==='string'&&v.indexOf('axis')>=0,'A twofold axis is preserved, which is the conrotatory mode. The mirror plane is the disrotatory one, and which is conserved decides everything.']]});

A('photocycloaddition',{page:'photo_reactions',
 try:'raise the physical quenching and watch the maximum yield fall below the triplet yield.',
 ok:'A double-reciprocal plot that recovers both the limiting yield and the lifetime.',
 start:'The intercept gives the limiting yield and the slope gives the lifetime, which is what the double-reciprocal plot is for: two constants from a concentration series. The alkene is catching nearly every triplet, so the yield has saturated. Adding more alkene will not help and may quench physically instead.',
 rules:[
  ['Highest quantum yield (from the plot)',(v,p,m)=>Math.abs(v-m['Highest quantum yield (true)'])<0.05*m['Highest quantum yield (true)'],'The intercept gives the limiting yield and the slope gives the lifetime, which is what the double-reciprocal plot is for: two constants from a concentration series.'],
  ['Intercept/slope = k \u03c4 (M\u207b\u00b9)',(v,p,m)=>Math.abs(v-m['True k \u03c4 (M\u207b\u00b9)'])>0.2*m['True k \u03c4 (M\u207b\u00b9)'],'The recovered product of rate and lifetime is well off, which noise and a short concentration range will both do: the plot extrapolates, and extrapolation amplifies scatter.'],
  ['Triplets caught by the alkene (%)',v=>v>90,'The alkene is catching nearly every triplet, so the yield has saturated. Adding more alkene will not help and may quench physically instead.'],
  ['Quantum yield at this concentration',(v,p,m)=>v<0.3*m['Highest quantum yield (true)'],'Far below the limiting yield: most triplets decay before meeting an alkene. More alkene, or a longer triplet lifetime, is what this needs.']]});

A('norrish-reactions',{page:'photo_reactions',
 try:'raise the alpha-cleavage rate and watch type I take over from type II.',
 ok:'Type II dominant: gamma-hydrogen transfer beats alpha-cleavage forty-five to one.',
 start:'Type II dominates. The gamma-hydrogen transfer needs only a six-membered transition state, while alpha-cleavage needs to break a bond, so the ketone with an available gamma hydrogen almost always takes that route.',
 rules:[
  ['Ratio type II/type I',v=>v>10,'Type II dominates. The gamma-hydrogen transfer needs only a six-membered transition state, while alpha-cleavage needs to break a bond, so the ketone with an available gamma hydrogen almost always takes that route.'],
  ['Ratio type II/type I',v=>v<0.1,'Type I dominates, which happens when there is no accessible gamma hydrogen or when the alpha bond is weak: benzylic and alpha-substituted ketones cleave readily.'],
  ['Stern\u2013Volmer constant k_q \u03c4 (M\u207b\u00b9)',v=>v<1,'A very small Stern-Volmer constant, so the reactive state is too short-lived to quench. That is the classic evidence for a singlet rather than a triplet pathway.'],
  ['Cyclobutanol yield (Yang)',v=>v>0.2,'A substantial Yang cyclization. The 1,4-biradical can close as well as fragment, and the ratio depends on its conformation rather than on the light.']]});

A('cage-effect',{page:'photo_reactions',
 try:'raise the viscosity and watch the cage close.',
 ok:'About half the pairs recombine in the cage, which is typical in a fluid solvent.',
 start:'About half the pairs recombine in the cage, which is typical in a fluid solvent.',
 rules:[
  ['Pairs that recombine in the cage (%)',v=>v>80,'Most pairs recombine before they can separate. The solvent cage holds them together for tens of picoseconds, and in a viscous medium that is long enough for almost all of them.'],
  ['Quantum yield of free radicals',v=>v>0.8,'Nearly every pair escapes, which needs a fluid solvent and a reasonably slow recombination at contact. The cage effect is why photolysis quantum yields rarely reach one.'],
  ['Time for half of the recombination (ps)',v=>v>500,'Hundreds of picoseconds in the cage. This is the window in which spin dynamics can act, which is exactly where the radical-pair mechanism lives.'],
  ['Diffusion rate constant (10\u2079 M\u207b\u00b9 s\u207b\u00b9)',(v,p)=>p.eta>100,'A viscous solvent, so diffusion is slow and the cage is tight. Varying the viscosity is the oldest test for whether a reaction happens in the cage.']]});

A('radical-chain',{page:'photo_reactions',
 try:'switch to bromine and watch the chain length fall by orders of magnitude.',
 ok:'A chain reaction: tens of thousands of molecules per photon.',
 start:'A genuine chain: each absorbed photon produces thousands of product molecules. Quantum yields far above one are the signature, and the classic case is hydrogen with chlorine. Ten thousand links per atom. The chain ends only when two atoms meet, which at these concentrations is rare.',
 rules:[
  ['Chain',v=>typeof v==='string'&&v.indexOf('chain')>=0&&v.indexOf('no')<0,'A genuine chain: each absorbed photon produces thousands of product molecules. Quantum yields far above one are the signature, and the classic case is hydrogen with chlorine.'],
  ['Quantum yield of HX (chain only)',v=>v<10,'Barely a chain at all. With bromine the first propagation step is endothermic, so the atom is more likely to be lost than to continue, and the quantum yield collapses.'],
  ['Links per halogen atom',v=>v>1e4,'Ten thousand links per atom. The chain ends only when two atoms meet, which at these concentrations is rare.'],
  ['Halogen atoms (pM)',(v,p)=>p.O>0,'Wall and oxygen losses are shortening the chain. A chain reaction is exquisitely sensitive to traces of inhibitor, which is why these experiments are so hard to reproduce.']]});

A('photopolymerization',{page:'photo_reactions',
 try:'raise the dissolved oxygen and watch the induction period grow.',
 ok:'A short oxygen induction period, then a quarter conversion in ten seconds.',
 start:'A short oxygen induction period, then a quarter conversion in ten seconds.',
 rules:[
  ['Induction time by oxygen (s)',v=>v>10,'Oxygen is holding the polymerization back for ten seconds or more: it scavenges the initiating radicals until it is consumed. This is why coatings are cured under nitrogen and why the surface stays tacky in air.'],
  ['Light depth, 1/e (mm)',(v,p)=>v<p.z,'The depth being examined is deeper than the light reaches, so this part of the resin is cured by whatever diffuses into it. Printing depth is set by this number.'],
  ['Kinetic chain length',v=>v<50,'A short kinetic chain, so the network is built from many short pieces. Too much initiator does this, and the material suffers for it.'],
  ['Conversion after this exposure (%)',v=>v>90,'Nearly complete conversion. In practice the last few per cent are inaccessible: the network vitrifies and the remaining double bonds are trapped.']]});

A('ozone-layer',{page:'photo_reactions',
 try:'raise the catalytic loss and watch the column thin.',
 ok:'A column near 370 Dobson units, with the maximum around twenty-three kilometres.',
 start:'UV-C is absorbed essentially completely, which is the point: at 280 nm the column is opaque by many orders of magnitude, and that is what makes land life possible. Months to rebuild the layer. Ozone is made slowly and destroyed quickly, which is why a catalytic cycle running at trace concentrations can matter so much.',
 rules:[
  ['Ozone column above 8 km (Dobson units)',v=>v<220,'Below 220 Dobson units, which is the definition of an ozone hole. The Chapman mechanism alone cannot produce that; catalytic cycles are what remove the difference.'],
  ['UV at 280 nm that passes the ozone (%)',v=>v<1e-10,'UV-C is absorbed essentially completely, which is the point: at 280 nm the column is opaque by many orders of magnitude, and that is what makes land life possible.'],
  ['Time to rebuild ozone at the maximum (days)',v=>v>60,'Months to rebuild the layer. Ozone is made slowly and destroyed quickly, which is why a catalytic cycle running at trace concentrations can matter so much.'],
  ['Altitude of the maximum (km)',v=>v<18||v>30,'The maximum has moved well away from its usual twenty-odd kilometres. It sits where the product of oxygen density and penetrating light peaks, so both the sun angle and the scale height move it.']]});

A('photochemical-smog',{page:'photo_reactions',
 try:'raise the peroxy radicals and watch the ozone peak climb and shift later.',
 ok:'A peak of 156 ppb in the late afternoon, hours after the photolysis maximum.',
 start:'Above a hundred parts per billion, which is well past any air-quality standard. Note that the ozone peak comes hours after the traffic peak: the chemistry needs sunlight and time. The Leighton relationship holds, so NO, NO2 and ozone are in photostationary balance. Ozone cannot exceed that balance without something else oxidizing NO to NO2.',
 rules:[
  ['Highest ozone (ppb)',v=>v>100,'Above a hundred parts per billion, which is well past any air-quality standard. Note that the ozone peak comes hours after the traffic peak: the chemistry needs sunlight and time.'],
  ['Leighton ratio at noon',v=>Math.abs(v-1)<0.1,'The Leighton relationship holds, so NO, NO2 and ozone are in photostationary balance. Ozone cannot exceed that balance without something else oxidizing NO to NO2.'],
  ['Leighton ratio at noon',v=>Math.abs(v-1)>0.3,'The Leighton relationship is broken, which is the fingerprint of peroxy radicals: they convert NO to NO2 without consuming ozone, and that is how smog accumulates.'],
  ['At local time (h)',v=>v>15,'The peak arrives in the late afternoon, downwind of where the emissions were. Smog is a regional problem for exactly this reason.']]});

A('photocatalysis',{page:'photo_reactions',
 try:'move the light below the band gap and watch the reaction stop.',
 ok:'Light above the gap and half the surface covered: a few minutes of half-life.',
 start:'Light above the gap and half the surface covered: a few minutes of half-life.',
 rules:[
  ['Light above the band gap',v=>typeof v==='string'&&v.indexOf('no')>=0,'The photons are below the band gap, so no carriers are made and nothing happens. Titania\u2019s 3.2 eV gap is why it needs ultraviolet, and why doping it for visible light is such an industry.'],
  ['Surface coverage at the start (%)',v=>v>90,'The surface is saturated, so the rate no longer depends on concentration: zero order. Langmuir-Hinshelwood kinetics look first order only at low coverage.'],
  ['Light used, compared with weak light (%)',v=>v<50,'More than half the light is wasted, because recombination wins at high intensity. Above the change-over the rate goes as the square root of the light, not linearly.'],
  ['Apparent first-order constant (1/min)',(v,p)=>p.c*p.Ka/1000>1,'The apparent first-order constant is not really first order at this concentration: the surface is more than half covered, so the kinetics are already bending towards zero order.']]});

A('photocaging',{page:'photo_reactions',
 try:'slow the dark release step and watch it become the bottleneck.',
 ok:'Light-limited: a fourteen per cent release from a fifty millisecond pulse.',
 start:'Light-limited: a fourteen per cent release from a fifty millisecond pulse.',
 rules:[
  ['Slow step',v=>typeof v==='string'&&v.indexOf('dark')>=0,'The dark step is now the bottleneck, so a shorter pulse will not give a faster jump. For a caged compound the useful figure is not the photolysis rate but the rate of the slowest step after it.'],
  ['Uncaging action cross-section \u03b5\u03a6 (M\u207b\u00b9 cm\u207b\u00b9)',v=>v<50,'A small action cross-section. Absorptivity times quantum yield is the only figure that matters for a cage, and either factor can spoil it.'],
  ['Converted by the pulse (%)',v=>v<1,'Less than a per cent released. For a concentration-jump experiment that is usually too little to see, and more light or a better cage is needed rather than a longer pulse.'],
  ['Dose for 90 % (mJ/cm\u00b2)',v=>v>5000,'A large dose for near-complete uncaging. In a cell that much light does its own damage, which is the practical limit on these experiments.']]});

A('action-spectrum',{page:'photo_reactions',
 try:'add a screening pigment and watch the action spectrum shift away from the absorption.',
 ok:'The action spectrum peaks exactly where the pigment absorbs, which identifies it.',
 start:'The action spectrum matches the absorption spectrum, which is the evidence that identifies a photoreceptor. Engelmann did it with a prism and a bacterium in 1882.',
 rules:[
  ['Shift by the screen (nm)',v=>Math.abs(v)>10,'The screening pigment has moved the action maximum away from the absorption maximum of the active pigment. An action spectrum identifies a photoreceptor only when nothing else absorbs the same light, which is why the classic demonstrations were done on nearly colourless systems.'],
  ['Shift by the screen (nm)',v=>Math.abs(v)<2,'The action spectrum matches the absorption spectrum, which is the evidence that identifies a photoreceptor. Engelmann did it with a prism and a bacterium in 1882.'],
  ['Effect at the maximum with this dose (%)',v=>v<5,'Very little effect at this dose, so the spectrum will be noisy. An action spectrum should be measured at equal effect, not at equal dose, for exactly this reason.'],
  ['Effect at the maximum with this dose (%)',v=>v>80,'The effect has saturated at the maximum, which flattens the action spectrum and makes it look broader than the absorption. Equal-effect dosing avoids that.']]});

/* Photochemistry Academy: materials and biology */

A('quantum-dot',{page:'photo_materials',
 try:'grow the dot past the exciton Bohr radius and watch the confinement disappear.',
 ok:'Strong confinement: a 2.5 nm dot emitting in the yellow-green.',
 start:'Confinement dominates the Coulomb attraction several times over, which is what strong confinement means: the electron and hole are squeezed together by the box, not by each other.',
 rules:[
  ['Regime',v=>typeof v==='string'&&v.indexOf('weak')>=0,'Weak confinement: the dot is larger than the exciton Bohr radius, so the colour has nearly reached the bulk gap. Size no longer tunes it.'],
  ['Emission line width (nm)',(v,p)=>p.s>15,'A broad line, almost all of it from the spread of sizes rather than from any single dot. A single dot at low temperature emits a line a few nanometres wide.'],
  ['Confinement energy (eV)',(v,p,m)=>v>3*Math.abs(m['Coulomb attraction (eV)']),'Confinement dominates the Coulomb attraction several times over, which is what strong confinement means: the electron and hole are squeezed together by the box, not by each other.'],
  ['Wavelength (nm)',v=>v>1000,'Emission in the infrared, which needs a narrow-gap material such as lead sulfide. These are the dots for telecoms and night vision rather than displays.']]});

A('tauc-plot',{page:'photo_materials',
 try:'switch to an indirect transition and watch the exponent on the axis change.',
 ok:'The Tauc line returns the gap to within a millielectronvolt.',
 start:'The extrapolation returns the gap accurately. That is the whole method: plot the right power of absorption against energy and the linear part extrapolates to the gap.',
 rules:[
  ['Band gap from the line (eV)',(v,p,m)=>Math.abs(v-m['True band gap (eV)'])<0.02,'The extrapolation returns the gap accurately. That is the whole method: plot the right power of absorption against energy and the linear part extrapolates to the gap.'],
  ['Exponent on the axis',(v,p)=>typeof p.ty==='string'&&p.ty.indexOf('Indirect')>=0,'An indirect gap needs the square root rather than the square, because a phonon has to supply the momentum. Using the wrong exponent gives a plausible straight line and the wrong gap.'],
  ['Band gap from the line (eV)',(v,p,m)=>Math.abs(v-m['True band gap (eV)'])>0.05,'The fitted gap is off by tens of millielectronvolts. A large Urbach tail or a noisy baseline both do this, and the choice of fitting range quietly becomes the answer.'],
  ['Highest absorbance',v=>v>2.5,'The film is nearly opaque above the gap, so the measured absorbance saturates and the Tauc plot is fitted on the part that is still linear. Thinner films give cleaner edges.']]});

A('carrier-recombination',{page:'photo_materials',
 try:'raise the carrier density and watch Auger recombination take over.',
 ok:'Near the best density: trap and Auger losses each take a few per cent.',
 start:'Near the best density: trap and Auger losses each take a few per cent.',
 rules:[
  ['Auger loss (%)',v=>v>30,'Auger recombination is taking a third of the carriers or more. It goes as the cube of the density, which is why LEDs droop at high current and why lasers have a threshold they cannot exceed cheaply.'],
  ['Trap loss (%)',v=>v>30,'Traps dominate, which is the low-density regime and the signature of poor material. Nothing about the operating point fixes it; the defects have to go.'],
  ['Density with the best yield (10\u00b9\u2076 cm\u207b\u00b3, no doping)',(v,p)=>Math.abs(p.n0-v)>0.5*v,'A long way from the density that maximizes the yield, which sits where trap and Auger losses are equal. That optimum is the whole design problem of an LED.'],
  ['Internal quantum yield',v=>v>0.9,'Better than ninety per cent internal yield, which is what good material at the right density gives. Getting the light out is then the harder half of the problem.']]});

A('detailed-balance',{page:'photo_materials',
 try:'move the gap to 1.25 eV and watch the limit reach its maximum.',
 ok:'Just over thirty per cent: close to the Shockley-Queisser optimum.',
 start:'Just over thirty per cent: close to the Shockley-Queisser optimum.',
 rules:[
  ['Best gap in the plot (eV)',(v,p)=>Math.abs(p.Eg-v)>0.3,'The gap is well away from the optimum. Too small and the voltage is low, too large and most of the spectrum is not absorbed: the two losses cross around 1.3 eV.'],
  ['Efficiency limit (%)',v=>v>40,'Above forty per cent, which single-junction sunlight cannot reach: this needs concentration, which raises the voltage by reducing the entropy of the incoming light.'],
  ['Not absorbed (%)',v=>v>50,'More than half the solar spectrum passes straight through. That is the cost of a wide gap, and it is why tandem cells exist.'],
  ['Lost as heat above the gap (%)',v=>v>35,'Over a third of the energy is thermalized as hot carriers relax to the band edges. This loss and the transmission loss are what the Shockley-Queisser limit is made of.']]});

A('solar-cell-curve',{page:'photo_materials',
 try:'raise the series resistance and watch the fill factor collapse.',
 ok:'A fill factor above eighty per cent: a cell with sound resistances.',
 start:'A fill factor above eighty per cent: a cell with sound resistances.',
 rules:[
  ['Fill factor (%)',v=>v<65,'A poor fill factor. Series resistance flattens the curve near open circuit and a low shunt resistance tilts it near short circuit: the shape of the knee says which.'],
  ['Short-circuit current (mA/cm\u00b2)',(v,p)=>v<0.9*p.Jl,'The short-circuit current is well below the light current, which means the shunt resistance is leaking. A good cell loses almost nothing here.'],
  ['Open-circuit voltage (V)',(v,p)=>p.n>2,'A high ideality factor, which points to recombination in the depletion region rather than in the bulk. It costs voltage and fill factor together.'],
  ['Efficiency (%)',(v,p)=>p.S>10,'Under concentrated light the voltage rises logarithmically and the series resistance loss rises as the square of the current. That is why concentrator cells need gridlines a cell under one sun does not.']]});

A('water-splitting',{page:'photo_materials',
 try:'put two absorbers in series and watch the photovoltage clear the overpotentials.',
 ok:'Three per cent solar-to-hydrogen, limited by the overpotentials rather than the light.',
 start:'The cell is running at a small fraction of the current its gap could deliver, because the voltage runs out first. Overpotentials, not photons, are the limit here.',
 rules:[
  ['Solar-to-hydrogen efficiency (%)',v=>v>10,'Above ten per cent, the usual benchmark for a practical device. It needs a well-matched gap, good catalysts and low resistance all at once.'],
  ['Operating current (mA/cm\u00b2)',(v,p,m)=>v<0.3*m['Highest current of this gap (mA/cm\u00b2)'],'The cell is running at a small fraction of the current its gap could deliver, because the voltage runs out first. Overpotentials, not photons, are the limit here.'],
  ['Photovoltage at open circuit (V)',(v,p,m)=>v<m['Voltage needed at this current (V)'],'The photovoltage cannot meet the voltage the reaction needs, so the device will not run at all: 1.23 volts thermodynamically, and half a volt more in practice.'],
  ['Hydrogen (mL per hour and cm\u00b2)',v=>v<0.1,'A trickle of hydrogen. Worth putting next to the area needed for any real quantity: this is the arithmetic that makes solar fuels hard.']]});

A('organic-led',{page:'photo_materials',
 try:'switch from a fluorescent emitter to a phosphorescent one and watch the ceiling quadruple.',
 ok:'A fluorescent emitter: a quarter of the excitons can emit, and five per cent leaves the device.',
 start:'Only a quarter of the excitons can emit, because electrical excitation makes singlets and triplets in a one-to-three ratio and a fluorescent dye can use only the singlets. Most of the light is trapped inside the device. Without outcoupling structures only about a fifth escapes, which is the single largest loss in an OLED.',
 rules:[
  ['Exciton share that can emit (%)',v=>v>90,'Nearly all excitons can emit, which is what phosphorescence or delayed fluorescence buys: the three triplets for every singlet are harvested rather than wasted.'],
  ['Exciton share that can emit (%)',v=>v<30,'Only a quarter of the excitons can emit, because electrical excitation makes singlets and triplets in a one-to-three ratio and a fluorescent dye can use only the singlets.'],
  ['External quantum efficiency (%)',(v,p,m)=>v<0.3*m['Internal quantum efficiency (%)'],'Most of the light is trapped inside the device. Without outcoupling structures only about a fifth escapes, which is the single largest loss in an OLED.'],
  ['Current for half efficiency (mA/cm\u00b2)',(v,p)=>typeof v==='number'&&v<10,'Efficiency halves at a modest current, which is triplet-triplet annihilation: long-lived triplets at high density destroy each other, and that is the roll-off every phosphorescent device fights.']]});

A('singlet-fission',{page:'photo_materials',
 try:'raise the triplet energy above half the singlet and watch fission turn uphill.',
 ok:'Downhill fission: nearly two triplets per photon, and almost no fluorescence left.',
 start:'Nearly two triplets for every photon, which is the point of fission: one photon above twice the triplet energy can make two excitations and beat the single-junction limit. Fluorescence has essentially gone, which is the easiest experimental signature of fast fission: the singlet is consumed in under a picosecond.',
 rules:[
  ['Type',v=>typeof v==='string'&&v.indexOf('uphill')>=0,'Fission is uphill, so it has to borrow thermal energy and becomes slow and temperature-dependent. Tetracene is the famous uphill case and pentacene the downhill one.'],
  ['Triplet yield (%)',v=>v>180,'Nearly two triplets for every photon, which is the point of fission: one photon above twice the triplet energy can make two excitations and beat the single-junction limit.'],
  ['Triplet yield (%)',v=>v<100,'Fewer than one triplet per photon, so the pair is being lost before it separates. Fission itself may be fast and still deliver nothing.'],
  ['Fluorescence share left (%)',v=>v<1,'Fluorescence has essentially gone, which is the easiest experimental signature of fast fission: the singlet is consumed in under a picosecond.']]});

A('exciton-splitting',{page:'photo_materials',
 try:'make the domains much larger than the diffusion length and watch the excitons die first.',
 ok:'Domains matched to the diffusion length: most excitons reach an interface.',
 start:'Domains matched to the diffusion length: most excitons reach an interface.',
 rules:[
  ['Best domain size (nm)',(v,p)=>Math.abs(p.d-v)>0.5*v,'The domains are far from their best size. Larger domains transport charge better and let excitons decay before reaching an interface, which is the central tension of a bulk heterojunction.'],
  ['Excitons that reach an interface (%)',v=>v<50,'Half the excitons or more decay before finding an interface. Organic excitons travel about ten nanometres, which is why these blends have to be mixed on that scale.'],
  ['Charges that escape their partner (%)',v=>v<40,'Most charge-transfer states recombine rather than separating. Coulomb attraction in a low-permittivity organic is several kT at the interface, which is why this step is not free.'],
  ['External quantum efficiency (%)',v=>v>70,'Over seventy per cent of incident photons collected, which for an organic cell means every stage is working: absorption, diffusion, splitting and extraction.']]});

A('nanoparticle-plasmon',{page:'photo_materials',
 try:'bring the dye to within a nanometre and watch the enhancement turn into quenching.',
 ok:'Near the best distance: a fiftyfold gain in brightness for a dim dye.',
 start:'The metal has raised the dye’s own quantum yield several times over, by speeding its radiative rate. A dim dye gains most; a bright one has nothing to gain. The particle absorbs and scatters light from an area ten times its own cross-section, which is what a plasmon resonance does and why these particles are visible one at a time.',
 rules:[
  ['Total brightness change (factor)',v=>v<1,'The metal is quenching rather than enhancing. Too close, and energy transfer to the metal beats everything else: the enhancement curve has a maximum at a few nanometres and falls away on both sides.'],
  ['Best distance (nm)',(v,p)=>Math.abs(p.d-v)>3,'Some way from the best distance. The spacer thickness is the hardest part of these experiments to control and the one that decides the answer.'],
  ['Quantum yield of the dye near the metal',(v,p)=>v>3*p.q,'The metal has raised the dye\u2019s own quantum yield several times over, by speeding its radiative rate. A dim dye gains most; a bright one has nothing to gain.'],
  ['Compared with the area of the particle',v=>v>10,'The particle absorbs and scatters light from an area ten times its own cross-section, which is what a plasmon resonance does and why these particles are visible one at a time.']]});

A('lanthanide-antenna',{page:'photo_materials',
 try:'move to heavy water and watch the lifetime lengthen with the water count.',
 ok:'Efficient sensitization, with the yield limited by water on the ion.',
 start:'The Horrocks method returns the number of coordinated waters from two lifetimes. O-H oscillators quench the ion and O-D ones barely do, so the difference counts them.',
 rules:[
  ['Water molecules from the lifetimes in H\u2082O and D\u2082O',(v,p)=>Math.abs(v-p.q)<0.3,'The Horrocks method returns the number of coordinated waters from two lifetimes. O-H oscillators quench the ion and O-D ones barely do, so the difference counts them.'],
  ['Back transfer',v=>typeof v==='string'&&v.indexOf('small')<0,'Back transfer from the ion to the antenna triplet is significant, which happens when the gap is under about 1500 wavenumbers. It costs yield and makes the emission temperature-dependent.'],
  ['Total quantum yield',v=>v<0.05,'A low overall yield. Lanthanide transitions are forbidden, so the radiative rate is tiny and anything else that can relax the ion will.'],
  ['Lifetime (ms)',v=>v>1,'A millisecond lifetime, which is what makes these ions so useful: time-gated detection discards all the fluorescence and autofluorescence in the first microsecond.']]});

A('photosynthesis-curve',{page:'photo_materials',
 try:'raise the light to full sun and watch the curve saturate well short of it.',
 ok:'Half-saturated: a net rate of fifteen micromoles of carbon dioxide per square metre.',
 start:'More than twenty photons per carbon dioxide, against a theoretical eight to twelve. Above the saturation light most photons are simply wasted.',
 rules:[
  ['Photons used per CO\u2082',v=>v>20,'More than twenty photons per carbon dioxide, against a theoretical eight to twelve. Above the saturation light most photons are simply wasted.'],
  ['Energy efficiency of this light (%)',v=>v<2,'Under two per cent of the light energy is stored. The theoretical ceiling is around five, and field crops over a season manage about one.'],
  ['Net rate at this light (\u00b5mol m\u207b\u00b2 s\u207b\u00b9)',v=>v<0,'Respiration exceeds photosynthesis, so the leaf is losing carbon. Below the compensation point a leaf costs the plant more than it earns.'],
  ['Whole canopy (\u00b5mol per m\u00b2 ground and second)',(v,p)=>p.L>3,'A deep canopy: the lower leaves sit in light far below saturation, which is why a canopy as a whole is more efficient per photon than any single leaf.']]});

A('chlorophyll-fluorescence',{page:'photo_materials',
 try:'close some centres by damage and watch Fv/Fm fall below 0.8.',
 ok:'A healthy leaf: Fv/Fm at 0.8, with heat protection engaged in the light.',
 start:'A healthy leaf: Fv/Fm at 0.8, with heat protection engaged in the light.',
 rules:[
  ['Condition',v=>typeof v==='string'&&v.indexOf('healthy')<0,'Fv/Fm has dropped below about 0.8, which is the standard diagnostic for photoinhibition or stress. Almost every healthy plant sits at that value, whatever the species.'],
  ['Heat protection NPQ',v=>v>2,'Strong non-photochemical quenching: the leaf is dumping excess light as heat through the xanthophyll cycle. It protects the centres and it costs yield.'],
  ['Open centres qP',v=>v<0.3,'Most reaction centres are closed, so the light is beyond what the electron transport chain can use. The excess has to go somewhere, and heat is the safe option.'],
  ['Yield in this light',(v,p,m)=>v<0.3*m['Highest yield of photosystem II, F\u1d65/F\u2098'],'The operating yield is far below the dark-adapted maximum, which is normal in bright light: the measurement is of the working state, not of the capacity.']]});

A('vision',{page:'photo_materials',
 try:'lower the flash towards a handful of photons and watch seeing become a coin toss.',
 ok:'About six excited rods: the flash is seen three times in five.',
 start:'Only a handful of rods are excited by the whole flash, which is the Hecht-Shlaer result: the eye works at the single-photon limit, and the threshold is set by counting statistics rather than by sensitivity. In the steep part of the frequency-of-seeing curve, where the answer is probabilistic. The shape of that curve is what revealed the threshold number of photons.',
 rules:[
  ['Mean number of excited rods',(v,p,m)=>v<10,'Only a handful of rods are excited by the whole flash, which is the Hecht-Shlaer result: the eye works at the single-photon limit, and the threshold is set by counting statistics rather than by sensitivity.'],
  ['Chance to see the flash (%)',(v,p)=>v>20&&v<80,'In the steep part of the frequency-of-seeing curve, where the answer is probabilistic. The shape of that curve is what revealed the threshold number of photons.'],
  ['False alarms (%)',v=>v>5,'A noticeable rate of false alarms from thermal isomerization of rhodopsin. The threshold has to sit above that noise, which is why it is several photons rather than one.'],
  ['Photons absorbed by rhodopsin',(v,p,m)=>v<20,'Fewer than twenty photons absorbed in the whole retina. Everything downstream is amplification: one isomerization closes hundreds of channels.']]});

A('fluorescent-protein',{page:'photo_materials',
 try:'drop the pH and watch a yellow protein go dark.',
 ok:'EGFP at pH 7.4: fully glowing, and bleached in a few seconds at this intensity.',
 start:'EGFP at pH 7.4: fully glowing, and bleached in a few seconds at this intensity.',
 rules:[
  ['Glowing at this pH (%)',v=>v<60,'A large part of the population is protonated and dark. YFP is the notorious case, with a pKa near 7, which makes it a pH sensor whether you wanted one or not.'],
  ['Time until half is bleached (s)',v=>v<1,'Bleached within a second at this intensity. The photon budget, not the brightness, is what limits a long time-lapse or a localization experiment.'],
  ['Ripe in growing cells (%)',v=>v<60,'A large fraction of the protein has not yet matured. In a growing cell maturation competes with dilution, so a slow chromophore makes the reporter under-report new expression.'],
  ['Photons before bleaching',v=>v>1e5,'A hundred thousand photons or more before bleaching, which is what single-molecule localization needs: the precision goes as the root of the photons collected.']]});

A('photodynamic-therapy',{page:'photo_materials',
 try:'raise the light and watch oxygen, not photons, become the limit.',
 ok:'Oxygen-limited: the surface is being depleted faster than it can be resupplied.',
 start:'Oxygen has become the limit: it is consumed faster than the tissue can resupply it. Weaker or fractionated light treats a larger volume than brighter light does, which is counterintuitive and well established. The surface is nearly anoxic. Beyond this point the photochemistry stops regardless of dye or light, and the cells there may survive what the deeper ones do not.',
 rules:[
  ['Limit',v=>typeof v==='string'&&v.indexOf('oxygen')>=0,'Oxygen has become the limit: it is consumed faster than the tissue can resupply it. Weaker or fractionated light treats a larger volume than brighter light does, which is counterintuitive and well established.'],
  ['Effective light depth, 1/e (mm)',v=>v<1,'Light reaches less than a millimetre. Tissue is a strong scatterer below about 650 nm, which is why therapeutic wavelengths sit in the red and near infrared.'],
  ['Depth of cell death (mm)',v=>v<1,'Only the top millimetre is treated. The therapeutic window is set by penetration more than by chemistry.'],
  ['Oxygen left at the surface (\u00b5M)',v=>v<10,'The surface is nearly anoxic. Beyond this point the photochemistry stops regardless of dye or light, and the cells there may survive what the deeper ones do not.']]});

A('sunscreen',{page:'photo_materials',
 try:'halve the amount applied and watch the protection factor fall far faster.',
 ok:'An SPF above twenty at the standard two milligrams per square centimetre.',
 start:'The UVA factor is far below the SPF, which is the common imbalance: UVB filters are easier to make, and burning is what the number on the bottle measures.',
 rules:[
  ['Sun protection factor',(v,p)=>p.d<1.5,'Less than the standard application thickness. SPF is measured at two milligrams per square centimetre, and people apply a quarter to half of that: the protection falls much faster than the amount.'],
  ['Critical wavelength (nm)',v=>v<370,'Below the 370 nm criterion for broad-spectrum protection. A high SPF with a low critical wavelength protects against burning and not against the UVA that reaches the dermis.'],
  ['UVA protection factor (320\u2013400 nm)',(v,p,m)=>v<m['Sun protection factor']/3,'The UVA factor is far below the SPF, which is the common imbalance: UVB filters are easier to make, and burning is what the number on the bottle measures.'],
  ['Time to redness without cream (min)',v=>v<15,'Under a quarter of an hour to redness unprotected. That is the figure the whole index is built on, and it varies by a factor of five between skin types.']]});

/* Photochemistry Academy: techniques */

A('flash-photolysis',{page:'photo_techniques',
 try:'lower the pulse energy and watch second-order decay give way to first.',
 ok:'A strong transient signal, decaying mostly by second-order recombination.',
 start:'Most of the early decay is second order, which means the transients are finding each other. The lifetime measured here is a property of the pulse energy, not of the molecule: lower the energy until the decay stops changing.',
 rules:[
  ['Second-order share of the decay at the start (%)',v=>v>50,'Most of the early decay is second order, which means the transients are finding each other. The lifetime measured here is a property of the pulse energy, not of the molecule: lower the energy until the decay stops changing.'],
  ['Second-order share of the decay at the start (%)',v=>v<10,'Essentially clean first-order decay, so the measured lifetime is the molecule\u2019s own. That is the condition to establish before quoting any triplet lifetime.'],
  ['Signal to noise',v=>v<10,'A weak signal against the noise. More pulse energy would help and would also push the decay second order, which is the standard bind of this experiment.'],
  ['Transient concentration after the pulse (\u00b5M)',v=>v>50,'Tens of micromolar of transient, which is a large fraction of a typical sample and quite enough for the transients to react with each other rather than decay.']]});

A('transient-absorption',{page:'photo_techniques',
 try:'look at the emission band and watch stimulated emission follow the excited state alone.',
 ok:'A clean bleach at the ground-state band, with the product appearing in a few picoseconds.',
 start:'Stimulated emission reports on the excited state alone, which is why that band is the cleanest kinetic trace in the spectrum: the bleach and the excited-state absorption both overlap other species.',
 rules:[
  ['Decay seen at the emission band',v=>typeof v==='string'&&v.indexOf('excited state only')>=0,'Stimulated emission reports on the excited state alone, which is why that band is the cleanest kinetic trace in the spectrum: the bleach and the excited-state absorption both overlap other species.'],
  ['Time resolution (ps)',(v,p)=>v>0.5*p.t1,'The lifetime being measured is close to the instrument response, so most of what is seen is the response itself. Deconvolution helps a little; a shorter pulse helps properly.'],
  ['Product formed after 3 lifetimes (%)',(v,p)=>v<50,'Less than half the molecules reach the product, so most return to the ground state directly. The yield is not visible in the kinetics; it is visible in the amplitudes.'],
  ['Bleach maximum (nm)',(v,p)=>p.ch>2,'Several picoseconds of chirp across the probe. Without correcting it, the apparent time zero differs across the spectrum and early kinetics are simply wrong.']]});

A('global-analysis',{page:'photo_techniques',
 try:'raise the noise and watch the third component disappear into it.',
 ok:'Two components cleanly above the noise, with both lifetimes recovered.',
 start:'Both lifetimes come back accurately. Global analysis works because the whole spectrum shares the same time constants, so the wavelengths constrain each other.',
 rules:[
  ['Components above the noise',v=>v<2,'Only one component is above the noise, so a two-lifetime fit is not justified by the data. The singular values are the honest test: anything below the noise floor is fitting scatter.'],
  ['Fitted lifetime of A (ps)',(v,p)=>Math.abs(v-p.t1)<0.1*p.t1,'Both lifetimes come back accurately. Global analysis works because the whole spectrum shares the same time constants, so the wavelengths constrain each other.'],
  ['Largest singular values',(v,p)=>p.d<10,'The two spectra barely differ, so their singular values are not separable and the decomposition is nearly degenerate. Global analysis needs the species to look different, not only to decay differently.'],
  ['Fitted lifetime of B (ps)',(v,p)=>p.t2<3*p.t1,'The two lifetimes are within a factor of three, which is about where a global fit begins to struggle: the exponentials are no longer distinguishable over any practical time window.']]});

A('fluorescence-upconversion',{page:'photo_techniques',
 try:'thicken the crystal and watch the group-velocity mismatch spoil the resolution.',
 ok:'About a hundred femtoseconds of response, mostly from the pulses themselves.',
 start:'About a hundred femtoseconds of response, mostly from the pulses themselves.',
 rules:[
  ['Crystal part (fs)',(v,p,m)=>v>m['Pulse part (fs)'],'The crystal, not the pulses, now limits the time resolution: the two colours travel at different speeds through it. Thinner crystals buy resolution and cost signal.'],
  ['Shortest lifetime that can be seen (fs)',(v,p)=>v>p.t1,'The fast component is shorter than anything this setup can resolve, so its amplitude will be absorbed into the instrument response.'],
  ['Phase-matched spectral width (THz)',v=>v<5,'A narrow phase-matching bandwidth, so only part of the fluorescence spectrum is upconverted at any crystal angle. Reconstructing a spectrum then means scanning the angle.'],
  ['Instrument response (fs)',v=>v<100,'Under a hundred femtoseconds, which is what makes this technique worth its difficulty: it reaches the timescale of solvation and of internal conversion.']]});

A('vibrational-wavepacket',{page:'photo_techniques',
 try:'lengthen the pulse past the vibrational period and watch the wavepacket fail to start.',
 ok:'A short pulse that launches most of the motion: nine oscillations before dephasing.',
 start:'The pulse starts almost all of the available motion, which is the impulsive limit. The oscillation that follows is a direct view of nuclear motion on the excited surface.',
 rules:[
  ['Pulse',v=>typeof v==='string'&&v.indexOf('short enough')<0,'The pulse is longer than the vibrational period, so it cannot launch a wavepacket: the excitation is spread over a whole cycle and the motion averages away. Impulsive excitation means short compared with the period, and nothing else.'],
  ['Share of the motion that the pulse can start (%)',v=>v>90,'The pulse starts almost all of the available motion, which is the impulsive limit. The oscillation that follows is a direct view of nuclear motion on the excited surface.'],
  ['Oscillations before the phase is lost',v=>v<3,'Only a couple of oscillations before dephasing, which is all that is usually seen in solution. The beat frequency is still measurable; the beat spectrum is simply broad.'],
  ['Vibrational period (fs)',v=>v<30,'A period of tens of femtoseconds, which needs a pulse of a few femtoseconds to launch. High-frequency modes are the hardest to see this way.']]});

A('two-dimensional',{page:'photo_techniques',
 try:'lengthen the waiting time and watch the diagonal elongation disappear.',
 ok:'A clear cross peak below the diagonal, with most of the frequency memory still intact.',
 start:'A strong cross peak below the diagonal, which means downhill transfer or coupling between the two states. Its growth with waiting time is the transfer rate, read directly. A beat period of tens of femtoseconds. Oscillations this fast in a 2D map are what the debate over coherence in photosynthesis was about, and vibrational modes can mimic them.',
 rules:[
  ['Frequency memory left (%)',v=>v<20,'The frequency memory has gone, so the peaks are round rather than elongated along the diagonal. That loss of memory is spectral diffusion, and watching it is one of the main uses of this experiment.'],
  ['Cross peak below the diagonal, relative',v=>v>0.3,'A strong cross peak below the diagonal, which means downhill transfer or coupling between the two states. Its growth with waiting time is the transfer rate, read directly.'],
  ['Beat period of a coherence between the states (fs)',v=>v<100,'A beat period of tens of femtoseconds. Oscillations this fast in a 2D map are what the debate over coherence in photosynthesis was about, and vibrational modes can mimic them.'],
  ['Mixing: share of the other site (%)',v=>v<2,'The two states are barely mixed, so they are effectively local rather than excitonic. Cross peaks then report on transfer, not on shared character.']]});

A('transient-grating',{page:'photo_techniques',
 try:'widen the angle between the pumps and watch diffusion take over the decay.',
 ok:'A grating of a couple of microns: diffusion is a sixth of the decay.',
 start:'The diffusion coefficient comes back accurately. The method works because the grating period is known exactly from the geometry.',
 rules:[
  ['Diffusion part of the decay (%)',v=>v>60,'Diffusion now dominates the decay, which is the regime to work in: a short grating period makes the measurement sensitive to transport rather than to lifetime.'],
  ['Diffusion part of the decay (%)',v=>v<10,'Diffusion contributes almost nothing, so this experiment is measuring the lifetime. Varying the angle and plotting against the squared grating vector is what separates the two.'],
  ['Fitted diffusion coefficient (cm\u00b2/s)',(v,p)=>Math.abs(v-p.D)<0.05*p.D,'The diffusion coefficient comes back accurately. The method works because the grating period is known exactly from the geometry.'],
  ['Grating period (\u00b5m)',v=>v<0.5,'A sub-micron grating, which needs a large crossing angle and gives the strongest diffusion signal. It is also where the signal is weakest.']]});

A('integrating-sphere',{page:'photo_techniques',
 try:'raise the reabsorption and watch the uncorrected yield fall below the truth.',
 ok:'The three-measurement method with reabsorption correction recovers the yield.',
 start:'The corrected value matches the truth. Reabsorption inside the sphere always biases an absolute yield downwards, and the correction needs the overlap of absorption and emission.',
 rules:[
  ['Quantum yield with correction for reabsorption',(v,p,m)=>Math.abs(v-m['True quantum yield'])<0.01,'The corrected value matches the truth. Reabsorption inside the sphere always biases an absolute yield downwards, and the correction needs the overlap of absorption and emission.'],
  ['Quantum yield, three measurements',(v,p,m)=>Math.abs(v-m['True quantum yield'])>0.05*m['True quantum yield'],'The uncorrected yield is appreciably low, which is reabsorption: emitted photons that are absorbed again are counted as never emitted.'],
  ['Absorbed fraction from the data',v=>v<0.05,'Very little light is absorbed, so the yield is a ratio of two nearly equal large numbers. Sphere measurements need an absorbance of at least a few per cent.'],
  ['Quantum yield, two measurements',(v,p,m)=>Math.abs(v-m['Quantum yield, three measurements'])>0.02,'The two- and three-measurement methods disagree, which means scattered light is being absorbed as well as the direct beam. The third measurement exists for exactly that.']]});

A('excitation-emission-matrix',{page:'photo_techniques',
 try:'raise the absorbance and watch the inner filter eat the short-wavelength corner.',
 ok:'Two components clearly separated in the map, with the Raman line identifiable.',
 start:'Two components clearly separated in the map, with the Raman line identifiable.',
 rules:[
  ['Signal lost by absorption at 280 nm (%)',v=>v>20,'A fifth of the signal or more is lost to the inner filter at the blue end of the map. In an excitation-emission matrix this distorts the shape as well as the size, because the loss depends on both axes.'],
  ['Water Raman line for 350 nm excitation (nm)',(v,p)=>p.ra>2,'Strong scattered and Raman light. The Raman line sits at a fixed energy shift from the excitation, so it runs diagonally across the map and is easily mistaken for a component.'],
  ['Tryptophan, excitation/emission (nm)',(v,p)=>typeof p.x==='string'&&p.x.indexOf('Humic')>=0,'Humic material gives a broad, featureless hill that overlaps everything. Separating protein from it is the standard problem in water monitoring.'],
  ['NADH, excitation/emission (nm)',(v,p)=>p.w>15,'Wide slits blur the map and merge neighbouring peaks. Resolution and sensitivity trade here as everywhere, and a matrix needs enough of the first to be worth collecting.']]});

A('frap',{page:'photo_techniques',
 try:'set the mobile fraction below one and watch the recovery stop short.',
 ok:'The fit recovers both the diffusion coefficient and the mobile fraction.',
 start:'The diffusion coefficient comes back within a tenth. The half-time formula and the full fit agree here, which they do when the bleach is a clean disc and shallow enough.',
 rules:[
  ['Fitted D (\u00b5m\u00b2/s)',(v,p)=>Math.abs(v-p.D)<0.1*p.D,'The diffusion coefficient comes back within a tenth. The half-time formula and the full fit agree here, which they do when the bleach is a clean disc and shallow enough.'],
  ['Fitted mobile fraction',(v,p)=>v<0.6,'A large immobile fraction: part of the population never exchanges. That number is often the interesting one, and it is the part of a FRAP curve most sensitive to bleaching during the recovery.'],
  ['Half-time of the recovery (s)',(v,p)=>v<0.05,'Recovery in tens of milliseconds, which is faster than most confocal scans. Diffusion that fast is partly complete before the first post-bleach frame.'],
  ['Final intensity',(v,p)=>p.ph>10,'Bleaching during the observation is pulling the whole curve down, which reads as an immobile fraction that is not there. Correcting against a reference region is the standard fix.']]});

A('flim',{page:'photo_techniques',
 try:'drop the photons per pixel and watch the lifetime error grow past the difference you want.',
 ok:'Three hundred photons a pixel: enough for a few per cent on the lifetime.',
 start:'Fewer photons than five per cent precision needs. Binning pixels or lengthening the dwell both help, and both cost resolution or time. A large apparent transfer efficiency. Lifetime is the cleanest FRET measurement because it needs no intensity calibration, but a shorter lifetime has other causes: quenching, pH and viscosity among them.',
 rules:[
  ['Best relative error of a lifetime (%)',(v,p,m)=>v>10,'More than a tenth of error on the lifetime, which is more than most FRET changes amount to. The precision goes as one over the root of the photons, so this is a photon budget problem.'],
  ['Photons per pixel for 5 % error',(v,p)=>p.N<v,'Fewer photons than five per cent precision needs. Binning pixels or lengthening the dwell both help, and both cost resolution or time.'],
  ['Best modulation frequency for this lifetime (MHz)',(v,p)=>Math.abs(p.F-v)>0.5*v,'The repetition rate is away from the best frequency for this lifetime. Too low and the phasor crowds the origin; too high and the fluorescence cannot follow.'],
  ['FRET efficiency there, if caused by transfer',(v,p)=>v>0.3,'A large apparent transfer efficiency. Lifetime is the cleanest FRET measurement because it needs no intensity calibration, but a shorter lifetime has other causes: quenching, pH and viscosity among them.']]});

A('single-molecule-blinking',{page:'photo_techniques',
 try:'coarsen the bin time past the dark periods and watch the blinking disappear.',
 ok:'Bright about seventy per cent of the time, with both times recovered from the trace.',
 start:'Bright about seventy per cent of the time, with both times recovered from the trace.',
 rules:[
  ['Mean bright time in the trace (ms)',(v,p)=>Math.abs(v-p.on)>0.3*p.on,'The recovered bright time is well off the true one, which happens when the bin time is comparable with the blinking: short events are averaged away and the surviving ones look longer.'],
  ['Signal to noise per bin',v=>v<3,'Too little signal per bin to call bright from dark reliably. The threshold then invents transitions, and the kinetics come from the analysis rather than the molecule.'],
  ['Bleached at (s)',v=>typeof v==='number','The molecule bleached during the recording. The total photons before bleaching is the figure that matters for localization work, and it is a property of the dye and the oxygen scavenging.'],
  ['Bright share of the time (%)',v=>v<20,'Dark most of the time, which is what localization microscopy wants and single-molecule tracking does not. The same photophysics is a feature or a fault depending on the experiment.']]});

A('sted',{page:'photo_techniques',
 try:'let a little light into the ring centre and watch the resolution stop improving.',
 ok:'A spot under thirty nanometres, which is a tenth of the confocal limit.',
 start:'The simulated spot departs from the square-root formula, which is what residual light in the centre does: the formula assumes a perfect zero.',
 rules:[
  ['Two molecules',v=>typeof v==='string'&&v.indexOf('not')>=0,'The two molecules are not separated. More depletion power would help, in proportion to the square root: the resolution improves slowly and the photodamage does not.'],
  ['Signal left in the centre (%)',v=>v<30,'Most of the signal is being depleted along with the resolution. Imperfect zero in the ring centre is what causes that, and it puts a floor under the achievable resolution.'],
  ['Width of the simulated spot (nm)',(v,p,m)=>Math.abs(v-m['STED formula d/\u221a(1 + I/I_s) (nm)'])>0.3*v,'The simulated spot departs from the square-root formula, which is what residual light in the centre does: the formula assumes a perfect zero.'],
  ['STED formula d/\u221a(1 + I/I_s) (nm)',(v,p)=>p.I>1000,'A thousand times the saturation intensity. The resolution gain is only about thirtyfold, because it goes as the square root: power is an expensive way to buy resolution here.']]});

A('localization-microscopy',{page:'photo_techniques',
 try:'thin out the labels and watch density, not precision, set the resolution.',
 ok:'Six nanometres of precision, with label density the limiting factor overall.',
 start:'Six nanometres of precision, with label density the limiting factor overall.',
 rules:[
  ['Resolution from label density (nm)',(v,p,m)=>v>m['Resolution from precision, 2.35 \u03c3 (nm)'],'The labels, not the localizations, are what limit this image. Nyquist applies to sampling a structure as much as to sampling a signal: a feature needs several labels across it to exist in the reconstruction.'],
  ['Localization precision \u03c3 (nm)',v=>v>20,'Precision worse than twenty nanometres, which is barely super-resolution. More photons per molecule is the only real fix, and that means better dyes and better buffers.'],
  ['Lines',v=>typeof v==='string'&&v.indexOf('not')>=0,'The two lines are not separated. Worth checking which limit is binding before changing anything: precision, density, or simply the distance being too small for either.'],
  ['Localization precision \u03c3 (nm)',(v,p)=>p.a>1.5*p.s,'The pixel is much larger than the spot, which costs precision: there is an optimum pixel size near the standard width of the point-spread function.']]});

A('photoacoustic-calorimetry',{page:'photo_techniques',
 try:'move the triplet lifetime outside the detector window and watch the slow heat vanish.',
 ok:'Prompt and slow heat separated, and the triplet energy recovered two ways.',
 start:'The triplet energy comes back from the heat alone, which is what makes this technique valuable: it measures the energy of a state that does not emit.',
 rules:[
  ['Triplet energy from the slow heat (kJ/mol)',(v,p,m)=>Math.abs(v-m['True triplet energy (kJ/mol)'])<0.05*m['True triplet energy (kJ/mol)'],'The triplet energy comes back from the heat alone, which is what makes this technique valuable: it measures the energy of a state that does not emit.'],
  ['Slow heat fraction (fit)',(v,p,m)=>v<0.05,'Almost no slow heat is resolved, because the triplet decays outside the detector window. Only processes between about a tenth of a microsecond and a few microseconds are separable here.'],
  ['Prompt heat fraction (fit)',v=>v>0.9,'Nearly all the energy appears as prompt heat, so there is little left stored. That is the usual case and the reason the technique needs careful reference measurements.'],
  ['Triplet energy from the energy balance (kJ/mol)',(v,p,m)=>Math.abs(v-m['Triplet energy from the slow heat (kJ/mol)'])>0.1*v,'The two routes to the triplet energy disagree, which means the yields assumed in the balance are wrong, or some other product is storing energy.']]});

A('fluorescence-correlation',{page:'photo_techniques',
 try:'raise the concentration and watch the amplitude fall away.',
 ok:'About one molecule in the spot: a large amplitude and a clean diffusion time.',
 start:'About one molecule in the spot: a large amplitude and a clean diffusion time.',
 rules:[
  ['Molecules in the spot',v=>v>20,'Too many molecules in the spot. The amplitude is one over their number, so the fluctuations vanish into the mean: this technique wants nanomolar, which is the opposite of most spectroscopy.'],
  ['Molecules in the spot',v=>v<0.1,'Fewer than a tenth of a molecule on average, so the trace is mostly empty and the statistics are poor. Longer measurements help, slowly.'],
  ['Diffusion time of the slow ones (\u00b5s)',(v,p,m)=>p.f>0.1&&v<4*m['Diffusion time (\u00b5s)'],'The two diffusion times are within a factor of four, which is not enough to separate them: the diffusion coefficient goes as the cube root of the mass, so a twofold change in time means an eightfold change in size.'],
  ['Count rate (kHz)',(v,p,m)=>p.bg>0.3*p.B,'The background is a large part of the count rate, which lowers the apparent amplitude and makes the number of molecules read high. The brightness per molecule is what this technique lives on.']]});

/* Magnetism Academy: the radical-pair compass */

A('compass-dynamics',{page:'mag_radical',
 try:'turn the second direction towards the first and watch the difference vanish.',
 ok:'A difference of nearly a fifth between the two directions, from fifty microtesla.',
 start:'A contrast of a sixth or more between the two directions. The energy involved is a millionth of kT, and the pair notices it because the singlet and triplet states are nearly degenerate and the nuclei break that degeneracy anisotropically. The hyperfine oscillation is far faster than the Larmor turn, which is the ordinary situation: the nuclei dominate the local field and the Earth’s field is a small anisotropic perturbation on it.',
 rules:[
  ['Difference / mean (%)',v=>v>15,'A contrast of a sixth or more between the two directions. The energy involved is a millionth of kT, and the pair notices it because the singlet and triplet states are nearly degenerate and the nuclei break that degeneracy anisotropically.'],
  ['Difference / mean (%)',v=>v<1,'Almost no difference between the directions, so there is no compass here. Either the field is too weak against the hyperfine couplings, the lifetime too short for the spins to turn, or the two directions are too similar.'],
  ['Turn time of a free electron spin (ns)',(v,p)=>p.t*1000<v,'The pair does not live long enough for the electron spin to make a single turn in this field. Without that turn there is nothing for the field direction to act on.'],
  ['Fast hyperfine oscillation of N5 (ns)',(v,p,m)=>v<0.05*m['Turn time of a free electron spin (ns)'],'The hyperfine oscillation is far faster than the Larmor turn, which is the ordinary situation: the nuclei dominate the local field and the Earth\u2019s field is a small anisotropic perturbation on it.']]});

A('partner-radical',{page:'mag_radical',
 try:'compare the three partners and watch the spinless one win.',
 ok:'A radical without nuclear spins gives the largest contrast of the three.',
 start:'The partner without nuclear spins gives the best contrast, which is why superoxide has been proposed for the role: an unpaired electron with no hyperfine coupling leaves the anisotropy of the flavin undiluted. The spinless partner beats the tryptophan with two couplings by half again. Every extra nucleus on either radical adds isotropic mixing that competes with the directional effect.',
 rules:[
  ['Best partner',v=>typeof v==='string'&&v.indexOf('without')>=0,'The partner without nuclear spins gives the best contrast, which is why superoxide has been proposed for the role: an unpaired electron with no hyperfine coupling leaves the anisotropy of the flavin undiluted.'],
  ['Contrast, radical without nuclear spins (%)',(v,p,m)=>v>1.5*m['Contrast, tryptophan (N1, H\u03b2) (%)'],'The spinless partner beats the tryptophan with two couplings by half again. Every extra nucleus on either radical adds isotropic mixing that competes with the directional effect.'],
  ['Contrast, tryptophan (N1) (%)',(v,p,m)=>v>m['Contrast, tryptophan (N1, H\u03b2) (%)'],'Adding the beta proton to the tryptophan costs contrast. Note that superoxide has a problem of its own: fast spin relaxation, which the next experiments show is just as damaging.'],
  ['Contrast, tryptophan (N1) (%)',(v,p)=>typeof p.f==='string'&&p.f.indexOf('H6')>=0,'Three nuclei on the flavin as well. The real FAD radical has more than this, and the fact that a compass survives at all is part of what makes the mechanism interesting.']]});

A('nuclei-number',{page:'mag_radical',
 try:'compare one nucleus with five and watch the contrast fall fivefold.',
 ok:'Five nuclei cost a factor of five in contrast against a single one.',
 start:'Several times less contrast with five nuclei than with one. Each nucleus adds its own precession, and the directional part of the mixing is averaged away among them. Over a quarter with a single nucleus, which is the textbook ideal case. It is also not any molecule anyone has found.',
 rules:[
  ['Loss by the five nuclei (factor)',v=>v>3,'Several times less contrast with five nuclei than with one. Each nucleus adds its own precession, and the directional part of the mixing is averaged away among them.'],
  ['Contrast with five nuclei (%)',v=>v<3,'Barely any contrast left. This is the central difficulty of the mechanism: a real flavin radical has many nuclei, and the simple models that give large effects have few.'],
  ['Absolute change of the yield, five nuclei',v=>v<0.01,'An absolute change in yield of under a per cent. Whatever reads this signal has to do so against the shot noise of however many pairs there are, which is what the receptor-noise experiment is about.'],
  ['Contrast with one nucleus (%)',v=>v>25,'Over a quarter with a single nucleus, which is the textbook ideal case. It is also not any molecule anyone has found.']]});

A('sky-pattern',{page:'mag_radical',
 try:'look along the field line and watch the pattern go flat.',
 ok:'Looking north at a steep inclination: a fifth of a change across the field of view.',
 start:'Nearly all the available contrast falls inside the field of view, so the bird would see the whole pattern at once rather than having to scan.',
 rules:[
  ['Angle between view and field line (\u00b0)',v=>v<10||v>170,'Looking almost straight along the field line, where the pattern is at an extreme and changes slowly with direction. A compass reads best where the gradient is largest, not where the signal is.'],
  ['Largest change inside the view (%)',(v,p,m)=>v>0.9*m['Contrast over all directions (%)'],'Nearly all the available contrast falls inside the field of view, so the bird would see the whole pattern at once rather than having to scan.'],
  ['Field line leaves the ground at (\u00b0)',v=>Math.abs(v)<10,'Near the magnetic equator, where the field line is horizontal. An inclination compass cannot tell north from south there, which is exactly what the equator-crossing experiments test.'],
  ['Contrast over all directions (%)',v=>v<5,'Little contrast in any direction. Worth remembering that the pattern is axial: it has no north and south, only an angle to the field line.']]});

A('compass-lifetime',{page:'mag_radical',
 try:'shorten the lifetime below the Larmor period and watch the signal disappear.',
 ok:'A microsecond lifetime: several Larmor turns, and most of the available contrast.',
 start:'Close to the largest change the lifetime sweep can give, so this pair lives long enough. Longer would not help much and would expose it to more relaxation.',
 rules:[
  ['Lifetime for half of the largest change (\u00b5s)',(v,p)=>p.t<v,'The pair is shorter-lived than it needs to be for half the available signal. In the Earth\u2019s field the electron takes about seven hundred nanoseconds to turn once, and the pair has to outlive that.'],
  ['Change of the yield',(v,p,m)=>v>0.9*m['Largest change of the yield in the sweep'],'Close to the largest change the lifetime sweep can give, so this pair lives long enough. Longer would not help much and would expose it to more relaxation.'],
  ['Contrast (%)',v=>v<2,'Almost no contrast. A microsecond is the scale that matters here, and it is an awkward one: long enough for relaxation to bite, short enough that most radical pairs do not reach it.'],
  ['One turn of a free electron spin (\u00b5s)',(v,p)=>p.t<v,'The lifetime is shorter than a single Larmor turn. The field has not had time to do anything to the spins before the pair reacts.']]});

A('quantum-needle',{page:'mag_radical',
 try:'lengthen the lifetime and watch the spike sharpen.',
 ok:'A narrow spike a few degrees wide, carrying a tenth of the total change.',
 start:'A feature only a few degrees wide. This is the quantum needle: with a long-lived pair the avoided crossing produces a sharp directional feature that the smooth anisotropy alone would not.',
 rules:[
  ['Width of the spike at half height (\u00b0)',v=>v<5,'A feature only a few degrees wide. This is the quantum needle: with a long-lived pair the avoided crossing produces a sharp directional feature that the smooth anisotropy alone would not.'],
  ['Height / all of the change (%)',v=>v>20,'The spike carries a fifth of the whole directional change, so it is not a curiosity but the main signal. It needs a lifetime long against the inverse of the hyperfine splitting.'],
  ['Uncertainty limit of the energy, k/2\u03c0 (kHz)',(v,p)=>v>50,'The lifetime broadens the levels by tens of kilohertz, which is enough to wash out the needle: the feature is only as sharp as the level width allows.'],
  ['Height of the spike above the value at 75\u00b0',v=>Math.abs(v)<0.002,'Almost no spike. A short lifetime or many nuclei both smear it, and it is the first thing lost when the model is made realistic.']]});

A('field-window',{page:'mag_radical',
 try:'change the field by a third and watch whether the pattern keeps its shape.',
 ok:'The pattern survives a thirty per cent change in strength almost unaltered.',
 start:'The pattern keeps its shape under a large change of field strength, which fits the behaviour of real birds: they adjust to a new intensity over a few days rather than failing outright.',
 rules:[
  ['Likeness of the pattern, weaker field',v=>v>0.99,'The pattern keeps its shape under a large change of field strength, which fits the behaviour of real birds: they adjust to a new intensity over a few days rather than failing outright.'],
  ['Likeness of the pattern, stronger field',v=>v<0.9,'The pattern changes shape with the field strength, which would mean a compass that has to be recalibrated. The functional window of a radical-pair compass is one of its testable predictions.'],
  ['Contrast at the weaker field (%)',(v,p,m)=>Math.abs(v-m['Contrast at the usual field (%)'])>0.3*m['Contrast at the usual field (%)'],'The contrast itself changes appreciably with strength even where the pattern does not. Intensity and direction are separate questions, and only the direction is the compass.'],
  ['Contrast at the usual field (%)',(v,p)=>p.B>500,'Far above the Earth\u2019s field. The low-field effect and the high-field effect have opposite signs, and somewhere between them the directional signal passes through nothing.']]});

A('rf-resonances',{page:'mag_radical',
 try:'look at the strength of the lines below five megahertz.',
 ok:'Transitions up to about sixty-five megahertz, with real strength in the low-frequency lines.',
 start:'Appreciable strength in the lines below five megahertz, which is where the disorientation experiments operate: a 1.4 MHz field is the Larmor frequency of a free electron in the Earth’s field and disrupts birds at nanotesla amplitudes. The free-electron Larmor frequency is far below the hyperfine transitions, which is why the effectiveness of a 1.4 MHz field is so striking: it is resonant with the Zeeman splitting, not with the hyperfine structure.',
 rules:[
  ['Strength of flavin lines below 5 MHz',v=>v>0.15,'Appreciable strength in the lines below five megahertz, which is where the disorientation experiments operate: a 1.4 MHz field is the Larmor frequency of a free electron in the Earth\u2019s field and disrupts birds at nanotesla amplitudes.'],
  ['Frequency of a free electron spin (MHz)',(v,p,m)=>v<0.05*m['Highest frequency, partner (MHz)'],'The free-electron Larmor frequency is far below the hyperfine transitions, which is why the effectiveness of a 1.4 MHz field is so striking: it is resonant with the Zeeman splitting, not with the hyperfine structure.'],
  ['Highest frequency, partner (MHz)',(v,p,m)=>v>m['Highest frequency, flavin (MHz)'],'The partner reaches higher frequencies than the flavin, so a broadband radio field acts on both but a narrow one can be chosen to hit either.'],
  ['Number of levels',(v,p)=>typeof p.f==='string'&&p.f.indexOf('H6')>=0,'Three nuclei on the flavin multiply the levels and the transitions with them. A real radical pair has a dense spectrum rather than a few lines.']]});

A('rf-disorientation',{page:'mag_radical',
 try:'turn the radio field parallel to the static one and watch the effect disappear.',
 ok:'Five hundred nanotesla at the Larmor frequency leaves a sixth of the signal.',
 start:'Most of the compass signal is destroyed. This is the experiment that pointed hardest at a radical pair: no other proposed magnetoreceptor should care about a nanotesla radio field, and birds demonstrably do. The radio field cannot turn the spins within the pair’s lifetime, so the amplitude is too small to matter at this lifetime.',
 rules:[
  ['Part of the signal that is left (%)',v=>v<30,'Most of the compass signal is destroyed. This is the experiment that pointed hardest at a radical pair: no other proposed magnetoreceptor should care about a nanotesla radio field, and birds demonstrably do.'],
  ['Part of the signal that is left (%)',(v,p)=>v>90&&p.a<10,'With the radio field parallel to the static one there is almost no effect, because a parallel field cannot drive the transitions. That dependence on angle is itself a test.'],
  ['Time for a half turn by the alternating field (\u00b5s)',(v,p)=>v>p.t,'The radio field cannot turn the spins within the pair\u2019s lifetime, so the amplitude is too small to matter at this lifetime.'],
  ['Contrast with the alternating field, \u0394\u03a6',(v,p)=>p.f>20,'Far above the Larmor frequency and the main hyperfine lines, where a radio field should do little. The frequency dependence is as diagnostic as the amplitude.']]});

A('compass-relaxation',{page:'mag_radical',
 try:'shorten the relaxation time and watch the directional signal die before the pair does.',
 ok:'Relaxation on the same timescale as the lifetime: a third of the signal survives.',
 start:'Relaxation is faster than the point where half the signal survives, so the spins are losing coherence faster than the field can act on them.',
 rules:[
  ['Signal left (%)',v=>v<30,'Relaxation has taken most of the signal. This is the strongest objection to superoxide as the partner: a radical with no nuclear spins also has nothing to slow its spin relaxation, which is fast for a species with orbital degeneracy.'],
  ['Relaxation time for half of the signal, about (\u00b5s)',(v,p)=>p.x<v,'Relaxation is faster than the point where half the signal survives, so the spins are losing coherence faster than the field can act on them.'],
  ['Signal left (%)',v=>v>90,'Relaxation is slow enough to be ignored here, which is the comfortable assumption most models make and the hardest one to justify in a protein at body temperature.'],
  ['Change of the yield with relaxation, \u0394\u03a6',(v,p)=>typeof p.w==='string'&&p.w.indexOf('only')>=0,'Only one radical is relaxing, and that is enough: coherence is a property of the pair, so either partner can destroy it.']]});

A('radical-distance',{page:'mag_radical',
 try:'tune the exchange against the dipolar coupling and watch them cancel.',
 ok:'Near the cancellation condition, where the two couplings offset each other.',
 start:'Close to the condition where exchange and dipolar couplings cancel. That cancellation is what makes a compass possible at a distance where the couplings alone would be far larger than the Earth’s field. The Earth’s field is a small fraction of the dipolar coupling, so without cancellation the singlet and triplet are split far too much for a fifty microtesla field to matter.',
 rules:[
  ['J for the best cancellation (mT)',(v,p)=>Math.abs(p.j-v)<0.02*Math.abs(v)+0.002,'Close to the condition where exchange and dipolar couplings cancel. That cancellation is what makes a compass possible at a distance where the couplings alone would be far larger than the Earth\u2019s field.'],
  ['Earth\u2019s field / dipolar coupling (%)',v=>v<20,'The Earth\u2019s field is a small fraction of the dipolar coupling, so without cancellation the singlet and triplet are split far too much for a fifty microtesla field to matter.'],
  ['Signal compared with uncoupled radicals (%)',v=>v<30,'The couplings have suppressed the compass. This is the distance problem: close enough to be a pair, far enough that the field can compete, and the window is narrow.'],
  ['Distance where D equals the field (nm)',(v,p)=>p.r<v,'Closer than the distance at which the dipolar coupling matches the Earth\u2019s field, so the pair is strongly coupled and needs the exchange to cancel it.']]});

A('molecular-alignment',{page:'mag_radical',
 try:'open the wobble cone and watch the contrast average away.',
 ok:'A thirty-degree cone keeps about four fifths of the fixed-molecule contrast.',
 start:'A well-ordered arrangement, which is what the cryptochrome-in-the-outer-segment picture requires. Measuring that order in a real retina is still an open problem.',
 rules:[
  ['Signal left (%)',v=>v<40,'Most of the directional signal has been averaged away by disorder. The anisotropy belongs to the molecular frame, so the receptor molecules have to be held in the tissue: a compass of tumbling molecules is no compass.'],
  ['Order parameter S',v=>v>0.8,'A well-ordered arrangement, which is what the cryptochrome-in-the-outer-segment picture requires. Measuring that order in a real retina is still an open problem.'],
  ['Signal left (%)',v=>v>90,'Nearly all the contrast survives this much disorder, which is encouraging: perfect alignment is not needed, only enough.'],
  ['Contrast with this order (%)',(v,p)=>typeof p.m==='string'&&p.m.indexOf('right angles')>=0,'Two populations at right angles, which can preserve a pattern while averaging the overall contrast. How the molecules are arranged matters as much as how well.']]});

/* Magnetism Academy: magnetic field effects on chemistry */

A('energy-comparison',{page:'mag_effects',
 try:'raise the field until the spin energy matches kT and see how large it has to be.',
 ok:'The spin energy is ten million times smaller than kT, and the chemistry still notices.',
 start:'Hundreds of tesla would be needed for the spin energy to match kT at this temperature. This is the whole paradox of magnetic field effects, and the resolution is kinetic rather than thermodynamic: the field changes a rate, not an equilibrium. The spin energy is a millionth of kT or less. Nothing about populations can change; what changes is the coherent evolution of a pair of spins that is not yet in equilibrium with anything.',
 rules:[
  ['Field for an electron spin energy of 1 kT (T)',v=>v>100,'Hundreds of tesla would be needed for the spin energy to match kT at this temperature. This is the whole paradox of magnetic field effects, and the resolution is kinetic rather than thermodynamic: the field changes a rate, not an equilibrium.'],
  ['Electron spin energy / heat energy',v=>v<1e-5,'The spin energy is a millionth of kT or less. Nothing about populations can change; what changes is the coherent evolution of a pair of spins that is not yet in equilibrium with anything.'],
  ['Magnetite chain / heat energy',v=>v>1,'A magnetite chain does beat kT, which is exactly why it is the other candidate mechanism: a permanent moment large enough to be turned by the Earth\u2019s field needs no quantum coherence at all.'],
  ['Magnetite chain / heat energy',v=>v<1,'Even the magnetite chain now falls below kT, so thermal buffeting would scramble it. The size of the crystal chain is not incidental: it is what makes the mechanism work.']]});

A('field-ranges',{page:'mag_effects',
 try:'raise the field to ten tesla and watch the g-value mechanism take over.',
 ok:'Several regimes at once: a low-field effect, a half-field feature and a g-value effect above.',
 start:'The g-value mechanism needs a much larger field than the hyperfine one, which is why the two show up in different experiments: millitesla for hyperfine, tesla for g values. The lifetime limit is only a few microtesla, so a pair this long-lived can respond to the Earth’s field. That limit, not the hyperfine coupling, is what sets the smallest useful field.',
 rules:[
  ['Field where different g values start to matter (mT)',(v,p,m)=>v>3*m['Half field from the hyperfine couplings (mT)'],'The g-value mechanism needs a much larger field than the hyperfine one, which is why the two show up in different experiments: millitesla for hyperfine, tesla for g values.'],
  ['Field for the lifetime limit, 1/(\u03b3\u03c4) (mT)',v=>v<0.01,'The lifetime limit is only a few microtesla, so a pair this long-lived can respond to the Earth\u2019s field. That limit, not the hyperfine coupling, is what sets the smallest useful field.'],
  ['Change at 10 mT (%)',(v,p,m)=>Math.abs(v-m['Change at 10 T (%)'])<1,'The effect has saturated well below ten millitesla, so everything above is the same plateau. A difference between ten millitesla and ten tesla would mean a g-value contribution.'],
  ['Half field from the hyperfine couplings (mT)',v=>v>5,'Large hyperfine couplings push the half field well above the Earth\u2019s field. A pair like this responds to laboratory fields and not to geomagnetic ones.']]});

A('semiclassical-spins',{page:'mag_effects',
 try:'reduce the nuclei to one and watch the semiclassical picture fail.',
 ok:'Four protons each: the semiclassical and exact curves agree closely.',
 start:'The exact calculation is already at thirty-two levels per radical, and it grows as a power of the number of nuclei. That growth is why the semiclassical shortcut was invented. The applied field is well below the random hyperfine field, which is the low-field regime where the field can only perturb the mixing rather than control it.',
 rules:[
  ['Typical difference of the curves',v=>v<0.02,'The semiclassical and exact treatments agree, which is the useful result: with enough nuclei the hyperfine field behaves as a classical random vector and the quantum calculation can be skipped.'],
  ['Typical difference of the curves',v=>v>0.06,'The two treatments disagree appreciably. With few nuclei the hyperfine field is not a smooth distribution and the discrete level structure matters: that is where the low-field effect and the quantum needle live.'],
  ['Levels in the exact calculation',(v,p)=>p.n>=4,'The exact calculation is already at thirty-two levels per radical, and it grows as a power of the number of nuclei. That growth is why the semiclassical shortcut was invented.'],
  ['Random field of radical 1, one axis (mT)',(v,p)=>Math.abs(p.B)<v/10,'The applied field is well below the random hyperfine field, which is the low-field regime where the field can only perturb the mixing rather than control it.']]});

A('half-field',{page:'mag_effects',
 try:'lengthen the lifetime and watch the low-field effect appear below the half field.',
 ok:'A half field near 1.4 millitesla, close to the hyperfine estimate.',
 start:'The calculated half field is close to the simple hyperfine estimate, which is why the estimate is worth knowing: the field at which half the effect appears is set by the size of the couplings, not by anything about the kinetics. A low-field effect of opposite sign to the high-field one. It comes from the level crossings that a weak field lifts, and it is the reason a weak field can do the opposite of a strong one.',
 rules:[
  ['Half field, calculated (mT)',(v,p,m)=>Math.abs(v-m['Estimate from the hyperfine couplings (mT)'])<0.3*v,'The calculated half field is close to the simple hyperfine estimate, which is why the estimate is worth knowing: the field at which half the effect appears is set by the size of the couplings, not by anything about the kinetics.'],
  ['Largest low-field effect (%)',(v,p,m)=>Math.abs(v)>2&&v*m['Change of the yield at strong field (%)']<0,'A low-field effect of opposite sign to the high-field one. It comes from the level crossings that a weak field lifts, and it is the reason a weak field can do the opposite of a strong one.'],
  ['Extra width from the lifetime, 1/(\u03b3\u03c4) (mT)',(v,p,m)=>v>0.3*m['Half field, calculated (mT)'],'The lifetime broadening is a sizeable fraction of the half field, so the measured curve is wider than the hyperfine couplings alone would make it. Short-lived pairs give blurred field dependences.'],
  ['Change of the yield at strong field (%)',v=>Math.abs(v)<2,'Barely any effect at strong field. With couplings this small or a lifetime this short there is nothing for the field to act on.']]});

A('micelle-cage',{page:'mag_effects',
 try:'shorten the correlation time and watch relaxation stop limiting the escape.',
 ok:'A fourfold change in escape between zero field and two hundred millitesla.',
 start:'The field more than doubles the escape yield. Micelles give the largest field effects in solution chemistry precisely because the cage holds the pair together long enough for the spins to evolve. A large effect, well beyond anything a thermodynamic argument allows. The field is not changing an energy; it is closing two of the four spin channels back to the singlet.',
 rules:[
  ['Ratio',v=>v>2,'The field more than doubles the escape yield. Micelles give the largest field effects in solution chemistry precisely because the cage holds the pair together long enough for the spins to evolve.'],
  ['Relaxation of T\u208a and T\u208b in the field (1/\u00b5s)',(v,p,m)=>v>1,'Relaxation of the outer triplet levels is fast, which refills the channel the field was meant to close. This is why the field effect in micelles passes through a maximum and then falls at high field.'],
  ['Escaped radicals in the field (%)',(v,p,m)=>v>4*m['Escaped radicals without a field (%)'],'A large effect, well beyond anything a thermodynamic argument allows. The field is not changing an energy; it is closing two of the four spin channels back to the singlet.'],
  ['Ratio',v=>v<1.2,'Almost no effect. Either escape is too fast for the spins to evolve, or relaxation is fast enough to keep all four states in communication.']]});

A('reaction-centre',{page:'mag_effects',
 try:'raise the field to thirty tesla and watch the triplet yield climb again.',
 ok:'The field halves the triplet yield, with a half field of a few millitesla.',
 start:'The maximum sits where the field matches twice the exchange coupling, which is the level crossing of the singlet with one triplet sublevel. That is how J is measured in a reaction centre: from the field at which the triplet yield peaks. At tens of tesla the triplet yield rises again, because the difference in g values takes over from the hyperfine mechanism. Both regimes were measured in bacterial reaction centres in the 1970s and 80s.',
 rules:[
  ['Field of the largest triplet yield (mT)',(v,p)=>Math.abs(2*p.J-v)<0.5||Math.abs(v-2*Math.abs(p.J))<0.5,'The maximum sits where the field matches twice the exchange coupling, which is the level crossing of the singlet with one triplet sublevel. That is how J is measured in a reaction centre: from the field at which the triplet yield peaks.'],
  ['Triplet yield at 30 T (%)',(v,p,m)=>v>2*m['Triplet yield at the largest field (%)'],'At tens of tesla the triplet yield rises again, because the difference in g values takes over from the hyperfine mechanism. Both regimes were measured in bacterial reaction centres in the 1970s and 80s.'],
  ['Ratio to zero field',v=>v<0.6,'The field nearly halves the triplet yield. This is one of the best-characterized magnetic field effects in biology, and it is also why the reaction centre is cited as proof that the mechanism can work in a protein.'],
  ['Mean lifetime, singlet and triplet (ns)',(v,p)=>p.t>10*p.s,'The triplet pair returns much faster than the singlet, so the yield is set by a race the triplet usually loses. The field changes who enters that race, not how it is run.']]});

A('enzyme-field-effect',{page:'mag_effects',
 try:'lower the substrate and watch the effect move from kcat to kcat over KM.',
 ok:'A field change in the pair\u2019s return propagates to a large change in kcat.',
 start:'A large change in the catalytic rate from a modest change in the pair’s return. The enzyme amplifies, because the field acts on a step that is partly rate-limiting: that is the claim behind field effects on B12 enzymes and on cryptochrome-related kinetics. Only a small fraction of pairs go forward, so the return is dominant and the field has something to work with. A step that already goes forward every time cannot be helped.',
 rules:[
  ['Change of k_cat (%)',v=>Math.abs(v)>30,'A large change in the catalytic rate from a modest change in the pair\u2019s return. The enzyme amplifies, because the field acts on a step that is partly rate-limiting: that is the claim behind field effects on B12 enzymes and on cryptochrome-related kinetics.'],
  ['Pairs that go forward at zero field (%)',v=>v<20,'Only a small fraction of pairs go forward, so the return is dominant and the field has something to work with. A step that already goes forward every time cannot be helped.'],
  ['Change of k_cat (%)',v=>Math.abs(v)<5,'Almost no change in kcat, even though the pair\u2019s chemistry responds. The step the field acts on is not rate-limiting here, and the amplification is lost.'],
  ['Change of the rate at this substrate level (%)',(v,p,m)=>Math.abs(v-m['Change of k_cat (%)'])>10,'The effect on the rate at this substrate concentration differs from the effect on kcat, which is worth remembering when comparing experiments: whether a field effect is seen can depend on how the assay was run.']]});

A('reactive-oxygen',{page:'mag_effects',
 try:'shorten the relaxation time of superoxide and watch the effect disappear.',
 ok:'Four fifths superoxide, and a few per cent of field dependence in the split.',
 start:'A field effect of several per cent on the peroxide yield. Measured changes in reactive oxygen species under weak fields are reported, and whether they come from a radical pair is still argued.',
 rules:[
  ['Change of superoxide without a field (%, against 50 \u00b5T)',v=>Math.abs(v)<0.5,'Essentially no field dependence in the product split. If the fast relaxation of superoxide is included honestly, this is usually the answer, and it is the main objection to the superoxide version of the mechanism.'],
  ['Change of peroxide without a field (%, against 50 \u00b5T)',v=>Math.abs(v)>3,'A field effect of several per cent on the peroxide yield. Measured changes in reactive oxygen species under weak fields are reported, and whether they come from a radical pair is still argued.'],
  ['Superoxide (% of the pairs)',v=>v>90,'Nearly all the pairs end as superoxide, so the branch the field could act on carries almost no flux. The effect lives in the minority channel.'],
  ['Change of superoxide without a field (%, against 50 \u00b5T)',(v,p)=>p.x<10,'A relaxation time of a few nanoseconds, which is realistic for superoxide and leaves no time for the field to act. Spin-orbit coupling in a species with orbital degeneracy is what does it.']]});

A('lipid-peroxidation',{page:'mag_effects',
 try:'remove the vitamin E and watch the chain run unchecked.',
 ok:'A ten per cent change in termination becomes five per cent in the peroxide formed.',
 start:'A thousand propagation steps for each initiation, which is the amplification a chain reaction gives: a small change in one radical step becomes a large change in product.',
 rules:[
  ['Chain length without vitamin E',v=>v>1000,'A thousand propagation steps for each initiation, which is the amplification a chain reaction gives: a small change in one radical step becomes a large change in product.'],
  ['Change (%)',(v,p)=>Math.abs(v)>Math.abs(p.f),'The change in product exceeds the change in the termination step itself, which is the point of the chain: the square-root dependence on termination still leaves an amplifier.'],
  ['Protection time by vitamin E (h)',(v,p)=>p.h<v,'Still inside the protected period, where the antioxidant is consuming the chain-carrying radicals. Nothing much happens until it is used up, and then it happens quickly.'],
  ['Change (%)',v=>Math.abs(v)<1,'Almost no change in the peroxide. Chain amplification is not automatic: it needs the field to act on a step that controls the chain length.']]});

A('switch-amplifier',{page:'mag_effects',
 try:'move the signal away from the tipping point and watch the amplification vanish.',
 ok:'A five per cent signal change becomes a two-hundred per cent change in state.',
 start:'Tenfold amplification or more, because the system sits near its tipping point. This is the standard answer to the objection that the primary field effect is too small to matter: biology is full of switches. The system is bistable, so a small push can flip it between two states and it will stay there. That is amplification and memory in one, and it needs no further machinery.',
 rules:[
  ['Amplification',v=>v>10,'Tenfold amplification or more, because the system sits near its tipping point. This is the standard answer to the objection that the primary field effect is too small to matter: biology is full of switches.'],
  ['Stable states without a field',v=>v>1,'The system is bistable, so a small push can flip it between two states and it will stay there. That is amplification and memory in one, and it needs no further machinery.'],
  ['Tipping point of the signal',(v,p)=>Math.abs(p.s-v)>0.1,'The signal is well away from the tipping point, so the response is nearly linear and the amplification is gone. Living near a bifurcation is what buys the gain, and it is also what makes the system noisy.'],
  ['Change of the state (%)',v=>Math.abs(v)<10,'The state barely moves. A switch only amplifies in the narrow region where it is about to flip.']]});

A('oxygen-gradient',{page:'mag_effects',
 try:'raise the field to tens of tesla and watch how little the enrichment changes.',
 ok:'Oxygen is paramagnetic and the field still does essentially nothing to it.',
 start:'The enrichment is a thousandth of a per cent. Oxygen is the most paramagnetic common molecule and a 1.5 tesla field still cannot concentrate it against diffusion: this is the arithmetic that disposes of many claims about magnets and oxygen in tissue. The magnetic drift moves a molecule a tiny fraction of how far diffusion carries it in the same second. Any ordering the field imposes is erased immediately.',
 rules:[
  ['Enrichment at the strong end in equilibrium (%)',v=>Math.abs(v)<0.1,'The enrichment is a thousandth of a per cent. Oxygen is the most paramagnetic common molecule and a 1.5 tesla field still cannot concentrate it against diffusion: this is the arithmetic that disposes of many claims about magnets and oxygen in tissue.'],
  ['Drift speed of one molecule at the strong end (nm/s)',(v,p,m)=>v*1e-3<0.01*m['Diffusion distance in one second (\u00b5m)'],'The magnetic drift moves a molecule a tiny fraction of how far diffusion carries it in the same second. Any ordering the field imposes is erased immediately.'],
  ['Magnetic energy of one molecule / heat energy',v=>v>0.01,'The magnetic energy is approaching a per cent of kT, which needs a field of tens of tesla. Even then the enrichment is small, and such fields exist in a handful of laboratories.'],
  ['Molar susceptibility of O\u2082 (10\u207b\u2076 cm\u00b3/mol, cgs)',v=>v>1000,'Oxygen\u2019s susceptibility is a thousand times a typical diamagnetic molecule\u2019s, which is why magnetic levitation of liquid oxygen is easy and why pulling dissolved oxygen about still is not.']]});

A('equilibrium-shift',{page:'mag_effects',
 try:'raise the field to a hundred tesla and watch the equilibrium barely move.',
 ok:'Ten tesla moves the equilibrium constant by a fifth of a per cent.',
 start:'Under one per cent, at ten tesla, for a reaction that makes four unpaired electrons. Thermodynamic magnetic effects on chemical equilibria are real and negligible, which is exactly why the kinetic radical-pair route is the interesting one. A few joules per mole, against the kilojoules that ordinary chemistry deals in. No equilibrium of consequence moves on this.',
 rules:[
  ['Change of the equilibrium constant (%)',v=>Math.abs(v)<1,'Under one per cent, at ten tesla, for a reaction that makes four unpaired electrons. Thermodynamic magnetic effects on chemical equilibria are real and negligible, which is exactly why the kinetic radical-pair route is the interesting one.'],
  ['Change of the free energy (J/mol)',v=>Math.abs(v)<100,'A few joules per mole, against the kilojoules that ordinary chemistry deals in. No equilibrium of consequence moves on this.'],
  ['Part of the unpaired electrons (J/mol)',(v,p,m)=>Math.abs(v)>10*Math.abs(m['Diamagnetic part (J/mol)']),'The paramagnetic term dominates the diamagnetic one, as it must: unpaired electrons respond to a field far more strongly than closed shells do.'],
  ['Change of the equilibrium constant (%)',(v,p)=>p.T<20,'At a few kelvin the paramagnetic term scales as one over temperature and the effect becomes real. Magnetochemistry at low temperature is a different subject from magnetochemistry at body temperature.']]});

A('ion-cyclotron-claim',{page:'mag_effects',
 try:'lengthen the time between collisions and see what it would take for a resonance to survive.',
 ok:'A trillion collisions per orbit: the proposed resonance cannot exist.',
 start:'The ion is scattered more than a trillion times before completing one orbit, so there is no orbit and no resonance. Ion cyclotron resonance in cells is not a small effect; it is a category error, and this calculation is how to show it. The ion turns through a billionth of a degree between collisions. The cyclotron picture needs a free ion in a vacuum, which is not what a cell contains.',
 rules:[
  ['Can there be a resonance?',v=>typeof v==='string'&&v.indexOf('no')>=0,'The ion is scattered more than a trillion times before completing one orbit, so there is no orbit and no resonance. Ion cyclotron resonance in cells is not a small effect; it is a category error, and this calculation is how to show it.'],
  ['Turn between two collisions (\u00b0)',v=>v<1e-6,'The ion turns through a billionth of a degree between collisions. The cyclotron picture needs a free ion in a vacuum, which is not what a cell contains.'],
  ['Collisions during one full turn',v=>v<1,'Fewer than one collision per orbit, which is the vacuum limit the mechanism assumes. It needs a time between collisions no solution at any temperature provides.'],
  ['Magnetic energy scale \u0127\u03c9 / heat energy',v=>v<1e-9,'The quantum of the cyclotron motion is a billionth of kT or less. Even without collisions there would be nothing to resolve.']]});

/* Magnetism Academy: cryptochrome */

A('flavin-absorption',{page:'mag_crypto',
 try:'move the light to the blue and compare how much the radical absorbs.',
 ok:'Blue light at 450 nm: a photon every seven hours for each flavin.',
 start:'More than an hour between photons for each molecule. That is the real condition at dawn and dusk, and it is why a receptor needs millions of molecules rather than a bright signal from a few. The oxidized flavin absorbs this light far better than the radical does, which is what makes blue the natural excitation: it starts the photocycle without re-exciting what the photocycle makes.',
 rules:[
  ['Mean waiting time for a photon (s)',v=>v>3600,'More than an hour between photons for each molecule. That is the real condition at dawn and dusk, and it is why a receptor needs millions of molecules rather than a bright signal from a few.'],
  ['Oxidized / radical absorption at this light',v=>v>5,'The oxidized flavin absorbs this light far better than the radical does, which is what makes blue the natural excitation: it starts the photocycle without re-exciting what the photocycle makes.'],
  ['Oxidized / radical absorption at this light',v=>v<0.5,'The radical absorbs better than the oxidized flavin here, which is the red and near-infrared region. Light there drives the radical onwards rather than making a pair, and that is used experimentally to probe the photocycle.'],
  ['Photons absorbed per molecule and hour',v=>v>10,'Several photons an hour per molecule, which is bright daylight rather than twilight. Birds orient best at low light, which fits the slow-photon picture.']]});

A('tunnelling-distance',{page:'mag_crypto',
 try:'make the whole distance in one jump and compare it with three hops.',
 ok:'A 0.4 nm hop in seven picoseconds; the chain beats a single long jump.',
 start:'A single jump across the whole distance takes microseconds or longer, while the chain of hops takes picoseconds. That is the entire argument for a tryptophan chain: tunnelling falls off exponentially, so several short steps beat one long one by many orders of magnitude. Each additional angstrom costs roughly a factor of four in rate. This is the exponential decay of electron tunnelling, and it is why distances in these proteins are quoted to a tenth of a nanometre.',
 rules:[
  ['One jump over the whole way',(v,p,m)=>typeof v==='string'&&typeof m['The same way in several hops']==='string'&&/\u00b5s|ms|s$/.test(v),'A single jump across the whole distance takes microseconds or longer, while the chain of hops takes picoseconds. That is the entire argument for a tryptophan chain: tunnelling falls off exponentially, so several short steps beat one long one by many orders of magnitude.'],
  ['Slowing for each 0.1 nm more (factor)',v=>v>3,'Each additional angstrom costs roughly a factor of four in rate. This is the exponential decay of electron tunnelling, and it is why distances in these proteins are quoted to a tenth of a nanometre.'],
  ['Rate, log\u2081\u2080 (1/s)',(v,p)=>v<6,'A rate under a microsecond-inverse, which is too slow to compete with anything else the excited flavin can do. Either the distance or the driving force has to improve.'],
  ['Mean time of the hop',(v,p)=>Math.abs(p.g)>p.l,'The driving force now exceeds the reorganization energy, which puts the hop in the Marcus inverted region: more driving force makes it slower, not faster.']]});

A('tryptophan-chain',{page:'mag_crypto',
 try:'replace one tryptophan and watch the chain stop before the last pair.',
 ok:'The chain reaches the fourth tryptophan and lives about a microsecond.',
 start:'The pair lives about the microsecond the compass needs. The fourth tryptophan was the addition that made the lifetime long enough, and it is present in bird cryptochrome 4 and not in every homologue. Two nanometres between the radicals, which is far enough that the exchange coupling is small and the Earth’s field can compete. That distance is not an accident of the structure.',
 rules:[
  ['Fits the compass (needs about 1 \u00b5s)?',v=>typeof v==='string'&&v.indexOf('yes')>=0,'The pair lives about the microsecond the compass needs. The fourth tryptophan was the addition that made the lifetime long enough, and it is present in bird cryptochrome 4 and not in every homologue.'],
  ['Fits the compass (needs about 1 \u00b5s)?',v=>typeof v==='string'&&v.indexOf('yes')<0,'The pair does not live long enough for a compass. Mutating a tryptophan in the chain does exactly this, and that is the experiment that tests the mechanism in a real protein.'],
  ['Charge separation left after 1 \u00b5s (%)',v=>v<10,'Almost nothing survives to a microsecond. Whatever spin chemistry happens is over before the Earth\u2019s field has turned the spins once.'],
  ['Distance of the last pair, about (nm)',v=>v>1.8,'Two nanometres between the radicals, which is far enough that the exchange coupling is small and the Earth\u2019s field can compete. That distance is not an accident of the structure.']]});

A('transient-absorption-field',{page:'mag_crypto',
 try:'average more traces and watch the difference signal emerge from the noise.',
 ok:'A twenty per cent field effect on the radical concentration, well above the noise.',
 start:'A field effect of more than ten per cent on the radical yield. Effects of this size have been measured in isolated cryptochrome in a 28 millitesla field, which is the proof that the protein is magnetically sensitive at all.',
 rules:[
  ['Signal / noise at one time point',v=>v<5,'The difference signal is barely above the noise. This is the practical difficulty of the measurement: the effect is a fraction of a per cent of absorbance, and it is found by averaging thousands of alternating field-on and field-off traces.'],
  ['Field effect on the radicals after 12 \u00b5s (%)',v=>Math.abs(v)>10,'A field effect of more than ten per cent on the radical yield. Effects of this size have been measured in isolated cryptochrome in a 28 millitesla field, which is the proof that the protein is magnetically sensitive at all.'],
  ['Radicals left after 20 \u00b5s without a field (%)',v=>v<20,'Few radicals survive to twenty microseconds, so there is little left to measure. The field effect is read on the surviving population, not on the pairs.'],
  ['Largest difference signal (10\u207b\u00b3)',v=>v<1,'A difference of under a milli-absorbance unit. Worth remembering when comparing published effects: the size depends as much on the concentration and path as on the physics.']]});

A('photocycle',{page:'mag_crypto',
 try:'tune the excitation rate to its best value and watch the difference grow.',
 ok:'Thirty per cent of the molecules active, with a small steady-state difference.',
 start:'The excitation rate is away from the value that maximizes the steady-state difference. Too slow and few molecules are active; too fast and they are all saturated, which flattens the difference between directions. The steady state passes on only part of the change in yield, because saturation compresses it. The primary spin effect is not the same as what the cell can read.',
 rules:[
  ['Best excitation rate (1/h)',(v,p)=>Math.abs(p.q-v)>0.5*v,'The excitation rate is away from the value that maximizes the steady-state difference. Too slow and few molecules are active; too fast and they are all saturated, which flattens the difference between directions.'],
  ['Relative difference / change of the yield',v=>v<0.6,'The steady state passes on only part of the change in yield, because saturation compresses it. The primary spin effect is not the same as what the cell can read.'],
  ['Active molecules, direction 1 (%)',v=>v>80,'Most molecules are already active, so the system is saturated and a change in yield has little room to show. A compass wants to sit on the steep part of this curve.'],
  ['Difference (% of all molecules)',v=>v<0.2,'Under a fifth of a per cent difference in the active population, which is what the receptor-noise experiment has to work with.']]});

A('light-dark-cycles',{page:'mag_crypto',
 try:'make the dark reoxidation the sensitive step and watch the light phase stop mattering.',
 ok:'Only the light step is sensitive here, so the effect tracks the light phase.',
 start:'The field does nothing in the dark, because the sensitive step only happens under light. Flickering-light experiments are designed to tell exactly this apart: which half of the photocycle the field acts on.',
 rules:[
  ['Effect of the field in the dark (%)',v=>Math.abs(v)<0.01,'The field does nothing in the dark, because the sensitive step only happens under light. Flickering-light experiments are designed to tell exactly this apart: which half of the photocycle the field acts on.'],
  ['Effect of the field in the light (%)',v=>Math.abs(v)<0.01,'The field does nothing during the light phase, so the sensitivity is in the dark reoxidation. A radical pair formed during reoxidation is a real proposal and makes different predictions about light requirements.'],
  ['Mean active share: no field (%)',(v,p)=>p.D>5*p.L,'A long dark phase against a short light one, so the active state mostly decays between flashes. The duty cycle, not the intensity, is what sets the steady state here.'],
  ['Effect of the field in the light (%)',(v,p,m)=>Math.abs(v)>0.01&&Math.abs(m['Effect of the field in the dark (%)'])>0.01,'Both steps respond, which is the hardest case to interpret: the light dependence then looks the same whichever step dominates.']]});

A('fluorescence-field',{page:'mag_crypto',
 try:'raise the field well above the half field and watch the change saturate.',
 ok:'A four per cent change in fluorescence, with the counting error far below it.',
 start:'The change is well above the counting error, so this measurement is feasible. Field effects on cellular autofluorescence have been reported this way, and the statistics are the whole argument.',
 rules:[
  ['Signal / error',v=>v>20,'The change is well above the counting error, so this measurement is feasible. Field effects on cellular autofluorescence have been reported this way, and the statistics are the whole argument.'],
  ['Signal / error',v=>v<3,'The change is comparable with the photon counting error. A larger field, more photons or a longer measurement are the only remedies, and the first saturates.'],
  ['Change of the fluorescence (%)',(v,p,m)=>Math.abs(v)>0.9*Math.abs(m['Largest possible change at high field (%)']),'Near the saturated effect, so raising the field further will not help. The half field is a property of the hyperfine couplings and cannot be tuned by the experimenter.'],
  ['Molecules in the dark state (%)',v=>v>80,'Most molecules are sitting in the dark state, which both reduces the fluorescence and limits how much the field can change. Lower excitation would give a smaller but cleaner signal.']]});

A('photoselection',{page:'mag_crypto',
 try:'order the molecules and watch polarized light recover some of the contrast.',
 ok:'Polarized light on disordered molecules keeps only a fifth of the contrast.',
 start:'Most of the contrast is lost. Photoselection can pick out a subset of orientations from a disordered sample, but it picks a cone rather than a direction, and the averaging over that cone costs nearly everything. Fixed molecules give several times the contrast that photoselection recovers. The ordering has to be in the tissue, not in the light.',
 rules:[
  ['Signal left (%)',v=>v<30,'Most of the contrast is lost. Photoselection can pick out a subset of orientations from a disordered sample, but it picks a cone rather than a direction, and the averaging over that cone costs nearly everything.'],
  ['Signal left (%)',v=>v>60,'Most of the contrast survives, which needs real molecular order as well as polarized light. Light alone cannot substitute for holding the molecules still.'],
  ['Contrast with polarized light (%)',v=>v<1,'Essentially no contrast. This is the answer to the suggestion that polarized skylight could supply the direction a disordered receptor lacks.'],
  ['Contrast of fixed, equal molecules (%)',(v,p,m)=>v>5*m['Contrast with polarized light (%)'],'Fixed molecules give several times the contrast that photoselection recovers. The ordering has to be in the tissue, not in the light.']]});

A('receptor-noise',{page:'mag_crypto',
 try:'reduce the number of molecules and watch the heading accuracy collapse.',
 ok:'Four degrees of accuracy from five million molecules in ten thousand cells.',
 start:'Better than ten degrees, which is about what a bird achieves. The accuracy comes from counting statistics over a very large number of molecules, and this calculation is how the numbers are checked. A single cell carries no directional information at all. The signal exists only in the average over the whole receptor, which is why these estimates run to millions of molecules.',
 rules:[
  ['Best possible accuracy of the heading (\u00b0)',v=>v<10,'Better than ten degrees, which is about what a bird achieves. The accuracy comes from counting statistics over a very large number of molecules, and this calculation is how the numbers are checked.'],
  ['Best possible accuracy of the heading (\u00b0)',v=>v>30,'Worse than thirty degrees, which is no use as a compass. More molecules, more time or more contrast: the accuracy improves only as the square root of the first two.'],
  ['Contrast needed for 5\u00b0 (%)',(v,p)=>p.c<v,'The contrast is below what five degrees of accuracy needs at this number of molecules. The primary effect and the receptor size trade against each other, and both have to be plausible at once.'],
  ['Accuracy of one cell (\u00b0)',v=>typeof v==='string','A single cell carries no directional information at all. The signal exists only in the average over the whole receptor, which is why these estimates run to millions of molecules.']]});

A('signal-cascade',{page:'mag_crypto',
 try:'add a cascade step and watch the amplification compound.',
 ok:'Two cooperative steps turn a five per cent difference into sixteen.',
 start:'The difference is smaller than the cell-to-cell scatter, so no single cell can report the direction. Amplification does not remove noise; it amplifies that too.',
 rules:[
  ['Amplification',v=>v>5,'Fivefold amplification or more from cooperativity alone. Each step with a Hill coefficient above one multiplies the relative difference, which is how a small primary effect becomes a usable signal.'],
  ['Signal / scatter of one cell',v=>v<2,'The difference is smaller than the cell-to-cell scatter, so no single cell can report the direction. Amplification does not remove noise; it amplifies that too.'],
  ['Cells to average for signal / scatter = 5',v=>v>100,'A hundred cells or more must be averaged. That is not a problem for a retina, and it is a reason the receptor is expected to be an array rather than a single detector.'],
  ['Scatter of one cell from the number of proteins (% of the output)',v=>v>20,'Large scatter from the finite number of proteins in a cell. Cooperative steps are sensitive to this, because they amplify fluctuations in the input as faithfully as they amplify the signal.']]});

/* Magnetism Academy: magnetite */

A('domain-size',{page:'mag_magnetite',
 try:'shrink the crystal below twenty nanometres and watch it stop remembering.',
 ok:'Fifty nanometres: a stable single domain, which is what biology builds.',
 start:'A stable single domain, which is the only size that works as a permanent needle. Magnetotactic bacteria grow crystals in precisely this window, and so does every magnetite particle proposed as a receptor. A single crystal of this size has less than kT of energy in the Earth’s field, which is why bacteria build chains rather than relying on one crystal.',
 rules:[
  ['State of the crystal',v=>typeof v==='string'&&v.indexOf('stable single domain')>=0,'A stable single domain, which is the only size that works as a permanent needle. Magnetotactic bacteria grow crystals in precisely this window, and so does every magnetite particle proposed as a receptor.'],
  ['State of the crystal',v=>typeof v==='string'&&v.indexOf('super')>=0,'Superparamagnetic: the moment flips by itself, so the crystal has no memory and cannot act as a needle. It can still respond to a field, which is the basis of the alternative receptor designs.'],
  ['State of the crystal',v=>typeof v==='string'&&(v.indexOf('vortex')>=0||v.indexOf('several')>=0),'Too large: the crystal breaks into domains that partly cancel, so the moment per unit volume falls. The useful window is only a few tens of nanometres wide.'],
  ['Energy in 50 \u00b5T / heat energy',v=>v<1,'A single crystal of this size has less than kT of energy in the Earth\u2019s field, which is why bacteria build chains rather than relying on one crystal.']]});

A('stoner-wohlfarth',{page:'mag_magnetite',
 try:'set the field at forty-five degrees and find the easiest switching angle.',
 ok:'Thirty degrees off the axis: switching at half the along-axis field.',
 start:'The switching field is hundreds of times the Earth’s field, so a geomagnetic field can turn a crystal but never remagnetize it. That separation is what the pulse experiments exploit. Close to the easiest angle, where switching takes half the along-axis field. The astroid shape of this dependence is the signature of coherent rotation in a single domain.',
 rules:[
  ['Switching field / Earth\u2019s field',v=>v>100,'The switching field is hundreds of times the Earth\u2019s field, so a geomagnetic field can turn a crystal but never remagnetize it. That separation is what the pulse experiments exploit.'],
  ['Switching field at this angle (mT)',(v,p,m)=>Math.abs(v-m['Smallest switching field, at 45\u00b0 (mT)'])<0.05*v,'Close to the easiest angle, where switching takes half the along-axis field. The astroid shape of this dependence is the signature of coherent rotation in a single domain.'],
  ['Remaining magnetization / largest value',v=>v>0.9,'Nearly all the magnetization is retained when the field is removed, which is what makes the crystal a permanent needle.'],
  ['Largest switching field, along the axis (mT)',(v,p)=>p.B<v,'The applied field never reaches the switching field, so the loop will not close. Worth raising the field range to see the whole hysteresis.']]});

A('superparamagnetism',{page:'mag_magnetite',
 try:'lower the temperature below blocking and watch the flipping stop.',
 ok:'Above the blocking temperature: the moment flips freely on this timescale.',
 start:'The moment flips faster than the measurement, so the particle looks non-magnetic on average. Blocking is a statement about timescales, not about the material: the same particle is blocked in a faster measurement. Flipping in under a microsecond, which is fast enough to show up in EPR or Mossbauer and not in a magnetometer. Which technique is used decides what the particle appears to be.',
 rules:[
  ['State in this measurement',v=>typeof v==='string'&&v.indexOf('flips freely')>=0,'The moment flips faster than the measurement, so the particle looks non-magnetic on average. Blocking is a statement about timescales, not about the material: the same particle is blocked in a faster measurement.'],
  ['Barrier / heat energy',v=>v>25,'A barrier of more than twenty-five kT, which is the usual criterion for stability over laboratory times. Below that the moment leaks away by thermal flipping.'],
  ['Time between flips at this temperature (s)',v=>typeof v==='number'&&v<1e-6,'Flipping in under a microsecond, which is fast enough to show up in EPR or Mossbauer and not in a magnetometer. Which technique is used decides what the particle appears to be.'],
  ['Blocking temperature (K)',(v,p)=>p.T<v,'Below the blocking temperature, so the moment is frozen for this measurement. Zero-field-cooled and field-cooled curves diverge at exactly this point, which is how it is measured.']]});

A('langevin-magnetization',{page:'mag_magnetite',
 try:'drop to the Earth\u2019s field and watch the alignment become almost nothing.',
 ok:'Twenty millitesla gives half alignment; the Earth\u2019s field gives a thousandth.',
 start:'Loose particles are barely aligned by the Earth’s field: under a per cent. A free particle is not a compass, which is why the bacterial chain is held rigidly by a protein filament. Tens of thousands of Bohr magnetons in one particle, which is what makes nanoparticle magnetism so different from molecular magnetism: the moments add coherently inside a single domain.',
 rules:[
  ['Alignment in the Earth\u2019s field',v=>v<0.01,'Loose particles are barely aligned by the Earth\u2019s field: under a per cent. A free particle is not a compass, which is why the bacterial chain is held rigidly by a protein filament.'],
  ['Magnetic energy / heat energy',v=>v>5,'Well into saturation, where the Langevin function flattens. Raising the field further cannot align the particles any better.'],
  ['Field where both energies are equal (mT)',(v,p)=>p.B<v/10,'The field is far below the point where magnetic and thermal energies match, so the response is linear and small: this is the susceptibility regime.'],
  ['Moment of one particle (Bohr magnetons)',v=>v>1e4,'Tens of thousands of Bohr magnetons in one particle, which is what makes nanoparticle magnetism so different from molecular magnetism: the moments add coherently inside a single domain.']]});

A('magnetosome-chain',{page:'mag_magnetite',
 try:'shorten the chain and watch the alignment fall away.',
 ok:'Twenty crystals: fourteen kT in the Earth\u2019s field and a firm alignment.',
 start:'Ten kT or more in the Earth’s field, which is what the chain is for: it adds the moments of many crystals so that one cell can be turned by a fifty microtesla field. Fewer than ten crystals suffice for a usable alignment, and real bacteria build twenty to forty. The margin is deliberate: the chain also has to survive division.',
 rules:[
  ['Magnetic energy / heat energy',v=>v>10,'Ten kT or more in the Earth\u2019s field, which is what the chain is for: it adds the moments of many crystals so that one cell can be turned by a fifty microtesla field.'],
  ['Crystals for an alignment of 0.67 in 50 \u00b5T',v=>v<10,'Fewer than ten crystals suffice for a usable alignment, and real bacteria build twenty to forty. The margin is deliberate: the chain also has to survive division.'],
  ['Typical angle to the field (\u00b0)',v=>v>40,'The cell wanders far from the field direction, so this chain is too short or the field too weak. Magnetotaxis needs the alignment to beat rotational diffusion.'],
  ['Energy that holds the chain / heat energy',v=>v>1000,'The chain is held together thousands of times more strongly than thermal energy could break it, which is why the crystals stay in line and the cell can be a rigid needle.']]});

A('magnetotaxis',{page:'mag_magnetite',
 try:'turn the field off and watch the cells forget which way they were going.',
 ok:'Forty-five microns a second along the field, close to the theory.',
 start:'The cell turns into the field faster than diffusion can randomize it, which is the condition for magnetotaxis. Both times are of order a second, which is why the moment has to be as large as it is. The simulated speed matches the Langevin prediction, which is a useful check: the alignment statistics of a swimming cell are the same as those of a particle in a field.',
 rules:[
  ['Time to turn into the field (s)',(v,p,m)=>v<m['Time to forget the direction without a field (s)'],'The cell turns into the field faster than diffusion can randomize it, which is the condition for magnetotaxis. Both times are of order a second, which is why the moment has to be as large as it is.'],
  ['Mean speed along the field, simulation (\u00b5m/s)',(v,p,m)=>Math.abs(v-m['Theory: v \u00b7 L(MB/kT) (\u00b5m/s)'])<0.1*v,'The simulated speed matches the Langevin prediction, which is a useful check: the alignment statistics of a swimming cell are the same as those of a particle in a field.'],
  ['Magnetic energy / heat energy',v=>v<1,'Less than kT, so the cells are barely aligned and swim nearly at random. Magnetotaxis is not a sense of direction here; it is a bias.'],
  ['Mean speed along the field, simulation (\u00b5m/s)',(v,p)=>p.B===0,'With no field the net speed along any axis averages to nothing, however fast the cells swim. The experiment that shows magnetotaxis is this one with the magnet taken away.']]});

A('torque-channel',{page:'mag_magnetite',
 try:'lengthen the lever arm and watch the force on the gate grow.',
 ok:'A hundred and twenty piconewton-nanometres of torque: enough to bias a channel.',
 start:'More than ten kT of torque in the Earth’s field, which is the attraction of the magnetite hypothesis: it needs no coherence, no light and no quantum argument, only a crystal and a lever. The thermal fluctuation of the tether exceeds the magnetic force on the gate, so a single channel cannot report the direction. Averaging over many channels is what recovers it.',
 rules:[
  ['Torque / heat energy',v=>v>10,'More than ten kT of torque in the Earth\u2019s field, which is the attraction of the magnetite hypothesis: it needs no coherence, no light and no quantum argument, only a crystal and a lever.'],
  ['Heat trembling of the tether (pN)',(v,p,m)=>v>m['Largest force on the gate (pN)'],'The thermal fluctuation of the tether exceeds the magnetic force on the gate, so a single channel cannot report the direction. Averaging over many channels is what recovers it.'],
  ['Smallest direction change that all channels can report (\u00b0)',v=>v<5,'Better than five degrees from a thousand channels, which would be a serviceable compass. The averaging, not the primary torque, is doing most of the work.'],
  ['Change of the open share between the extremes (%)',v=>v<2,'Only a couple of per cent change in opening between the two extreme orientations. A stiffer tether or a longer lever would help, and both have anatomical limits.']]});

A('intensity-receptor',{page:'mag_magnetite',
 try:'reduce the cells and watch the detectable change in field grow.',
 ok:'Twenty nanotesla detectable: a magnetic map would need about seven kilometres.',
 start:'Better than a thousandth of the field, which is the sensitivity a magnetic map would require. Birds are reported to detect changes of this order, and this is the arithmetic of whether that is plausible. Within twenty kilometres, which would make a usable positional signal against the natural gradient of the field. Anything much coarser and the map is no map.',
 rules:[
  ['As a share of the field (%)',v=>v<0.1,'Better than a thousandth of the field, which is the sensitivity a magnetic map would require. Birds are reported to detect changes of this order, and this is the arithmetic of whether that is plausible.'],
  ['Distance for this change at 3 nT/km (km)',v=>v<20,'Within twenty kilometres, which would make a usable positional signal against the natural gradient of the field. Anything much coarser and the map is no map.'],
  ['Smallest change for one cell (nT)',(v,p,m)=>v>100*m['Smallest change of the field that all cells can report (nT)'],'A single cell is a hundred times worse than the array, because the noise averages down as the square root of the number of independent measurements.'],
  ['Mean alignment',v=>v>0.95,'Nearly fully aligned, which is bad for an intensity receptor: a saturated response has no sensitivity left. The best place to sit is on the steep part of the Langevin curve.']]});

A('pulse-experiment',{page:'mag_magnetite',
 try:'reduce the pulse below the switching field and watch the reversals stop.',
 ok:'A hundred millitesla pulse reverses nearly half the crystals.',
 start:'Nearly half the crystals reversed, which is what a strong pulse does to a randomly oriented population. Pulse remagnetization changes the behaviour of birds, and nothing but magnetite should care about it. The population is left with a large net moment where it had none, which is the magnetic signature the behavioural experiments are built on.',
 rules:[
  ['Pulse against the switching field',v=>v<1,'The pulse is weaker than the typical switching field, so few crystals reverse and the experiment has no effect to interpret. The strong-pulse experiments use fields of a hundred millitesla for exactly this reason.'],
  ['Crystals reversed by the pulse (%)',v=>v>40,'Nearly half the crystals reversed, which is what a strong pulse does to a randomly oriented population. Pulse remagnetization changes the behaviour of birds, and nothing but magnetite should care about it.'],
  ['Pulse for 90 % of the possible reversals (mT)',(v,p)=>p.B<v,'The pulse is below what would reverse nine tenths of the crystals, so the treatment is partial. A dose-response in pulse strength is the cleanest version of this experiment.'],
  ['Net moment after',v=>Math.abs(v)>0.8,'The population is left with a large net moment where it had none, which is the magnetic signature the behavioural experiments are built on.']]});

A('iron-protein-limits',{page:'mag_magnetite',
 try:'switch to magnetite of the same size and watch the factor of ten thousand appear.',
 ok:'Ferritin is ten thousand times short of one kT: no receptor here.',
 start:'Short of kT by a factor of a hundred or more. Ferritin and iron-sulfur clusters are often proposed as magnetoreceptors, and this is why they do not work: the iron is antiferromagnetically ordered, so the moments cancel instead of adding. Two such proteins attract each other a millionth of kT or less, so they will not assemble into anything. Whatever iron-rich structures are seen in tissue, this rules out their being held together magnetically.',
 rules:[
  ['Factor missing to 1 kT',v=>v>100,'Short of kT by a factor of a hundred or more. Ferritin and iron-sulfur clusters are often proposed as magnetoreceptors, and this is why they do not work: the iron is antiferromagnetically ordered, so the moments cancel instead of adding.'],
  ['Factor missing to 1 kT',v=>v<2,'Within reach of kT, which only happens for ferrimagnetic ordering: the same iron atoms in magnetite rather than in ferritin. Ordering, not the amount of iron, is what decides.'],
  ['Magnetic moment in this field (Bohr magnetons)',v=>v>1000,'Thousands of Bohr magnetons, which means the moments are adding coherently. That is magnetite, not a protein with iron in it.'],
  ['Attraction of two proteins / heat energy',v=>v<1e-6,'Two such proteins attract each other a millionth of kT or less, so they will not assemble into anything. Whatever iron-rich structures are seen in tissue, this rules out their being held together magnetically.']]});

A('cluster-membrane',{page:'mag_magnetite',
 try:'soften the cluster and watch the field deform it.',
 ok:'A slight elongation: the magnetic Bond number is of order one.',
 start:'Less than kT even for a micron-sized cluster, so thermal motion dominates its shape. The soft-cluster proposals need the energy to beat kT before anything else about them matters. The deformation gains a hundredth of kT, so it will be swamped by thermal fluctuations of the same interface. The signal and the noise come from the same softness.',
 rules:[
  ['Magnetic energy / heat energy',v=>v<1,'Less than kT even for a micron-sized cluster, so thermal motion dominates its shape. The soft-cluster proposals need the energy to beat kT before anything else about them matters.'],
  ['Magnetic Bond number',v=>v>1,'Magnetic stress exceeds surface tension, so the cluster really does deform in the field. That is the premise of the deformable-cluster receptor, and it needs a very soft interface.'],
  ['Length / width in the field',v=>v>1.2,'A twenty per cent elongation, which a cell could plausibly detect through its membrane. Whether anything in a cell is this soft is the open question.'],
  ['Energy gained by the change of shape / heat energy',v=>v<0.01,'The deformation gains a hundredth of kT, so it will be swamped by thermal fluctuations of the same interface. The signal and the noise come from the same softness.']]});

/* Magnetism Academy: behavioural experiments */

A('rayleigh-test',{page:'mag_behaviour',
 try:'send half the animals the opposite way and watch the mean vector collapse.',
 ok:'Oriented: a mean vector long enough to beat chance at twenty animals.',
 start:'Oriented: a mean vector long enough to beat chance at twenty animals.',
 rules:[
  ['Result',v=>typeof v==='string'&&v.indexOf('oriented')<0,'Not oriented by this test. Note what that does and does not mean: the Rayleigh test asks whether the headings have a single preferred direction, and a bimodal or axial distribution fails it while being perfectly non-random.'],
  ['p-value for an axis',(v,p,m)=>typeof v==='number'&&typeof m['p-value of the Rayleigh test']==='number'&&v<m['p-value of the Rayleigh test'],'The doubled-angle test beats the ordinary one, so the distribution is axial rather than unimodal. An inclination compass is axial by nature, which makes this the right test for it.'],
  ['Length r of the mean vector',v=>v<0.3,'A short mean vector, so the headings are widely scattered. With fifteen or twenty animals that usually means no significant orientation whatever the mean direction looks like.'],
  ['95 % range of the mean (\u00b1 \u00b0)',v=>v>40,'A confidence interval wider than forty degrees, so the mean direction is barely pinned down even if the test is significant. Significance and precision are separate questions.']]});

A('group-comparison',{page:'mag_behaviour',
 try:'scatter the treatment group and watch the test lose its power.',
 ok:'The groups differ: a hundred and twenty degree turn, clear by both tests.',
 start:'The parametric test gives a much smaller p-value than the permutation test, which is a warning: the Watson-Williams test assumes both groups are concentrated and equally so, and it is optimistic when they are not.',
 rules:[
  ['Result',v=>typeof v==='string'&&v.indexOf('no ')>=0,'No detectable difference between the groups. With fifteen animals each and this much scatter, a real turn of forty or fifty degrees would often be missed: the sample-size experiment makes that explicit.'],
  ['p-value, Watson\u2013Williams F-test',(v,p,m)=>typeof v==='number'&&typeof m['p-value from shuffling']==='number'&&v<0.3*m['p-value from shuffling'],'The parametric test gives a much smaller p-value than the permutation test, which is a warning: the Watson-Williams test assumes both groups are concentrated and equally so, and it is optimistic when they are not.'],
  ['r, control and treatment',(v,p)=>Math.min(p.k,p.j)<0.7,'One group is barely oriented, so a comparison of mean directions is on thin ground. The question becomes whether the treatment abolished the orientation rather than turned it.'],
  ['Difference (\u00b0)',(v,p)=>Math.abs(Math.abs(v)-Math.abs(p.d))>30,'The measured turn is well off the true one, which is sampling noise on circular data. Reporting a mean turn without its confidence interval hides exactly this.']]});

A('orientation-cage',{page:'mag_behaviour',
 try:'compare the two p-values and see what pseudoreplication buys you.',
 ok:'Twelve birds, three nights each, analysed one value per bird.',
 start:'A long second-order vector, so the birds agree with each other as well as with themselves. That is the result an Emlen funnel experiment is looking for.',
 rules:[
  ['p-value if every night is counted as independent (wrong)',(v,p,m)=>v!==m['p-value, one value per bird'],'The two p-values differ, and the lower one is wrong. Several nights from one bird are not independent observations: the second-order analysis, one mean vector per bird, is the honest one, and the literature contains both.'],
  ['Birds with enough activity',(v,p)=>typeof v==='number'&&v<p.b,'Some birds did not scratch enough to be counted. Where that threshold is set is a real analytical choice, and it is rarely pre-registered.'],
  ['Second-order vector length',v=>v>0.7,'A long second-order vector, so the birds agree with each other as well as with themselves. That is the result an Emlen funnel experiment is looking for.'],
  ['r of the birds',v=>v<0.4,'The birds disagree with one another. Averaging within birds and then across them is what separates individual consistency from group orientation, and here only the first could be present.']]});

A('sample-size',{page:'mag_behaviour',
 try:'read off how many animals eighty per cent power would need.',
 ok:'Fifteen animals give a forty per cent chance of detecting this orientation.',
 start:'Less than an even chance of detecting an orientation that is really there. Much of this literature runs at this power, which means both failures to replicate and inflated published effects are expected. Fewer animals than eighty per cent power needs. For magnetoreception that matters more than usual, because the experiments are slow and the effects are weak.',
 rules:[
  ['Chance to detect the direction (%)',v=>v<50,'Less than an even chance of detecting an orientation that is really there. Much of this literature runs at this power, which means both failures to replicate and inflated published effects are expected.'],
  ['Animals for a chance of 80 %, about',(v,p)=>p.n<v,'Fewer animals than eighty per cent power needs. For magnetoreception that matters more than usual, because the experiments are slow and the effects are weak.'],
  ['Mean vector length of the successful tests',(v,p,m)=>v>1.2*m['True vector length'],'The significant experiments overstate the effect, because only the lucky samples pass the threshold. This is the winner\u2019s curse, and the replication experiment follows it through.'],
  ['Chance to detect the direction (%)',v=>v>90,'Well powered, which is the condition under which a failure to replicate actually means something.']]});

A('field-control',{page:'mag_behaviour',
 try:'shrink the coils and watch the usable volume shrink with them.',
 ok:'A thirty-centimetre usable ball with a one per cent field tolerance.',
 start:'The uniform region is less than half the coil radius, which is the usual geometry: a Helmholtz pair is uniform only near its centre, and the animal has to stay in that part.',
 rules:[
  ['Radius of the usable ball (m)',(v,p)=>v<0.5*p.R,'The uniform region is less than half the coil radius, which is the usual geometry: a Helmholtz pair is uniform only near its centre, and the animal has to stay in that part.'],
  ['Largest error of the total field there (nT)',v=>v>500,'More than half a microtesla of variation across the usable volume, which is larger than many of the field changes these experiments are testing. The control has to be finer than the effect.'],
  ['Currents: north, east, vertical (A)',(v,p)=>p.f>100,'A field well above the Earth\u2019s, which needs large currents and brings heat and vibration with it. Those are the confounds a double-blind design has to exclude.'],
  ['Wire for one pair (m)',v=>v>1000,'A kilometre of wire per pair. Worth noting that the coils themselves are an experimental object: their noise, their warmth and their visibility all have to be controlled for.']]});

A('radio-screening',{page:'mag_behaviour',
 try:'make the gaps larger and watch them set the shielding, not the metal.',
 ok:'Sixty decibels of damping, set by the gaps rather than the aluminium.',
 start:'The gaps, not the metal, set the shielding. This is the practical lesson of screened-hut experiments: a seam or a cable entry undoes any amount of thickness. The static field passes through almost unchanged, which is what these screens are for: they remove radio-frequency noise while leaving the geomagnetic field for the bird to use.',
 rules:[
  ['Limit set by the gaps (dB)',(v,p,m)=>v<=m['Damping (dB)']+0.01,'The gaps, not the metal, set the shielding. This is the practical lesson of screened-hut experiments: a seam or a cable entry undoes any amount of thickness.'],
  ['Steady field inside / outside',v=>v>0.99,'The static field passes through almost unchanged, which is what these screens are for: they remove radio-frequency noise while leaving the geomagnetic field for the bird to use.'],
  ['Skin depth (mm)',(v,p)=>v>p.d,'The skin depth exceeds the thickness, so the screen is thin at this frequency and the damping is poor. Low frequencies are the hard ones to shield.'],
  ['Damping starts at about (Hz)',v=>v>1000,'The screen only begins to work above a kilohertz. Experiments that report effects of broadband noise from tens of kilohertz upwards are testing a range this kind of screen does cover.']]});

A('clock-shift',{page:'mag_behaviour',
 try:'set the sun compass weight to zero and watch the shifted birds stop deviating.',
 ok:'A six-hour clock shift turns the birds by thirty degrees, implying a mixed compass.',
 start:'A large predicted deviation if the sun compass were used alone. The clock shift is the classic dissociation experiment: a bird on a magnetic compass is unaffected by it, and a bird on a sun compass is not.',
 rules:[
  ['Weight of the sun from the data (%)',(v,p)=>Math.abs(v-p.w)>25,'The weight recovered from the data is well off the true one, which is ordinary sampling noise on fifteen birds. Clock-shift experiments need large groups for this reason.'],
  ['Expected error with the sun compass alone (\u00b0)',v=>Math.abs(v)>60,'A large predicted deviation if the sun compass were used alone. The clock shift is the classic dissociation experiment: a bird on a magnetic compass is unaffected by it, and a bird on a sun compass is not.'],
  ['Measured difference of the groups (\u00b0)',v=>Math.abs(v)<10,'Almost no deviation, which points to a magnetic rather than a solar compass on this release. The same birds often shift in one season and not another.'],
  ['Height of the sun (\u00b0)',v=>v>70,'The sun is nearly overhead, where its azimuth moves very fast and the compass is least reliable. Clock shifts near noon are hard to interpret for this reason.']]});

A('virtual-displacement',{page:'mag_behaviour',
 try:'reduce the displacement until the animals can no longer notice it.',
 ok:'A thousand-kilometre virtual move: every animal notices and the group turns.',
 start:'Declination changes much more than inclination over this displacement. Which component the animal reads is the interesting question, and a displacement that moves them together cannot answer it.',
 rules:[
  ['Animals that notice the change (%)',v=>v<50,'Fewer than half the animals can resolve the change, so a null result would say nothing about whether they use a magnetic map. The displacement has to exceed the sensory threshold before the test means anything.'],
  ['Change of the declination (\u00b0)',(v,p,m)=>Math.abs(v)>2*Math.abs(m['Change of the inclination (\u00b0)']),'Declination changes much more than inclination over this displacement. Which component the animal reads is the interesting question, and a displacement that moves them together cannot answer it.'],
  ['Measured turn of the group (\u00b0)',v=>Math.abs(v)<15,'The group barely turned, which is the outcome that distinguishes a magnetic map from a magnetic compass: compass-only animals keep their inherited course wherever the field says they are.'],
  ['Change of the field strength (\u00b5T)',v=>Math.abs(v)<0.2,'A very small change in intensity. Worth checking against the animal\u2019s reported threshold before reading anything into the result.']]});

A('vector-migration',{page:'mag_behaviour',
 try:'add a side wind and watch the whole cohort miss the goal.',
 ok:'Two fifths of the birds reach the goal area on an inherited course alone.',
 start:'The scatter matches the random-walk estimate, which is the point: night-to-night error adds in quadrature, so twenty legs give about four and a half times the error of one.',
 rules:[
  ['Birds that reach the goal area (%)',v=>v<25,'Most birds miss. A clock-and-compass programme with no correction accumulates error as the square root of the number of legs, which is why first-year birds scatter and experienced ones do not.'],
  ['Sideways scatter at the end (km)',(v,p,m)=>Math.abs(v-m['Sideways scatter, simple estimate (km)'])<0.2*v,'The scatter matches the random-walk estimate, which is the point: night-to-night error adds in quadrature, so twenty legs give about four and a half times the error of one.'],
  ['Mean sideways shift (km)',v=>Math.abs(v)>200,'A large systematic shift, from wind drift or from a constant error in the inherited course. Systematic error does not average out over the journey; it accumulates in proportion to it.'],
  ['Progress along the course / way flown',v=>v<0.85,'Much of the flying is wasted on the sideways component. A compass error costs distance as well as accuracy.']]});

A('natal-homing',{page:'mag_behaviour',
 try:'drift the field since birth and watch the arrivals shift along the coast.',
 ok:'Most turtles arrive within fifty kilometres of the natal beach.',
 start:'A tight arrival distribution, which needs both a fine inclination sense and a steady gradient to read it against.',
 rules:[
  ['Shift expected from the drift of the field (km)',v=>Math.abs(v)>50,'The field has drifted since the animal imprinted, which would move the remembered contour along the coast. Turtle nesting distributions do shift with secular variation, which is among the better evidence for magnetic imprinting.'],
  ['Within 50 km of the beach (%)',v=>v<50,'Fewer than half arrive near the beach. A single contour gives a line rather than a point, so a one-coordinate strategy is always approximate.'],
  ['Turtles that reach the coast (%)',v=>v<80,'Many do not reach the coast at all within the time allowed. Worth checking whether the limit is the sensory error or simply the swimming speed over this distance.'],
  ['Scatter along the coast (km)',v=>v<30,'A tight arrival distribution, which needs both a fine inclination sense and a steady gradient to read it against.']]});

A('choice-test',{page:'mag_behaviour',
 try:'add a hidden cue and watch the detection rate rise without any magnetic sense.',
 ok:'Five of eight animals pass, with less than a third of a false positive expected.',
 start:'Five of eight animals pass, with less than a third of a false positive expected.',
 rules:[
  ['Expected above the limit by chance alone',(v,p,m)=>typeof m['Animals above this limit']==='string'&&v>1,'More than one animal is expected to pass by chance, so counting successful individuals is not evidence by itself. Conditioning experiments in magnetoreception have a long history of exactly this problem.'],
  ['Detection rate from the data (%)',(v,p)=>p.b>0&&v>p.t,'The apparent detection rate exceeds the true one, because a hidden cue is doing part of the work. Unintended cues are the standard explanation for conditioning results that will not replicate.'],
  ['Correct answers, all animals (%)',(v,p,m)=>v-m['Chance level (%)']<5,'Barely above chance overall. Conditioning animals to a magnetic stimulus has succeeded only rarely, and the successes are the ones with the most careful cue control.'],
  ['Chance that one animal succeeds (%)',v=>v<30,'Any single animal is unlikely to pass even with a real sense, so a study reporting a few successes out of many animals needs the group analysis, not the individual one.']]});

A('replication',{page:'mag_behaviour',
 try:'increase the analyses tried per study and watch the published truth rate fall.',
 ok:'Only a quarter of positive reports are true, and repeats rarely succeed.',
 start:'Most published positive results are false. With few true hypotheses, low power and some analytical flexibility, that is the arithmetic rather than a complaint: Ioannidis made this argument in 2005 and magnetoreception has the ingredients in full. Published effects are inflated well above the real size, because only the large sample estimates clear significance. A replication powered on the published effect is therefore underpowered for the real one.',
 rules:[
  ['Positive reports that are true (%)',v=>v<50,'Most published positive results are false. With few true hypotheses, low power and some analytical flexibility, that is the arithmetic rather than a complaint: Ioannidis made this argument in 2005 and magnetoreception has the ingredients in full.'],
  ['Published size of true effects / real size',v=>v>1.5,'Published effects are inflated well above the real size, because only the large sample estimates clear significance. A replication powered on the published effect is therefore underpowered for the real one.'],
  ['Chance that a repeat with the same size succeeds (%)',v=>v<30,'A direct repeat at the same sample size usually fails, even where the effect is real. That is a statement about power, not about the original finding.'],
  ['Chance to find a true effect (%)',v=>v<50,'Under half the true effects are found at all. Raising the sample size does more for this field than any amount of argument about mechanism.']]});

/* Magnetism Academy: the Earth's field */

A('dipole-field',{page:'mag_earth',
 try:'move to the magnetic equator and watch the inclination go to zero.',
 ok:'Fifty degrees of latitude: a steep inclination and a weak horizontal field.',
 start:'Fifty degrees of latitude: a steep inclination and a weak horizontal field.',
 rules:[
  ['Inclination (\u00b0)',v=>Math.abs(v)<5,'Near the magnetic equator, where the field line is horizontal. An inclination compass gives no information about which way is poleward here, and birds crossing the equator have to solve that.'],
  ['Inclination (\u00b0)',v=>Math.abs(v)>80,'Nearly vertical field, so the horizontal component is tiny and an ordinary compass is useless. Both effects matter: polar navigation is hard for instruments and for animals.'],
  ['Horizontal part (\u00b5T)',(v,p,m)=>v<0.3*m['Total field (\u00b5T)'],'The horizontal component is a small part of the total, which is what a steep inclination means. An inclination compass reads the angle to the field line and does not need the horizontal part at all.'],
  ['Total field (\u00b5T)',(v,p,m)=>Math.abs(v-2*m['Field at the equator (\u00b5T)'])<1,'Twice the equatorial value, which is the dipole formula at the pole: the field is strongest where the lines converge.']]});

A('field-elements',{page:'mag_earth',
 try:'compare the real field with the dipole part alone.',
 ok:'Frankfurt in 2025: 49 microtesla, 66 degrees of inclination, a small declination.',
 start:'Frankfurt in 2025: 49 microtesla, 66 degrees of inclination, a small declination.',
 rules:[
  ['Dipole part alone: F (\u00b5T)',(v,p,m)=>Math.abs(v-m['Total field F (\u00b5T)'])>2,'The real field differs from the dipole by more than two microtesla, which is the non-dipole part. It is what makes a magnetic map possible at all: a pure dipole gives latitude and nothing else.'],
  ['Change of F per year (nT)',v=>Math.abs(v)>50,'The field here is changing by more than fifty nanotesla a year. An animal that imprints on a magnetic address and returns years later arrives at a shifted place, which the secular-drift experiment follows up.'],
  ['Declination D (\u00b0, east positive)',v=>Math.abs(v)>15,'A large declination, so magnetic and true north differ noticeably. Anyone using a magnetic compass for real navigation has to correct for it, and it changes from year to year.'],
  ['Horizontal field H (\u00b5T)',v=>v<15,'A weak horizontal field, which makes a compass needle sluggish and an inclination compass comparatively better off.']]});

A('world-map',{page:'mag_earth',
 try:'switch to the difference from the dipole and look at the South Atlantic.',
 ok:'A field from 22 to 67 microtesla, with the poles well away from the geographic ones.',
 start:'The weakest field sits over the South Atlantic, where the anomaly brings the inner radiation belt low enough to disturb satellites. The same anomaly is the largest departure from a dipole anywhere. The north dip pole has moved hundreds of kilometres in recent decades, fast enough that aviation charts are reissued for it. That drift is the secular variation an imprinting animal would face.',
 rules:[
  ['Place of the weakest field',(v,p)=>typeof v==='string'&&typeof p.w==='string'&&p.w.indexOf('Total')>=0,'The weakest field sits over the South Atlantic, where the anomaly brings the inner radiation belt low enough to disturb satellites. The same anomaly is the largest departure from a dipole anywhere.'],
  ['Magnetic pole in the north (I = 90\u00b0)',(v,p)=>p.y>2000,'The north dip pole has moved hundreds of kilometres in recent decades, fast enough that aviation charts are reissued for it. That drift is the secular variation an imprinting animal would face.'],
  ['Dipole moment (10\u00b2\u00b2 A m\u00b2)',(v,p)=>p.y<1950,'The dipole moment was larger a century ago: it has been falling by about five per cent a century, which is part of what prompts the recurring talk of a reversal.'],
  ['Strongest field (\u00b5T)',(v,p)=>p.h>1000,'High above the surface the field is weaker and smoother, because the non-dipole terms fall off faster with distance than the dipole does.']]});

A('inclination-compass',{page:'mag_earth',
 try:'reverse the vertical component alone and watch the two compasses disagree.',
 ok:'In the natural field a polarity and an inclination compass agree.',
 start:'In the natural field a polarity and an inclination compass agree.',
 rules:[
  ['Do both agree?',v=>typeof v==='string'&&v.indexOf('yes')<0,'The two compasses now disagree, which is the diagnostic experiment: reverse the vertical component alone and a bird with an inclination compass turns round while a bird with a polarity compass does not. Wiltschko did this in 1972, and it is why birds are said to have an inclination compass.'],
  ['Inclination in the test (\u00b0)',v=>Math.abs(v)<5,'A horizontal field, where an inclination compass has no axis to work with. Birds are disoriented in a horizontal field, which fits.'],
  ['Heading with an inclination compass',(v,p)=>typeof p.v==='string'&&p.v.indexOf('Horizon')>=0,'With the field laid horizontal the inclination compass fails entirely, while a polarity compass would still work. The two predictions separate cleanly here.'],
  ['Vertical part, down positive (\u00b5T)',v=>v<0,'The vertical component points upwards, which happens naturally in the southern hemisphere. An inclination compass reads "poleward" either way, which is exactly its virtue and its limitation.']]});

A('magnetic-map',{page:'mag_earth',
 try:'narrow the angle between the gradients and watch the position error explode.',
 ok:'A bicoordinate fix good to tens of kilometres north-south, hundreds east-west.',
 start:'The two gradients are nearly parallel, so the fix is badly conditioned: the animal knows its position along one line and hardly at all across it. Intensity and inclination both increase polewards, which is the fundamental problem with a magnetic map.',
 rules:[
  ['Angle between the two gradients (\u00b0)',v=>v<20,'The two gradients are nearly parallel, so the fix is badly conditioned: the animal knows its position along one line and hardly at all across it. Intensity and inclination both increase polewards, which is the fundamental problem with a magnetic map.'],
  ['Position error east\u2013west (km)',(v,p,m)=>v>5*m['Position error north\u2013south (km)'],'The east-west error is many times the north-south one, for exactly that reason. A magnetic map gives latitude well and longitude poorly, which matches what animals appear to do.'],
  ['Position error north\u2013south (km)',v=>v<20,'Better than twenty kilometres north-south, which would be a useful fix. It needs a sensory resolution of a fraction of a degree in inclination.'],
  ['Gradient of the field (nT/km)',v=>v<1,'A gradient under a nanotesla per kilometre, so a hundred-nanotesla sense resolves only hundreds of kilometres. The gradient, not the sensitivity alone, sets what is possible.']]});

A('secular-drift',{page:'mag_earth',
 try:'lengthen the time before the return and watch the address drift further.',
 ok:'A twenty-year absence moves the magnetic address nearly sixty kilometres.',
 start:'The magnetic address has moved tens of kilometres while the animal was away. Turtle nesting distributions shift with the field in just this way, which is among the better pieces of evidence that the imprint is magnetic. Inclination and intensity drift the same way here, so they cannot be used to correct one another. Where they drift oppositely the animal could in principle hold its position.',
 rules:[
  ['Shift of the point with the same I and F (km)',v=>v>50,'The magnetic address has moved tens of kilometres while the animal was away. Turtle nesting distributions shift with the field in just this way, which is among the better pieces of evidence that the imprint is magnetic.'],
  ['Shift per year (km)',v=>v>3,'More than three kilometres a year, which is fast enough that a long-lived animal has to update its imprint or accept the error. Either answer is interesting.'],
  ['North\u2013south shift of the inclination alone (km)',(v,p,m)=>v*m['North\u2013south shift of the field strength alone (km)']>0,'Inclination and intensity drift the same way here, so they cannot be used to correct one another. Where they drift oppositely the animal could in principle hold its position.'],
  ['Change of the inclination at the birthplace (\u00b0)',v=>Math.abs(v)>1,'More than a degree of inclination change at the birthplace, which is far larger than the sensory thresholds these animals are credited with.']]});

A('magnetic-anomaly',{page:'mag_earth',
 try:'bury the body deeper and watch the anomaly broaden and fade.',
 ok:'A 170 nanotesla anomaly, about a third of a per cent of the Earth\u2019s field.',
 start:'The width of the anomaly recovers the depth, which is the basic rule of magnetic prospecting: a buried body cannot be narrower than it is deep, so the half-width is a depth estimate.',
 rules:[
  ['Depth from the width, about (m)',(v,p)=>Math.abs(v-p.d)<0.3*p.d,'The width of the anomaly recovers the depth, which is the basic rule of magnetic prospecting: a buried body cannot be narrower than it is deep, so the half-width is a depth estimate.'],
  ['Share of the Earth\u2019s field (%)',v=>v>1,'More than a per cent of the Earth\u2019s field, which is a strong anomaly. Natural anomalies of this size exist over iron ore and disrupt both compasses and, reportedly, homing pigeons.'],
  ['Largest change of the inclination (\u00b0)',v=>v>0.5,'The anomaly tilts the field by more than half a degree, which is larger than the resolution a magnetic map would need. Local geology is the noise floor of any map hypothesis.'],
  ['Highest value (nT)',v=>v<10,'Under ten nanotesla, which is below the daily variation and would be lost in it without careful base-station correction.']]});

A('daily-variation',{page:'mag_earth',
 try:'add a magnetic storm and watch the position error grow by a factor of ten.',
 ok:'Forty nanotesla of quiet daily change: about six kilometres of position error.',
 start:'The field is much quieter at night, which is where the ionospheric current system goes. Night migration is better for a magnetic map as well as safer from predators, and that coincidence is often noted. The ordinary daily variation is worth more than ten kilometres of position. Any map sense has to average over hours or correct for the time of day.',
 rules:[
  ['Typical error at night (km)',(v,p,m)=>v<0.2*m['Typical error of the position (km)'],'The field is much quieter at night, which is where the ionospheric current system goes. Night migration is better for a magnetic map as well as safer from predators, and that coincidence is often noted.'],
  ['Largest error of the position (km)',v=>v>50,'More than fifty kilometres of apparent position error, which is a storm rather than a quiet day. Homing performance does degrade during magnetic storms, and that is one of the field\u2019s more robust observations.'],
  ['Distance equal to the quiet daily change (km)',v=>v>10,'The ordinary daily variation is worth more than ten kilometres of position. Any map sense has to average over hours or correct for the time of day.'],
  ['Typical error of the position (km)',(v,p)=>p.w>12,'Averaging over half a day or more would smooth the daily variation, at the price of not knowing where you are until the following day.']]});

A('compass-needle',{page:'mag_earth',
 try:'shrink the needle until thermal trembling matters.',
 ok:'A three-second swing, and thermal trembling a hundred-thousandth of a degree.',
 start:'A three-second swing, and thermal trembling a hundred-thousandth of a degree.',
 rules:[
  ['Turning energy / heat energy, mB/kT',v=>v<100,'The needle is small enough that thermal energy is within a hundredfold of the magnetic energy, so it trembles visibly. This is the bridge between a laboratory compass and a magnetosome chain: the same physics, a factor of a trillion apart in size.'],
  ['Trembling from heat (\u00b0 rms)',v=>v>1,'More than a degree of thermal trembling, so the needle cannot resolve a direction better than that. No amount of better bearings helps.'],
  ['Period from this start angle, no friction (s)',(v,p,m)=>v>1.2*m['Period of small swings (s)'],'The large starting angle lengthens the period well beyond the small-swing value, which is the pendulum\u2019s anharmonicity. Compass needles are read at rest for this reason.'],
  ['Period of small swings (s)',(v,p)=>p.Q<2,'Very little damping, so the needle will swing for a long time before settling. Real compasses are damped close to critical, which is a compromise between settling time and overshoot.']]});

A('dynamo-reversals',{page:'mag_earth',
 try:'nudge the starting value by a millionth and watch the two runs diverge.',
 ok:'Thirty-five reversals, at irregular intervals, from a deterministic model.',
 start:'Two runs differing by a millionth separate completely well before the end. That is chaos, and it is why the next reversal cannot be predicted: the equations are deterministic and the behaviour is not forecastable.',
 rules:[
  ['Two runs differ clearly after',(v,p)=>typeof v==='number'&&p.t>2*v,'Two runs differing by a millionth separate completely well before the end. That is chaos, and it is why the next reversal cannot be predicted: the equations are deterministic and the behaviour is not forecastable.'],
  ['Mean time between reversals',(v,p,m)=>m['Longest time without a reversal']>3*v,'The longest quiet interval is several times the mean, which is the character of the real record too: superchrons of tens of millions of years sit among reversals every few hundred thousand.'],
  ['Reversals',v=>v===0,'No reversals in this run. Whether a dynamo reverses depends on where it sits in parameter space, and the Earth\u2019s has done both.'],
  ['Steady currents',(v,p)=>p.a<1,'With little difference between the disc rates the dynamo settles to steady currents rather than reversing. The asymmetry is what drives the oscillation.']]});

A('paleomagnetism',{page:'mag_earth',
 try:'flatten the inclination as sediments do and watch the latitude come out wrong.',
 ok:'Twenty samples give the palaeolatitude to within a few degrees.',
 start:'Twenty samples give the palaeolatitude to within a few degrees.',
 rules:[
  ['Latitude from the mean (\u00b0)',(v,p,m)=>Math.abs(v-m['True latitude (\u00b0)'])<3,'The palaeolatitude comes back within a few degrees. The dipole formula connecting inclination to latitude is what makes the whole subject possible, and it assumes the field averages to an axial dipole over time.'],
  ['Latitude from the mean (\u00b0)',(v,p,m)=>Math.abs(v-m['True latitude (\u00b0)'])>8,'The recovered latitude is well off. Inclination flattening in sediments does exactly this, and it biased early reconstructions towards the equator until it was understood.'],
  ['Radius of the 95 % circle (\u00b0)',v=>v>15,'A confidence circle wider than fifteen degrees, which is too coarse for a tectonic reconstruction. More samples or better-behaved rock are the only remedies.'],
  ['Mean declination (\u00b0)',(v,p)=>Math.abs(p.d)>10&&Math.abs(v-p.d)<4,'The declination recovers the rotation of the block closely, which is information the inclination cannot give: one component for latitude, the other for rotation.']]});

/* Magnetism Academy: induction and strong fields */

A('shark-induction',{page:'mag_induction',
 try:'swim north instead of east and watch the sideways signal vanish.',
 ok:'Fifty times the electrical threshold from swimming at one metre a second.',
 start:'Ten times the electroreceptive threshold, which is why induction is a serious proposal for elasmobranchs and not for anything else: they already have the most sensitive electric sense known, and motion through the Earth’s field generates a usable voltage for free.',
 rules:[
  ['Signal / threshold',v=>v>10,'Ten times the electroreceptive threshold, which is why induction is a serious proposal for elasmobranchs and not for anything else: they already have the most sensitive electric sense known, and motion through the Earth\u2019s field generates a usable voltage for free.'],
  ['Signal / threshold',v=>v<1,'Below the electrical threshold, so this would not work as a compass. The signal is proportional to speed, and a slow animal gets nothing.'],
  ['Lowest speed for a compass (cm/s)',(v,p)=>p.v*100<v,'Swimming too slowly for the induced field to clear the threshold. A sedentary electroreceptive fish cannot use this mechanism.'],
  ['Vertical field from the water current (nV/cm)',v=>Math.abs(v)>50,'The water current generates its own induced field, which the animal cannot distinguish from its own motion. Ocean currents are the systematic error of this mechanism.']]});

A('canal-cable',{page:'mag_induction',
 try:'raise the frequency and watch the canal stop passing the signal.',
 ok:'Ninety-nine per cent of the external voltage reaches the sensor cells.',
 start:'Almost all the external voltage reaches the sensor cells, which is what the long jelly-filled canal is for: it is a low-resistance cable that brings a distant potential to the receptor without loss.',
 rules:[
  ['Share that reaches the sensor cells (%)',v=>v>90,'Almost all the external voltage reaches the sensor cells, which is what the long jelly-filled canal is for: it is a low-resistance cable that brings a distant potential to the receptor without loss.'],
  ['Share that reaches the sensor cells (%)',v=>v<50,'Most of the signal is lost down the canal. The jelly has an exceptionally low resistivity, close to sea water, and nothing else about the organ would work without it.'],
  ['Frequency at 70 % of the steady value (Hz)',(v,p)=>p.f>v,'Above the cut-off, so the canal is attenuating. These receptors respond best below a few hertz, which is the band that the animal\u2019s own motion and nearby prey occupy.'],
  ['Heat noise of the jelly (nV/\u221aHz)',(v,p,m)=>v>0.5*m['Voltage at the sensor cells (nV)'],'Johnson noise in the jelly is comparable with the signal, so the receptor is working near its thermal limit. That is an unusual place for a sense organ to operate and part of why these thresholds are so remarkable.']]});

A('semicircular-canal',{page:'mag_induction',
 try:'raise the field to a few tesla and watch the induced signal clear the noise.',
 ok:'A twelve nanovolt loop voltage, well below the thermal noise of the fluid.',
 start:'The induced voltage is below the thermal noise of the fluid itself, so there is nothing to detect. Induction in the inner ear in the Earth’s field fails on this calculation, whatever else is true of it. Above the shark’s electrical threshold, which sounds promising until the thermal noise of the fluid is included: a shark’s canal is long and narrow, and this one is not.',
 rules:[
  ['Signal / heat noise',v=>v<1,'The induced voltage is below the thermal noise of the fluid itself, so there is nothing to detect. Induction in the inner ear in the Earth\u2019s field fails on this calculation, whatever else is true of it.'],
  ['Signal / heat noise',v=>v>3,'Now the signal clears the noise, which needs a field thousands of times the Earth\u2019s. In a 7 tesla scanner this effect is real and is one explanation offered for the vertigo people report there.'],
  ['Compared with the threshold of a shark, 5 nV/cm',v=>v>1,'Above the shark\u2019s electrical threshold, which sounds promising until the thermal noise of the fluid is included: a shark\u2019s canal is long and narrow, and this one is not.'],
  ['Largest voltage around the ring (nV)',(v,p)=>p.w>2000,'A very fast head turn. The induced voltage scales with the turning rate, and even implausible rates do not rescue the mechanism at geomagnetic field strengths.']]});

A('blood-flow',{page:'mag_induction',
 try:'drop to the Earth\u2019s field and compare the voltage.',
 ok:'Seventy-five millivolts across the aorta in a three tesla scanner.',
 start:'In the Earth’s field the same flow generates a microvolt or so, far below anything physiological. The effect is real and it is a scanner effect, not a geomagnetic one. Tens of millivolts, which shows up as a raised T wave in the ECG of anyone inside a scanner. It is a known artefact and not a hazard at these field strengths.',
 rules:[
  ['Voltage in the Earth\u2019s field, 50 \u00b5T (\u00b5V)',v=>v<10,'In the Earth\u2019s field the same flow generates a microvolt or so, far below anything physiological. The effect is real and it is a scanner effect, not a geomagnetic one.'],
  ['Largest voltage across the vessel (mV)',v=>v>40,'Tens of millivolts, which shows up as a raised T wave in the ECG of anyone inside a scanner. It is a known artefact and not a hazard at these field strengths.'],
  ['Hartmann number',v=>v>1,'The magnetic force is beginning to affect the flow itself rather than just generating a voltage. That needs very strong fields, and it is why magnetohydrodynamic braking of blood is discussed only for fields far above clinical ones.'],
  ['Electric field in the vessel (V/m)',v=>v>5,'Several volts per metre, approaching the range where nerve stimulation is considered. This is the physics behind the safety limits on how fast a scanner may switch its gradients.']]});

A('induced-currents',{page:'mag_induction',
 try:'raise the frequency and watch the induced field rise in proportion.',
 ok:'A thousandth of the public exposure limit under a power line.',
 start:'Under one per cent of the exposure limit. Everyday magnetic fields induce electric fields thousands of times below anything that affects a nerve, which is the quantitative answer to most power-line worries.',
 rules:[
  ['Share of the basic limit for the public, 400 mV/m (%)',v=>v<1,'Under one per cent of the exposure limit. Everyday magnetic fields induce electric fields thousands of times below anything that affects a nerve, which is the quantitative answer to most power-line worries.'],
  ['Share of a typical nerve threshold, 6 V/m (%)',v=>v>10,'Within a factor of ten of a nerve threshold, which happens inside a scanner\u2019s gradient coils and nowhere in ordinary life. Peripheral nerve stimulation is the limit that caps how fast gradients can switch.'],
  ['Electric field at the edge of the loop (mV/m)',(v,p)=>p.f<1,'At very low frequency almost nothing is induced, because induction depends on the rate of change rather than on the field. A static field, however strong, induces nothing in a stationary body.'],
  ['Rate of change of the field, peak (T/s)',v=>v>1,'More than a tesla a second, which is scanner territory. The same number governs both the usefulness of the gradients and the twitching they cause.']]});

A('nerve-stimulation',{page:'mag_induction',
 try:'raise the coil above the scalp and watch the field fall away.',
 ok:'Two hundred and forty volts per metre at two centimetres: above threshold.',
 start:'Above the firing threshold, which is transcranial magnetic stimulation working: a kiloamp pulse in a small coil induces enough electric field inside the skull to fire cortical neurons, through bone, without an electrode.',
 rules:[
  ['Result',v=>typeof v==='string'&&v.indexOf('can fire')>=0,'Above the firing threshold, which is transcranial magnetic stimulation working: a kiloamp pulse in a small coil induces enough electric field inside the skull to fire cortical neurons, through bone, without an electrode.'],
  ['Result',v=>typeof v==='string'&&v.indexOf('can fire')<0,'Below threshold. Depth is the limiting factor: the induced field falls steeply, which is why this technique reaches cortex and not deep structures.'],
  ['Field on the axis at this depth (T)',v=>v>1,'More than a tesla at the target, momentarily. The static field of a scanner is comparable and does nothing, because what fires the nerve is the rate of change, not the field.'],
  ['Threshold for this rise time (V/m)',(v,p,m)=>v>m['Mean field during the rise (V/m)'],'The pulse is too slow for its amplitude: the strength-duration curve means a long rise needs a larger field. Chronaxie is a few hundred microseconds for these cells, and the pulse is shaped around it.']]});

A('magnetic-levitation',{page:'mag_induction',
 try:'switch to graphite and watch how much less field it needs.',
 ok:'A sixteen tesla magnet floats water: the force exceeds gravity by half.',
 start:'It floats. Diamagnetic levitation of water, and of a live frog, has been done in a sixteen tesla bore magnet: everything is diamagnetic, and with enough field and gradient everything can be levitated.',
 rules:[
  ['Result',v=>typeof v==='string'&&v.indexOf('float')>=0,'It floats. Diamagnetic levitation of water, and of a live frog, has been done in a sixteen tesla bore magnet: everything is diamagnetic, and with enough field and gradient everything can be levitated.'],
  ['Result',v=>typeof v==='string'&&v.indexOf('float')<0,'Not enough field and gradient to float this. The requirement is on the product of field and its gradient, so a strong uniform field is useless.'],
  ['Smallest field in the centre for floating (T)',v=>v<5,'Under five tesla, which is within reach of ordinary superconducting magnets. Pyrolytic graphite floats over permanent magnets on a desk for the same reason.'],
  ['Largest force / weight',v=>v>3,'Several times the weight, so the object is strongly confined rather than marginally floating. The stability of the trapped position matters as much as the force.']]});

A('field-alignment',{page:'mag_induction',
 try:'drop to the Earth\u2019s field and compare the energies.',
 ok:'A red cell in four tesla: a couple of kT and a partial alignment.',
 start:'In the Earth’s field the alignment energy is a millionth of kT or less. Diamagnetic alignment is a strong-field laboratory effect and cannot be a biological sense: the energy goes as the square of the field.',
 rules:[
  ['Energy in the Earth\u2019s field / heat energy',v=>v<1e-6,'In the Earth\u2019s field the alignment energy is a millionth of kT or less. Diamagnetic alignment is a strong-field laboratory effect and cannot be a biological sense: the energy goes as the square of the field.'],
  ['Order parameter S',v=>v>0.5,'Substantially aligned, which needs several tesla. Red cells, collagen and microtubules all align in strong fields, and it is used deliberately to orient samples for structure work.'],
  ['Magnetic energy / heat energy',v=>v<0.5,'Below kT, so thermal motion wins and the alignment is slight. The anisotropy of the susceptibility, not its size, is what matters here.'],
  ['Time to turn, about (s)',v=>v>60,'More than a minute to align, because the object is small and the medium viscous. Experiments on alignment have to allow for this, and a brief exposure shows nothing.']]});

A('heart-field',{page:'mag_induction',
 try:'switch to the brain and watch how many averages it takes.',
 ok:'Twenty picotesla from the heart: four hundred times the sensor noise.',
 start:'The Earth’s field is a hundred thousand times the signal or more, which is why biomagnetic measurements need shielded rooms and gradiometers. The sensitivity is not the hard part; the rejection is. The spacing of the two extrema recovers the depth of the current dipole, which is the simplest form of source localization: the field pattern above the body encodes where the current is.',
 rules:[
  ['Earth\u2019s field / signal',v=>v>1e5,'The Earth\u2019s field is a hundred thousand times the signal or more, which is why biomagnetic measurements need shielded rooms and gradiometers. The sensitivity is not the hard part; the rejection is.'],
  ['Events needed for signal / noise = 3',v=>v>100,'Hundreds of averaged events are needed, which is ordinary for evoked responses and impossible for a single heartbeat. What can be measured in one shot and what needs averaging is the practical divide in this field.'],
  ['Depth from this distance (cm)',(v,p)=>Math.abs(v-p.d)<0.3*p.d,'The spacing of the two extrema recovers the depth of the current dipole, which is the simplest form of source localization: the field pattern above the body encodes where the current is.'],
  ['Signal / noise',v=>v<3,'Below a usable signal-to-noise. More averaging, a quieter sensor or a shallower source are the options, and only the first is usually available.']]});

/* Quantum Chemistry Academy: the self-consistent field */

A('gaussian-basis',{page:'qchem_scf',
 try:'drop to one Gaussian and look at the density at the nucleus.',
 ok:'Three Gaussians: eight kilojoules out, and the cusp still missing.',
 start:'The density at the nucleus is well short, because a sum of Gaussians is flat there while the true orbital has a cusp. No number of Gaussians fixes that, which is why properties at the nucleus — hyperfine couplings among them — need specially built basis sets. Better than 0.999 overlap, which is why the Gaussian approximation is tolerated at all. The shape is right nearly everywhere; it is wrong exactly where the cusp is.',
 rules:[
  ['Density at the nucleus, share of the exact (%)',v=>v<90,'The density at the nucleus is well short, because a sum of Gaussians is flat there while the true orbital has a cusp. No number of Gaussians fixes that, which is why properties at the nucleus — hyperfine couplings among them — need specially built basis sets.'],
  ['Error (kJ/mol)',v=>v<2,'Within a couple of kilojoules of the exact energy. The energy is forgiving: it is an integral over all space, so the small region near the nucleus where the fit is worst contributes little.'],
  ['Overlap with the exact orbital',v=>v>0.999,'Better than 0.999 overlap, which is why the Gaussian approximation is tolerated at all. The shape is right nearly everywhere; it is wrong exactly where the cusp is.'],
  ['Error (kJ/mol)',v=>v>50,'Tens of kilojoules out. One or two Gaussians cannot reproduce both the peak and the tail of an exponential, and chemistry happens in the tail.']]});

A('hartree-fock',{page:'qchem_scf',
 try:'stretch the bond by half and watch the virial ratio drift from two.',
 ok:'Water in 6-31G: thirteen basis functions and a dipole well above experiment.',
 start:'Hartree-Fock overestimates the dipole of water: 1.85 debye is the measured value. Neglecting correlation makes the wavefunction too ionic, and that bias runs through most Hartree-Fock properties. A positive LUMO energy, which is normal for Hartree-Fock in a small basis: the virtual orbital describes an electron added to the neutral molecule’s field rather than an anion, so it is not an electron affinity.',
 rules:[
  ['Virial ratio \u2212V/T',v=>Math.abs(v-2)>0.01,'The virial ratio has drifted from two, which means the geometry is not at the variational minimum for this basis. At equilibrium a well-converged calculation gives exactly two, so this is a useful check that nothing has gone wrong.'],
  ['Dipole moment (D)',(v,p)=>typeof p.m==='string'&&p.m.indexOf('H\u2082O')>=0&&v>2.2,'Hartree-Fock overestimates the dipole of water: 1.85 debye is the measured value. Neglecting correlation makes the wavefunction too ionic, and that bias runs through most Hartree-Fock properties.'],
  ['Two-electron integrals',v=>v>100000,'More than a hundred thousand integrals, growing as the fourth power of the basis. That scaling is what the screening experiment is about and what made early quantum chemistry an exercise in disk management.'],
  ['LUMO (eV)',v=>v>0,'A positive LUMO energy, which is normal for Hartree-Fock in a small basis: the virtual orbital describes an electron added to the neutral molecule\u2019s field rather than an anion, so it is not an electron affinity.']]});

A('scf-convergence',{page:'qchem_scf',
 try:'compare the plain iteration with DIIS at a stretched geometry.',
 ok:'Plain iteration fails in sixty cycles; DIIS converges in fourteen.',
 start:'The plain iteration does not converge at all. It oscillates between two densities, each the best answer to the other, and that is the ordinary failure mode of a bare self-consistent field at a stretched geometry. DIIS converges several times faster than damping. It extrapolates from the error vectors of past iterations rather than slowing the step, which is why it has been the default since Pulay introduced it in 1980.',
 rules:[
  ['Cycles, plain',v=>typeof v==='string'&&v.indexOf('not')>=0,'The plain iteration does not converge at all. It oscillates between two densities, each the best answer to the other, and that is the ordinary failure mode of a bare self-consistent field at a stretched geometry.'],
  ['Cycles, DIIS',(v,p,m)=>Number(v)>0&&Number(m['Cycles, damped'])>0&&Number(v)<0.5*Number(m['Cycles, damped']),'DIIS converges several times faster than damping. It extrapolates from the error vectors of past iterations rather than slowing the step, which is why it has been the default since Pulay introduced it in 1980.'],
  ['HOMO\u2013LUMO gap (eV)',v=>v<3,'A small gap, which is the real reason for the trouble: nearly degenerate occupied and virtual orbitals make the iteration unstable, and the fix is a better algorithm or a better starting guess.'],
  ['Swing of the plain iteration at the end (hartree)',v=>v>0.1,'The plain iteration is swinging by more than a tenth of a hartree between cycles. Worth looking at which orbitals are swapping: this is usually two levels trading occupancy.']]});

A('basis-set-limit',{page:'qchem_scf',
 try:'reduce the basis to two functions and watch the error grow a hundredfold.',
 ok:'A kilojoule from the Hartree-Fock limit, and a hundred still missing.',
 start:'The correlation energy is far larger than the remaining basis-set error, which is the central fact of the subject: converging Hartree-Fock perfectly still leaves the harder problem untouched.',
 rules:[
  ['Correlation energy (kJ/mol)',(v,p,m)=>Math.abs(v)>50*Math.abs(m['Error of the largest set (kJ/mol)']),'The correlation energy is far larger than the remaining basis-set error, which is the central fact of the subject: converging Hartree-Fock perfectly still leaves the harder problem untouched.'],
  ['Error of the largest set (kJ/mol)',v=>v>20,'Twenty kilojoules or more from the Hartree-Fock limit, so the basis is the limiting error here rather than the method. Both have to be converged, and in that order.'],
  ['Ratio of the exponents',v=>v>5,'A wide spacing between exponents, which leaves gaps in the radial description. Even-tempered sets use a ratio nearer two or three for this reason.'],
  ['Error of the largest set (kJ/mol)',v=>v<0.5,'Essentially at the Hartree-Fock limit. For an atom with a few s functions that is achievable; for a molecule it is not, which is why extrapolation schemes exist.']]});

A('superposition-error',{page:'qchem_scf',
 try:'switch to the smaller basis and watch the false attraction grow.',
 ok:'A thirteen kilojoule binding that is entirely superposition error.',
 start:'The superposition error exceeds the apparent binding, so the uncorrected curve is a basis-set artefact rather than a bond. Each monomer borrows the other’s functions and lowers its own energy, and nothing physical has happened. The corrected and uncorrected minima sit at different distances, so the error changes the geometry as well as the energy. Counterpoise correction has to be applied along the whole curve, not at one point.',
 rules:[
  ['Superposition error (kJ/mol)',(v,p,m)=>Math.abs(v)>Math.abs(m['Binding, uncorrected (kJ/mol)']),'The superposition error exceeds the apparent binding, so the uncorrected curve is a basis-set artefact rather than a bond. Each monomer borrows the other\u2019s functions and lowers its own energy, and nothing physical has happened.'],
  ['Distances of these points (\u00c5)',(v,p)=>typeof v==='string','The corrected and uncorrected minima sit at different distances, so the error changes the geometry as well as the energy. Counterpoise correction has to be applied along the whole curve, not at one point.'],
  ['Binding, corrected (kJ/mol)',v=>v<0,'After correction there is no binding at all. For a dispersion-bound pair that is expected at this level: Hartree-Fock has no dispersion, so a correct calculation of it gives nothing.'],
  ['Superposition error (kJ/mol)',v=>Math.abs(v)<1,'Barely any superposition error, which means the basis is large enough that neither monomer needs its partner\u2019s functions. That is the only real cure.']]});

A('koopmans',{page:'qchem_scf',
 try:'compare the orbital energy with the actual energy difference.',
 ok:'Koopmans is a volt too high; the energy difference is a volt and a half too low.',
 start:'More than one and a half volts of orbital relaxation, which is what Koopmans’ theorem neglects by assuming the remaining orbitals do not move. It makes the ionization energy too large, and correlation error pushes the other way. Koopmans does better than the explicit energy difference, which happens more often than it should: relaxation and correlation errors have opposite signs and partly cancel. The agreement is a cancellation, not an accuracy.',
 rules:[
  ['Relaxation energy of the ion (eV)',v=>v>1.5,'More than one and a half volts of orbital relaxation, which is what Koopmans\u2019 theorem neglects by assuming the remaining orbitals do not move. It makes the ionization energy too large, and correlation error pushes the other way.'],
  ['Error of Koopmans (eV)',(v,p,m)=>Math.abs(v)<Math.abs(m['Error of the energy difference (eV)']),'Koopmans does better than the explicit energy difference, which happens more often than it should: relaxation and correlation errors have opposite signs and partly cancel. The agreement is a cancellation, not an accuracy.'],
  ['Error of Koopmans (eV)',v=>Math.abs(v)>2,'More than two volts out. Koopmans is a guide to the ordering of photoelectron bands rather than to their positions, and for some molecules it gets even the ordering wrong.'],
  ['Different valence levels',v=>v>5,'Several distinct valence levels, which is what a photoelectron spectrum resolves. Assigning those bands to orbitals is the historical use of this theorem.']]});

A('broken-symmetry',{page:'qchem_scf',
 try:'come in below the Coulson-Fischer point and watch the two solutions merge.',
 ok:'Past the Coulson-Fischer point: the unrestricted solution is lower and spin-contaminated.',
 start:'The unrestricted solution is spin-contaminated: it is not an eigenfunction of total spin. That is the price of breaking symmetry to get the dissociation right, and it is the same trick used for antiferromagnetic coupling in the exchange experiment. The restricted curve underestimates the bond energy, and at long range it fails completely: it keeps the electrons paired and dissociates to ions. This is the classic illustration of why a single determinant is not enough.',
 rules:[
  ['\u27e8S\u00b2\u27e9 at this distance',v=>v>0.2,'The unrestricted solution is spin-contaminated: it is not an eigenfunction of total spin. That is the price of breaking symmetry to get the dissociation right, and it is the same trick used for antiferromagnetic coupling in the exchange experiment.'],
  ['Coulson\u2013Fischer point (\u00c5)',(v,p,m)=>typeof m['\u27e8S\u00b2\u27e9 at this distance']==='number'&&m['\u27e8S\u00b2\u27e9 at this distance']<0.01,'Still inside the Coulson-Fischer point, where the restricted and unrestricted solutions are identical. The symmetry breaks only when the bond is stretched enough that the paired solution stops being a minimum.'],
  ['Bond energy, RHF curve (eV)',(v,p,m)=>v<0.85*m['Measured bond energy (eV)'],'The restricted curve underestimates the bond energy, and at long range it fails completely: it keeps the electrons paired and dissociates to ions. This is the classic illustration of why a single determinant is not enough.'],
  ['Triplet share (%)',v=>v>40,'Nearly half triplet character. At full dissociation the broken-symmetry solution is an equal mixture of singlet and triplet, which gives the right energy and the wrong wavefunction.']]});

A('integral-screening',{page:'qchem_scf',
 try:'lengthen the chain and compare the two growth exponents.',
 ok:'Only a quarter of the integrals survive the threshold at sixteen atoms.',
 start:'The significant integrals grow more slowly than the formal fourth power, which is what makes large calculations possible at all: overlap falls off exponentially with distance, so most integrals in an extended system are negligible by construction.',
 rules:[
  ['Growth of the important ones: power of N',(v,p,m)=>v<m['Growth of all integrals: power of N']-1,'The significant integrals grow more slowly than the formal fourth power, which is what makes large calculations possible at all: overlap falls off exponentially with distance, so most integrals in an extended system are negligible by construction.'],
  ['Share that must be computed (%)',v=>v<20,'Under a fifth of the integrals are needed. In a large enough molecule the count becomes quadratic and then linear, which is the basis of every linear-scaling method.'],
  ['Share that must be computed (%)',v=>v>80,'Almost every integral survives, because the atoms are packed closely or the threshold is tight. Screening only helps once the system is larger than the range of the overlap.'],
  ['Largest neglected integral is below',(v,p)=>p.t>-6,'A loose threshold. Screening errors accumulate across millions of integrals, so a threshold that looks safe for one can spoil the total energy.']]});

/* Quantum Chemistry Academy: bonds and orbitals */

A('h2-plus',{page:'qchem_bonds',
 try:'let the orbital contract and watch the bond energy improve.',
 ok:'A bond energy of 1.76 eV against the true 2.79: the simplest bond, roughly.',
 start:'The model recovers only part of the true bond energy. Two unmodified atomic orbitals are not enough: the electron needs to contract towards the midpoint, which is why letting the exponent vary helps so much. The antibonding level is raised more than the bonding one is lowered, which is the overlap asymmetry. It is why He2 does not exist and why filling an antibonding orbital costs more than the bonding one gained.',
 rules:[
  ['Bond energy of this model (eV)',(v,p,m)=>v<0.75*m['Exact bond energy (eV)'],'The model recovers only part of the true bond energy. Two unmodified atomic orbitals are not enough: the electron needs to contract towards the midpoint, which is why letting the exponent vary helps so much.'],
  ['Effective charge \u03b6',v=>v>1.1,'The orbital has contracted beyond the free atom, which lowers the energy substantially. That contraction is a real physical effect and the first correction any minimal model needs.'],
  ['Overlap S',v=>v>0.6,'A large overlap, so the two atomic orbitals are far from independent. Much of the apparent simplicity of this model comes from quietly ignoring that non-orthogonality.'],
  ['Energy of the antibonding state (eV)',(v,p,m)=>v>Math.abs(m['Energy of the bonding state (eV)']),'The antibonding level is raised more than the bonding one is lowered, which is the overlap asymmetry. It is why He2 does not exist and why filling an antibonding orbital costs more than the bonding one gained.']]});

A('molecular-orbital-valence-bond',{page:'qchem_bonds',
 try:'stretch the bond and watch the molecular-orbital energy fail.',
 ok:'At equilibrium all three descriptions agree within half an electronvolt.',
 start:'The molecular-orbital wavefunction is fixed at fifty per cent ionic, whatever the distance. That is its defect: at dissociation it still puts both electrons on one atom half the time, which is why it gives the wrong energy for a stretched bond. Configuration interaction has reduced the ionic weight below the molecular-orbital value, which is left-right correlation: the electrons avoid being on the same atom, and that is most of the correlation energy of a single bond.',
 rules:[
  ['Ionic share, MO (%)',v=>Math.abs(v-50)<0.1,'The molecular-orbital wavefunction is fixed at fifty per cent ionic, whatever the distance. That is its defect: at dissociation it still puts both electrons on one atom half the time, which is why it gives the wrong energy for a stretched bond.'],
  ['Bond energy MO / VB / CI (eV)',(v,p)=>p.R>1.5,'Far from equilibrium the three descriptions separate. Valence bond dissociates correctly and describes the bonded region less well; configuration interaction gets both right by mixing the two configurations.'],
  ['Ionic share, CI (%)',(v,p,m)=>v<45,'Configuration interaction has reduced the ionic weight below the molecular-orbital value, which is left-right correlation: the electrons avoid being on the same atom, and that is most of the correlation energy of a single bond.'],
  ['Overlap S',v=>v>0.6,'A large overlap at this distance, where the two pictures are closest. The historical argument between them was about which is the better starting point, and the answer depends entirely on the geometry.']]});

A('diatomic-orbitals',{page:'qchem_bonds',
 try:'switch to O2 and look at the unpaired electrons.',
 ok:'Nitrogen: a triple bond, diamagnetic, with a deep HOMO.',
 start:'A bond order near three, which is the strongest ordinary covalent bonding. Nitrogen’s triple bond is why the molecule is so inert and why fixing it costs so much energy.',
 rules:[
  ['Magnetism',v=>typeof v==='string'&&v.indexOf('para')>=0,'Paramagnetic, with two unpaired electrons in degenerate antibonding orbitals. Liquid oxygen sticking to a magnet is the standard demonstration, and it is the fact that Lewis structures cannot explain.'],
  ['Bond order (Mayer)',v=>v>2.5,'A bond order near three, which is the strongest ordinary covalent bonding. Nitrogen\u2019s triple bond is why the molecule is so inert and why fixing it costs so much energy.'],
  ['Bond order (Mayer)',v=>v<0.6,'A bond order well under one. The antibonding orbitals are cancelling most of the bonding, which is the molecular-orbital explanation of why some diatomics barely hold together.'],
  ['Dipole moment (D)',v=>Math.abs(v)>1,'A real dipole, so this is a heteronuclear molecule and the orbitals are no longer equal mixtures. Carbon monoxide is the awkward case: a small dipole with the negative end on carbon, against every simple argument.']]});

A('huckel-molecules',{page:'qchem_bonds',
 try:'switch to cyclobutadiene and watch the delocalization energy disappear.',
 ok:'Naphthalene: a large delocalization energy and bond orders between a half and three quarters.',
 start:'Naphthalene: a large delocalization energy and bond orders between a half and three quarters.',
 rules:[
  ['Unpaired \u03c0 electrons',v=>v>0,'Unpaired electrons in the pi system. For cyclobutadiene this is the Hückel result that the 4n rule describes: a square ring of four pi electrons has two singly occupied degenerate orbitals and is not aromatic.'],
  ['Delocalization energy (\u03b2)',v=>v<0.5,'Almost no delocalization energy, so there is nothing aromatic about this system. The whole value of Hückel theory is that it gets this distinction right with arithmetic a person can do by hand.'],
  ['Largest spin density',v=>v>0.3,'A large spin density on one position, which is directly measurable: it sets the hyperfine coupling in the EPR spectrum of the radical, through the McConnell relation.'],
  ['HOMO\u2013LUMO gap (eV)',v=>v<1.5,'A small gap, which means a low-energy absorption and usually a reactive molecule. Hückel gaps are crude but they order a series correctly.']]});

A('walsh-diagram',{page:'qchem_bonds',
 try:'switch to beryllium hydride and watch the preferred angle go to 180 degrees.',
 ok:'Eight valence electrons and a bent molecule, close to the measured angle.',
 start:'Within a few degrees of the measured angle, from an argument about which orbitals are occupied. Walsh produced these diagrams in 1953 with no calculation at all.',
 rules:[
  ['Best angle (\u00b0)',v=>v>170,'Linear, which is what the Walsh diagram predicts for four valence electrons: the orbital that favours bending is empty. The count of valence electrons decides the shape, and that is the whole point of the diagram.'],
  ['Best angle (\u00b0)',(v,p,m)=>Math.abs(v-m['Measured angle (\u00b0)'])<8,'Within a few degrees of the measured angle, from an argument about which orbitals are occupied. Walsh produced these diagrams in 1953 with no calculation at all.'],
  ['Highest occupied orbital',(v,p)=>typeof v==='string'&&v.indexOf('a\u2081')>=0,'The highest occupied orbital is the one that stabilizes on bending, which is why the molecule bends. Follow that single orbital across the diagram and the geometry follows.'],
  ['Energy to straighten (kJ/mol)',v=>v<60,'Only a few tens of kilojoules to straighten, so the molecule is floppy. Singlet and triplet methylene differ in exactly this way, and the triplet is much the flatter.']]});

A('electron-density',{page:'qchem_bonds',
 try:'switch to lithium fluoride and watch the Laplacian change sign.',
 ok:'Shared electrons: a large density at the critical point and a negative Laplacian.',
 start:'A strongly negative Laplacian, so charge is concentrated between the nuclei. That is the density-based definition of a covalent bond, and it needs no reference to a basis set.',
 rules:[
  ['Kind of bond',v=>typeof v==='string'&&v.indexOf('shared')<0,'A closed-shell interaction: low density at the critical point and a positive Laplacian, meaning charge is depleted there rather than concentrated. Bader\u2019s classification separates ionic and covalent from the density alone, with no orbitals involved.'],
  ['Laplacian there (e/a\u2080\u2075)',v=>v<-1,'A strongly negative Laplacian, so charge is concentrated between the nuclei. That is the density-based definition of a covalent bond, and it needs no reference to a basis set.'],
  ['Added density there (e/a\u2080\u00b3)',v=>v<0.02,'Almost no density is added relative to free atoms. A difference map is the honest way to see where bonding actually changes anything: most of the density is atomic and does not move.'],
  ['Number of electrons',(v,p,m)=>Math.abs(v-Math.round(v))>0.01,'The integrated density misses the electron count, which is a numerical grid error rather than physics. Worth checking before reading anything into the map.']]});

A('population-analysis',{page:'qchem_bonds',
 try:'compare the Mulliken and Löwdin charges with the one from the dipole.',
 ok:'Three definitions of the charge on oxygen, differing by a factor of nearly two.',
 start:'The Mulliken charge varies by several tenths of an electron between basis sets. Atomic charge is not an observable: Mulliken’s partition splits the overlap evenly between atoms, which is arbitrary and basis-dependent by construction. The charge inferred from the dipole disagrees with the population analysis, as it must: the dipole is measurable and the partition is not. When they are quoted together, only one of them is data.',
 rules:[
  ['Spread of the Mulliken charge',v=>v>0.3,'The Mulliken charge varies by several tenths of an electron between basis sets. Atomic charge is not an observable: Mulliken\u2019s partition splits the overlap evenly between atoms, which is arbitrary and basis-dependent by construction.'],
  ['Charge of O from the dipole (size)',(v,p,m)=>Math.abs(v-Math.abs(m['Mulliken charge of O, 6-31G']))>0.1,'The charge inferred from the dipole disagrees with the population analysis, as it must: the dipole is measurable and the partition is not. When they are quoted together, only one of them is data.'],
  ['Dipole moment, 6-31G (D)',(v,p,m)=>v>1.2*m['Measured dipole moment (D)'],'The computed dipole overshoots the measured one, which is the usual Hartree-Fock bias towards an over-ionic wavefunction. Correlation pulls it back.'],
  ['Bond order, 6-31G',v=>v<0.5,'A low bond order, pointing to an ionic rather than a shared-electron description. Bond orders are less arbitrary than charges but still not observables.']]});

A('localized-orbitals',{page:'qchem_bonds',
 try:'look at the total energy before and after localizing.',
 ok:'Water as one core, two bonds and two lone pairs, with the energy unchanged.',
 start:'The localization sum has increased severalfold, which is what the transformation maximizes. Any unitary mixing of the occupied orbitals leaves the determinant and the energy alone, so this is a change of viewpoint rather than of physics. Two equivalent lone pairs, which is the rabbit-ears picture of water. The canonical orbitals give one in the plane and one out of it, and the photoelectron spectrum agrees with the canonical ones: both are correct descriptions of the same wavefunction.',
 rules:[
  ['Localization sum after (a\u2080\u00b2)',(v,p,m)=>v>3*m['Localization sum before (a\u2080\u00b2)'],'The localization sum has increased severalfold, which is what the transformation maximizes. Any unitary mixing of the occupied orbitals leaves the determinant and the energy alone, so this is a change of viewpoint rather than of physics.'],
  ['Orbitals: cores, bonds, lone pairs',(v,p)=>typeof v==='string'&&typeof p.m==='string'&&p.m.indexOf('H\u2082O')>=0,'Two equivalent lone pairs, which is the rabbit-ears picture of water. The canonical orbitals give one in the plane and one out of it, and the photoelectron spectrum agrees with the canonical ones: both are correct descriptions of the same wavefunction.'],
  ['Orbital shown',(v,p)=>typeof v==='string'&&v.indexOf('lone')>=0,'A lone pair, which is where the chemical intuition lives even though nothing in the wavefunction singles it out. Localized orbitals exist to recover the language of Lewis structures from a delocalized calculation.'],
  ['Distance of its centre from the first atom (\u00c5)',(v,p,m)=>typeof m['Orbital shown']==='string'&&m['Orbital shown'].indexOf('core')>=0,'A core orbital, sitting almost exactly on its nucleus and essentially unchanged from the free atom. The energy is identical to the canonical result throughout: localization changes no observable, so any argument that turns on which orbitals are used is an argument about language.']]});

A('molecular-symmetry',{page:'qchem_bonds',
 try:'switch to benzene and watch lines disappear from both spectra.',
 ok:'Water in C2v: three vibrations, all of them infrared and Raman active.',
 start:'Water in C2v: three vibrations, all of them infrared and Raman active.',
 rules:[
  ['Silent frequencies',v=>v>0,'Some vibrations appear in neither spectrum. Symmetry forbids them outright, and no amount of signal averaging recovers a transition whose matrix element is zero.'],
  ['Lines in both spectra',v=>v===0,'No vibration appears in both spectra, which is the rule of mutual exclusion: it holds for every centrosymmetric molecule and is the quickest experimental test for a centre of inversion.'],
  ['Different frequencies',(v,p,m)=>v<m['Vibrations 3N \u2212 6'],'Fewer distinct frequencies than vibrations, because symmetry makes some of them degenerate. Counting the lines in a spectrum is how the point group is confirmed.'],
  ['Number of operations',v=>v>12,'A large symmetry group, which brings both degeneracies and selection rules. High symmetry simplifies the calculation and the spectrum at the same time.']]});

/* Quantum Chemistry Academy: electron correlation */

A('dissociation-correlation',{page:'qchem_correlation',
 try:'stretch the bond and watch the main configuration lose its weight.',
 ok:'Already stretched: the second natural orbital carries a fifth of an electron.',
 start:'MP2 is now below the unrestricted result, which is a warning rather than an improvement: perturbation theory diverges when the reference is poor, and the apparent accuracy is accidental. More than a hundred kilojoules of correlation energy, which is a chemical bond’s worth. The mean-field answer is not approximately right here; it is qualitatively wrong.',
 rules:[
  ['Weight of the main configuration (%)',v=>v<80,'The single-determinant picture has broken down: one configuration no longer dominates. This is static correlation, and no amount of perturbation theory on top of the wrong reference will fix it.'],
  ['Occupation of the two main natural orbitals',(v,p)=>p.R>2,'The two natural orbitals are approaching equal occupation, which is the signature of a broken bond. A method that assumes one leading determinant has nothing left to perturb around.'],
  ['MP2 (eV)',(v,p,m)=>v<m['UHF (eV)'],'MP2 is now below the unrestricted result, which is a warning rather than an improvement: perturbation theory diverges when the reference is poor, and the apparent accuracy is accidental.'],
  ['Correlation energy here (kJ/mol)',v=>Math.abs(v)>120,'More than a hundred kilojoules of correlation energy, which is a chemical bond\u2019s worth. The mean-field answer is not approximately right here; it is qualitatively wrong.']]});

A('angular-correlation',{page:'qchem_correlation',
 try:'use s functions only and watch two fifths of the correlation appear.',
 ok:'With s and p functions, nine tenths of the correlation energy.',
 start:'Only a fraction of the correlation energy from s functions alone. The electrons also avoid each other in angle, and describing that needs high angular momentum: this is why correlation converges so slowly with basis set. Under half a kilojoule at l = 6, but the remaining error falls only as the inverse cube of the highest angular momentum. That slow tail is what extrapolation schemes are built to estimate.',
 rules:[
  ['Share of the correlation energy with s (%)',v=>v<50,'Only a fraction of the correlation energy from s functions alone. The electrons also avoid each other in angle, and describing that needs high angular momentum: this is why correlation converges so slowly with basis set.'],
  ['Error left at l = 6 (kJ/mol)',v=>v<0.5,'Under half a kilojoule at l = 6, but the remaining error falls only as the inverse cube of the highest angular momentum. That slow tail is what extrapolation schemes are built to estimate.'],
  ['Share with s and p (%)',v=>v>90,'Over ninety per cent with s and p, and the last few per cent costing more than all the rest. The cusp in the wavefunction where two electrons meet is what cannot be built from products of smooth functions.'],
  ['Extrapolated from s and p (hartree)',(v,p,m)=>Math.abs(v-m['Exact (hartree)'])<0.002,'The extrapolation lands close to the exact value, which is why basis-set extrapolation is standard practice: the convergence is slow but its form is known.']]});

A('perturbation-series',{page:'qchem_correlation',
 try:'stretch the bond and watch the series stop converging.',
 ok:'A well-behaved series: MP2 gets seven tenths and the remainder shrinks fast.',
 start:'Each order is several times smaller than the last, so the series converges quickly and MP2 is a reliable approximation. That is the comfortable regime where most of chemistry happens.',
 rules:[
  ['Ratio of the last two terms',v=>v>0.8,'Successive terms are barely shrinking, so the perturbation series is not converging. The expansion assumes the Hartree-Fock determinant is a good zeroth order, and here it is not.'],
  ['Ratio of the last two terms',v=>v<0.2,'Each order is several times smaller than the last, so the series converges quickly and MP2 is a reliable approximation. That is the comfortable regime where most of chemistry happens.'],
  ['HOMO\u2013LUMO gap (eV)',v=>v<5,'A small gap, which is exactly what makes the denominators in the perturbation expansion small and the series badly behaved. The gap is the diagnostic to check before trusting any MP result.'],
  ['MP2, share of the correlation energy (%)',v=>v>80,'MP2 recovers most of the correlation energy here. It is the cheapest correlated method and, when the reference is good, remarkably effective for its cost.']]});

A('size-consistency',{page:'qchem_correlation',
 try:'add more molecules and watch truncated CI fall further behind.',
 ok:'Coupled cluster is exact for ten separated molecules; truncated CI is not.',
 start:'Truncated configuration interaction misses a growing share as the system grows: doubles on the whole system cannot describe simultaneous doubles on each molecule. The energy of ten molecules is not ten times the energy of one, which is a defect of the method rather than of the physics. Coupled cluster gets it exactly right, because its exponential ansatz generates the products of separate excitations automatically. That is the single strongest argument for coupled cluster over truncated CI.',
 rules:[
  ['Share recovered by CI (%)',v=>v<95,'Truncated configuration interaction misses a growing share as the system grows: doubles on the whole system cannot describe simultaneous doubles on each molecule. The energy of ten molecules is not ten times the energy of one, which is a defect of the method rather than of the physics.'],
  ['Coupled cluster with doubles (kJ/mol)',(v,p,m)=>Math.abs(v-m['Exact for 10 molecules (kJ/mol)'])<0.01*Math.abs(v),'Coupled cluster gets it exactly right, because its exponential ansatz generates the products of separate excitations automatically. That is the single strongest argument for coupled cluster over truncated CI.'],
  ['With Davidson correction (kJ/mol)',(v,p,m)=>Math.abs(v-m['Exact for 10 molecules (kJ/mol)'])<0.1*Math.abs(v),'The Davidson correction repairs most of the size-consistency error, which is why it was universally applied to truncated CI. It is an estimate rather than a derivation.'],
  ['MP2 (kJ/mol)',(v,p,m)=>Math.abs(v)<0.8*Math.abs(m['Exact for 10 molecules (kJ/mol)']),'MP2 is size-consistent but incomplete: it misses a fixed share of the correlation whatever the size. Size consistency and accuracy are separate virtues.']]});

A('quantum-monte-carlo',{page:'qchem_correlation',
 try:'switch to diffusion Monte Carlo and watch the energy drop to the exact value.',
 ok:'A variational calculation recovering a third of the correlation energy.',
 start:'Only part of the correlation recovered, which is the variational method’s limit: it can do no better than the trial function allows. The explicit electron-electron term in the trial function is what buys most of it.',
 rules:[
  ['Share of the correlation energy (%)',v=>v>90,'Nearly all the correlation energy. Diffusion Monte Carlo is exact for a system with no nodes to fix, and helium is the case where that is true: the ground state wavefunction is everywhere positive.'],
  ['Statistical error (hartree)',v=>v>0.003,'The statistical error is large enough to matter. Monte Carlo error falls as one over the root of the sampling, so a tenfold improvement costs a hundredfold more work: that is the method\u2019s central trade.'],
  ['Accepted moves (%)',v=>v<60,'Few moves accepted, so the walkers are barely exploring. The step size needs tuning, and an unbalanced acceptance rate biases the sampling as well as slowing it.'],
  ['Share of the correlation energy (%)',v=>v<40,'Only part of the correlation recovered, which is the variational method\u2019s limit: it can do no better than the trial function allows. The explicit electron-electron term in the trial function is what buys most of it.']]});

A('electron-gas',{page:'qchem_correlation',
 try:'spread the gas out and watch exchange and correlation change places.',
 ok:'Near the density of sodium: exchange dominating, correlation a fifth of it.',
 start:'Close to the most stable density, which for the uniform gas lands near the valence electron density of the alkali metals. This model is the reference system from which every local density functional is built.',
 rules:[
  ['Most stable r\u209b',(v,p)=>Math.abs(p.r-v)<0.3,'Close to the most stable density, which for the uniform gas lands near the valence electron density of the alkali metals. This model is the reference system from which every local density functional is built.'],
  ['Correlation energy (eV)',(v,p,m)=>Math.abs(v)>0.5*Math.abs(m['Exchange energy (eV)']),'Correlation is becoming comparable with exchange, which happens at low density. In that limit the electrons eventually crystallize into a Wigner lattice, and no mean-field description survives.'],
  ['Kinetic energy (eV)',(v,p,m)=>v>Math.abs(m['Exchange energy (eV)']+m['Correlation energy (eV)']),'Kinetic energy dominates, which is the high-density limit where the gas behaves almost ideally. Exchange and correlation matter most where the electrons are sparse.'],
  ['Fully polarized minus unpolarized (eV)',v=>v<0,'The polarized gas is lower in energy, which is the Bloch ferromagnetic instability. It appears at low density in this model, and whether it survives a better treatment is an old question.']]});

A('kohn-sham-atom',{page:'qchem_correlation',
 try:'turn correlation off and watch the energy move the wrong way.',
 ok:'Neon: half a per cent from the exact energy, with a good ionization energy.',
 start:'Within one per cent of the exact total energy, which sounds impressive and is nearly meaningless: chemistry needs tens of kilojoules out of hundreds of thousands, so relative errors in the total energy are the wrong measure. The ionization energy from two total energies comes out close to experiment. Energy differences are where density functional theory earns its reputation, not total energies.',
 rules:[
  ['Error of this method (%)',v=>v<1,'Within one per cent of the exact total energy, which sounds impressive and is nearly meaningless: chemistry needs tens of kilojoules out of hundreds of thousands, so relative errors in the total energy are the wrong measure.'],
  ['Ionization energy from two calculations (eV)',(v,p,m)=>Math.abs(v-m['Measured ionization energy (eV)'])<0.8,'The ionization energy from two total energies comes out close to experiment. Energy differences are where density functional theory earns its reputation, not total energies.'],
  ['Negative energy of the highest orbital (eV)',(v,p,m)=>Math.abs(v-m['Measured ionization energy (eV)'])>3,'The highest orbital energy is far from the ionization energy, which it should equal for the exact functional. The gap is the self-interaction error, and the next experiment takes it apart.'],
  ['Total energy (hartree)',(v,p,m)=>v>m['Hartree\u2013Fock (hartree)'],'The energy is above the Hartree-Fock value, so this functional is not even recovering exchange properly. Density functional energies are not variational bounds on the exact energy in the way Hartree-Fock energies are.']]});

A('fractional-electrons',{page:'qchem_correlation',
 try:'remove half an electron and compare the curve with the straight line.',
 ok:'A volt and a third of deviation from the straight line at half an electron.',
 start:'The energy should be piecewise linear between integer electron numbers, and it is not. That convexity is the delocalization error: it is why approximate functionals spread charge too widely, underestimate barriers and give wrong charge-transfer excitations. A real self-interaction error: the single electron is repelling itself and the exchange term does not cancel it exactly. For one-electron systems the right answer is known exactly, which makes this the cleanest possible test of a functional.',
 rules:[
  ['Error of the curve at one half (eV)',v=>Math.abs(v)>0.5,'The energy should be piecewise linear between integer electron numbers, and it is not. That convexity is the delocalization error: it is why approximate functionals spread charge too widely, underestimate barriers and give wrong charge-transfer excitations.'],
  ['Self-interaction error (eV)',v=>Math.abs(v)>0.3,'A real self-interaction error: the single electron is repelling itself and the exchange term does not cancel it exactly. For one-electron systems the right answer is known exactly, which makes this the cleanest possible test of a functional.'],
  ['Slope at the neutral atom = \u2212\u03b5 (eV)',(v,p,m)=>Math.abs(v-m['Ionization energy (eV)'])>2,'The slope at the neutral atom should equal the ionization energy, and it does not. For the exact functional these are the same number, so the difference measures how far the approximation is from exact.'],
  ['Error of the curve at one half (eV)',v=>Math.abs(v)<0.1,'Almost linear, which is what a self-interaction-corrected or range-separated treatment achieves. Getting this right is the main design goal of modern functionals.']]});

A('dispersion-force',{page:'qchem_correlation',
 try:'compare London\u2019s estimate of C6 with the real value.',
 ok:'Two coupled oscillators reproduce the inverse sixth power almost exactly.',
 start:'London’s formula lands within a few tens of per cent of the true coefficient, from nothing but a polarizability and an excitation energy. It is the right order for the right reason: dispersion is correlated charge fluctuation. The coupled-oscillator model reproduces the inverse sixth power exactly at long range. That agreement is the derivation of the dispersion law rather than an analogy to it.',
 rules:[
  ['London\u2019s estimate of C\u2086',(v,p,m)=>Math.abs(v-m['C\u2086 (hartree a\u2080\u2076)'])<0.4*m['C\u2086 (hartree a\u2080\u2076)'],'London\u2019s formula lands within a few tens of per cent of the true coefficient, from nothing but a polarizability and an excitation energy. It is the right order for the right reason: dispersion is correlated charge fluctuation.'],
  ['Coupled oscillators at this distance (meV)',(v,p,m)=>Math.abs(v-m['\u2212C\u2086/R\u2076 (meV)'])<0.05*Math.abs(v),'The coupled-oscillator model reproduces the inverse sixth power exactly at long range. That agreement is the derivation of the dispersion law rather than an analogy to it.'],
  ['Measured well depth (meV)',(v,p,m)=>Math.abs(m['\u2212C\u2086/R\u2076 at the measured distance (meV)'])>1.2*v,'At the equilibrium distance the inverse sixth power overshoots the real well depth, because exchange repulsion has already set in. The asymptotic form is only asymptotic.'],
  ['Coupled oscillators at this distance (meV)',(v,p)=>p.R>7,'At long range the attraction is a fraction of a millielectronvolt, well below kT at room temperature. Dispersion matters because it accumulates over many atom pairs, not because any one pair is strong.']]});

/* Quantum Chemistry Academy: magnetic properties */

A('hyperfine-coupling',{page:'qchem_magnetic',
 try:'compare the unprojected coupling with the measured one.',
 ok:'Methyl: the raw coupling is three times too large, and projection repairs it.',
 start:'The raw coupling is more than twice the measured value. Hyperfine couplings are the hardest common property to compute: they sample the density at a single point, where a Gaussian basis is weakest and spin contamination is worst. The projected proton coupling has the right sign and roughly the right size. The negative sign is the point: there is no spin on the hydrogen at all, and the coupling comes from spin polarization of the C-H bond.',
 rules:[
  ['\u27e8S\u00b2\u27e9 (pure doublet: 0.75)',v=>v>0.78,'Spin contamination in the doublet, which inflates the hyperfine couplings badly. The unrestricted wavefunction mixes in quartet character, and the Fermi contact term is exquisitely sensitive to it.'],
  ['\u00b9\u00b3C: unrestricted Hartree\u2013Fock (mT)',(v,p,m)=>Math.abs(v)>2*Math.abs(m['\u00b9\u00b3C: measured (mT)']),'The raw coupling is more than twice the measured value. Hyperfine couplings are the hardest common property to compute: they sample the density at a single point, where a Gaussian basis is weakest and spin contamination is worst.'],
  ['\u00b9H: after spin projection (mT)',(v,p,m)=>v*m['\u00b9H: measured (mT)']>0&&Math.abs(Math.abs(v)-Math.abs(m['\u00b9H: measured (mT)']))<0.8,'The projected proton coupling has the right sign and roughly the right size. The negative sign is the point: there is no spin on the hydrogen at all, and the coupling comes from spin polarization of the C-H bond.'],
  ['Unpaired spin on the first atom, Mulliken',v=>v>1.2,'More than one unpaired electron on a single atom in a doublet, which is spin polarization showing up as a population artefact: alpha and beta electrons have different spatial orbitals, and the excess has to be compensated elsewhere.']]});

A('spin-density-aromatic',{page:'qchem_magnetic',
 try:'set McLachlan\u2019s lambda to zero and watch the negative spin densities vanish.',
 ok:'Naphthalene anion: couplings within a few per cent of the measured ones.',
 start:'A negative spin density, which simple Hückel theory cannot produce: a squared coefficient is never negative. McLachlan’s correction adds the spin polarization that makes it possible, and the experiment demands it. Within a few hundredths of a millitesla of the measured coupling, from a model with one empirical constant. The McConnell relation connecting spin density to coupling is why EPR reads out pi systems so directly.',
 rules:[
  ['Smallest spin density',v=>v<-0.01,'A negative spin density, which simple Hückel theory cannot produce: a squared coefficient is never negative. McLachlan\u2019s correction adds the spin polarization that makes it possible, and the experiment demands it.'],
  ['Coupling of 4 H, position 1 (mT)',(v,p,m)=>Math.abs(v-m['Measured, position 1 (mT)'])<0.05,'Within a few hundredths of a millitesla of the measured coupling, from a model with one empirical constant. The McConnell relation connecting spin density to coupling is why EPR reads out pi systems so directly.'],
  ['Number of lines',v=>v>40,'Dozens of lines, which is why these spectra were historically simulated rather than assigned by hand. The pattern is set entirely by the sets of equivalent protons.'],
  ['Sum of the spin densities',v=>Math.abs(v-1)>0.01,'The spin densities no longer sum to one, which they must for one unpaired electron. That is a diagnostic of the parameterization rather than of the molecule.']]});

A('g-values',{page:'qchem_magnetic',
 try:'reduce the covalency and watch g move further from the free-electron value.',
 ok:'Copper(II): g parallel at 2.32, well above the free-electron value.',
 start:'g lies above the free-electron value, which identifies a more than half-filled shell: a hole rather than an electron. The sign of the g shift is the first thing read from an EPR spectrum, and it fixes the electron count.',
 rules:[
  ['Spin\u2013orbit level mixing',v=>typeof v==='string'&&v.indexOf('above')>=0,'g lies above the free-electron value, which identifies a more than half-filled shell: a hole rather than an electron. The sign of the g shift is the first thing read from an EPR spectrum, and it fixes the electron count.'],
  ['g\u2225',(v,p,m)=>Math.abs(v-m['g\u2225 from perturbation theory'])>0.02,'The exact diagonalization and the perturbation formula disagree, which happens when the spin-orbit coupling is not small against the ligand-field splitting. The familiar g = 2.0023 + 8\u03bb/\u0394 expression is first order only.'],
  ['g\u2225',(v,p,m)=>Math.abs(v-m['Free electron'])<0.02,'g is almost at the free-electron value, which means little orbital angular momentum: either a light atom, or an orbitally non-degenerate ground state well separated from everything else. Organic radicals sit here.'],
  ['Resonance fields \u2225 and \u22a5 (mT)',(v,p)=>p.f>20,'At high frequency the two features separate widely in field, which is exactly why high-field EPR resolves g anisotropy that X-band cannot. The g difference is a ratio, so the field splitting grows with frequency.']]});

A('tanabe-sugano',{page:'qchem_magnetic',
 try:'reduce the ligand field and watch the ground state change spin.',
 ok:'Chromium(III) at a large field strength: three spin-allowed bands.',
 start:'A large field-to-repulsion ratio, which puts this ion on the strong-field side of the diagram. Where the ground state changes along that axis is the spin crossover the next experiments explore. A spin-forbidden line below the first allowed band, which is the ruby R line: narrow, long-lived and almost independent of the ligand field. That insensitivity is what made the ruby laser possible.',
 rules:[
  ['Ground state',(v,p,m)=>typeof v==='string'&&m['\u0394 / B']>20,'A large field-to-repulsion ratio, which puts this ion on the strong-field side of the diagram. Where the ground state changes along that axis is the spin crossover the next experiments explore.'],
  ['First spin-forbidden line (cm\u207b\u00b9)',(v,p,m)=>v<m['Spin-allowed band 1 (cm\u207b\u00b9)'],'A spin-forbidden line below the first allowed band, which is the ruby R line: narrow, long-lived and almost independent of the ligand field. That insensitivity is what made the ruby laser possible.'],
  ['\u0394 / B',v=>v<10,'A weak field relative to the electron repulsion, so Hund\u2019s rules still govern the ground state. The Tanabe-Sugano diagram is a map of that competition and nothing else.'],
  ['Spin-allowed band 1 (cm\u207b\u00b9)',(v,p,m)=>Math.abs(v-m['Ligand field \u0394 (cm\u207b\u00b9)'])<100,'The first band sits at the ligand field splitting itself, which is why this ion is the textbook case: one absorption maximum gives \u0394 directly, with no fitting.']]});

A('zero-field-splitting',{page:'qchem_magnetic',
 try:'reverse the distortion and watch the easy direction turn.',
 ok:'Nickel(II): a few wavenumbers of splitting, with the spin preferring the plane.',
 start:'More than a wavenumber of splitting, which is larger than an X-band quantum: the EPR transitions move out of reach and the spectrum must be taken at high frequency or in parallel mode.',
 rules:[
  ['Preferred direction',v=>typeof v==='string'&&v.indexOf('axis')>=0,'An easy axis rather than an easy plane, which is the requirement for a single-molecule magnet: the barrier to reversal exists only if the spin prefers one axis. The sign of D decides it, and a compression and an elongation give opposite signs.'],
  ['Barrier against reversal |D|S\u00b2 (cm\u207b\u00b9)',v=>v>10,'A real barrier against spin reversal. Raising it is the whole design programme of single-molecule magnets, and it needs large spin, large anisotropy and both at once.'],
  ['Zero-field splitting D (cm\u207b\u00b9)',v=>Math.abs(v)>1,'More than a wavenumber of splitting, which is larger than an X-band quantum: the EPR transitions move out of reach and the spectrum must be taken at high frequency or in parallel mode.'],
  ['D (GHz)',(v,p,m)=>Math.abs(v)<10,'A splitting of a few gigahertz, comparable with the microwave quantum. This is the regime where the zero-field splitting and the Zeeman term compete and the spectrum is at its most informative.']]});

A('exchange-coupling',{page:'qchem_magnetic',
 try:'separate the atoms and watch the coupling fall off exponentially.',
 ok:'Two hydrogen atoms at 2.6 angstroms: about a thousand wavenumbers of exchange.',
 start:'The exchange falls by roughly an order of magnitude per angstrom. That steep decay is why the exchange coupling in a radical pair can be tuned against the dipolar coupling: one falls exponentially and the other as the inverse cube. The broken-symmetry estimate is within ten per cent of the exact splitting. That approach is how exchange couplings are computed for real magnetic molecules, where an exact treatment is out of reach.',
 rules:[
  ['Decay constant \u03b2 (\u00c5\u207b\u00b9)',v=>v>2,'The exchange falls by roughly an order of magnitude per angstrom. That steep decay is why the exchange coupling in a radical pair can be tuned against the dipolar coupling: one falls exponentially and the other as the inverse cube.'],
  ['From broken symmetry, spin-projected (cm\u207b\u00b9)',(v,p,m)=>Math.abs(v-m['Triplet \u2212 singlet, exact in the basis (cm\u207b\u00b9)'])<0.1*Math.abs(m['Triplet \u2212 singlet, exact in the basis (cm\u207b\u00b9)']),'The broken-symmetry estimate is within ten per cent of the exact splitting. That approach is how exchange couplings are computed for real magnetic molecules, where an exact treatment is out of reach.'],
  ['\u27e8S\u00b2\u27e9 of the broken-symmetry state',v=>v>0.9,'The broken-symmetry state is close to a fifty-fifty singlet-triplet mixture, which is the fully localized limit. Which projection formula to use depends on exactly this, and the two in the list differ by a factor approaching two.'],
  ['The same as a frequency (GHz)',v=>v>1000,'Terahertz-scale exchange, which is enormous on the EPR scale: the singlet and triplet are separated far beyond anything a magnetic field can bridge. A compass needs this down in the microtesla range of coupling, which means a much longer distance.']]});

A('spin-crossover',{page:'qchem_magnetic',
 try:'remove the cooperativity and watch the hysteresis close.',
 ok:'An abrupt transition with five kelvin of hysteresis.',
 start:'Hysteresis, which needs cooperativity: the switching of one molecule has to help its neighbours switch. A crystal gives it through elastic strain, and a solution never does. The switching temperature is the enthalpy over the entropy, as it must be: the transition is entropy-driven, and the entropy comes mostly from the softer vibrations of the high-spin state rather than from the spin degeneracy.',
 rules:[
  ['Kind of transition',v=>typeof v==='string'&&v.indexOf('hysteresis')>=0,'Hysteresis, which needs cooperativity: the switching of one molecule has to help its neighbours switch. A crystal gives it through elastic strain, and a solution never does.'],
  ['\u0393 needed for hysteresis: 2RT\u00bd (kJ/mol)',(v,p)=>p.G<v,'The cooperativity is below the threshold for hysteresis, so the transition is gradual however sharp it looks. The criterion is exactly the mean-field one, and it is the same algebra as any first-order transition.'],
  ['Switching temperature T\u00bd (K)',(v,p,m)=>Math.abs(v-p.H*1000/p.S)<1,'The switching temperature is the enthalpy over the entropy, as it must be: the transition is entropy-driven, and the entropy comes mostly from the softer vibrations of the high-spin state rather than from the spin degeneracy.'],
  ['Width from 20 % to 80 % (K)',v=>v>40,'A transition spread over tens of kelvin, which is the gradual, non-cooperative case: each molecule switches on its own and the ensemble follows a Boltzmann curve. A trapped fraction or a solution measurement looks like this.']]});

A('ring-current',{page:'qchem_magnetic',
 try:'move the proton above the plane and watch the shift change sign.',
 ok:'A deshielding of 1.5 ppm, which puts benzene\u2019s protons near 7 ppm.',
 start:'The simple ring-current model reproduces the measured shift to a few tenths of a ppm. It is a classical current loop and nothing more, which is why it survives as a working picture.',
 rules:[
  ['Effect',v=>typeof v==='string'&&v.indexOf('shielding')>=0&&v.indexOf('de')<0,'Shielded rather than deshielded, which is what happens above the ring: the induced field opposes the applied one there and reinforces it in the plane. The same current explains the aromatic protons at 7 ppm and the inner protons of [18]annulene at minus 3.'],
  ['H1\u2013H6: \u03b4 = 5.6 + ring current (ppm)',(v,p,m)=>Math.abs(v-m['H1\u2013H6: measured \u03b4 (ppm)'])<0.4,'The simple ring-current model reproduces the measured shift to a few tenths of a ppm. It is a classical current loop and nothing more, which is why it survives as a working picture.'],
  ['Shift from the ring current here (ppm)',v=>Math.abs(v)<0.2,'Almost no ring-current contribution at this position, so the shift would be set by local effects alone. The current\u2019s reach is short: it falls off as the inverse cube.'],
  ['Shift from the ring current here (ppm)',v=>v>3,'A large deshielding, which is where the aromaticity criteria based on nucleus-independent chemical shift come from. Whether that makes a good definition of aromaticity is argued to this day.']]});

A('diamagnetic-shielding',{page:'qchem_magnetic',
 try:'raise the atomic number and watch the inner shell dominate.',
 ok:'Carbon: 259 ppm of shielding, three quarters of it from the 1s shell.',
 start:'Most of the shielding comes from the innermost shell, which is why the absolute shielding is almost a property of the atom rather than of its chemistry. Chemical shifts are the small remainder, and that is why they are measured relative to a reference. A valence electron contributes a small fraction of the total shielding. The shielding goes as the inverse radius, so the tightly bound electrons dominate and the chemistry lives in the parts per million.',
 rules:[
  ['Share of the inner 1s shell (%)',v=>v>70,'Most of the shielding comes from the innermost shell, which is why the absolute shielding is almost a property of the atom rather than of its chemistry. Chemical shifts are the small remainder, and that is why they are measured relative to a reference.'],
  ['Contribution of one 2p electron (ppm)',(v,p,m)=>v<0.1*m['Diamagnetic shielding (ppm)'],'A valence electron contributes a small fraction of the total shielding. The shielding goes as the inverse radius, so the tightly bound electrons dominate and the chemistry lives in the parts per million.'],
  ['Change against the neutral atom (ppm)',v=>Math.abs(v)>5,'Removing electrons has changed the shielding by several ppm, which is the entire range of a chemical shift scale for many nuclei. Oxidation state is visible in NMR for exactly this reason.'],
  ['Reduction of the field at the nucleus (\u00b5T)',v=>v>1000,'More than a millitesla of reduction at the nucleus, in a field of a few tesla. The number is large in absolute terms and small in relative ones, which is why NMR needs such field stability.']]});

A('karplus-curve',{page:'qchem_magnetic',
 try:'add a second conformer and watch the measured coupling become an average.',
 ok:'Five hertz, which a rigid model would assign to any of four angles.',
 start:'One coupling is consistent with several angles, because the Karplus curve is not monotonic. A single coupling constrains the torsion and does not determine it: that is why structures are built from many couplings at once.',
 rules:[
  ['Angles that a rigid model would give (\u00b0)',v=>typeof v==='string'&&v.split(',').length>2,'One coupling is consistent with several angles, because the Karplus curve is not monotonic. A single coupling constrains the torsion and does not determine it: that is why structures are built from many couplings at once.'],
  ['Observed coupling (Hz)',(v,p,m)=>p.w>20&&Math.abs(v-m['Coupling at this angle, rigid (Hz)'])>1,'The observed coupling is a population-weighted average over conformers, not the coupling of any one of them. An average of two states can read as a third angle that nothing in the molecule ever adopts.'],
  ['Coupling at this angle, rigid (Hz)',(v,p,m)=>Math.abs(v-m['Smallest coupling of the curve (Hz)'])<0.5,'Near the minimum of the curve, around ninety degrees, where the coupling is least sensitive to the angle. Precision in the angle is worst exactly where the coupling is smallest.'],
  ['Largest coupling of the curve (Hz)',(v,p,m)=>Math.abs(m['Observed coupling (Hz)']-v)<1,'Close to the maximum, at a trans arrangement. The anti conformer is the one a large coupling identifies with confidence, and it is the most useful single measurement of the set.']]});

A('polarizability',{page:'qchem_magnetic',
 try:'switch to the basis without diffuse functions and watch the polarizability fall.',
 ok:'Water: a polarizability three quarters of the measured value.',
 start:'The polarizability is well below the measured value, which is the usual symptom of a basis without diffuse functions: the response to a field happens in the outer tail of the density, and there are no functions out there to respond. The dipole is overestimated, as Hartree-Fock almost always overestimates it. Dipoles come out too large and polarizabilities too small, which is a consistent picture of a wavefunction that is too rigid and too ionic.',
 rules:[
  ['Mean polarizability (\u00c5\u00b3)',(v,p,m)=>v<0.85*m['Measured (\u00c5\u00b3)'],'The polarizability is well below the measured value, which is the usual symptom of a basis without diffuse functions: the response to a field happens in the outer tail of the density, and there are no functions out there to respond.'],
  ['Dipole moment (D)',(v,p,m)=>v>1.15*m['Measured dipole moment (D)'],'The dipole is overestimated, as Hartree-Fock almost always overestimates it. Dipoles come out too large and polarizabilities too small, which is a consistent picture of a wavefunction that is too rigid and too ionic.'],
  ['Anisotropy (\u00c5\u00b3)',(v,p,m)=>v>0.3*m['Mean polarizability (\u00c5\u00b3)'],'A strongly anisotropic polarizability, which is what makes a molecule align in a field and what sets the depolarization ratio in Raman scattering.'],
  ['Induced dipole at the largest field (D)',(v,p,m)=>v>0.1*m['Dipole moment (D)'],'The induced dipole is a noticeable fraction of the permanent one, so the response is leaving the linear regime. Finite-field calculations have to use a field small enough that the higher polarizabilities do not contaminate the answer.']]});

/* Quantum Chemistry Academy: excited states and bands */

A('single-excitations',{page:'qchem_excited',
 try:'step through the states and find one with real oscillator strength.',
 ok:'Formaldehyde: a dark n to pi* state, with the triplet below it.',
 start:'A dark state: the transition is forbidden by symmetry, so it carries no intensity whatever its energy. The lowest state of formaldehyde is the textbook case, and it is why the molecule absorbs so weakly near 300 nm.',
 rules:[
  ['Its oscillator strength',v=>v<1e-6,'A dark state: the transition is forbidden by symmetry, so it carries no intensity whatever its energy. The lowest state of formaldehyde is the textbook case, and it is why the molecule absorbs so weakly near 300 nm.'],
  ['Singlet\u2013triplet gap (eV)',v=>v>1.5,'A large singlet-triplet gap, which means the two electrons share much of the same space. A small gap needs spatially separated orbitals, which is the design principle behind delayed-fluorescence emitters.'],
  ['Lowest singlet (eV)',(v,p)=>typeof p.b==='string'&&p.b.indexOf('+')<0&&v>5,'Without diffuse functions the excited states come out too high, because many of them are partly Rydberg in character and have nowhere to go. Excited-state calculations need a larger basis than ground-state ones.'],
  ['Its main excitation',v=>typeof v==='string'&&/\d\d\s?%/.test(v)&&parseInt(v.match(/(\d+)\s?%/)[1])<70,'This state is a mixture of several excitations rather than one. Single-excitation theory describes those least well, and a state with no dominant configuration is a warning about the method.']]});

A('pi-electron-spectra',{page:'qchem_excited',
 try:'compare the orbital gap with the lowest excitation energy.',
 ok:'Benzene: three singlets, with the lowest of them forbidden.',
 start:'The orbital gap is much larger than the excitation energy, because exciting an electron does not cost the full orbital difference: the electron-hole attraction pulls it back down. Confusing the two is the commonest error in reading an orbital diagram. The lowest band is forbidden while a higher one is strong, which is exactly benzene’s spectrum: the weak 260 nm absorption and the intense band in the far ultraviolet. Configuration interaction is what produces that pattern; orbital energies alone do not.',
 rules:[
  ['Orbital gap (eV)',(v,p,m)=>v>1.5*m['Lowest singlet (eV)'],'The orbital gap is much larger than the excitation energy, because exciting an electron does not cost the full orbital difference: the electron-hole attraction pulls it back down. Confusing the two is the commonest error in reading an orbital diagram.'],
  ['Its oscillator strength',(v,p,m)=>v<1e-6&&m['Oscillator strength of this band']>0.5,'The lowest band is forbidden while a higher one is strong, which is exactly benzene\u2019s spectrum: the weak 260 nm absorption and the intense band in the far ultraviolet. Configuration interaction is what produces that pattern; orbital energies alone do not.'],
  ['Singlet\u2013triplet gap (eV)',v=>v>2,'More than two electronvolts between singlet and triplet, which is why aromatic hydrocarbons make good triplet sensitizers: the triplet sits far below the singlet and is long-lived.'],
  ['Strongest band (eV)',(v,p,m)=>Math.abs(v-m['Lowest singlet (eV)'])<0.5,'The strongest band is near the lowest one, which happens in the longer polyacenes: as the chain grows the intense band comes down in energy and the colour appears. Tetracene is orange for this reason.']]});

A('peierls-distortion',{page:'qchem_excited',
 try:'set the displacement to zero and watch the gap close.',
 ok:'Alternating bonds open a 1.3 eV gap and lower the energy.',
 start:'A real energy gain from distorting, which is Peierls’ theorem at work: a half-filled one-dimensional band is always unstable to a distortion that doubles the unit cell. Polyacetylene alternates for this reason and is a semiconductor rather than a metal. The bond lengths differ by more than eight hundredths of an angstrom, close to the measured alternation in polyacetylene. The distortion is small and its electronic consequence is not.',
 rules:[
  ['Gap at the best displacement (eV)',v=>v<0.1,'Almost no gap at the best displacement, so the chain stays metallic. That happens when the electronic gain is too small to pay for the strain, and it is the condition a Peierls distortion has to beat.'],
  ['Energy gained per carbon (meV)',v=>v>5,'A real energy gain from distorting, which is Peierls\u2019 theorem at work: a half-filled one-dimensional band is always unstable to a distortion that doubles the unit cell. Polyacetylene alternates for this reason and is a semiconductor rather than a metal.'],
  ['Difference of long and short bonds (\u00c5)',v=>v>0.08,'The bond lengths differ by more than eight hundredths of an angstrom, close to the measured alternation in polyacetylene. The distortion is small and its electronic consequence is not.'],
  ['Orbital gap of 20 carbons (eV)',(v,p,m)=>v>1.2*m['Band gap at this displacement (eV)'],'The finite chain has a larger gap than the infinite one, which is simple confinement. Extrapolating a chain to infinity requires separating that from the Peierls gap.']]});

A('graphene-bands',{page:'qchem_excited',
 try:'make the two atoms inequivalent and watch a gap open at the cone.',
 ok:'A gapless cone, with electrons moving at a three-hundredth of light speed.',
 start:'The carriers are massless: the bands meet linearly rather than quadratically, so the usual effective-mass description does not apply at all. That linear dispersion is what makes graphene’s physics unusual. About a three-hundredth of the speed of light, which is graphene’s Fermi velocity. The electrons obey a Dirac equation with that velocity in place of c, which is why the material became a laboratory for relativistic quantum mechanics.',
 rules:[
  ['Gap (eV)',v=>v>0.05,'A gap has opened at the Dirac point, which needs the two sublattices to differ. Graphene on boron nitride does exactly this, and it is one of the few ways to make graphene a semiconductor.'],
  ['Mass at the gap edge (m\u2091)',v=>v===0,'The carriers are massless: the bands meet linearly rather than quadratically, so the usual effective-mass description does not apply at all. That linear dispersion is what makes graphene\u2019s physics unusual.'],
  ['Speed of light / this speed',v=>v>200&&v<500,'About a three-hundredth of the speed of light, which is graphene\u2019s Fermi velocity. The electrons obey a Dirac equation with that velocity in place of c, which is why the material became a laboratory for relativistic quantum mechanics.'],
  ['Gap at the M point (eV)',(v,p,m)=>v>3&&m['Gap (eV)']<0.05,'A large gap at the M point and none at K, which is the whole structure of the graphene bands: they touch at only two inequivalent corners of the Brillouin zone and nowhere else.']]});

A('nanotube-gap',{page:'qchem_excited',
 try:'change the indices until n minus m is divisible by three.',
 ok:'A zigzag semiconductor with a one electronvolt gap.',
 start:'The simple inverse-diameter rule matches the calculated gap. It follows from quantizing graphene’s linear dispersion around the circumference, which is why the gap scales as one over the diameter and nothing else.',
 rules:[
  ['Metallic tube',v=>typeof v==='string'&&v.indexOf('no')<0,'A metallic tube, which happens whenever n minus m is divisible by three: the allowed lines through the Brillouin zone then pass through the Dirac point. A third of all tubes are metallic for this purely geometric reason.'],
  ['Rule 2 t \u00b7 1.42 \u00c5 / diameter (eV)',(v,p,m)=>Math.abs(v-m['Band gap (eV)'])<0.1*v,'The simple inverse-diameter rule matches the calculated gap. It follows from quantizing graphene\u2019s linear dispersion around the circumference, which is why the gap scales as one over the diameter and nothing else.'],
  ['Band gap (eV)',v=>v>1.2,'A gap above the visible threshold, which needs a tube under about half a nanometre. Those are strained and rare, and most semiconducting tubes absorb in the near infrared.'],
  ['Shape',(v,p)=>typeof v==='string'&&v.indexOf('chiral')>=0,'A chiral tube, wrapped at an angle between the zigzag and armchair extremes. The chiral angle fixes both the electronic character and the appearance in a microscope, and armchair tubes are the ones that are metallic whatever their diameter.']]});

A('ionic-covalent',{page:'qchem_excited',
 try:'raise the speed of separation and watch the molecule stay ionic.',
 ok:'A crossing at nine angstroms: the pair splits almost evenly between channels.',
 start:'A crossing far out, where it is set by the balance of the ionization energy, the electron affinity and the Coulomb attraction. That simple arithmetic predicts the crossing distance of every alkali halide. Essentially fully ionic at the minimum, which is what makes the dipole so large. The molecule is ionic where it is bound and covalent where it dissociates, and the crossing is where it changes its mind.',
 rules:[
  ['Probability to end as neutral atoms (%)',v=>v>80,'The system mostly jumps to the covalent curve, which is the diabatic limit: fast passage through a narrow avoided crossing follows the diabatic state. Landau and Zener wrote this down in 1932 and it governs every non-adiabatic process.'],
  ['Probability to follow the ionic curve through (%)',v=>v>80,'The system follows the adiabatic curve, which is slow passage through a strong coupling. The same crossing gives opposite outcomes depending only on the speed.'],
  ['Crossing distance (\u00c5)',v=>v>7,'A crossing far out, where it is set by the balance of the ionization energy, the electron affinity and the Coulomb attraction. That simple arithmetic predicts the crossing distance of every alkali halide.'],
  ['Ionic share at the bottom (%)',v=>v>99,'Essentially fully ionic at the minimum, which is what makes the dipole so large. The molecule is ionic where it is bound and covalent where it dissociates, and the crossing is where it changes its mind.']]});

A('core-levels',{page:'qchem_excited',
 try:'compare the orbital energy with the two-calculation result.',
 ok:'Neon: a 1s binding energy of 863 eV, seven below the measured value.',
 start:'Koopmans fails badly for a core level, far worse than for a valence one. Removing a core electron lets every remaining electron contract sharply, and that relaxation is tens of electronvolts. Slater’s transition state, with half an electron removed, does better than either integer calculation. It is a neat trick: the derivative at the midpoint approximates the finite difference.',
 rules:[
  ['Negative orbital energy (eV)',(v,p,m)=>Math.abs(v-m['Measured (eV)'])>2*Math.abs(m['1s binding energy from two calculations (eV)']-m['Measured (eV)']),'Koopmans fails badly for a core level, far worse than for a valence one. Removing a core electron lets every remaining electron contract sharply, and that relaxation is tens of electronvolts.'],
  ['Transition state with half a hole (eV)',(v,p,m)=>Math.abs(v-m['Measured (eV)'])<Math.abs(m['Negative orbital energy (eV)']-m['Measured (eV)']),'Slater\u2019s transition state, with half an electron removed, does better than either integer calculation. It is a neat trick: the derivative at the midpoint approximates the finite difference.'],
  ['Effective charge for the 1s electron, \u221a(E/13.6 eV)',(v,p)=>v<p.Z-0.5,'The effective charge seen by the 1s electron is below the nuclear charge by about the Slater screening constant. Even a core electron is partly screened, by the other one in the same shell.'],
  ['K\u03b1 X-ray energy (eV)',(v,p,m)=>v<m['1s binding energy from two calculations (eV)'],'The Kalpha energy is less than the binding energy, since it is the difference between two hole states rather than the depth of one. Moseley\u2019s law describes its dependence on atomic number and gave the periodic table its ordering principle.']]});

A('bands-from-orbitals',{page:'qchem_excited',
 try:'add atoms and watch the discrete levels fill into a band.',
 ok:'Eight atoms in a chain: the width is already most of the infinite band.',
 start:'The finite chain already spans most of the infinite bandwidth, which converges quickly. The band width is set by the coupling to the nearest neighbours and their number, not by the size of the system.',
 rules:[
  ['Width of the finite system (eV)',(v,p,m)=>v>0.9*m['Width of the endless band (eV)'],'The finite chain already spans most of the infinite bandwidth, which converges quickly. The band width is set by the coupling to the nearest neighbours and their number, not by the size of the system.'],
  ['Gap at this filling, finite (meV)',v=>v<100,'The level spacing has dropped to under a tenth of an electronvolt, which at room temperature is already a continuum. That is how a band forms: not by any change in the physics, but by levels crowding below kT.'],
  ['Neighbours of each atom',v=>v>4,'More neighbours, so a wider band: the width goes as the coordination number times the coupling. That is why the same atom gives different band widths in different structures.'],
  ['Binding energy per atom from the band (eV)',(v,p)=>p.f>1.5,'A nearly full band, where the antibonding levels are occupied and the binding per atom falls. The parabola of cohesive energy across a transition series comes straight from this filling argument.']]});

/* Quantum Chemistry Academy: potential energy surfaces */

A('diatomic-constants',{page:'qchem_surfaces',
 try:'switch to deuterium and watch the vibration drop by a factor of root two.',
 ok:'Hydrogen fluoride: bond length and vibration both within half a per cent.',
 start:'The anharmonicity is underestimated, which is the usual failing: Hartree-Fock curves rise too steeply and dissociate wrongly, so the far side of the well is too stiff. The harmonic frequency can be good while the shape is not. Within a hundredth of an angstrom, which is about as well as a small basis set does. Bond lengths are the most forgiving property in the subject; energies are not.',
 rules:[
  ['Anharmonicity \u03c9\u2091x\u2091 (cm\u207b\u00b9)',(v,p,m)=>v<0.85*m['Measured \u03c9\u2091x\u2091 (cm\u207b\u00b9)'],'The anharmonicity is underestimated, which is the usual failing: Hartree-Fock curves rise too steeply and dissociate wrongly, so the far side of the well is too stiff. The harmonic frequency can be good while the shape is not.'],
  ['Bond length (\u00c5)',(v,p,m)=>Math.abs(v-m['Measured (\u00c5)'])<0.01,'Within a hundredth of an angstrom, which is about as well as a small basis set does. Bond lengths are the most forgiving property in the subject; energies are not.'],
  ['Harmonic wavenumber (cm\u207b\u00b9)',(v,p,m)=>v>1.08*m['Measured (cm\u207b\u00b9)'],'The frequency is overestimated by several per cent, which is systematic enough that a scale factor near 0.9 is standard practice. The error is in the method, not in the molecule.'],
  ['Fundamental 0 \u2192 1 (cm\u207b\u00b9)',(v,p,m)=>v<m['Harmonic wavenumber (cm\u207b\u00b9)']-50,'The fundamental sits well below the harmonic value, because the levels converge as the well widens. Comparing a computed harmonic frequency with a measured fundamental mixes two different quantities.']]});

A('geometry-optimization',{page:'qchem_surfaces',
 try:'compare the two algorithms from a distorted start.',
 ok:'Quasi-Newton reaches the minimum in ten steps; steepest descent takes seventy.',
 start:'Steepest descent takes several times as many steps, and it gets worse as the surface becomes more anisotropic: it zigzags across a narrow valley. Building up curvature information is what makes a quasi-Newton method converge. The optimized bond is a few hundredths from the measured value, which is the basis-set error rather than the algorithm’s. Optimizing harder converges to the right answer for this method, not to the right answer.',
 rules:[
  ['Steps, steepest descent',(v,p,m)=>v>4*m['Steps, quasi-Newton'],'Steepest descent takes several times as many steps, and it gets worse as the surface becomes more anisotropic: it zigzags across a narrow valley. Building up curvature information is what makes a quasi-Newton method converge.'],
  ['Best O\u2013H distance (\u00c5)',(v,p,m)=>typeof m['Measured distance and angle']==='string'&&Math.abs(v-0.958)>0.025,'The optimized bond is a few hundredths from the measured value, which is the basis-set error rather than the algorithm\u2019s. Optimizing harder converges to the right answer for this method, not to the right answer.'],
  ['Energy of the start (kJ/mol)',v=>v>300,'A start hundreds of kilojoules above the minimum, which is a long way up the repulsive wall. Optimizers are much less reliable there, and a bad starting geometry is the commonest cause of a failed optimization.'],
  ['Steps, quasi-Newton',(v,p)=>p.s<0.1,'A small step length, which makes steepest descent crawl but hardly affects the quasi-Newton method: it chooses its own step from the curvature.']]});

A('normal-modes',{page:'qchem_surfaces',
 try:'switch to HDO and watch the two stretches stop mixing.',
 ok:'The bend of water, scaled to within two per cent of experiment.',
 start:'The scaled frequency is within a few per cent of the measured fundamental. The scale factor absorbs two errors at once: the overstiff Hartree-Fock potential and the neglect of anharmonicity. The angle is several degrees from the measured one, which propagates into the bending frequency. Frequencies are second derivatives, so they are more sensitive to the geometry than the energy is.',
 rules:[
  ['Change against H\u2082O (kJ/mol)',v=>Math.abs(v)>3,'The zero-point energy has shifted by several kilojoules on substitution, which is the whole origin of equilibrium isotope effects. The potential surface is identical; only the masses differ.'],
  ['Scaled (cm\u207b\u00b9)',(v,p,m)=>Math.abs(v-m['Measured fundamental (cm\u207b\u00b9)'])<0.03*m['Measured fundamental (cm\u207b\u00b9)'],'The scaled frequency is within a few per cent of the measured fundamental. The scale factor absorbs two errors at once: the overstiff Hartree-Fock potential and the neglect of anharmonicity.'],
  ['Calculated angle (\u00b0)',v=>Math.abs(v-104.5)>6,'The angle is several degrees from the measured one, which propagates into the bending frequency. Frequencies are second derivatives, so they are more sensitive to the geometry than the energy is.'],
  ['Mode shown',(v,p)=>typeof v==='string'&&typeof p.m==='string'&&p.m.indexOf('HDO')>=0,'In HDO the symmetric and antisymmetric stretches become two separate O-H and O-D stretches, because the symmetry that mixed them is gone. Isotopic substitution is how mode assignments are confirmed.']]});

A('ammonia-inversion',{page:'qchem_surfaces',
 try:'switch to ND3 and watch the tunnelling splitting collapse.',
 ok:'A 24 kilojoule barrier and a splitting of 24 gigahertz.',
 start:'A splitting of tens of gigahertz from tunnelling through the barrier. This is the transition that ran the first maser, in 1954, and the first atomic clock standard: a molecule turning itself inside out twenty billion times a second. The splitting grows rapidly for the higher levels, since they sit closer to the top of the barrier. The pattern of splittings is what maps the barrier shape.',
 rules:[
  ['Splitting as a frequency (GHz)',v=>v>10,'A splitting of tens of gigahertz from tunnelling through the barrier. This is the transition that ran the first maser, in 1954, and the first atomic clock standard: a molecule turning itself inside out twenty billion times a second.'],
  ['Splitting of the lowest level (cm\u207b\u00b9)',(v,p)=>typeof p.i==='string'&&p.i.indexOf('ND\u2083')>=0&&v<0.2,'The splitting has collapsed on deuteration, because tunnelling depends exponentially on the mass. A factor of two in mass becomes more than a factor of ten in splitting.'],
  ['Barrier (kJ/mol)',(v,p,m)=>Math.abs(v-24.2)>5,'The computed barrier is some way from the measured one, and the splitting depends on it exponentially. A few kilojoules of error in the barrier is an order of magnitude in the splitting.'],
  ['Next levels (cm\u207b\u00b9)',(v,p,m)=>typeof v==='string','The splitting grows rapidly for the higher levels, since they sit closer to the top of the barrier. The pattern of splittings is what maps the barrier shape.']]});

A('internal-rotation',{page:'qchem_surfaces',
 try:'switch to hydrogen peroxide and watch the preferred angle leave sixty degrees.',
 ok:'Ethane: a twelve kilojoule barrier, matching experiment closely.',
 start:'Billions of flips a second, so the rotation is free on any chemical timescale. A barrier of a few kilojoules is no barrier at room temperature, which is why conformers interconvert and NMR sees their average. The torsional excitation matches experiment closely. That transition is how the barrier is actually measured: it appears in the far-infrared and in microwave splittings.',
 rules:[
  ['Best dihedral angle (\u00b0)',(v,p,m)=>Math.abs(v-60)>10,'Not staggered at sixty degrees, which is hydrogen peroxide\u2019s peculiarity: it sits near 115 degrees, balancing lone-pair repulsion against conjugation. Ethane\u2019s simple threefold potential is the exception rather than the rule.'],
  ['Flips over the barrier at this temperature (s\u207b\u00b9)',v=>v>1e9,'Billions of flips a second, so the rotation is free on any chemical timescale. A barrier of a few kilojoules is no barrier at room temperature, which is why conformers interconvert and NMR sees their average.'],
  ['First torsional excitation (cm\u207b\u00b9)',(v,p,m)=>Math.abs(v-m['Measured excitation (cm\u207b\u00b9)'])<15,'The torsional excitation matches experiment closely. That transition is how the barrier is actually measured: it appears in the far-infrared and in microwave splittings.'],
  ['Flips over the barrier at this temperature (s\u207b\u00b9)',(v,p)=>p.T<120,'At low temperature the rotation freezes out and the conformers become distinct species. Matrix isolation exploits exactly this.']]});

A('reaction-surface',{page:'qchem_surfaces',
 try:'drop the collision energy below the barrier and watch the trajectory bounce back.',
 ok:'Reaction, with a barrier of 0.42 eV: the H3 benchmark.',
 start:'The barrier matches the accurate value for H3, which is the most carefully studied reaction in chemistry: three electrons, three nuclei, and a surface known to a fraction of a kilojoule. A sharp barrier, with an imaginary frequency above fifteen hundred wavenumbers. The narrower the barrier the more tunnelling matters, which the isotope-effect experiment follows up.',
 rules:[
  ['Result',v=>typeof v==='string'&&v.indexOf('no')>=0,'No reaction on this trajectory. Whether a single trajectory crosses depends on the phase of the vibration as much as on the energy, which is why reaction probabilities need many trajectories and not one.'],
  ['Barrier (eV)',(v,p,m)=>Math.abs(v-m['Accurate barrier of H\u2083 (eV)'])<0.01,'The barrier matches the accurate value for H3, which is the most carefully studied reaction in chemistry: three electrons, three nuclei, and a surface known to a fraction of a kilojoule.'],
  ['Error of the total energy (meV)',v=>v>5,'The integrator is losing energy, so the trajectory is not reliable. Conservation is the standard check on any classical trajectory, and it has to be verified rather than assumed.'],
  ['Imaginary wavenumber at the barrier (cm\u207b\u00b9)',v=>v>1500,'A sharp barrier, with an imaginary frequency above fifteen hundred wavenumbers. The narrower the barrier the more tunnelling matters, which the isotope-effect experiment follows up.']]});

A('isotope-effect',{page:'qchem_surfaces',
 try:'remove the barrier curvature and watch the ratio fall to the zero-point value.',
 ok:'A ratio of eleven: well above the semiclassical limit, from tunnelling.',
 start:'A ratio above seven, which is beyond what zero-point energy alone can give: the semiclassical maximum for a C-H bond at room temperature is about seven, so anything larger is evidence of tunnelling. An inverted prefactor ratio, which the semiclassical theory cannot produce and tunnelling can. Together with a large isotope effect it is the strongest kinetic evidence available.',
 rules:[
  ['With an Eckart barrier',v=>v>7,'A ratio above seven, which is beyond what zero-point energy alone can give: the semiclassical maximum for a C-H bond at room temperature is about seven, so anything larger is evidence of tunnelling.'],
  ['Swain\u2013Schaad exponent ln(H/T)/ln(H/D)',v=>v>1.5,'The Swain-Schaad exponent has broken its semiclassical value of about 1.44, which is the classical diagnostic for tunnelling in enzyme kinetics. Whether it is a reliable one has been argued over for thirty years.'],
  ['Ratio of prefactors A_H/A_D',v=>v<0.7,'An inverted prefactor ratio, which the semiclassical theory cannot produce and tunnelling can. Together with a large isotope effect it is the strongest kinetic evidence available.'],
  ['k_H/k_D from zero-point energy',(v,p)=>p.u>2000,'With the stretch largely retained in the transition state the isotope effect nearly vanishes, because the zero-point difference does not change on activation. A small isotope effect says the bond is not being broken at the transition state.']]});

A('jahn-teller',{page:'qchem_surfaces',
 try:'raise the quadratic coupling and watch the molecule settle into one minimum.',
 ok:'A dynamic Jahn-Teller effect: three minima with a low barrier between them.',
 start:'The electronic wavefunction changes sign on a circuit around the conical intersection, which is the geometric phase. Longuet-Higgins found it in 1958, twenty-six years before Berry’s general result, and it changes the vibrational level ordering measurably.',
 rules:[
  ['Kind',v=>typeof v==='string'&&v.indexOf('static')>=0,'Static: the molecule is trapped in one distorted minimum. The quadratic coupling has to beat the vibrational quantum before that happens, and whether a given complex is static or dynamic depends on temperature as well.'],
  ['Sign change of the electronic wave around the cone',v=>typeof v==='string'&&v.indexOf('yes')>=0,'The electronic wavefunction changes sign on a circuit around the conical intersection, which is the geometric phase. Longuet-Higgins found it in 1958, twenty-six years before Berry\u2019s general result, and it changes the vibrational level ordering measurably.'],
  ['Jahn\u2013Teller energy / quantum',v=>v<1,'The stabilization is smaller than a vibrational quantum, so the molecule does not localize in any minimum at all. There is a distortion in the potential and none in the wavefunction.'],
  ['Barrier between the three minima (meV)',v=>v<10,'A barrier of a few millielectronvolts, well below room-temperature kT. The molecule moves freely around the moat, which is what makes the effect dynamic.']]});

A('solvent-field',{page:'qchem_surfaces',
 try:'enlarge the cavity and watch the solvation energy fall away.',
 ok:'Water in water: the dipole rises a tenth, and thirty kilojoules of solvation.',
 start:'The solvent has polarized the molecule by nearly a tenth, and that enhanced dipole then interacts more strongly with the solvent. The mutual polarization is why the calculation has to be solved self-consistently. Allowing the molecule to polarize gains several kilojoules over a rigid dipole. Half of that gain is spent distorting the molecule, which is the factor of two in the Onsager expression.',
 rules:[
  ['Increase (%)',v=>v>8,'The solvent has polarized the molecule by nearly a tenth, and that enhanced dipole then interacts more strongly with the solvent. The mutual polarization is why the calculation has to be solved self-consistently.'],
  ['Electrostatic solvation energy (kJ/mol)',(v,p,m)=>Math.abs(v)>1.05*Math.abs(m['With an unchanged dipole (kJ/mol)']),'Allowing the molecule to polarize gains several kilojoules over a rigid dipole. Half of that gain is spent distorting the molecule, which is the factor of two in the Onsager expression.'],
  ['Radius of the cavity (\u00c5)',(v,p)=>p.a>1.4,'A large cavity, and the solvation energy goes as the inverse cube of it. The cavity radius is the least defensible parameter in any continuum solvent model and the one the answer depends on most.'],
  ['Electrostatic solvation energy (kJ/mol)',(v,p)=>p.e<5,'A nearly non-polar solvent, where the reaction field almost vanishes. The dependence on permittivity saturates quickly: most of the effect is already there by about twenty.']]});

A('reaction-energy',{page:'qchem_surfaces',
 try:'compare the error in the reaction energy with the error in an atomization energy.',
 ok:'Hartree-Fock is thirty kilojoules out on the reaction, seven hundred on an atomization.',
 start:'The atomization energy is out by many times the error in the reaction energy. Correlation errors cancel when the number and kind of bonds is preserved, which is the whole basis of isodesmic reaction schemes. MP2 is worse than Hartree-Fock here, which happens when the basis set is too small: correlation needs a larger basis than exchange does, and an unbalanced treatment can be worse than none.',
 rules:[
  ['Largest error of a Hartree\u2013Fock atomization energy (kJ/mol)',(v,p,m)=>Math.abs(v)>5*Math.abs(m['Error of Hartree\u2013Fock (kJ/mol)']),'The atomization energy is out by many times the error in the reaction energy. Correlation errors cancel when the number and kind of bonds is preserved, which is the whole basis of isodesmic reaction schemes.'],
  ['Error of MP2 (kJ/mol)',(v,p,m)=>Math.abs(v)>Math.abs(m['Error of Hartree\u2013Fock (kJ/mol)']),'MP2 is worse than Hartree-Fock here, which happens when the basis set is too small: correlation needs a larger basis than exchange does, and an unbalanced treatment can be worse than none.'],
  ['Error of Hartree\u2013Fock (kJ/mol)',v=>Math.abs(v)<20,'Within twenty kilojoules, which is good for a method with no correlation at all. It is cancellation rather than accuracy, and it fails as soon as the bonding changes character.'],
  ['From measurements (kJ/mol)',(v,p,m)=>v*m['Hartree\u2013Fock (kJ/mol)']<0,'The computed and measured reaction energies have opposite signs, so the calculation gets the direction of the reaction wrong. Worth checking the basis before anything else.']]});

/* Solid State Academy: spins in solids */

A('hopping-transport',{page:'solid_spins',
 try:'remove the disorder and watch the mobility climb by two orders of magnitude.',
 ok:'Disorder costs a factor of a hundred and fifty in mobility.',
 start:'The energetic disorder is several times kT, which is the regime where transport becomes dispersive: charges spend most of their time in the deep tail of the density of states and the mobility depends on field and temperature together. Disorder slows the transport by more than a factor of fifty. The Gaussian disorder model of Bassler explains organic semiconductor mobilities almost entirely this way, with the width of the distribution as the single parameter that matters.',
 rules:[
  ['Spread / thermal energy',v=>v>3,'The energetic disorder is several times kT, which is the regime where transport becomes dispersive: charges spend most of their time in the deep tail of the density of states and the mobility depends on field and temperature together.'],
  ['Slower than without disorder by a factor',v=>v>50,'Disorder slows the transport by more than a factor of fifty. The Gaussian disorder model of Bassler explains organic semiconductor mobilities almost entirely this way, with the width of the distribution as the single parameter that matters.'],
  ['Mean energy of the charges below the centre (meV)',(v,p,m)=>Math.abs(v-m['Equilibrium value (meV)'])>20,'The charges have not yet relaxed to their equilibrium energy, so the mobility is still falling with time. Time-of-flight experiments see exactly this as a dispersive transient.'],
  ['Time to cross 100 nm (ns)',v=>v>500,'Hundreds of nanoseconds to cross a hundred nanometres, which is slow enough to matter for a device: the transit time has to beat the recombination lifetime or the charge never arrives.']]});

A('space-charge-current',{page:'solid_spins',
 try:'lower the voltage below the trap-filling point and watch the square law break.',
 ok:'Limited by space charge: the current follows the square law.',
 start:'The injected charge density now exceeds the equilibrium one by orders of magnitude, which is the condition for the Mott-Gurney law. The device is being driven far from equilibrium by injection alone.',
 rules:[
  ['Regime',v=>typeof v==='string'&&v.indexOf('space charge')<0,'Not yet space-charge limited: the intrinsic carriers carry more current than the injected ones. The square law only appears once the injected charge dominates, which is what makes this a measurement of mobility at all.'],
  ['Voltage that fills all traps (V)',(v,p)=>p.V<v,'Below the trap-filling voltage, so most injected charge is immobile and the current is suppressed. The sharp rise at that voltage is how trap densities are measured.'],
  ['Mean density of injected charges (per cm\u00b3)',(v,p)=>typeof v==='string','The injected charge density now exceeds the equilibrium one by orders of magnitude, which is the condition for the Mott-Gurney law. The device is being driven far from equilibrium by injection alone.'],
  ['Time a charge needs to cross (\u00b5s)',v=>v>1,'More than a microsecond of transit time. In a light-emitting device that sets the switching speed, and in a solar cell it decides whether extraction beats recombination.']]});

A('organic-spin-valve',{page:'solid_spins',
 try:'thin the layer below the spin diffusion length and watch the signal appear.',
 ok:'A three per cent effect: most of the spin memory is lost on the way across.',
 start:'Fewer than a fifth of the spins survive the crossing, so most of the possible signal is gone. The layer is much thicker than the spin diffusion length, which is the usual situation in organic spin valves and the reason their reported effects are small and hard to reproduce. A negative magnetoresistance, because the two magnets have opposite polarisations. The sign is a property of the interfaces rather than of the organic layer, and it is one reason these experiments were argued over for years.',
 rules:[
  ['Spins that arrive unchanged (%)',v=>v<20,'Fewer than a fifth of the spins survive the crossing, so most of the possible signal is gone. The layer is much thicker than the spin diffusion length, which is the usual situation in organic spin valves and the reason their reported effects are small and hard to reproduce.'],
  ['Change of the resistance (%)',(v,p,m)=>Math.abs(v)>0.5*Math.abs(m['Without any loss of spin (%)']),'Most of the available magnetoresistance survives, which means the transit is fast compared with the spin lifetime. Thin layers and high mobility both help, and organics rarely give either.'],
  ['Drift beats diffusion above (V)',(v,p)=>Math.abs(p.V)>v,'Drift dominates diffusion at this voltage, so the spin travels further than the diffusion length suggests. Quoting a spin diffusion length without the field it was measured at means little.'],
  ['Change of the resistance (%)',v=>v<0,'A negative magnetoresistance, because the two magnets have opposite polarisations. The sign is a property of the interfaces rather than of the organic layer, and it is one reason these experiments were argued over for years.']]});

A('chiral-spin-filter',{page:'solid_spins',
 try:'mix in the opposite handedness and watch the polarisation fall to nothing.',
 ok:'A layer of right-handed molecules polarising the beam by nearly sixty per cent.',
 start:'The mirror image gives exactly the opposite polarisation, which is the one unambiguous signature of chirality-induced spin selectivity. Any effect that does not reverse with handedness is an artefact of the contacts.',
 rules:[
  ['Opposite mirror image gives (%)',(v,p,m)=>v*m['Polarisation behind the layer (%)']<0,'The mirror image gives exactly the opposite polarisation, which is the one unambiguous signature of chirality-induced spin selectivity. Any effect that does not reverse with handedness is an artefact of the contacts.'],
  ['Polarisation / error',v=>v<5,'The polarisation is barely above its statistical error, so this measurement would not be convincing. The counting statistics are the easy part of the problem; the systematic part is the detector asymmetry.'],
  ['Measure of quality: polarisation\u00b2 \u00d7 transmission',v=>v<0.01,'A poor figure of merit. Polarisation and transmission trade against each other directly here, and a filter that blocks almost everything is no more useful than one that selects nothing.'],
  ['Electrons that get through (%)',v=>v<5,'Almost nothing gets through. A long molecule polarises better and transmits worse, which is the central design tension of these experiments.']]});

A('helix-spin-transport',{page:'solid_spins',
 try:'switch the handedness and watch the polarisation change sign.',
 ok:'A twenty per cent polarisation at this energy, from spin-orbit coupling in a helix.',
 start:'The two magnet directions give identical conductance, which they must for a two-terminal measurement: Onsager reciprocity forbids a linear-response magnetoresistance in a two-terminal device. That theorem is the hardest obstacle for every simple model of this effect. Averaging over a realistic energy window cuts the polarisation substantially, because it changes sign across the band. An experiment at room temperature samples that whole window.',
 rules:[
  ['Difference of the two (%)',v=>Math.abs(v)<0.01,'The two magnet directions give identical conductance, which they must for a two-terminal measurement: Onsager reciprocity forbids a linear-response magnetoresistance in a two-terminal device. That theorem is the hardest obstacle for every simple model of this effect.'],
  ['Polarisation averaged over \u00b1 0.3 around it (%)',(v,p,m)=>Math.abs(v)<0.5*Math.abs(m['Polarisation at this energy (%)']),'Averaging over a realistic energy window cuts the polarisation substantially, because it changes sign across the band. An experiment at room temperature samples that whole window.'],
  ['Largest polarisation at any energy (%)',(v,p)=>v<5&&p.s>0.2,'Even with a generous spin-orbit coupling the model gives only a few per cent, against the tens of per cent reported in experiments. Closing that gap is the open problem of the field.'],
  ['Polarisation at this energy (%)',(v,p)=>p.g>0.15,'Strong dephasing, which this model needs to produce any polarisation at all: a fully coherent two-terminal conductor gives none. That dependence on leakage to the environment is a real prediction and a testable one.']]});

A('chiral-junction-statistics',{page:'solid_spins',
 try:'put all the up-magnet curves first and watch the drift invent a polarisation.',
 ok:'Thirty-six per cent, significant, from fifty curves for each direction.',
 start:'The two averaging methods disagree by several standard errors. For log-normal data the mean of the logarithms and the logarithm of the mean are different quantities, and which one is reported changes the answer.',
 rules:[
  ['False polarisation from the drift (%)',v=>Math.abs(v)>5,'The drift alone produces several per cent of apparent polarisation. Measuring all of one magnet direction before the other converts any slow change in the junction into a signal, which is why alternating the order is not a refinement but a requirement.'],
  ['Significant?',v=>typeof v==='string'&&v.indexOf('no')>=0,'Not significant at this number of curves. Single-molecule junction currents are log-normally distributed over orders of magnitude, so a handful of curves settles nothing.'],
  ['Difference / standard error',v=>v>3,'The two averaging methods disagree by several standard errors. For log-normal data the mean of the logarithms and the logarithm of the mean are different quantities, and which one is reported changes the answer.'],
  ['Curves needed for each direction',(v,p)=>p.n<v,'Fewer curves than the scatter requires. The number needed grows as the square of the spread, which for two decades of scatter is a serious experimental commitment.']]});

A('defect-spectroscopy',{page:'solid_spins',
 try:'change the gate times and watch the peak move in temperature.',
 ok:'Gold in silicon: the rate window puts the peak at 318 kelvin.',
 start:'The Arrhenius plot of rate window against peak temperature returns the trap depth. That is deep-level transient spectroscopy in one sentence, and it is why Lang’s 1974 method is still standard.',
 rules:[
  ['Depth found from the straight line (eV)',(v,p)=>Math.abs(v-p.E)<0.01,'The Arrhenius plot of rate window against peak temperature returns the trap depth. That is deep-level transient spectroscopy in one sentence, and it is why Lang\u2019s 1974 method is still standard.'],
  ['Temperature of the peak (K)',v=>v<60,'A peak at very low temperature, which means a shallow trap. Shallow levels empty so fast that the measurement has to be made in a window of microseconds or less.'],
  ['Height of the peak: change of the capacitance (%)',v=>v<0.05,'A tiny capacitance change, which is the practical limit of the technique: about one trap in a hundred thousand dopants. Below that the peak disappears into the baseline drift.'],
  ['Mean time in the trap (ms)',(v,p)=>v>1000,'Seconds in the trap, which is slow enough that each temperature point takes a long time. Deep traps are the ones that matter for device lifetime and the ones that are slowest to characterise.']]});

A('host-crystals',{page:'solid_spins',
 try:'enrich the crystal and watch the coherence time climb.',
 ok:'Diamond at natural abundance: a millisecond echo, limited by carbon-13.',
 start:'The echo extends coherence more than a hundredfold over the free decay, because the nuclear bath is almost static on this timescale. Everything that makes a spin qubit work rests on that separation of timescales. Tens of kilohertz of inhomogeneous broadening from the nuclear bath. That sets the free-induction decay, and only an echo or dynamical decoupling recovers anything beyond it.',
 rules:[
  ['Gain from the echo',v=>v>100,'The echo extends coherence more than a hundredfold over the free decay, because the nuclear bath is almost static on this timescale. Everything that makes a spin qubit work rests on that separation of timescales.'],
  ['Magnetic nuclei per nm\u00b3',v=>v<0.05,'Fewer than one magnetic nucleus in twenty cubic nanometres, which is what isotopic enrichment buys. Silicon-28 enriched to the parts-per-million level gives the longest electron coherence times measured in any solid.'],
  ['Strongest contribution from',(v,p)=>typeof v==='string'&&v.indexOf('Ga')>=0||typeof v==='string'&&v.indexOf('As')>=0,'A host where every lattice site carries a nuclear spin, so there is no enrichment to be had. Gallium arsenide is excellent for optics and hopeless for coherence, and the two facts have the same origin.'],
  ['Spread of the line, median (kHz)',v=>v>50,'Tens of kilohertz of inhomogeneous broadening from the nuclear bath. That sets the free-induction decay, and only an echo or dynamical decoupling recovers anything beyond it.']]});

A('spin-lattice-relaxation',{page:'solid_spins',
 try:'add a low-lying excited state and watch the Orbach process take over.',
 ok:'The Raman process dominates: T1 near twenty microseconds at twenty kelvin.',
 start:'A steep temperature dependence, around the seventh to ninth power, which is the signature of the Raman process. Fitting that exponent is how relaxation mechanisms are told apart. T1 is now long enough that it is not the limit: coherence will be cut short by the nuclear bath or by spectral diffusion instead. Cooling buys T1 and does nothing for T2.',
 rules:[
  ['Local vibration (%)',v=>v>50,'A single local vibration is doing most of the relaxation, which gives a temperature dependence that follows its own Bose factor rather than any power law. Identifying that mode is how relaxation in molecular qubits is now attacked: the slowest vibration coupled to the spin sets the ceiling.'],
  ['Main process',v=>typeof v==='string'&&v.indexOf('Direct')>=0,'The direct process dominates, which happens at low temperature and high field: one phonon at the Zeeman frequency does the whole job. It goes as the field to the fourth power, so it is the reason high-field relaxation is fast.'],
  ['Local exponent of the temperature',v=>v>6,'A steep temperature dependence, around the seventh to ninth power, which is the signature of the Raman process. Fitting that exponent is how relaxation mechanisms are told apart.'],
  ['Longest possible coherence time, 2 T\u2081',v=>typeof v==='string'&&/ms|\bs\b/.test(v),'T1 is now long enough that it is not the limit: coherence will be cut short by the nuclear bath or by spectral diffusion instead. Cooling buys T1 and does nothing for T2.']]});

A('molecular-magnets',{page:'solid_spins',
 try:'sweep the field faster and watch the hysteresis loop widen.',
 ok:'Mn12: a 56 kelvin barrier and steps in the loop from quantum tunnelling.',
 start:'Tunnelling grows sharply at the higher steps, because the barrier is thinner near its top. The staircase in the magnetisation loop is the clearest macroscopic evidence of quantum tunnelling of a spin, found in Mn12 in 1996. The step spacing is the axial splitting divided by the g-factor, which is how D is read straight off a hysteresis loop. The steps occur where levels on opposite sides of the barrier cross.',
 rules:[
  ['Tunnelling at the third step (%)',(v,p,m)=>v>5*m['Tunnelling at the step at zero field (%)'],'Tunnelling grows sharply at the higher steps, because the barrier is thinner near its top. The staircase in the magnetisation loop is the clearest macroscopic evidence of quantum tunnelling of a spin, found in Mn12 in 1996.'],
  ['Blocking temperature for 100 s (K)',(v,p)=>p.T>v,'Above the blocking temperature, so the magnetisation relaxes within the measurement and there is no hysteresis. Blocking is a statement about timescales, exactly as it is for a magnetite particle.'],
  ['Distance of the steps in the loop (T)',(v,p,m)=>Math.abs(v-p.D/(p.g*0.6717))<0.05,'The step spacing is the axial splitting divided by the g-factor, which is how D is read straight off a hysteresis loop. The steps occur where levels on opposite sides of the barrier cross.'],
  ['Barrier (K)',v=>v>100,'A barrier above a hundred kelvin, which is the target that lanthanide single-ion magnets eventually passed. A large barrier is necessary and not sufficient: tunnelling can short-circuit it entirely.']]});
})();

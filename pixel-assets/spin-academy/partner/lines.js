/* What the lab partner says, one entry per experiment.
   try  : what to change before the next run.
   ok   : the line when no rule matches.
   rules: [name of an output, test(value, settings, all outputs), line]. The first two that match are shown.
   Every name here is checked against the experiment itself by self-test.js. */
(()=>{'use strict';const A=(id,e)=>window.QPartner.add(id,e);

A('epr-hahn-echo',{page:'epr_pulsed',
 try:'raise τ towards T\u2098 and watch the echo keep its shape while it loses its height.',
 ok:'A clean echo: the pulses cover enough of the line and little has relaxed in 2τ.',
 rules:[
  ['Echo maximum / M₀',v=>v<0.05,'Under five per cent of M₀ is left. At this τ you are measuring relaxation rather than the line.'],
  ['Relaxation factor',v=>v<0.5,'Half the signal or more has already decayed in 2τ; that loss is T\u2098, not the pulses.'],
  ['Excitation bandwidth ≈1.2/tπ (MHz)',(v,p)=>v<p.fw/2,'Your pulses cover less than half the line, so most spins never see them. Shorten the π pulse to excite more.'],
  ['Echo maximum / M₀',v=>v>0.4,'A large echo: short delays and wide pulses, which is the easy corner of this experiment.']]});

A('echo-decay',{page:'epr_pulsed',
 try:'shorten the longest 2τ until the decay no longer reaches 1/e, and see how little is left to fit.',
 ok:'A usable decay: the window reaches past 1/e and the modulation is shallow enough to fit through.',
 rules:[
  ['2τ at 1/e (µs)',(v,p)=>p.tm<2*v,'Your window stops near the start of the decay. Lengthen the longest 2τ or the fit has nothing to work with.'],
  ['Proton ESEEM period in 2τ (µs)',(v,p)=>p.dep>=0.3,'With a modulation that deep the stretched exponential is fitting the ESEEM as well. Fit the envelope, not the points.'],
  ['2τ at 1/e (µs)',(v,p)=>p.x>2.5,'A stretch exponent near three means the decay falls off a cliff; that is instantaneous diffusion or a very ordered bath.']]});

A('epr-cpmg',{page:'epr_pulsed',
 try:'raise the number of pulses until the train promises more than the other processes allow.',
 ok:'The pulse train is still winning: more pulses would buy you more time here.',
 rules:[
  ['T₂ with n pulses, without limit (µs)',(v,p)=>v>p.lim,'The train now promises longer than the other processes allow, so the limit you set is what you would measure.'],
  ['Scaling exponent',v=>v>0.6&&v<0.7,'An exponent near two thirds is the signature of a slowly moving spectral-diffusion bath.'],
  ['T₂ with n pulses, without limit (µs)',(v,p)=>p.n>=64,'Past about sixty pulses, errors in the pulses usually set the ceiling before the bath does.']]});

A('epr-fid',{page:'epr_pulsed',
 try:'shorten the dead time and watch how much of the free induction decay survives it.',
 ok:'A workable FID: enough survives the dead time to transform.',
 rules:[
  ['Signal left after dead time',v=>v<0.1,'Less than a tenth of the FID survives the dead time. This is why pulsed EPR is built on echoes.'],
  ['Signal left after dead time',v=>v>0.5,'More than half survives: a narrow line and a short dead time make Fourier-transform EPR possible.'],
  ['ν₁ (MHz)',(v,p)=>v<p.fw/2,'ν₁ is below half the linewidth, so the pulse turns only the middle of the line.']]});

A('rabi',{page:'qis_characterization',
 try:'detune the drive by a few MHz and watch the oscillation get faster and shallower at once.',
 ok:'On resonance and reaching the excited state: this is where you calibrate the π pulse.',
 rules:[
  ['Maximum P(1) without noise',v=>v<0.9,'You no longer reach the excited state. A shallow oscillation is detuning, not a weak drive.'],
  ['Generalized Rabi frequency (MHz)',(v,p)=>Math.abs(p.d)>2,'The oscillation is faster than the drive alone: the effective rate is √(Ω² + Δ²).'],
  ['π pulse (µs)',(v,p)=>p.a>10,'With amplitude noise this large the later oscillations wash out, so calibrate on the first turn.']]});

A('ramsey',{page:'qis_characterization',
 try:'raise the quasi-static noise and watch T₂* shorten in proportion to it.',
 ok:'A clean decay: the window is a few times T₂*, which is what a fit wants.',
 rules:[
  ['T₂* from noise, √2/(2πσ) (µs)',(v,p)=>p.tm>6*v,'Your window runs far past T₂*. Everything after the first few fringes is noise.'],
  ['T₂* from noise, √2/(2πσ) (µs)',(v,p)=>p.tm<v,'You stop before T₂*, so the fit sees fringes but no decay to measure.'],
  ['T₂* from noise, √2/(2πσ) (µs)',v=>v<0.2,'A T₂* this short dies within a few fringes. A Hahn echo is the next experiment to run.']]});

A('qubit-t1',{page:'qis_characterization',
 try:'raise the thermal population and watch how warm the qubit has to be before it fails to start in its ground state.',
 ok:'Cold and slow: the qubit starts in its ground state and T₁ is the only ceiling on T₂.',
 rules:[
  ['Effective kT/hν',v=>v>0.4,'This qubit is warm enough to start in the wrong state a noticeable fraction of the time; initialization is the first thing to fix.'],
  ['Upper bound on T₂ (µs)',(v,p)=>p.tm<v,'Your longest delay is shorter than the T₂ ceiling, so the recovery curve is cut off before it flattens.'],
  ['Upper bound on T₂ (µs)',(v,p)=>p.tm>20*v,'Your longest delay runs far past the recovery, so most of the points are measuring the same flat line.']]});

A('state-tomography',{page:'qis_characterization',
 try:'cut the shots per axis and watch the reconstructed Bloch vector wander outside the sphere.',
 ok:'A physical reconstruction: the Bloch vector sits inside the sphere and the fidelity is high.',
 rules:[
  ['Raw Bloch length',v=>v>1,'The raw Bloch vector is longer than one, which no state can be. That is counting noise, and it is why the estimate has to be projected back.'],
  ['Fidelity to ideal pure state',v=>v<0.9,'A fidelity this low is the depolarization you set, not the measurement; tomography is only reporting it.'],
  ['Purity of estimate',v=>v<0.6,'The state is strongly mixed, so its Bloch vector is short and small errors in it matter more.']]});

A('randomized-benchmarking',{page:'qis_characterization',
 try:'raise the readout error and watch the error per Clifford stay where it is.',
 ok:'A clean decay: the error per Clifford matches what the channel puts in.',
 rules:[
  ['Error per Clifford r = (1−p)/2',(v,p)=>p.ro>0.1,'The readout error changes where the curve starts, not how fast it falls, so the gate error is unaffected. That separation is the point of the method.'],
  ['Error per Clifford r = (1−p)/2',v=>v>0.01,'Above one per cent per Clifford there is nothing left to measure by the end of a long sequence.'],
  ['Error per Clifford r = (1−p)/2',(v,p)=>Math.abs(p.ang)>5,'A coherent over-rotation this large does not average away like depolarization; the curve will not be a clean exponential.']]});

A('hahn-dd',{page:'qis_decoupling',
 try:'shorten the correlation time of the bath and watch the echo stop helping.',
 ok:'The echo is buying real time here: the bath is slow compared with the pulse spacing.',
 rules:[
  ['T₂ echo (µs)',(v,p,m)=>v>5*m['T₂* (µs)'],'The echo gives you more than five times T₂*. That gap is the measure of how slow the bath is.'],
  ['T₂ echo (µs)',(v,p,m)=>v<1.5*m['T₂* (µs)'],'The echo barely helps: this bath moves as fast as your pulse spacing, and refocusing cannot catch it.'],
  ['T₂ echo (µs)',(v,p)=>p.s>2,'With noise this strong both times are short; decoupling buys a factor, not an order of magnitude.']]});

A('j-cnot',{page:'qis_entanglement',
 try:'lower the coupling and watch the gate time, and the coherence lost during it, grow together.',
 ok:'A fast, accurate gate: the coupling is strong enough that little is lost while it runs.',
 rules:[
  ['Coherence factor during gate',v=>v<0.9,'More than a tenth of the coherence is gone by the time the gate finishes. The coupling is the clock, and this one is slow.'],
  ['Average gate fidelity (unitary part)',v=>v<0.99,'The delay is off, so the gate is not quite a CNOT even before any relaxation.'],
  ['Gate time (ms)',v=>v>10,'Over ten milliseconds for one gate. Few molecules stay coherent that long.']]});

A('bell-state',{page:'qis_entanglement',
 try:'raise the depolarizing error until the concurrence reaches zero, and see what the fidelity is there.',
 ok:'Entangled and close to the target: fidelity above a half guarantees it, and the concurrence agrees.',
 rules:[
  ['Concurrence',v=>v<=0,'The concurrence has reached zero: whatever the fidelity says, this state is no longer entangled.'],
  ['Fidelity',(v,p,m)=>v>0.5&&m.Concurrence>0,'Above a fidelity of one half to a Bell state, a state has to be entangled. That is what makes the witness useful.'],
  ['Purity',v=>v<0.5,'The state is badly mixed. Purity, fidelity and concurrence answer three different questions, and this one is failing all three.']]});

A('chsh',{page:'qis_entanglement',
 try:'lower the visibility towards 0.71 and watch the violation disappear.',
 ok:'A violation worth reporting: S is above 2 by many standard errors.',
 rules:[
  ['Measured S',v=>v<=2,'S is at or below 2, so there is no violation here: a local model could produce this.'],
  ['Violation (standard deviations)',v=>v<3,'Less than three standard errors above 2. With this many pairs the claim is not yet safe.'],
  ['Measured S',v=>v>2.7,'Close to the quantum limit of 2.83, which no experiment can pass.']]});

A('grover',{page:'qis_algorithms',
 try:'run more iterations than the optimal number and watch the success probability come back down.',
 ok:'Near the top of the rotation: this is the number of iterations the algorithm is built for.',
 rules:[
  ['Success probability',(v,p,m)=>v<m['Classical chance with same queries'],'You are now doing worse than guessing with the same number of queries, so the quantum advantage is gone.'],
  ['Success probability',(v,p,m)=>p.k>m['Optimal iterations'],'Past the optimal number of iterations the amplitude rotates away from the marked state again.'],
  ['Success probability',(v,p)=>p.e>0.02,'Gate errors this large eat the advantage before the algorithm reaches its last iteration.']]});

A('surface-code',{page:'qis_algorithms',
 try:'lower the physical error rate towards a tenth of the threshold and watch the qubit count collapse.',
 ok:'Comfortably below threshold: every further improvement in the hardware pays twice over.',
 rules:[
  ['Suppression factor Λ = p_th/p',v=>v<=1,'At or above threshold, error correction makes things worse: more qubits mean more errors than they catch.'],
  ['Physical qubits per logical (2d²−1)',v=>v>10000,'Over ten thousand physical qubits for one logical qubit. That is what sitting close to the threshold costs.'],
  ['Physical qubits per logical (2d²−1)',v=>v<1000,'Under a thousand physical qubits per logical one: this is the regime the hardware is aiming for.']]});
})();

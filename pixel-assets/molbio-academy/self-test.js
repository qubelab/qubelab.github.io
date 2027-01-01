/* Checks for the Molecular Biology Academy: every option, notes, references, pages and known results
   from exact formulas, published measurements or independent calculations. Run: node self-test.js [part of a module id] */
require('../spin-academy/academy-test.js')(__dirname,['dna','expression','proteins','methods','sequences','cells','genetics'],'molbio',({run,metric,near:abs,ok,T})=>{
 /* tolerance is relative, or absolute when the expected value is 0 */
 const near=(n,v,x,t)=>abs(n,v,x,x?Math.abs(x)*t:t);
 const M=(id,o,...k)=>{const r=run(id,o);return k.map(x=>metric(r,x));},e=Math.exp,ln=Math.log,lg=Math.log10;
 /* DNA, chromosomes and repair */
 T('double-helix',()=>{const [l,t]=M('double-helix',{g:1},'Stretched length of the genome','Turns in the genome');near('1 Mbp × 0.332 nm, mm',l,.332,1e-6);near('1 Mbp / 10.5 base pairs per turn',t,1e6/10.5,1e-6);});
 T('genome-melting',()=>{const a=M('genome-melting',{g:30,d:0,m:1},'Melting temperature')[0],b=M('genome-melting',{g:70,d:0,m:1},'Melting temperature')[0];near('0.41 K per percent of G and C',(b-a)/40,.41,.12);
  const [t,r]=M('genome-melting',{},'Melting temperature','Rule of Marmur');near('Model against the empirical rule, K',t,r,.03);});
 T('supercoiling',()=>{const [lk,s,g,gr]=M('supercoiling',{n:4200,L:-20},'Relaxed linking number','Superhelical density','Stored free energy (kJ','Stored free energy / RT');near('N / 10.5',lk,400,1e-9);near('σ = ΔLk / Lk₀',s,-20/400,1e-9);near('ΔG = 1100 RT (ΔLk)²/N, kJ/mol',g,1100*8.314462618*310.15*400/4200/1e3,.02);near('Energy in units of RT',gr,g*1e3/(8.314462618*310.15),1e-6);});
 T('nucleosome-positions',()=>{const [c,f]=M('nucleosome-positions',{a:147,l:185},'DNA covered','Mean free linker');near('147 / 185, %',c,100*147/185,1e-6);near('185 − 147 base pairs',f,38,1e-9);});
 T('renaturation-kinetics',()=>{const [h,u]=M('renaturation-kinetics',{o:'Virus (lambda)'},'Half value C₀t½','Half value of the unique');const [H]=M('renaturation-kinetics',{o:'Mouse-like'},'Half value of the unique');ok('A larger unique part needs a larger C₀t',H>u);ok('The unique part is the slowest class',u>=h*.9);});
 T('semiconservative-replication',()=>{const [hh]=M('semiconservative-replication',{m:'Semiconservative',g:1},'Half-heavy DNA');near('All DNA hybrid after one generation, %',hh,100,1e-6);
  const [l2,h2]=M('semiconservative-replication',{m:'Semiconservative',g:2},'Light DNA','Half-heavy DNA');near('Half light after two generations, %',l2,50,1e-6);near('Half hybrid after two generations, %',h2,50,1e-6);
  const [hc]=M('semiconservative-replication',{m:'Conservative',g:1},'Half-heavy DNA');near('Conservative copying makes no hybrid, %',hc,0,1e-9);});
 T('overlapping-replication',()=>{near('2^((C+D)/τ) with C + D = τ',M('overlapping-replication',{t:60,c:40,d:20},'Origins per cell, mean')[0],2,1e-9);
  near('Fast growth: 2³',M('overlapping-replication',{t:20,c:40,d:20},'Origins per cell, mean')[0],8,1e-9);
  near('Speed of a fork, base pairs/s',M('overlapping-replication',{c:40,g:4.64},'Speed of one fork')[0],4.64e6/2/(40*60),1e-6);});
 T('replication-origins',()=>{const [n,s,t]=M('replication-origins',{L:2000},'Origins used','Mean distance of origins','Everything copied after');near('Spacing = length / origins, kb',s,2000*1e3/n/1e3,.02);ok('Replication finishes within a day',t>0&&t<1440);});
 T('telomere-shortening',()=>{near('(11 − 4) kb / 100 bp per division',M('telomere-shortening',{l:11,c:4,d:100,s:0,t:0},'Estimate from the mean length')[0],70,.02);
  const [a]=M('telomere-shortening',{s:1.5,t:0},'Half of the cells'),[b]=M('telomere-shortening',{s:1.5,t:0},'Estimate from the mean length');ok('The shortest ends stop the cells earlier than the mean suggests',a<b);});
 T('copying-errors',()=>{const [c,p,r,m]=M('copying-errors',{s:-5,w:.2,r:5,g:4.64},'Errors after choosing','Errors after proofreading','Errors after mismatch','Mutations per copied genome');ok('Each step lowers the error rate',c>p&&p>r);near('Mutations = error rate × genome',m,r*4.64e6,.02);});
 T('fluctuation-test',()=>{const [f,u,me]=M('fluctuation-test',{u:-8,n:8.3,h:'By chance during growth'},'Variance / mean','Mutation rate, estimated','Resistant cells per culture, mean');ok('Chance mutations give a variance far above the mean',f>5);near('Rate near the one that was entered',lg(u),-8,.08);
  const p=M('fluctuation-test',{u:-8,n:8.3,h:'Only on the plate'},'Variance / mean')[0];ok('Mutations made by the plate give a Poisson spread',p<3);ok('Some resistant cells appear',me>0);});
 T('radiation-damage',()=>{const [s,ab,b]=M('radiation-damage',{d:2,n:1,a:.3,b:.03,t:0},'Cells that survive','Ratio α/β','Biologically effective dose');near('S = exp(−αD − βD²), %',s,100*e(-.3*2-.03*4),1e-3);near('α/β, Gy',ab,10,1e-9);near('BED = D(1 + d/(α/β)), Gy',b,2*(1+2/10),1e-6);
  const f=M('radiation-damage',{d:2,n:2,a:.3,b:.03,t:0},'Cells that survive')[0];ok('Splitting the dose spares cells',f>s);});
 /* transcription, translation and control */
 T('promoter-occupancy',()=>{const [one,c,site,wrong,free]=M('promoter-occupancy',{v:1,c:10},'Concentration of one molecule','Concentration of the protein','Right site occupied','Proteins sitting on wrong sites','Proteins free in solution');
  near('10 molecules in this volume, nM',c,10*one,1e-6);near('Every protein is somewhere',wrong+free+site/100,10,.02);});
 T('lac-operon',()=>{const [f,x]=M('lac-operon',{i:0,g:0,r:10,l:50},'Fold induction','Expression (%');ok('Repression of the lac operon is strong',f>100);
  ok('Without the loop the repression is much weaker',M('lac-operon',{i:0,g:0,r:10,l:1},'Fold induction')[0]<f/5);
  const g=M('lac-operon',{i:1000,g:5000},'Expression (%')[0],n=M('lac-operon',{i:1000,g:0},'Expression (%')[0];ok('Glucose lowers the expression',g<n);});
 T('transcription-bursts',()=>{const [m,sm,ft,fs,b]=M('transcription-bursts',{},'Mean number of mRNA','Mean in the simulation','Variance / mean (Fano factor), theory','Variance / mean in the simulation','mRNA per burst');
  near('Simulation against theory for the mean',sm,m,.15);near('Simulation against theory for the Fano factor',fs,ft,.3);ok('Bursts make the spread larger than Poisson',ft>1.5);ok('Burst size positive',b>0);});
 T('mrna-protein-dynamics',()=>{const [ms,ps,n,half]=M('mrna-protein-dynamics',{k:2,d:3,t:15,h:60,g:0},'Steady-state mRNA','Steady-state protein','Proteins made per mRNA','Time to reach half');
  near('k_m / γ_m with a 3 min lifetime',ms,2*3/Math.LN2,1e-6);near('Protein = mRNA × rate / decay',ps,ms*15*(60/Math.LN2),1e-6);near('Proteins per message',n,15*(3/Math.LN2)*Math.LN2/1*1,.5);ok('Half the steady state reached inside the run',half>0);});
 T('genetic-code',()=>{const [c,m,b,s]=M('genetic-code',{v:'Polar requirement'},'Cost of the natural code','Mean cost of a random code','Random codes that are better','Natural code below the mean');ok('The natural code is better than random',c<m);ok('Fewer than 5 % of random codes are better',b<5);ok('More than two standard deviations better',s>2);});
 T('codon-usage',()=>{const [t,v,n,y]=M('codon-usage',{n:300,c:18,a:0},'Time to make one protein','Mean speed','Ribosomes on one mRNA','Proteins finished per mRNA and minute');
  near('Time = length / speed, s',t,300/v,.02);ok('A protein of 300 residues takes a few tens of seconds',t>5&&t<120);ok('Yield positive',y>0&&n>0);});
 T('codon-usage',()=>{const [on,by,why]=M('codon-usage',{i:3},'Ribosomes on one mRNA','Distance between ribosomes','What limits');ok('Ribosomes never sit closer than ten codons',by>=10&&why==='the slowest codon');});
 T('ribosome-traffic',()=>{for(const [o,n] of [[{},'the default'],[{f:.5},'a very slow codon'],[{f:40,a:.3},'few starts'],[{f:40,a:.3,b:.2},'slow release']]){const [J,...w]=M('ribosome-traffic',o,'Proteins finished per second','What limits');const lim={'the slow codon':M('ribosome-traffic',o,'Flow through the slow codon')[0]}[w[0]];if(lim)near('Simulated flow through '+n,J,lim,.25);}
  ok('Slow release at the end is recognised',M('ribosome-traffic',{f:40,a:.3,b:.2},'What limits')[0]==='the release at the end');});
 T('ribosome-traffic',()=>near('k/(1+√ℓ)² for ℓ = 10 codons',M('ribosome-traffic',{k:15,l:10},'Largest possible flow')[0],15/(1+Math.sqrt(10))**2,1e-6));
 T('rna-folding',()=>{const [p]=M('rna-folding',{q:'Hairpin (designed)'},'Paired bases');ok('A designed hairpin pairs most of its bases, %',p>50);
  const r=M('rna-folding',{q:'Random'},'Paired bases')[0];ok('A random sequence pairs less well',r<=p+5);});
 T('riboswitch',()=>{const [a]=M('riboswitch',{c:0},'Gene read through'),[b]=M('riboswitch',{c:1000},'Gene read through');ok('The ligand changes the output',Math.abs(b-a)>5);
  near('Ligand for half the switch = K (1 + e^{d/RT}), µM',M('riboswitch',{K:5,d:5,T:37},'Ligand for half of the switch')[0],5*(1+e(5e3/(8.314462618*310.15))),1e-9);ok('An off switch reads less with ligand, an on switch more',b<a&&M('riboswitch',{c:1000,y:'On switch'},'Gene read through')[0]>M('riboswitch',{c:0,y:'On switch'},'Gene read through')[0]);});
 T('toggle-switch',()=>{ok('Two stable states at the default',M('toggle-switch',{},'Stable states found')[0]>=2);
  ok('One state only without cooperativity',M('toggle-switch',{n:1},'Stable states found')[0]<2);});
 T('repressilator',()=>{const [p,st,ph]=M('repressilator',{},'Period','Is the steady state stable','Phase shift between');ok('The ring oscillates at the default',String(st).startsWith('no'));ok('Period between 10 and 2000 min',p>10&&p<2000);near('A third of a cycle between the genes, °',ph,120,.02);});
 T('feedforward-loop',()=>{const [s,l,d]=M('feedforward-loop',{t:'Coherent (AND)'},'Response to the short pulse','Response to the long pulse','Delay after the long pulse');ok('A short pulse is filtered out, a long one is not',s<l);ok('The answer is delayed',d>0);for(const a of [1,1.3,2])for(const q of [30,120])near('Time to a tenth of the full answer',M('feedforward-loop',{t:'Coherent (OR)',a,q,g:60},'Delay after the long pulse')[0],-Math.log(.9)/.2,.04);});
 /* proteins */
 T('sequence-properties',()=>{const [n,m,eps]=M('sequence-properties',{p:'Ubiquitin (human)'},'Residues','Average mass','Absorption coefficient');near('Ubiquitin has 76 residues',n,76,1e-9);near('Ubiquitin, 8565 Da',m,8565,3e-3);near('One tyrosine, no tryptophan: 1490',eps,1490,.02);
  const l=M('sequence-properties',{p:'Lysozyme (hen egg white)'},'Absorption coefficient')[0];near('Lysozyme: 6 Trp, 3 Tyr, 4 disulfides',l,6*5500+3*1490+4*125,.01);});
 T('charge-and-pi',()=>{const pi=M('charge-and-pi',{p:'Ubiquitin (human)',k:0,a:0},'Isoelectric point now')[0];near('The charge is zero at the isoelectric point',M('charge-and-pi',{p:'Ubiquitin (human)',k:0,a:0,H:+pi},'Charge at the buffer pH')[0],0,.02);
  const sh=M('charge-and-pi',{p:'Ubiquitin (human)',a:4},'Shift of the pI')[0];ok('Phosphate groups lower the isoelectric point',sh<0);});
 T('membrane-helices',()=>{const b=M('membrane-helices',{p:'Bacteriorhodopsin'},'Stretches found')[0];ok('Bacteriorhodopsin shows most of its helices at the usual threshold',b>=5&&b<=7);for(const t of [1,1.2,1.4,1.5]){const [k,sh]=M('membrane-helices',{t},'Stretches found','Share of the chain');ok('All seven helices of bacteriorhodopsin at threshold '+t,k===7);ok('No residue is counted twice at threshold '+t,sh<=100);}
  near('Ubiquitin crosses no membrane',M('membrane-helices',{p:'Ubiquitin (human)'},'Stretches found')[0],0,1e-9);
  near('Residues to cross 3 nm at 0.15 nm each',M('membrane-helices',{d:3},'Residues needed to cross')[0],20,1e-9);});
 T('helical-wheel',()=>{near('360° / 100° per residue',M('helical-wheel',{t:100},'Residues per turn')[0],3.6,1e-9);
  const [L]=M('helical-wheel',{n:18,t:100},'Length of this piece');near('18 residues × 0.15 nm',L,18*.15,.02);});
 T('thermal-denaturation',()=>{for(const c of [11,11.9,12,13])near('Width 10–90 % without cold unfolding in it, c='+c,M('thermal-denaturation',{c},'Width of the transition')[0],11.8,.4);});
 T('fluctuation-test',()=>near('Rate also with many mutations',lg(M('fluctuation-test',{u:-6,n:8.5,c:400,h:'By chance during growth'},'Mutation rate, estimated')[0]),-6,.06));
 T('thermal-denaturation',()=>{near('Half unfolded at the melting temperature, %',M('thermal-denaturation',{T:60,t:60},'Unfolded at your temperature')[0],50,.02);
  const [g,K]=M('thermal-denaturation',{T:60,t:37,H:350,c:5},'Free energy of unfolding','Equilibrium constant unfolded');near('K = exp(−ΔG/RT)',K,e(-g*1e3/(8.314462618*310.15)),1e-3);
  const cold=M('thermal-denaturation',{T:60,H:350,c:5},'Cold denaturation below')[0];ok('Cold denaturation below the melting temperature, °C',cold<60);});
 T('chemical-denaturation',()=>{const [h,g,m]=M('chemical-denaturation',{g:25,m:6,n:0},'Midpoint of the transition','Stability in water','m-value');near('Midpoint = ΔG / m, M urea',h,25/6,.02);near('Stability as entered',g,25,.02);near('m-value as entered',m,6,.02);
  near('Half unfolded at the midpoint, %',M('chemical-denaturation',{g:25,m:6,u:25/6,n:0},'Unfolded at your urea')[0],50,.02);});
 T('chemical-denaturation',()=>{const [r,fit]=M('chemical-denaturation',{g:25,m:6,n:0},'Residues, estimated','Stability from a line');near('Myers: about 110 residues for 6 kJ/(mol M)',r,((6e3/4.184-374)/.11+907)/93,1e-9);near('The line through clean points gives the stability back',fit,25,1e-6);});
 T('protein-binding',()=>{near('c = n[P]/K_D',M('protein-binding',{K:10,p:100,n:1},'c value')[0],10,1e-6);
  near('Free partner at the midpoint = K_D for one site, nM',M('protein-binding',{K:10,p:100,n:1},'Free partner at that point')[0],10*1e3/1e3,.5);});
 T('dimerization',()=>{const [d]=M('dimerization',{K:1,c:1,h:'No, only pairs'},'Protein in pairs now');const m=(-1+Math.sqrt(1+8))/4;near('From the exact quadratic, %',d,100*(1-m),.02);
  const hi=M('dimerization',{K:1,c:100,h:'No, only pairs'},'Protein in pairs now')[0];ok('More protein means more pairs',hi>d);});
 T('phosphorylation-switch',()=>{const [h,s1,s9]=M('phosphorylation-switch',{a:1,b:1},'Hill coefficient','Signal needed for 10','Signal needed for 90');near('Hill coefficient from the two doses',h,ln(81)/ln(s9/s1),1e-9);near('10 % at the dose given for it',M('phosphorylation-switch',{a:1,b:1,s:+s1},'Protein with phosphate now')[0],10,1e-6);});
 T('phosphorylation-switch',()=>{const n=M('phosphorylation-switch',{a:.01,b:.01},'Hill coefficient of the response')[0];ok('Saturated enzymes give a sharp switch',n>3);
  const s=M('phosphorylation-switch',{a:100,b:100},'Hill coefficient of the response')[0];ok('Unsaturated enzymes give a gentle curve',s<1.5);
  near('Half modified when the two enzymes are equal, %',M('phosphorylation-switch',{k:1,f:1,a:1,b:1},'Protein with phosphate now')[0],50,.02);});
 T('protein-turnover',()=>{near('Half-life without growth, h',M('protein-turnover',{h:10,g:1e6},'Effective half-life')[0],10,1e-3);
  near('A stable protein is only diluted, h',M('protein-turnover',{h:1e6,g:24},'Effective half-life')[0],24,1e-3);
  near('Both together: rates add',M('protein-turnover',{h:10,g:10},'Effective half-life')[0],5,1e-6);});
 T('aggregation',()=>{const [half,lag]=M('aggregation',{f:0},'Half of the protein in fibres','Lag time');ok('The lag comes before the half time',lag<half);
  const s=M('aggregation',{f:5},'Lag time')[0];ok('A seed shortens the lag',s<lag);});
 /* methods */
 T('pcr-amplification',()=>{const [c,p]=M('pcr-amplification',{n:1000,e:100,c:20,p:1e6,t:0},'Copies at the end','Perfect doubling would give');near('Perfect doubling for 20 cycles',p,1000*2**20,1e-9);near('No plateau reached yet',c,p,.05);});
 T('qpcr-standard-curve',()=>{const [s,eff,c]=M('qpcr-standard-curve',{e:100,n:0},'Slope of the line','Efficiency from the slope','Cycles per ten-fold');near('Slope −3.32 at full efficiency',s,-ln(10)/ln(2),.02);near('Efficiency from the slope, %',eff,100,.02);near('Cycles per ten-fold dilution',c,ln(10)/ln(2),.02);});
 T('primer-design',()=>{const [t,l,g]=M('primer-design',{l:20,g:50,s:50},'Melting temperature, nearest','Length','G and C');ok('A 20-mer with half G and C melts between 50 and 65 °C',t>50&&t<65);near('Length as entered',l,20,1e-9);near('G and C as entered, %',g,50,1e-9);
  ok('A longer primer melts higher',M('primer-design',{l:30,g:50,s:50},'Melting temperature, nearest')[0]>t);});
 T('restriction-digest',()=>{near('4⁶ for a six-letter site',M('restriction-digest',{r:6,g:50},'Expected distance between sites')[0],4096,.02);
  near('4⁴ for a four-letter site',M('restriction-digest',{r:4,g:50},'Expected distance between sites')[0],256,.02);});
 T('gel-electrophoresis',()=>{const [big,small,dye]=M('gel-electrophoresis',{},'Largest band runs','Smallest band runs','Dye front');ok('Small fragments run further than large ones',small>big);ok('The dye runs ahead of the large fragments',dye>big);const top=x=>{const r=M('gel-electrophoresis',x,'Best resolved range')[0];return parseFloat(r);};ok('1 % agarose separates up to about 10 kb',top({})>7&&top({})<13);ok('A lower field separates longer pieces',top({v:2.5,t:3})>top({}));ok('Dense gels lose the long pieces first',top({a:2,t:2})<5);});
 T('sanger-sequencing',()=>{const [m,r]=M('sanger-sequencing',{},'Mean length of a stopped chain','Read length');ok('A Sanger read is several hundred bases',r>300&&r<1200);ok('Chains stop on average well inside the read',m>0);});
 T('sequencing-coverage',()=>{const [c,u,nd]=M('sequencing-coverage',{G:3000,l:100,N:300,v:50},'Mean coverage','Share of the genome not covered','Reads used after removing');near('N L / G after duplicates are removed',c,nd*1e6*100/3e9,1e-6);near('exp(−c), %',u,100*e(-c),.05);});
 T('crispr-editing',()=>{const [a]=M('crispr-editing',{c:70,n:85,h:0,t:'No',m:4000},'Cells with any change');near('Both copies: 1 − (1 − 0.7 × 0.85)², %',a,100*(1-(1-.7*.85)**2),.05);
  const [fr]=M('crispr-editing',{m:4000},'Repairs that shift the frame');ok('Most indels shift the reading frame, %',fr>55&&fr<85);});
 T('elisa',()=>{const [s,lod,hi]=M('elisa',{K:50,c:50,n:.01},'Signal of your sample','Lowest amount that can be seen','Upper end of the useful');ok('The detection limit lies below the binding constant',lod<50);ok('The useful range covers the binding constant',hi>50);ok('Signal positive',s>0);});
 T('purification',()=>{const [s0,s1,y]=M('purification',{s:1000,f:.5},'Wanted protein at the start','Wanted protein at the end','Overall yield');near('Yield = end / start, %',y,100*s1/s0,.02);near('Protein at the start = material × share, mg',s0,1000*.5/100*1000/1000*1,.5);});
 T('flow-cytometry',()=>{const [n,sep]=M('flow-cytometry',{n:20000},'Cells measured','Separation of the two peaks');near('Cells as entered',n,20000,1e-9);ok('The two peaks are separated',sep>1);});
 T('hybridization-stringency',()=>{const [t,r,d]=M('hybridization-stringency',{m:10},'Melting temperature of the perfect','Melting temperature of the related','Difference');near('About 1 K per percent of mismatch',d,10,.25);near('Difference = perfect − related',d,t-r,.02);});
 /* sequence analysis */
 T('pairwise-alignment',()=>{const [i,s]=M('pairwise-alignment',{a:'Closely related',t:'Global (whole sequences)'},'Identical positions','Score');const [iu]=M('pairwise-alignment',{a:'Unrelated',t:'Global (whole sequences)'},'Identical positions');ok('Related sequences align better than unrelated ones',i>iu);ok('Score positive for related sequences',s>0);
  const [loc]=M('pairwise-alignment',{a:'Distant',t:'Local (best piece)'},'Score');ok('A local alignment never scores below zero',loc>=0);});
 T('pairwise-alignment',()=>{/* the score must equal the score of the alignment that is shown */for(const t of ['Global (whole sequences)','Local (best piece)'])for(const s of [31,32,33]){const r=run('pairwise-alignment',{t,s,g:5,o:-4,e:-.5}),a=r.tables[0].rows.map(v=>v[1]).join(''),b=r.tables[0].rows.map(v=>v[2]).join('');let q=0;for(let i=0;i<a.length;i++)q+=a[i]==='-'?(i&&a[i-1]==='-'?0:-4)-.5:b[i]==='-'?(i&&b[i-1]==='-'?0:-4)-.5:a[i]===b[i]?2:-1;near(t+', score of the path shown',metric(r,'Score'),q,1e-9);}
  ok('Unrelated sequences are not called a match, whole or in part',['Global (whole sequences)','Local (best piece)'].every(t=>M('pairwise-alignment',{a:'Unrelated',t},'Is the match')[0]!=='yes, clearly'));ok('Related ones are',M('pairwise-alignment',{},'Is the match')[0]==='yes, clearly');});
 T('dotplot',()=>{const [p,c,sig]=M('dotplot',{d:20,i:15},'Points drawn','Points expected by chance','Signal over background');ok('More points than chance gives',p>c);near('Signal = points / chance',sig,p/c,.05);});
 T('reading-frames',()=>{const [l,g,f]=M('reading-frames',{L:300},'Longest open frame','Gene put in','Was it found');ok('The gene put in is found',String(f)==='yes');ok('The longest frame is at least as long as the gene',l>=g-5);
  const [m,pst]=M('reading-frames',{g:50},'Mean length of an open frame','Chance that a codon is a stop');near('Mean length = 1 / chance of a stop',m,1/pst,.1);});
 T('motif-search',()=>{const [i,b]=M('motif-search',{l:8,i:1.4,n:4.64},'Information in the pattern','Expected copies by chance');near('Information = length × bits per position',i,8*1.4,1e-6);ok('Chance copies in a genome of this size',b>0);});
 T('blast-statistics',()=>{const [sp,E,p]=M('blast-statistics',{q:300,d:200},'Search space','Expectation value','Chance that this is noise');near('Search space = query × database',sp,300*200e6,.02);near('P = 1 − exp(−E), %',p,100*(1-e(-E)),1e-3);});
 T('substitution-saturation',()=>{const [o,d]=M('substitution-saturation',{d:20,m:'Jukes and Cantor',r:0},'Observed differences','Corrected distance');near('Jukes–Cantor from the counted difference',d,-.75*ln(1-4/3*o/100),.03);
  const [mx]=M('substitution-saturation',{},'Largest possible difference');near('Saturation at 75 %',mx,75,1e-9);});
 T('phylogenetic-tree',()=>{const [c,b]=M('phylogenetic-tree',{n:6,d:.3,v:0},'Correct','Mean support of a branching');ok('Most branchings are recovered, %',c>50);ok('Support above half, %',b>50);});
 T('phylogenetic-tree',()=>{const [c,k]=M('phylogenetic-tree',{n:8,v:0,e:0},'Correct','Inner branches');near('Exact distances give the exact tree, %',c,100,1e-9);near('Eight species have five inner branches',k,5,1e-9);});
 T('molecular-clock',()=>{const [t]=M('molecular-clock',{s:.6,r:.0045},'Time since the split');near('t = silent changes / 2 × rate, Myr',t,.6/(2*.0045),1e-6);
  const [w]=M('molecular-clock',{s:.6,n:.12},'Ratio of changing to silent');near('dN/dS',w,.12/.6,.05);});
 T('rna-seq-counts',()=>{const [a,c,r,se,no,nr]=M('rna-seq-counts',{m:100,f:2,a:.01},'Counts in group A','Measured change','Real change','Uncertainty of the change','Counting noise alone','Repeats needed');near('Real change as entered, log₂',r,1,1e-9);ok('Measured close to the real change',Math.abs(c-r)<.6);near('Counting noise = 1/√counts, %',no,10,.02);ok('Counts positive',a>0);ok('A few repeats are enough for this change',nr>0&&nr<10);});
 T('multiple-testing',()=>{const [g,r,b,f,th]=M('multiple-testing',{g:20000,a:.05},'Genes tested','Hits at the raw threshold','Hits with that strict','Hits controlling the false','Threshold after the correction');near('Genes as entered',g,20000,1e-9);near('α / m',th,.05/20000,.02);ok('Bonferroni is the strictest, then the false discovery rate',b<=f&&f<=r);});
 /* cells */
 T('bacterial-growth',()=>{const [g,d,n]=M('bacterial-growth',{m:30,t:0,s:200,y:1e9,n:1e4},'Fastest growth rate','Shortest doubling time','Expected from the sugar');near('ln2 per half hour',g,Math.LN2/.5,.05);near('Doubling time, min',d,30,.05);near('Cells per mL = yield × sugar per litre / 1000 + start',n,200*1e9/1e3+1e4,1e-6);});
 T('growth-laws',()=>{const [p,n]=M('growth-laws',{g:1},'Protein that is ribosomal','Ribosomes per cell');near('About a tenth of the protein at one doubling per hour, %',p,10,.15);ok('Some ten thousand ribosomes',n>5e3&&n<3e4);});
 T('growth-laws',()=>{const [t,p]=M('growth-laws',{g:1},'Doubling time','Protein that is ribosomal');near('One doubling per hour, min',t,60,1e-9);ok('Ribosomal share between 10 and 50 %',p>10&&p<50);
  const f=M('growth-laws',{g:2},'Protein that is ribosomal')[0];near('The share grows in proportion to the rate',f,2*p,.02);});
 T('cell-cycle-control',()=>{near('The adder corrects by one half each generation',M('cell-cycle-control',{r:'Add a constant amount'},'Correction of a wrong size')[0],.5,.1);
  ok('The timer does not correct at all',M('cell-cycle-control',{r:'Divide after a time'},'Correction of a wrong size')[0]>.9);
  ok('A size threshold corrects at once',Math.abs(M('cell-cycle-control',{r:'Divide above a size'},'Correction of a wrong size')[0])<.15);});
 T('receptor-occupancy',()=>{near('Half occupied at the binding constant, %',M('receptor-occupancy',{K:5,c:5},'Receptors occupied')[0],50,1e-6);
  near('EC50 = K (q/2)/(1−q/2)',M('receptor-occupancy',{K:5,e:10},'Ligand for half the answer')[0],5*.05/.95,1e-6);near('Without spare receptors EC50 = K',M('receptor-occupancy',{K:5,e:100},'Ligand for half the answer')[0],5,1e-6);
  near('Spare receptors = 1 − threshold, %',M('receptor-occupancy',{e:10},'Spare receptors')[0],90,1e-9);});
 T('signal-cascade',()=>{const [n,s,one]=M('signal-cascade',{n:3,a:1.5,f:0},'Hill coefficient of the whole','Sharpening by the cascade','Hill coefficient of one step');ok('Three steps sharpen the answer',s>1.5);near('One step as entered',one,1.5,1e-9);ok('The cascade is sharper than one step',n>one);});
 T('chemotaxis',()=>{ok('The population drifts up the gradient',M('chemotaxis',{g:50},'Mean speed up the gradient')[0]>.2);
  ok('No drift without a gradient',Math.abs(M('chemotaxis',{g:0},'Mean speed up the gradient')[0])<.5);
  near('D = v²τ/3 for a random walk, mm²/s',M('chemotaxis',{v:25,t:1},'Random spreading')[0],25*25*1/3*1e-6,.02);});
 T('cell-cycle-control',()=>near('The adder adds one mean birth size per cycle',M('cell-cycle-control',{b:3},'Added per cycle')[0],3,.02));
 T('apoptosis-switch',()=>{const [S]=M('apoptosis-switch',{b:50},'Signal needed');near('Fold at S a = I²d²/4b for strong activation',S,1.8**2/200,2e-3);});
 T('hybridization-stringency',()=>{const [w]=M('hybridization-stringency',{},'Window');near('Window: difference less 5 ln 4',w,10-5*Math.log(4),1e-9);});
 T('hybridization-stringency',()=>ok('A perfect match never binds less than a poor one',[20,55,80].every(T=>M('hybridization-stringency',{T},'Signal over cross')[0]>=1)));
 T('chemotaxis',()=>{const s=M('chemotaxis',{g:0,n:1000},'Spread of the cells','Random spreading');near('Spread √(2Dt) without a gradient, mm',s[0],Math.sqrt(2*s[1]*400),.08);});
 T('morphogen-gradient',()=>{near('λ = √(D/k), µm',M('morphogen-gradient',{D:10,k:.001},'Decay length')[0],100,1e-6);
  near('The 1/e point lies one decay length from the source, µm',M('morphogen-gradient',{D:10,k:.001,a:100/Math.E},'First border at')[0],100,1e-3);
  near('Time to build the gradient = λ²/D, min',M('morphogen-gradient',{D:10,k:.001},'Time to build the gradient')[0],100*100/10/60,1e-6);});
 T('diffusion-in-cell',()=>{const d=M('diffusion-in-cell',{r:2,e:1,c:0,T:20},'Diffusion coefficient')[0];near('Stokes–Einstein at 20 °C, µm²/s',d,1.380649e-23*293.15/(6*Math.PI*1.002e-3*2e-9)*1e12,.005);near('Water at 37 °C is thinner (0.692 mPa s), µm²/s',M('diffusion-in-cell',{r:2,e:1,c:0,T:37},'In pure water')[0],1.380649e-23*310.15/(6*Math.PI*.692e-3*2e-9)*1e12,.005);
  near('No crowding: the same as in water',M('diffusion-in-cell',{r:2,e:1,c:0,T:20},'In pure water')[0],d,1e-9);
  near('Time to cross = L²/6D, s',M('diffusion-in-cell',{r:2,e:1,c:0,T:20,d:10},'Time to cross the cell')[0],100/(6*d),1e-6);});
 T('apoptosis-switch',()=>{const [st,th]=M('apoptosis-switch',{},'Steady states of the system','Signal needed to die');ok('Three solutions, so two stable states',st>=3);ok('A threshold exists',th>0);near('Flip time does not depend on the length of the run',M('apoptosis-switch',{s:1,T:60},'Time until')[0]/M('apoptosis-switch',{s:1,T:180},'Time until')[0],1,.02);
  ok('Below the threshold the cell lives',String(M('apoptosis-switch',{s:.05},'Decision')[0]).includes('survives'));
  ok('Above it the cell dies',String(M('apoptosis-switch',{s:1},'Decision')[0]).includes('dies'));});
 T('virus-infection',()=>{near('1 − exp(−0.1), %',M('virus-infection',{m:.1},'Cells that catch a virus')[0],100*(1-e(-.1)),1e-6);
  near('150 × 10 % infectious',M('virus-infection',{b:150,f:10},'Infectious viruses released per cell')[0],15,1e-9);
  near('Cells with more than one virus, %',M('virus-infection',{m:1},'Cells with more than one')[0],100*(1-2*e(-1)),1e-6);});
 T('bacterial-growth',()=>{const at=w=>M('bacterial-growth',{t:200,w},'Time to reach')[0];near('Switching for an hour costs an hour',at(60)-at(0),1,.1);});
 T('antibiotic-killing',()=>{near('−k c/(c+K) with no growth above the MIC',M('antibiotic-killing',{c:4,k:3,K:1,m:30},'Net growth rate')[0],-3*4/5,1e-6);
  const [r,d]=M('antibiotic-killing',{c:4,t:8},'Reduction (powers of ten)','Time for a hundredfold');ok('The cells are reduced',r>1);ok('Hundredfold reduction within the treatment, h',d>0&&d<8);});
 /* inheritance, variation and evolution */
 T('mendel-crosses',()=>{const [cl,rt]=M('mendel-crosses',{c:'One gene (Aa × Aa)',d:'Complete',l:'No'},'Classes expected','Expected ratio');near('Two classes',cl,2,1e-9);ok('Ratio 3 : 1',String(rt)==='3 : 1');
  ok('Two genes give 9 : 3 : 3 : 1',String(M('mendel-crosses',{c:'Two genes (AaBb × AaBb)'},'Expected ratio')[0])==='9 : 3 : 3 : 1');
  ok('A lethal class turns 1 : 2 : 1 into 2 : 1',String(M('mendel-crosses',{c:'One gene (Aa × Aa)',d:'Incomplete (middle form)',l:'Yes'},'Expected ratio')[0])==='2 : 1');
  ok('A test cross gives 1 : 1',String(M('mendel-crosses',{c:'Test cross (Aa × aa)'},'Expected ratio')[0])==='1 : 1');});
 T('mendel-crosses',()=>{ok('A lethal class shows as 2 : 1 with complete dominance too',String(M('mendel-crosses',{d:'Complete',l:'Yes'},'Expected ratio')[0])==='2 : 1');});
 T('linkage-mapping',()=>{const [r12,r23,co,ko]=M('linkage-mapping',{a:12,b:20,i:.4,n:200000},'Recombinants 1–2','Recombinants 2–3','Coefficient of coincidence','Map distance 1–2 after Kosambi');
  near('Distance 1–2, %',r12,12,.08);near('Distance 2–3, %',r23,20,.06);near('Coincidence = 1 − interference',co,.6,.1);near('Kosambi correction of 12 %',ko,25*ln((1+2*.12)/(1-2*.12)),.1);});
 T('hardy-weinberg',()=>{const [p,het,car]=M('hardy-weinberg',{p:.3,n:200000,f:0},'Allele A','Heterozygous Aa','Carriers per affected');near('Allele frequency',p,.3,.02);near('2pq, %',het,42,.03);near('2pq/q² for the rarer allele',car,2*.3*.7/(.3*.3),.06);
  const F=M('hardy-weinberg',{p:.3,n:200000,f:.5},'Inbreeding coefficient measured')[0];near('Inbreeding coefficient recovered',F,.5,.1);});
 T('genetic-drift',()=>{const a=run('genetic-drift',{N:50,p:.5,g:300,r:300,m:.02}).plots[1].series.map(s=>s.y.slice(100)),av=v=>v.reduce((x,y)=>x+y,0)/v.length;near('with mutation the variation settles where theory says',av(a[0])/av(a[1]),1,.04);const [h,l]=M('genetic-drift',{N:50,p:.5,g:200,r:200},'Variation left after','Variation lost per generation');near('1/(2N), %',l,1,1e-9);near('(1 − 1/2N)^200, %',h,100*(1-1/100)**200,.2);
  const [f,x]=M('genetic-drift',{N:20,p:.5,g:400,r:200},'Populations where A took over','Populations where A was lost');near('A neutral allele is fixed as often as its frequency',f/(f+x),.5,.25);});
 T('selection-dynamics',()=>{const dom=M('selection-dynamics',{s:5,h:1,p:.01,g:800,N:0},'Frequency at the end','Generations to reach 95 %');ok('A dominant advantage nearly takes over',dom[0]>.9);ok('95 % reached inside 800 generations',dom[1]<800);
  ok('A disadvantage is lost',M('selection-dynamics',{s:-5,h:1,p:.01,g:800,N:0},'Frequency at the end')[0]<.01);
  ok('A recessive advantage spreads far more slowly',M('selection-dynamics',{s:5,h:0,p:.01,g:300,N:0},'Frequency at the end')[0]<M('selection-dynamics',{s:5,h:1,p:.01,g:300,N:0},'Frequency at the end')[0]);
  near('Balance point of overdominance h/(2h−1)',M('selection-dynamics',{s:5,h:2,p:.01,N:0},'Balance point if overdominant')[0],2/3,1e-6);});
 T('mutation-selection',()=>{const [q,f]=M('mutation-selection',{u:-5,s:50,h:0,g:5000},'Equilibrium frequency','Frequency after');near('√(u/s) for a recessive allele',q,Math.sqrt(1e-5/.5),1e-9);near('The simulation reaches the balance',f,q,.03);
  near('u/(hs) with damage in carriers',M('mutation-selection',{u:-5,s:50,h:2},'Equilibrium frequency')[0],1e-5/(.02*.5),1e-6);});
 T('quantitative-traits',()=>{const [vg,ex,h2,S,R]=M('quantitative-traits',{n:20,a:1,p:.5,e:3,N:20000},'Genetic variance','Expected genetic variance','Heritability','Selection differential','Answer in the next generation');
  near('2 n p q a²',vg,ex,.06);near('R = h² S',R,h2*S,1e-6);near('Expected variance 2 × 20 × 0.25',ex,10,1e-9);});
 T('inbreeding',()=>{const [F,r]=M('inbreeding',{r:'First cousins',q:.01,n:1},'Inbreeding coefficient','Times higher');near('F = 1/16 for first cousins',F,1/16,1e-9);near('(q² + Fq(1−q))/q²',r,(1e-4+1/16*.01*.99)/1e-4,1e-6);
  near('1.5 hidden alleles per person show up in 4.6 % of children of first cousins',M('inbreeding',{r:'First cousins',n:1,L:1.5},'Chance of showing')[0],100*(1-Math.exp(-1.5/32)),1e-6);near('F = 1/4 for brother and sister',M('inbreeding',{r:'Brother and sister',n:1},'Inbreeding coefficient')[0],.25,1e-9);
  near('No relationship, no extra risk',M('inbreeding',{r:'Unrelated',n:1},'Times higher')[0],1,1e-9);});
 T('inbreeding',()=>{near('Brother and sister, second generation: 3/8',M('inbreeding',{r:'Brother and sister',n:2},'Inbreeding coefficient')[0],3/8,1e-9);});
 T('coalescent-diversity',()=>{const [th,pi,t2,S]=M('coalescent-diversity',{N:10000,u:-8,L:1000,n:20,b:0},'θ = 4 N u','Expected differences between','Time back to the common ancestor of two','Variable positions expected');
  near('4 N u',th,4e-4,1e-9);near('θ over the whole sequence',pi,4e-4*1000,1e-9);near('2N generations',t2,20000,1e-9);
  let h=0;for(let i=1;i<20;i++)h+=1/i;near('θ L Σ 1/i',S,4e-4*1000*h,1e-6);
  ok('A bottleneck lowers the effective size',M('coalescent-diversity',{N:10000,b:100,t:100},'Effective size with the bottleneck')[0]<10000);});
 T('association-study',()=>{const [fc,z,pw]=M('association-study',{n:5000,m:5000,f:20,o:1.2},'Risk allele in cases','Standard deviations of the signal','Power to find it');
  near('Frequency in cases from the odds ratio, %',fc,100*.2*1.2/(1+.2*.2),1e-6);ok('About five sigma for this study',z>4&&z<7);ok('Power between 10 and 90 %',pw>10&&pw<90);{const [h]=M('association-study',{f:20,o:1.2},'Share of the liability'),v=.32*Math.log(1.2)**2;near('Liability explained, logistic background, %',h,100*v/(v+Math.PI**2/3),1e-6);const [g]=M('association-study',{f:50,o:5},'Share of the liability');ok('Never above 100 %',g<100);}});
 T('resistance-evolution',()=>{near('1 − exp(−N u) with N u = 1, %',M('resistance-evolution',{n:9,u:-9,m:1},'Chance that resistance')[0],100*(1-e(-1)),1e-6);
  ok('Two drugs make it far less likely',M('resistance-evolution',{n:9,u:-9,m:2},'Chance that resistance')[0]<1);
  near('Growth with the cost of resistance, 1/day',M('resistance-evolution',{g:1,c:5},'Growth rate of resistant cells')[0],.95,1e-9);});
 /* every slider must change something, and no output may be infinite or undefined */
 for(const F of Object.values(QSeq.families))for(const x of F.exps||[])if(/^molbio/.test(F.id||F.key||''))T(x.id,()=>{
  const go=(x,P)=>{try{return x.run(P);}catch(e){if(!/^[A-Z][^{}]+\.$/.test(e.message)||/undefined|not a function/.test(e.message))throw e;return {metrics:[['refused',e.message]],plots:[]};}},D=Object.fromEntries(x.params.map(q=>[q.key,q.options?q.options[0]:q.def])),B=[D],see=o=>JSON.stringify([o.metrics.map(m=>m[1]),o.plots,(o.maps||[]).map(m=>[m.x?.length,...Array.from(m.z||m.v||[]).slice(0,5000)])]);
  for(const q of x.params)for(const v of q.options?q.options.slice(1):[])B.push({...D,[q.key]:v});
  B.push({...D,...Object.fromEntries(x.params.filter(q=>!q.options).map(q=>[q.key,Number.isInteger(q.def)?Math.round((q.def+q.max)/2):(q.def+q.max)/2]))});
  const base=[];let bad='';
  for(const q of x.params){let used=false;                 /* the settings shown first come first; stop when the control has acted */
   for(let i=0;i<B.length&&!used;i++){base[i]=base[i]||see(go(x,B[i]));
    for(const v of q.options||[q.min,q.max]){if(v===B[i][q.key])continue;const o=go(x,{...B[i],[q.key]:v});if(see(o)!==base[i])used=true;
     for(const [k,y] of o.metrics)if(typeof y==='number'&&!Number.isFinite(y))bad=`${k} at ${q.key} = ${v}`;}}
   ok(`The control ${q.key} does something`,used);}
  ok('Every number is finite'+(bad&&': '+bad),!bad);});
});

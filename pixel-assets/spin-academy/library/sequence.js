/* QUBE Lab experiment library — pulse-, CW- and circuit-sequence diagrams.
   A sequence is a list of time steps separated by spaces. Within a step, '+' joins channels that act at the same time.
     |τ|        delay (drawn below the channels); |τ|+A:… a delay during which A acts
     A:90x      hard pulse, bar width follows the flip angle        A:~label  shaped or selective pulse
     A:=label   block of constant amplitude: CW, spin lock, decoupling, laser, long pulse   A:=½label  the same at a low level
     A:/label   ramp or sweep                                      A:&label  frequency-swept (chirp) pulse
     A:%label   sinusoidal modulation                              A:^label  gradient; ^− negative, ^± alternating, ^# phase-encoding steps
     A:*label   free-induction decay    A:@label  echo             A:!label  readout (photons, current, yield, qubit measurement)
     A:#label   gate box; A:##label joins neighbouring channels in one box; ● control, ⊕ target, × swap
     A:<…       (before =, /, % or ~) starts something that lasts over several steps, until A:> or the end of the sequence
     { … }n     loop;  …  omitted repeats;  '_' is printed as a space and '__N' as a subscript. */
(root=>{'use strict';const L=root.QSeq,PLUS=/\+(?=[^\s:+(){}|]{1,10}:)/,esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const plain=t=>t.replace(/__/g,'\u0001').replace(/_/g,' ');
const KIND={'~':'shape','=':'block','/':'ramp','&':'chirp','%':'wave','^':'grad','*':'fid','@':'echo','!':'read','#':'gate'},DOT={'●':'dot','⊕':'xor','×':'swap'};
// sequence text for the present options
L.sequence=(e,p)=>typeof e.seq==='function'?e.seq(p||Object.fromEntries(e.params.map(q=>[q.key,q.options?q.options[0]:q.def]))):e.seq;
L.parseSequence=seq=>{const rows=[],cols=[],spans=[],open={};let depth=0;
 seq.split(' ').filter(Boolean).forEach(tok=>{const k=cols.length;if(tok==='{'){depth++;cols.push({type:'open',items:[]});return;}if(tok[0]==='}'){if(--depth<0)throw Error('Loop closed before it was opened');cols.push({type:'close',label:plain(tok.slice(1)),items:[]});return;}if(tok==='…'){cols.push({type:'dots',items:[]});return;}
  const c={type:'step',items:[]};cols.push(c);tok.split(PLUS).forEach((q,i)=>{if(q[0]==='|'){if(i||q.length<3||!q.endsWith('|'))throw Error('Bad delay '+q);c.delay=plain(q.slice(1,-1));return;}
   const j=q.indexOf(':'),name=plain(q.slice(0,j));let v=q.slice(j+1);if(j<1||!v)throw Error('Bad step '+q);if(!rows.includes(name))rows.push(name);const row=rows.indexOf(name);
   if(v==='>'){if(!open[name])throw Error('Nothing to end on '+name);open[name].end=k;delete open[name];return;}
   const span=v[0]==='<';if(span)v=v.slice(1);const kind=DOT[v]||KIND[v[0]]||'pulse',it={row,kind,label:plain(DOT[v]?'':KIND[v[0]]?v.slice(1):v)};
   if(kind==='block'&&it.label[0]==='½'){it.low=true;it.label=it.label.slice(1);}if(kind==='grad'){if(it.label[0]==='#'){it.steps=true;it.label=it.label.slice(1);}it.sign=it.label[0]==='−'?-1:it.label[0]==='±'?0:1;it.label=it.label.replace(/^[+−±]$/,'');}if(kind==='gate'&&it.label[0]==='#'){it.joint=true;it.label=it.label.slice(1);}
   if(open[name])open[name].end=k-1,delete open[name];if(span){open[name]=it;it.start=k;spans.push(it);}else{if(c.items.some(o=>o.row===row))throw Error('Two events at once on '+name);c.items.push(it);}});});
 if(depth)throw Error('Loop not closed');spans.forEach(s=>s.end??=cols.length-1);/* qubits (Q1, Q2 …) and spins A, B … are listed in their natural order */const slot=[],t=rows.every(r=>/^Q\d+$/.test(r)||!/^Q\d/.test(r))&&rows.some(r=>/^Q\d+$/.test(r))?/^Q\d+$/:/^[A-D]$/;rows.forEach((r,i)=>t.test(r)&&slot.push(i));const sorted=slot.map(i=>rows[i]).sort((a,b)=>a.localeCompare(b,'en',{numeric:true}));if(t.source.includes('Q')||sorted.every((v,i)=>v==='ABCD'[i])){const old=[...rows],to=i=>rows.indexOf(old[i]);slot.forEach((i,k)=>rows[i]=sorted[k]);[...spans,...cols.flatMap(c=>c.items)].forEach(o=>o.row=to(o.row));}
 return {rows,cols,spans};};
// nominal flip angle in degrees, or null when the angle is a variable
L.flipAngle=v=>{let m=/^[−-]?(\d*)π(?:\/(\d))?/.exec(v);if(m)return (+m[1]||1)*180/(+m[2]||1);m=/^(\d+(?:\.\d+)?)(\u0304?)$/.exec(v);if(m&&+m[1]<4)return +m[1]*45;m=/^[±−-]?(\d+(?:\.\d+)?)/.exec(v);if(m)return +m[1];if(/^[−-]?[XY]\u0304?\/2/.test(v))return 90;if(/^([XYȲ]\u0304?)([ (]|$)/.test(v))return 180;return null;};
const split=v=>{const m=/^([±−]?\d+(?:\.\d+)?|[−-]?\d*π(?:\/\d)?|[−-]?[θβα])((?:[₋−±∓]?[xyzφₓᵧ]).*)?$/.exec(v);if(!m||/^[123]$/.test(v))return [v,''];return [m[1]+(/^[±−]?\d+(\.\d+)?$/.test(m[1])?'°':''),(m[2]||'').replace(/ₓ/g,'x').replace(/ᵧ/g,'y').replace(/₋/g,'−')];};
const sub=a=>esc(a).replace(/(.)\u0304/g,'<tspan text-decoration="overline">$1</tspan>').replace(/\u0001([A-Za-z0-9]+)/g,'<tspan dy="3" font-size="10">$1</tspan><tspan dy="-3">\u200b</tspan>'),size=a=>[...a.normalize('NFD').replace(/[\p{M}\u0001]/gu,'')].length;
const text=(v,pulse)=>{const [a,b]=pulse?split(v):[v,''];return {len:size(a)+.75*[...b].length,svg:sub(a)+(b?`<tspan dy="3" font-size="10">${esc(b)}</tspan>`:'')};};
L.diagram=seq=>{const {rows,cols,spans}=L.parseSequence(seq),cw=7.3,T=it=>{if(it.kind!=='shape')return text(it.label,it.kind==='pulse');const j=it.label.indexOf(' '),a=text(j<0?it.label:it.label.slice(0,j),1),b=text(j<0?'':it.label.slice(j));return {len:a.len+b.len,svg:a.svg+(b.len?(a.svg.endsWith('</tspan>')?`<tspan dy="-3">${b.svg}</tspan>`:b.svg):'')};},need=it=>{const w=T(it).len*cw+10;switch(it.kind){case 'pulse':return Math.max(30,w);case 'fid':return Math.max(86,w);case 'echo':return Math.max(76,w);case 'read':return Math.max(46,w);case 'grad':return Math.max(28,w);case 'dot':case 'xor':case 'swap':return 30;case 'gate':return Math.max(34,w+12);case 'shape':return Math.max(/sinc/i.test(it.label)?84:56,w+4);default:return Math.max(50,w+8);}};
 const w=cols.map(c=>c.type==='open'?14:c.type==='close'?Math.max(16,(size(c.label)+1)*cw+6):c.type==='dots'?40:Math.max(c.delay?Math.max(38,size(c.delay)*cw+16):16,...c.items.map(need)));
 spans.forEach(s=>{let q=0;for(let k=s.start;k<=s.end;k++)q+=w[k];const d=need(s)-q;if(d>0){const n=s.end-s.start+1;for(let k=s.start;k<=s.end;k++)w[k]+=d/n;}});
 const left=Math.max(58,...rows.map(r=>size(r)*7.6+20)),x=[left];/* a pure CW experiment is one long step */if(cols.length===1)w[0]=Math.max(w[0],546-left);w.forEach(v=>x.push(x.at(-1)+v));const W=Math.max(620,x.at(-1)+16),all=[...spans,...cols.flatMap(c=>c.items)],Y=[];let y=0;
 rows.forEach((_,i)=>{const m=all.filter(a=>a.row===i);y+=m.some(a=>!['gate','dot','xor','swap'].includes(a.kind))?50:28;Y.push(y);y+=m.some(a=>(a.kind==='wave'||a.kind==='grad'&&(a.sign<1||a.steps)))?22:m.some(a=>['gate','dot','xor','swap','echo','fid'].includes(a.kind))?17:8;});
 const H=y+(cols.some(c=>c.delay||c.type==='close')?30:6),mid=(a,yy,l)=>`<text x="${a.toFixed(1)}" y="${yy}" text-anchor="middle">${l}</text>`;
 const draw=(it,x0,x1,col)=>{const y=Y[it.row],m=(x0+x1)/2,a=x0+2,b=x1-2,l=T(it).svg,top=mid(m,y-33,l),path=(d,o='')=>`<path d="${d}" ${o}/>`,curve=(f,n=60)=>{let d='';for(let i=0;i<=n;i++)d+=`${i?'L':'M'}${(a+(b-a)*i/n).toFixed(1)} ${(y-f(i/n)).toFixed(1)}`;return d;};
  switch(it.kind){
  case 'pulse':{const g=L.flipAngle(it.label),q=g==null?6:Math.max(3,Math.min(28,g*8/90));return `<rect data-flip="${g??''}" x="${(m-q/2).toFixed(1)}" y="${y-28}" width="${q}" height="28" fill="#c8b4ff"/>`+top;}
  case 'shape':{const g0=L.flipAngle(it.label),top0=/^±?α/.test(it.label)?13:g0!=null&&g0<=90&&!it.label.includes('↔')?18:28,s=/sinc/i.test(it.label)?curve(u=>{const z=(u-.5)*6*Math.PI;return 28*(Math.abs(z)<1e-6?1:Math.sin(z)/z);}):/half-gauss/i.test(it.label)?curve(u=>28*Math.exp(-4*((1-u)**2)))+`V${y}`:/^dΩ|∂/.test(it.label)?curve(u=>-150*(u-.5)*Math.exp(-(((u-.5)*5)**2))):/^u/.test(it.label)?(()=>{const h=/^u.?y/.test(it.label)?[-4,-10,3,14,22,9,-6,-12,-7,-3]:[6,17,25,11,-7,-12,8,22,15,5],n=h.length;return `M${a} ${y}`+h.map((v,i)=>`V${y-v}H${(a+(b-a)*(i+1)/n).toFixed(1)}`).join('')+`V${y}`;})():curve(u=>top0*Math.exp(-(((u-.5)*4.4)**2)));return path(s+`L${a} ${y}Z`,'fill="#3b3f74" stroke="#c8b4ff"')+top;}
  case 'block':{const h=it.low?10:24;return `<rect x="${a}" y="${y-h}" width="${b-a}" height="${h}" fill="#33416e" stroke="#84bbec"/>`+mid(m,y-(it.low?15:29),l);}
  case 'ramp':return path(`M${a} ${y}V${y-6}L${b} ${y-26}V${y}Z`,'fill="#33416e" stroke="#84bbec"')+top;
  case 'chirp':return path(curve(u=>13+13*Math.sin(2*Math.PI*(1.2*u+4.2*u*u))*Math.min(1,8*u,8*(1-u)),140),'fill="none" stroke="#c8b4ff" stroke-width="1.6"')+top;
  case 'wave':{const n=/^ac/.test(it.label)?1:Math.max(2,Math.round((b-a)/26));return path(curve(u=>14*Math.sin(2*Math.PI*n*u),n*24),'fill="none" stroke="#84bbec" stroke-width="1.6"')+mid(m,y-20,l);}
  case 'grad':{const full=col&&(col.items.some(o=>o!==it&&o.kind!=='grad')),g=full?b-a:Math.min(b-a,24),l0=m-g/2;let s;if(it.steps)s=[-16,-8,8,16].map(v=>`M${l0+3} ${y}V${y-v}H${l0+g-3}V${y}`).join('');else s=(it.sign===0?[1,-1]:[it.sign]).map(v=>`M${l0} ${y}L${l0+3} ${y-18*v}H${l0+g-3}L${l0+g} ${y}Z`).join('');return path(s,`fill="${it.steps?'none':'#21495a'}" stroke="#84bbec"`)+mid(m,y-23,l);}
  case 'fid':return path(curve(u=>17*Math.exp(-3*u)*Math.cos(u*42),120),'stroke="#99f2dc" fill="none" stroke-width="1.6"')+mid(m,y-24,l);
  case 'echo':return path(curve(u=>17*Math.exp(-(((u-.5)*5)**2))*Math.cos((u-.5)*42),120),'stroke="#99f2dc" fill="none" stroke-width="1.6"')+mid(m,y-24,l);
  case 'read':{const h=col.items.some(o=>o!==it&&o.kind!=='read')?(b-a)/2:17;return `<rect x="${(m-h).toFixed(1)}" y="${y-24}" width="${(2*h).toFixed(1)}" height="24" rx="3" fill="#143a3d" stroke="#99f2dc"/>`+path(`M${m-11} ${y-6}A11 11 0 0 1 ${m+11} ${y-6}M${m} ${y-6}L${m+7} ${y-19}`,'stroke="#99f2dc" fill="none" stroke-width="1.5"')+mid(m,y-29,l);}
  case 'gate':{if(it.done)return '';let y0=y,y1=y;if(it.joint)col.items.filter(o=>o.joint&&o.label===it.label).forEach(o=>{o.done=true;y0=Math.min(y0,Y[o.row]);y1=Math.max(y1,Y[o.row]);});return `<rect x="${x0+4}" y="${y0-13}" width="${x1-x0-8}" height="${y1-y0+26}" fill="#2b2f63" stroke="#c8b4ff"/>`+mid(m,(y0+y1)/2+4,l);}
  case 'dot':return `<circle cx="${m}" cy="${y}" r="4.5" fill="#ffd68a"/>`;
  case 'xor':return `<circle cx="${m}" cy="${y}" r="9" fill="#10172f" stroke="#ffd68a" stroke-width="1.6"/>`+path(`M${m-9} ${y}h18M${m} ${y-9}v18`,'stroke="#ffd68a" stroke-width="1.6"');
  case 'swap':return path(`M${m-6} ${y-6}l12 12M${m+6} ${y-6}l-12 12`,'stroke="#ffd68a" stroke-width="2"');}};
 let s=rows.map((n,i)=>`<text x="6" y="${Y[i]+4}">${sub(n)}</text><path d="M${left} ${Y[i]}H${W-10}" stroke="#7d89b8"/>`).join('')+spans.map(a=>draw(a,x[a.start],x[a.end+1])).join('');
 cols.forEach((c,k)=>{const x0=x[k],x1=x[k+1],m=(x0+x1)/2;
  if(c.type==='open')s+=`<path d="M${x0+10} 6h-5V${y}h5" stroke="#ffd68a" fill="none" stroke-width="1.5"/>`;
  else if(c.type==='close')s+=`<path d="M${x0+2} 6h5V${y}h-5" stroke="#ffd68a" fill="none" stroke-width="1.5"/><text x="${x0+4}" y="${H-7}" fill="#ffd68a">×${sub(c.label)}</text>`;
  else if(c.type==='dots')s+=rows.map((_,i)=>mid(m,Y[i]-8,'· · ·')).join('');
  else{if(c.delay)s+=`<path d="M${x0+3} ${H-26}v6M${x0+3} ${H-23}H${x1-3}M${x1-3} ${H-26}v6" stroke="#ffd68a" fill="none"/>`+mid(m,H-7,sub(c.delay));
   const dots=c.items.filter(i=>['dot','xor','swap'].includes(i.kind)),link=dots.some(i=>i.kind==='dot')&&!dots.some(i=>i.kind==='xor')?[...dots,...c.items.filter(i=>i.kind==='gate')]:dots;if(link.length>1){const q=link.map(i=>Y[i.row]);s+=`<path d="M${m} ${Math.min(...q)}V${Math.max(...q)}" stroke="#ffd68a" stroke-width="1.6"/>`;}
   s+=c.items.map(i=>draw(i,x0,x1,c)).join('');}});
 return {svg:s,x,w:Math.ceil(W),h:Math.ceil(H),kinds:new Set(all.map(i=>i.kind))};};
L.diagramHTML=(seq,title)=>{const d=L.diagram(seq),circuit=[...d.kinds].every(k=>['gate','dot','xor','swap','read'].includes(k));return `<div class="spin-chart library-diagram"><h3>${title||(circuit?'Circuit':'Sequence')}</h3><div style="overflow-x:auto"><svg data-seq="${esc(seq)}" viewBox="0 0 ${d.w} ${d.h}" style="min-width:${Math.round(d.w*.74)}px" role="img" aria-label="${circuit?'Circuit':'Pulse and irradiation sequence'} diagram">${d.svg}</svg></div><p class="note">Time runs from left to right; not to scale.${d.w>1060?' Scroll the diagram sideways to see the whole sequence.':''}</p></div>`;};
})(globalThis);

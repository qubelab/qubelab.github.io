/* QUBE Lab experiment library — shared spin-dynamics engine.
 * Matrices are row-major interleaved complex arrays (see ../physics.js); Hamiltonians are H/h in cycles/time.
 * EPR and quantum-information experiments use MHz and µs, NMR experiments use Hz and s. */
(function(root){'use strict';
const Q=root.QPhysics,{z,N,eye,scale,add,mul,adj,kron,tr}=Q,lin=(a,b,n)=>n<2?[a]:Array.from({length:n},(_,i)=>a+(b-a)*i/(n-1)),TAU=2*Math.PI,rad=Math.PI/180;
/* x values from a to b with at least ten points for each turn of an oscillation of frequency f, never fewer than n */
const fine=(a,b,n,f,cap=4001)=>{const w=Math.ceil(10*Math.abs((b-a)*f))+1,x=lin(a,b,Math.min(Math.max(cap,n),Math.max(n,w||0)));x.coarse=w>2.5*Math.max(cap,n);return x;};
const COARSE='The oscillation is too fast to draw over this range, so the curve can show false slow waves. Choose a shorter range to see it.';
const families={},registry={};
// ---- registration -------------------------------------------------------------------------
// params: "key:label:default:min:max; key:label=option|option"   (key ending in # means integer)
function parseParams(text){return text.split(';').map(s=>s.trim()).filter(Boolean).map(s=>{const eq=s.indexOf('=');if(eq>0&&!/(:-?[\d.]+){3}$/.test(s)){const [key,label]=s.slice(0,eq).split(':');return {key,label,options:s.slice(eq+1).split(/\|(?![01+−-]i?⟩)/)/* the bar of a ket such as |0⟩ separates nothing */};}
 const [key,label,def,min,max]=s.split(':');return {key:key.replace('#',''),label:label.replace(/#$/,''),int:/#$/.test(key+label.slice(-1))||key.endsWith('#'),def:+def,min:+min,max:+max};});}
function family(id,info){families[id]={id,exps:[],...info};
 return function E(eid,name,seq,text,params,run,presets){/* presets: {key, values:{option:{param:value}}} — choosing the option loads its values */const go=(...a)=>{const r=run(...a);if(r?.plots?.some(q=>q.series.some(s=>s.x?.coarse)))r.note=r.note?r.note+' '+COARSE:COARSE;return r;},e={id:eid,name,seq,text,params:parseParams(params),run:go,presets,family:id};if(registry[eid])throw Error('Duplicate experiment '+eid);registry[eid]=e;families[id].exps.push(e);};}
const defaults=e=>Object.fromEntries(e.params.map(p=>[p.key,p.options?p.options[0]:p.def]));
// ---- theory notes and references --------------------------------------------------------------
const theory={},refs={};
function notes(text){let c=null;for(const raw of text.split('\n')){const l=raw.trim();if(!l)continue;if(l[0]==='#'){c=theory[l.slice(1).trim()]={text:'',eq:[],ref:[],measured:'',pros:[],cons:[]};}else if(l.startsWith('? '))c.measured=l.slice(2);else if(l.startsWith('+ '))c.pros.push(l.slice(2));else if(l.startsWith('- '))c.cons.push(l.slice(2));else if(l[0]==='='){const k=l.lastIndexOf(' || ');c.eq.push([l.slice(1,k<0?undefined:k).trim(),k<0?'':l.slice(k+4).trim()]);}else if(l[0]==='@')c.ref.push(...l.slice(1).trim().split(/\s+/));else c.text+=(c.text?' ':'')+l;}}
// Small TeX subset -> MathML: \frac \sqrt \vec \hat \bar \dot \ddot \lim \mathbf \int \sum \prod \quad, scripts, Unicode symbols
const FN=/^(argmin|arcsin|arccos|arctanh|arctan|(?:arg|det|dim|erf|var)(?![a-z])|sinc|sinh|cosh|tanh|coth|sech|erfc|diag|sin|cos|tan|cot|exp|log|max|min|sgn|gcd|mod|ln|Tr|Re)/,WORD=/^(BW|PF|FA|KP|MTR|on|pH|pI|CH|CO|EM|FF|HA|HX|HBr|IC|LR|Lk|MW|NA|NO|Na|Cl|Ca|Br|PC|PL|SE|TP|FP|TT|Tw|Wr)$/,
 /* short names of states and processes, upright when they are a whole index */SHORT=/^(ex|ee|eq|em|sc|oc|in|on|op|ox|th|rd|rh|ss|sf|sp|dd|cl|bi|ic|ff|wt|un|nr|xc|ac|ad|ax|np)$/;
function mathml(src){src=src.replace(/µ/g,'μ');let i=0;const x=v=>v.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;'),row=a=>a.length===1?a[0]:`<mrow>${a.join('')}</mrow>`,mi=(v,n)=>`<mi${n||[...v].length>1?' mathvariant="normal"':''}>${x(v)}</mi>`,mo=(v,a='')=>`<mo${a}>${x(v)}</mo>`;
 const group=sub=>{while(src[i]===' ')i++;if(src[i]==='{'){i++;const g=list('}',sub);i++;return row(g);}if(/[A-Za-z0-9]/.test(src[i]||'')){const d=src[i++];return /\d/.test(d)?`<mn>${d}</mn>`:mi(d);}return atom(sub)[0]||'<mrow></mrow>';};
 function atom(sub){const c=src[i];if(c==='\\'){i++;const m=/^[A-Za-z]+/.exec(src.slice(i));if(!m){const d=src[i++];return d===','?['<mspace width="0.17em"/>']:d===' '?['<mspace width="0.33em"/>']:[mo(d,' stretchy="false"'),0,0,d];}i+=m[0].length;if(src[i]===' ')i++;
   switch(m[0]){case 'text':{const e=src.indexOf('}',i),t=src.slice(i+1,e);if(src[i]!=='{'||e<0)throw Error('Missing }');i=e+1;return [`<mtext>${x(t).replace(/^ | $/g,'\u00a0')}</mtext>`];}case 'frac':{const a=group(),b=group();return [`<mfrac>${a}${b}</mfrac>`];}case 'sqrt':return [`<msqrt>${group()}</msqrt>`];case 'vec':return [`<mover accent="true">${group()}<mo>→</mo></mover>`];case 'hat':return [`<mover accent="true">${group()}<mo>^</mo></mover>`];case 'bar':return [`<mover accent="true">${group()}<mo>¯</mo></mover>`];case 'dot':return [`<mover accent="true">${group()}<mo>˙</mo></mover>`];case 'ddot':return [`<mover accent="true">${group()}<mo>¨</mo></mover>`];case 'lim':return ['<mi mathvariant="normal">lim</mi>',1,1];case 'mathbf':{const g=group();return [g.replace(/<mi[^>]*>/g,'<mi mathvariant="normal" style="font-weight:bold">')];}
    case 'quad':return ['<mspace width="1em"/>'];case 'int':return [mo('∫')];case 'sum':return [mo('∑'),1];case 'prod':return [mo('∏'),1];}throw Error('Unknown command \\'+m[0]);}
  let m=/^\d+(\.\d+)?/.exec(src.slice(i));if(m){i+=m[0].length;return [`<mn>${m[0]}</mn>`];}
  m=/^[A-Za-z]+/.exec(src.slice(i));if(m){const f=FN.exec(m[0]),d=/^[a-z](?=(ln|log|exp|sin|cos)(?![a-z]))/.test(m[0]);/* d ln p, q log q */if(m[0]==='pK'){i++;return [mi('p',1)];}if(f){i+=f[0].length;return [mi(f[0],1),0,1];}const w=m[0],word=!d&&(WORD.test(w)||sub&&SHORT.test(w)&&/[{,]/.test(src[i-1])&&/[},]/.test(src[i+w.length]||'')||/^[a-z]{3,}$|^[A-Z]{3,}$/.test(w)||/^(nm|MHz|kHz|Hz)$/.test(w)||(sub&&/^(?!(RT|Ht|Fx)$)[A-Z][A-Za-z]+$/.test(w)));if(word){i+=w.length;return [mi(w,1)];}i++;return [mi(w[0])];}
  if(src.startsWith('<<',i)||src.startsWith('>>',i)){i+=2;return [mo(c==='<'?'≪':'≫')];}
  const ch=String.fromCodePoint(src.codePointAt(i));i+=ch.length;if(ch==='-')return [mo('−')];if(ch==='~')return [mo('∼')];if(ch==="'")return [mo('′')];if(/[()[\]|‖∥⟨⟩⌊⌋⌈⌉]/.test(ch))return [mo(ch,' stretchy="false"'),0,0,ch==='∥'?'‖':ch];if(/[\p{L}∞…°†∂]/u.test(ch))return [mi(ch,ch==='°'||ch==='∞')];return [mo(ch)];}
 const script=(a,lo,hi,big)=>{const t=big?['munder','mover','munderover']:['msub','msup','msubsup'];return lo&&hi?`<${t[2]}>${a}${lo}${hi}</${t[2]}>`:lo?`<${t[0]}>${a}${lo}</${t[0]}>`:hi?`<${t[1]}>${a}${hi}</${t[1]}>`:a;};
 // Brackets: every pair (also |x|, ‖x‖, |ket⟩, ⟨bra|, ⟨a|b⟩) becomes a group of its own. It grows only with its own contents, and an exponent belongs to the whole group.
 function pairs(o){const D=j=>o[j].d||'',OPEN='([{⌊⌈',CLOSE=')]}⌋⌉',TALL=/<mfrac|<msqrt|<munder|<mover>|∫/,quad=j=>o[j]==='<mspace width="1em"/>',is=(c,j)=>!!D(j)&&c.includes(D(j));
  const close=(a,b)=>{let n=0;for(let j=a;j<b;j++){if(is(OPEN,j))n++;else if(is(CLOSE,j)&&!--n)return j;}return -1;};
  const angle=(a,b)=>{let n=0;for(let j=a;j<b&&!quad(j);j++){if(is(OPEN,j)){const e=close(j,b);if(e<0)return -1;j=e;}else if(D(j)==='⟨')n++;else if(D(j)==='⟩'&&!--n)return j;}return -1;};
  const bar=(a,b,to)=>{for(let j=a+1;j<b&&!quad(j);j++){if(is(OPEN,j)){const e=close(j,b);if(e<0)return -1;j=e;}else if(D(j)==='⟨'){const e=angle(j,b);if(e>0)j=e;}else if(is(to,j))return j;}return -1;};
  const group=(a,e,mid)=>{const c=seq(a+1,e,mid);if(o[a].lo||o[a].hi)/* isotope number after the bracket: [¹O₂] */c[0]=script('<mrow></mrow>',o[a].lo,o[a].hi)+c[0];const g=c.some(p=>TALL.test(p))?' stretchy="true" symmetric="true"':' stretchy="false"',m=(j,f)=>mo(D(j),` form="${f}"${/[|‖]/.test(D(j))&&/true/.test(g)?` lspace="${f==='prefix'?.06:.16}em" rspace="${f==='prefix'?.16:.06}em"`:''}${g}`);
   return script(`<mrow>${m(a,'prefix')}${c.map(p=>/^(<mo>[^<]+<\/mo>)+$/.test(p)?`<mrow>${p.replace(/<mo>/g,'<mo lspace="0" rspace="0">')}</mrow>`/* lone signs as in |+⟩ */:p.includes('<mtext')?p:`<mrow>${p}</mrow>`).join(mo('|',' form="infix" lspace="0.12em" rspace="0.12em"'+g))}${m(e,'postfix')}</mrow>`,o[e].lo,o[e].hi);};
  // contents between a and b, split at separating bars as in ⟨a|b⟩ or P(a|b)
  function seq(a,b,mid){const out=[''];for(let j=a;j<b;j++){let e=-1,m=0;if(is(OPEN,j))e=close(j,b);else if(D(j)==='⟨'){e=angle(j,b);if(e>0)m=D(j+1)!=='|';else e=bar(j,b,'|');}else if(D(j)==='‖')e=bar(j,b,'‖');else if(D(j)==='|'&&!mid)e=bar(j,b,'|⟩');
    if(e>0){out[out.length-1]+=group(j,e,m);j=e;}else if(D(j)==='|'&&a>0&&!o[j].lo&&!o[j].hi)out.push('');else out[out.length-1]+=o[j].h??o[j];}return out;}
  return o.some(b=>b.d)?[`<mrow>${seq(0,o.length).join(mo('|',' stretchy="false"'))}</mrow>`]:o.map(b=>b.h??b);}
 function list(end,sub){const o=[];let prev='';while(i<src.length&&src[i]!==end){if(src[i]===' '){i++;continue;}if(src[i]==='}')throw Error('Unbalanced }');let a='<mrow></mrow>',big=0,fn=0,d;if(src[i]==='{'){i++;a=row(list('}',sub));i++;}else if(src[i]!=='^'&&src[i]!=='_')[a,big,fn,d]=atom(sub);
   let lo=null,hi=null;while(src[i]==='_'||src[i]==='^'){const k=src[i++],g=group(true);if(k==='_')lo=g;else hi=g;}const b={d,lo,hi,h:script(a,lo,hi,big)};
   if(fn&&prev==='v')o.push('<mspace width="0.17em"/>');o.push(b);if(fn&&!/[([},]/.test(src[i]||'}'))o.push('<mspace width="0.17em"/>');prev=/^<(mi|mn|ms|mf|mrow|mover)/.test(a)||/[)\]]</.test(a)?'v':'';}if(end&&src[i]!==end)throw Error('Missing '+end);return pairs(o);}
 return `<math display="block"><mrow>${list(null,false).join('')}</mrow></math>`;}
const cite=r=>({authors:r.a,title:r.t,where:`${r.j}${r.v?' '+r.v:''}${r.p?', '+r.p:''} (${r.y})`,doi:r.d});
// ---- output descriptions ---------------------------------------------------------------------
const plot=(title,x,y,series,opt={})=>({title,x,y,series:series.map(([name,xs,ys,style='line'])=>({name,x:xs,y:ys,style})),opt});
const map=(title,x,y,xs,ys,data,opt={})=>({title,x,y,xs,ys,z:data,opt});
// ---- linear algebra --------------------------------------------------------------------------
function lc(terms){let r=null;for(const [c,m] of terms){if(!r)r=new Float64Array(m.length);if(c)for(let i=0;i<m.length;i++)r[i]+=c*m[i];}return r;}
function heig(H){ // cyclic Jacobi for complex Hermitian matrices
 const n=N(H),A=Float64Array.from(H),V=eye(n);let size=0;for(const x of A)size+=x*x;const tiny=1e-15*Math.sqrt(size);
 for(let sweep=0;sweep<60;sweep++){let off=0;for(let p=0;p<n;p++)for(let q=p+1;q<n;q++){const pq=2*(p*n+q),r=Math.hypot(A[pq],A[pq+1]);if(r<=tiny)continue;off=1;
  const er=A[pq]/r,ei=-A[pq+1]/r,phi=.5*Math.atan2(2*r,A[2*(q*n+q)]-A[2*(p*n+p)]),c=Math.cos(phi),s=Math.sin(phi);
  for(const M of [A,V])for(let k=0;k<n;k++){const P=2*(k*n+p),K=2*(k*n+q),x=M[P],y=M[P+1],u=er*M[K]-ei*M[K+1],v=er*M[K+1]+ei*M[K];M[P]=c*x-s*u;M[P+1]=c*y-s*v;M[K]=s*x+c*u;M[K+1]=s*y+c*v;}
  for(let k=0;k<n;k++){const P=2*(p*n+k),K=2*(q*n+k),x=A[P],y=A[P+1],u=er*A[K]+ei*A[K+1],v=er*A[K+1]-ei*A[K];A[P]=c*x-s*u;A[P+1]=c*y-s*v;A[K]=s*x+c*u;A[K+1]=s*y+c*v;}
  A[pq]=A[pq+1]=A[2*(q*n+p)]=A[2*(q*n+p)+1]=0;}if(!off)break;}
 return {e:Array.from({length:n},(_,i)=>A[2*(i*n+i)]),v:V};}
const U=(H,t)=>Q.propagator(H.e?H:heig(H),t);
const ap=(u,rho)=>mul(mul(u,rho),adj(u));
const ct=(a,b)=>{const n=N(a);let re=0,im=0;for(let i=0;i<n;i++)for(let j=0;j<n;j++){const p=2*(i*n+j),q=2*(j*n+i);re+=a[p]*b[q]-a[p+1]*b[q+1];im+=a[p]*b[q+1]+a[p+1]*b[q];}return [re,im];}; // Tr(ab)
const ex=(a,b)=>ct(a,b)[0];
// real dense matrix exponential and solver (Bloch–McConnell, Solomon, rate equations)
const mmul=(a,b)=>a.map(r=>b[0].map((_,j)=>r.reduce((s,x,k)=>s+x*b[k][j],0)));
const mvec=(a,v)=>a.map(r=>r.reduce((s,x,k)=>s+x*v[k],0));
function rexp(M,t=1){const n=M.length;let A=M.map(r=>r.map(x=>x*t));const norm=Math.max(...A.map(r=>r.reduce((s,x)=>s+Math.abs(x),0)),1e-300),k=Math.max(0,Math.ceil(Math.log2(norm/.5)));A=A.map(r=>r.map(x=>x/2**k));
 let R=A.map((r,i)=>r.map((_,j)=>+(i===j))),T=R;for(let q=1;q<=14;q++){T=mmul(T,A).map(r=>r.map(x=>x/q));R=R.map((r,i)=>r.map((x,j)=>x+T[i][j]));}for(let q=0;q<k;q++)R=mmul(R,R);return R;}
function solve(M,b){const n=b.length,A=M.map((r,i)=>[...r,b[i]]);for(let k=0;k<n;k++){let p=k;for(let i=k+1;i<n;i++)if(Math.abs(A[i][k])>Math.abs(A[p][k]))p=i;[A[k],A[p]]=[A[p],A[k]];if(!A[k][k])throw Error('Singular rate matrix: change a rate or field.');for(let i=k+1;i<n;i++){const f=A[i][k]/A[k][k];if(f)for(let j=k;j<=n;j++)A[i][j]-=f*A[k][j];}}
 const x=Array(n).fill(0);for(let i=n-1;i>=0;i--){let s=A[i][n];for(let j=i+1;j<n;j++)s-=A[i][j]*x[j];x[i]=s/A[i][i];}return x;}
// ---- multi-spin systems ------------------------------------------------------------------------
function sys(spins){const dims=spins.map(S=>Math.round(2*S+1)),n=dims.reduce((a,b)=>a*b,1),I=spins.map((S,k)=>Q.spin(S).map(op=>{let r=eye(1);dims.forEach((d,j)=>r=kron(r,j===k?op:eye(d)));return r;}));
 const all=spins.map((_,k)=>k),s={spins,dims,n,I,id:eye(n)};
 s.F=(axis,ks=all)=>lc(ks.map(k=>[1,I[k][axis]]));
 s.plus=(ks=all)=>{const x=s.F(0,ks),y=s.F(1,ks),r=new Float64Array(x.length);for(let i=0;i<r.length;i+=2){r[i]=x[i]-y[i+1];r[i+1]=x[i+1]+y[i];}return r;};
 const cache=new Map();
 s.pulse=(ks,deg,ph=0)=>{const key=ks+'|'+deg+'|'+ph;if(!cache.has(key)){if(cache.size>400)cache.clear();cache.set(key,U(lc([[Math.cos(ph*rad),s.F(0,ks)],[Math.sin(ph*rad),s.F(1,ks)]]),deg/360));}return cache.get(key);};
 s.p=(rho,ks,deg,ph=0)=>ap(s.pulse(ks,deg,ph),rho);
 s.zz=(i,j)=>mul(I[i][2],I[j][2]);s.dot=(i,j)=>lc([0,1,2].map(a=>[1,mul(I[i][a],I[j][a])]));
 s.H=(offsets,zz=[],dot=[])=>lc([[0,s.id],...offsets.map((v,k)=>[v,I[k][2]]),...zz.map(([i,j,c])=>[c,s.zz(i,j)]),...dot.map(([i,j,c])=>[c,s.dot(i,j)])]);
 // ideal pathway selection: keep only elements whose coherence order on spins ks is listed
 s.keep=(rho,orders,ks=all)=>{const m=s.F(2,ks),r=Float64Array.from(rho);for(let i=0;i<n;i++)for(let j=0;j<n;j++){const p=Math.round(m[2*(i*n+i)]-m[2*(j*n+j)]);if(!orders.includes(p))r[2*(i*n+j)]=r[2*(i*n+j)+1]=0;}return r;};
 // exact local T1/T2 channel for spin-1/2 k, towards equilibrium polarization eq
 s.relax=(rho,k,t,T1,T2,eq=0)=>{const inner=dims.slice(k+1).reduce((a,b)=>a*b,1),r=Float64Array.from(rho),E1=Math.exp(-t/T1),E2=Math.exp(-t/T2),bit=i=>Math.floor(i/inner)%2;
  for(let i=0;i<n;i++)for(let j=0;j<n;j++){const p=2*(i*n+j);if(bit(i)!==bit(j)){r[p]*=E2;r[p+1]*=E2;}else if(!bit(i)){const q=2*((i+inner)*n+j+inner);for(let c=0;c<2;c++){const S=rho[p+c]+rho[q+c],D=(rho[p+c]-rho[q+c])*E1+S*eq*(1-E1);r[p+c]=(S+D)/2;r[q+c]=(S-D)/2;}}}return r;};
 return s;}
// ---- detection ------------------------------------------------------------------------------------
// Tr[rho(t) D] = sum a exp(i 2 pi f t)
function lines(rho,ev,D,eps=1e-9){if(!ev.e)ev=heig(ev);const n=ev.e.length,Va=adj(ev.v),r=mul(mul(Va,rho),ev.v),d=mul(mul(Va,D),ev.v),out=[];for(let i=0;i<n;i++)for(let j=0;j<n;j++){const p=2*(i*n+j),q=2*(j*n+i),re=r[p]*d[q]-r[p+1]*d[q+1],im=r[p]*d[q+1]+r[p+1]*d[q];if(eps<0||Math.hypot(re,im)>eps)out.push({f:ev.e[j]-ev.e[i],re,im});}return out;}
const fid=(ls,ts,lw)=>{const re=[],im=[];for(const t of ts){let a=0,b=0;const e=Math.exp(-Math.PI*lw*t);for(const l of ls){const c=Math.cos(TAU*l.f*t),s=Math.sin(TAU*l.f*t);a+=l.re*c-l.im*s;b+=l.re*s+l.im*c;}re.push(a*e);im.push(b*e);}return {re,im};};
// Lorentzian spectrum of a line list (absorption for real amplitudes)
const spec=(ls,xs,lw)=>{const re=[],im=[];for(const x of xs){let a=0,b=0;for(const l of ls){const u=2*(x-l.f)/lw,d=1/(1+u*u);a+=d*(l.re+l.im*u);b+=d*(l.im-l.re*u);}re.push(a);im.push(b);}return {re,im,mag:re.map((v,i)=>Math.hypot(v,im[i]))};};
const lor=(x,w)=>1/(1+(2*x/w)**2);
const peaks=(list,xs,w)=>xs.map(x=>list.reduce((s,[f,a,lw=w])=>s+a*lor(x-f,lw)*w/lw,0));
const peaks2D=(list,x2,x1,w2,w1=w2)=>{const out=new Float64Array(x1.length*x2.length);for(const [f1,f2,a,l1=w1,l2=w2] of list){const A=x1.map(x=>lor(x-f1,l1)*w1/l1),B=x2.map(x=>lor(x-f2,l2)*w2/l2);A.forEach((u,i)=>{if(u>1e-5)B.forEach((v,j)=>out[i*x2.length+j]+=a*u*v);});}return Array.from(out);};
// ---- Fourier transforms ----------------------------------------------------------------------------
function fft(re,im){const n=re.length;for(let i=1,j=0;i<n;i++){let b=n>>1;for(;j&b;b>>=1)j^=b;j^=b;if(i<j){[re[i],re[j]]=[re[j],re[i]];[im[i],im[j]]=[im[j],im[i]];}}
 for(let len=2;len<=n;len<<=1){const w=-TAU/len;for(let i=0;i<n;i+=len)for(let k=0;k<len/2;k++){const c=Math.cos(w*k),s=Math.sin(w*k),a=i+k,b=a+len/2,x=re[b]*c-im[b]*s,y=re[b]*s+im[b]*c;re[b]=re[a]-x;im[b]=im[a]-y;re[a]+=x;im[a]+=y;}}}
const pow2=n=>2**Math.ceil(Math.log2(n));
// one-sided transform of a time trace (first point halved), frequency axis centred on zero
function ft(re,im,dt,{pad=4,window=0,n:size}={}){const m=re.length,n=size||pow2(m*pad),a=new Float64Array(n),b=new Float64Array(n);for(let i=0;i<m;i++){const w=(i?1:.5)*(window?Math.cos(Math.PI*i/(2*m))**2:1);a[i]=re[i]*w;b[i]=(im?im[i]:0)*w;}fft(a,b);
 const idx=Array.from({length:n},(_,k)=>(k+n/2)%n),f=idx.map((_,k)=>(k-n/2)/(n*dt)),R=idx.map(k=>a[k]*dt),J=idx.map(k=>b[k]*dt);return {f,re:R,im:J,mag:R.map((v,i)=>Math.hypot(v,J[i]))};}
// positive-frequency magnitude spectrum of a real modulation, mean removed
function modulation(ts,ys,fmax){const m=ys.reduce((a,b)=>a+b,0)/ys.length,s=ft(ys.map(v=>v-m),null,ts[1]-ts[0],{window:1}),keep=s.f.map((f,i)=>i).filter(i=>s.f[i]>=0&&s.f[i]<=(fmax??1e99));return {f:keep.map(i=>s.f[i]),mag:keep.map(i=>s.mag[i])};}
// 2D spectrum from t1-dependent line lists. gen(k,phase) returns lines; mode 'states' or 'magnitude'
function twoD({gen,n1=96,dt1,lw1,lw2,x2,mode='states',phase=0,size=256}){const c=Math.cos(phase*rad),s=Math.sin(phase*rad),A=[],B=[];
 for(let k=0;k<n1;k++){const e=Math.exp(-Math.PI*lw1*k*dt1),u=spec(gen(k*dt1,0),x2,lw2);if(mode==='states'){const v=spec(gen(k*dt1,90),x2,lw2);A.push(u.re.map((r,i)=>e*(c*r-s*u.im[i])));B.push(v.re.map((r,i)=>e*(c*r-s*v.im[i])));}else{A.push(u.re.map(r=>e*r));B.push(u.im.map(r=>e*r));}}
 const cols=x2.map((_,j)=>ft(A.map(r=>r[j]),B.map(r=>r[j]),dt1,{window:1,n:size})),x1=cols[0].f,data=[];for(let i=0;i<x1.length;i++)for(let j=0;j<x2.length;j++)data.push(mode==='states'?cols[j].re[i]:cols[j].mag[i]);return {x1,x2,z:data};}
// ---- classical Bloch vectors: H/h = d Iz + w1 (cos ph Ix + sin ph Iy) -----------------------------------------
const bloch={
 pulse(M,w1,d,t,ph=0){const x=w1*Math.cos(ph*rad),y=w1*Math.sin(ph*rad),w=Math.hypot(w1,d);if(!w)return M;const a=TAU*w*t,n=[x/w,y/w,d/w],c=Math.cos(a),s=Math.sin(a),k=(1-c)*(n[0]*M[0]+n[1]*M[1]+n[2]*M[2]);return [c*M[0]+s*(n[1]*M[2]-n[2]*M[1])+k*n[0],c*M[1]+s*(n[2]*M[0]-n[0]*M[2])+k*n[1],c*M[2]+s*(n[0]*M[1]-n[1]*M[0])+k*n[2]];},
 rot(M,deg,ph=0){return bloch.pulse(M,deg/360,0,1,ph);},
 free(M,d,t,T1=1e99,T2=1e99,M0=1){const a=TAU*d*t,e=Math.exp(-t/T2),E=Math.exp(-t/T1),c=Math.cos(a),s=Math.sin(a);return [e*(c*M[0]-s*M[1]),e*(s*M[0]+c*M[1]),M0+(M[2]-M0)*E];},
 // continuous drive with relaxation: symmetric splitting, returns the trajectory
 drive(M,w1,d,ts,T1,T2,ph=0,M0=1){const out=[M],dt=ts[1]-ts[0],m=Math.max(1,Math.ceil(dt*40*Math.max(1/T2,1/T1)));for(let i=1;i<ts.length;i++){for(let k=0;k<m;k++){M=bloch.free(M,0,dt/m/2,T1,T2,M0);M=bloch.pulse(M,w1,d,dt/m,ph);M=bloch.free(M,0,dt/m/2,T1,T2,M0);}out.push(M);}return out;}};
// normalized Gaussian ensemble, sigma units
const gauss=(sigma,n=61,cut=3.5)=>{if(!(sigma>0))return [[0,1]];const xs=lin(-cut,cut,n),w=xs.map(x=>Math.exp(-x*x/2)),s=w.reduce((a,b)=>a+b,0);return xs.map((x,i)=>[x*sigma,w[i]/s]);};
// the same average for a phase that turns t times for each sigma: too few nodes would bring a lost coherence back
// if even the cap is too few, the steps are made unequal, so that the nodes never come back into phase together
const gaussT=(sigma,t,n=61,cut=3.5,cap=2001)=>{const m=Math.max(n,2*Math.ceil(2*cut*Math.abs(t)||0)+1);if(m<=cap||!(sigma>0))return gauss(sigma,Math.min(m,cap),cut);const u=lin(-1,1,cap),x=u.map(v=>cut*(v+v*v*v)/2),w=x.map((v,i)=>Math.exp(-v*v/2)*(1+3*u[i]*u[i])),s=w.reduce((a,b)=>a+b,0);return x.map((v,i)=>[v*sigma,w[i]/s]);};
// y[k] += sum of A cos(2 pi f k dt) over the pairs [A,f], by turning each phase step by step
const beats=(list,y,dt)=>{for(const [A,f] of list){if(!A)continue;const c=Math.cos(TAU*f*dt),s=Math.sin(TAU*f*dt);let a=A,b=0;for(let k=0;k<y.length;k++){y[k]+=a;const q=a*c-b*s;b=a*s+b*c;a=q;}}return y;};
// powder directions: midpoints in cos(theta) and phi (one octant by default)
const powder=(nt,np=1,full=0)=>{const o=[];for(let i=0;i<nt;i++)for(let j=0;j<np;j++){const c=full?-1+2*(i+.5)/nt:(i+.5)/nt,p=(j+.5+(i*.618%1))/np*(full?TAU:Math.PI/2),s=Math.sqrt(1-c*c);o.push([s*Math.cos(p),s*Math.sin(p),c]);}return o;};
function rng(seed=1){let s=(seed*2654435761>>>0)||12345;const r=()=>{s^=s<<13;s^=s>>>17;s^=s<<5;return (s>>>0)/4294967296;};for(let i=0;i<8;i++)r();r.normal=()=>Math.sqrt(-2*Math.log(Math.max(1e-12,r())))*Math.cos(TAU*r());return r;}
const norm=a=>{let m=1e-300;for(const v of a)m=Math.max(m,Math.abs(v));return a.map(v=>v/m);};
const fmt=x=>typeof x==='string'?x:Number.isFinite(x)?(Math.abs(x)<1e-12?'0':Math.abs(x)>=1e7?x.toExponential(3).replace(/\.?0*e\+/,'e').replace(/e(\d+)$/,(_,n)=>'×10'+[...n].map(c=>'⁰¹²³⁴⁵⁶⁷⁸⁹'[c]).join('')):Number(x.toPrecision(4)).toString().replace(/e-(\d+)$/,(_,n)=>'×10⁻'+[...n].map(c=>'⁰¹²³⁴⁵⁶⁷⁸⁹'[c]).join(''))):'–';
// Labels written as k_B, Φ_S, T_{max}, x^(1/8): real subscripts and powers, as HTML or (svg) as tspans. The text must be escaped already.
const rich=(s,svg)=>{let off=0;const P=[];let k=0;for(const m of s.matchAll(/(_)(\{[^{}]+\}|B(?=T)|[xyz](?=[A-Z]_)|[A-Za-zΑ-Ωα-ωµ0-9∥⊥±]+)|(\^)(\{[^{}]+\}|\((?:[^()]|\([^()]*\))*\)|[−-]?\d+(?:[./]\d+)?|½|[−-]?[A-Za-zΑ-Ωα-ω]+)/g)){if(!m.index||/[\s(]/.test(s[m.index-1]))continue;P.push([0,s.slice(k,m.index)],[m[1]?1:-1,(m[2]||m[4]).replace(/^[{(](.*)[})]$/,'$1')]);k=m.index+m[0].length;}if(!k)return s;P.push([0,s.slice(k)]);
 return P.map(([d,t])=>{if(!t)return '';if(!svg)return d?`<su${d>0?'b':'p'}>${t}</su${d>0?'b':'p'}>`:t;const v=d>0?.3:d?-.4:0,q=v-off;off=v;return q||d?`<tspan dy="${+(11*q).toFixed(1)}"${d?' style="font-size:.75em"':''}>${t}</tspan>`:t;}).join('');};
/* below 1e-12 most results are rounding errors around zero, but constants, rates and pressures can really be that small */
const TINY=/constant|coefficient|flux|\brates?\b|pressure|expectation|transmission|estimate|turnovers|s⁻¹|1\/s|mol\/L|\(Pa\)/i,fmtMetric=(k,v)=>typeof v==='number'&&v&&Math.abs(v)<1e-12&&TINY.test(k)?Number(v.toPrecision(4)).toString().replace(/e-(\d+)$/,(_,n)=>'×10⁻'+[...n].map(c=>'⁰¹²³⁴⁵⁶⁷⁸⁹'[c]).join('')):fmt(v);
// ---- pure states for circuits: psi interleaved, qubit 0 is the most significant bit -------------------------------
const sv={zero:n=>{const a=new Float64Array(2*2**n);a[0]=1;return a;},n:a=>Math.round(Math.log2(a.length/2)),
 apply(a,g,qs){const n=sv.n(a),k=qs.length,out=new Float64Array(a.length),bits=qs.map(q=>n-1-q),mask=bits.reduce((m,b)=>m|1<<b,0);for(let i=0;i<a.length/2;i++){if(i&mask)continue;const idx=Array.from({length:1<<k},(_,m)=>bits.reduce((v,b,j)=>v|((m>>(k-1-j)&1)<<b),i));
   idx.forEach((r,x)=>{let re=0,im=0;idx.forEach((c,y)=>{const p=2*(x*idx.length+y),gr=g[p],gi=g[p+1];if(gr||gi){re+=gr*a[2*c]-gi*a[2*c+1];im+=gr*a[2*c+1]+gi*a[2*c];}});out[2*r]=re;out[2*r+1]=im;});}return out;},
 probs:a=>Array.from({length:a.length/2},(_,i)=>a[2*i]**2+a[2*i+1]**2),
 rho(a){const n=a.length/2,r=z(n);for(let i=0;i<n;i++)for(let j=0;j<n;j++){r[2*(i*n+j)]=a[2*i]*a[2*j]+a[2*i+1]*a[2*j+1];r[2*(i*n+j)+1]=a[2*i+1]*a[2*j]-a[2*i]*a[2*j+1];}return r;}};
const cx=(rows)=>{const n=rows.length,a=z(n);rows.forEach((r,i)=>r.forEach((v,j)=>{const [x,y]=Array.isArray(v)?v:[v,0];a[2*(i*n+j)]=x;a[2*(i*n+j)+1]=y;}));return a;};
const h=Math.SQRT1_2,G={I:eye(2),X:Q.X,Y:Q.Y,Z:Q.Z,H:cx([[h,h],[h,-h]]),S:cx([[1,0],[0,[0,1]]]),Sd:cx([[1,0],[0,[0,-1]]]),T:cx([[1,0],[0,[h,h]]]),ph:a=>cx([[1,0],[0,[Math.cos(a),Math.sin(a)]]]),
 R:(deg,ph=0)=>{const a=deg*rad/2,c=Math.cos(a),s=Math.sin(a),p=ph*rad;return cx([[c,[-s*Math.sin(p),-s*Math.cos(p)]],[[s*Math.sin(p),-s*Math.cos(p)],c]]);},Rz:deg=>{const a=deg*rad/2;return cx([[[Math.cos(a),-Math.sin(a)],0],[0,[Math.cos(a),Math.sin(a)]]]);},
 CX:cx([[1,0,0,0],[0,1,0,0],[0,0,0,1],[0,0,1,0]]),CZ:cx([[1,0,0,0],[0,1,0,0],[0,0,1,0],[0,0,0,-1]]),SW:cx([[1,0,0,0],[0,0,1,0],[0,1,0,0],[0,0,0,1]]),ctrl:g=>{const n=N(g),r=eye(2*n);for(let i=0;i<n;i++)for(let j=0;j<n;j++){const p=2*((i+n)*2*n+j+n);r[p]=g[2*(i*n+j)];r[p+1]=g[2*(i*n+j)+1];}return r;}};
const run=(psi,ops)=>ops.reduce((a,[g,...q])=>sv.apply(a,g,q),psi);
// Average gate fidelity |Tr(U'V)|: (|t|^2/d + 1)/(d+1)
const gateF=(u,v)=>{const n=N(u),[a,b]=ct(adj(u),v);return ((a*a+b*b)/n+1)/(n+1);};
// Drawing in world coordinates: x from x0 to x1, y from y0 (bottom) to y1 (top); o.eq keeps the aspect ratio
const COL={ray:'#99f2dc',alt:'#c8b4ff',gold:'#ffd68a',red:'#ffb8b4',blue:'#84bbec',glass:'#84bbec',grey:'#7d89b8',text:'#c4cce8'};
function fig(title,[x0,x1,y0,y1],o={}){const w=o.w||760,pad=14,sx=(w-2*pad)/(x1-x0),h=o.h||(o.eq?Math.round(sx*(y1-y0)+2*pad):260),sy=(h-2*pad)/(y1-y0),X=x=>(pad+(x-x0)*sx).toFixed(1),Y=y=>(h-pad-(y-y0)*sy).toFixed(1),c=k=>COL[k]||k||COL.ray,e=t=>String(t).replace(/&/g,'&amp;').replace(/</g,'&lt;');
 const f={title,w,h,svg:`<rect width="${w}" height="${h}" fill="#10172f" stroke="#59628d"/><defs><clipPath id="c${fig.n=(fig.n||0)+1}"><rect width="${w}" height="${h}"/></clipPath></defs><g clip-path="url(#c${fig.n})">`,
  path(p,col,q={}){f.svg+=`<path d="${p.map(([a,b],i)=>(i?'L':'M')+X(a)+' '+Y(b)).join('')}${q.close?'Z':''}" fill="${q.fill||'none'}" ${q.op?`fill-opacity="${q.op}"`:''} stroke="${c(col)}" stroke-width="${q.sw||1.6}" ${q.dash?'stroke-dasharray="6 4"':''}/>`;return f;},
  dot(a,b,r,col){f.svg+=`<circle cx="${X(a)}" cy="${Y(b)}" r="${r.toFixed(1)}" fill="${c(col)}"/>`;return f;},
  text(a,b,t,col='text',an='middle'){f.svg+=`<text x="${X(a)}" y="${Y(b)}" text-anchor="${an}" style="fill:${c(col)}">${rich(e(t),1)}</text>`;return f;},
  arrow(a,b,p,q,col,sw=2){const u=+X(p)-X(a),v=+Y(q)-Y(b),n=Math.hypot(u,v)||1,m=Math.min(9,n/2),g=(s,t)=>`${(+X(p)-m*(u*s-v*t)/n).toFixed(1)} ${(+Y(q)-m*(v*s+u*t)/n).toFixed(1)}`;f.svg+=`<path d="M${X(a)} ${Y(b)}L${X(p)} ${Y(q)}M${g(1,.45)}L${X(p)} ${Y(q)}L${g(1,-.45)}" fill="none" stroke="${c(col)}" stroke-width="${sw}"/>`;return f;},
  lens(x,H,neg,label){const d=(x1-x0)*.012,s=neg?-1:1,P=[];for(let k=-10;k<=10;k++)P.push([x+(neg?d*(.35+.65*(k/10)**2):d*(1-(k/10)**2)),H*k/10]);const L=P.slice().reverse().map(([a,b])=>[2*x-a,b]);f.path([...P,...L],'glass',{close:1,fill:'#84bbec',op:.28});return label?f.text(x,H*1.08+(y1-y0)*.01,label):f;},
  axis(){return f.path([[x0,0],[x1,0]],'grey',{dash:1,sw:1});}};return f;}
// Theory section of a page: text, equations and numbered references
// "What is measured", pros and cons: a panel under the input parameters (after the output on a phone)
function aboutHTML(id){const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c])),t=theory[id],ul=(h,c,a)=>`<h3 class="${c}">${h}</h3><ul class="${c}">${a.map(x=>`<li>${rich(esc(x))}</li>`).join('')}</ul>`;return t&&t.measured?`<div class="panel-topline"><span>▤ EXPERIMENT GUIDE</span></div><h3>WHAT IS MEASURED</h3><p>${rich(esc(t.measured))}</p>${ul('PROS','pros',t.pros)}${ul('CONS','cons',t.cons)}`:'';}
function showAbout(id){const box=document.querySelector('.layout'),html=aboutHTML(id);if(!box)return;let el=document.getElementById('guide');if(!el){el=document.createElement('section');el.id='guide';el.className='panel about-panel';el.setAttribute('aria-label','Experiment guide');box.classList.add('with-about');box.append(el);}el.innerHTML=html;el.hidden=!html;}
function theoryHTML(id,name){const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c])),sub=s=>esc(s).replace(/_(\{[^}]+\}|[A-Za-z0-9Α-Ωα-ω±⊥∥])/g,(_,x)=>`<sub>${x.replace(/[{}]/g,'')}</sub>`).replace(/\^(\{[^}]+\}|\d+|½|[A-Za-z*†])/g,(_,x)=>`<sup>${x.replace(/[{}]/g,'')}</sup>`),t=theory[id];if(!t)return '';return `<h2>THEORY &amp; EQUATIONS</h2><h3>${esc(name)}</h3><p>${sub(t.text)}</p>${t.eq.map(([q,d])=>`<div class="eq" tabindex="0">${mathml(q)}<p>${sub(d)}</p></div>`).join('')}<h2>REFERENCES</h2><ol>${t.ref.filter(k=>refs[k]).map(k=>{const r=cite(refs[k]);return `<li>${esc(r.authors.replace(/\.$/,''))}. ${rich(esc(r.title))}. <em>${esc(r.where)}</em>.${r.doi?` <a href="https://doi.org/${encodeURI(r.doi)}" target="_blank" rel="noopener">doi:${esc(r.doi)}</a>`:''}</li>`;}).join('')}</ol>`;}
root.QSeq={fig,aboutHTML,showAbout,theoryHTML,theory,refs,notes,mathml,cite,Q,TAU,rad,families,registry,family,defaults,plot,map,lc,heig,U,ap,ct,ex,mmul,mvec,rexp,solve,sys,lines,fid,spec,lor,peaks,peaks2D,fft,ft,pow2,modulation,twoD,bloch,gauss,gaussT,beats,powder,rng,norm,fmt,rich,fmtMetric,sv,G,cx,run,gateF,lin,fine};
})(typeof window==='undefined'?globalThis:window);

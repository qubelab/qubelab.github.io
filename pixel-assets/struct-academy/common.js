/* Shared helpers for the Structural Biology Academy: scattering factors, unit cells, model structures,
   Fourier transforms on grids, superposition and the usual geometry. */
(()=>{'use strict';if(typeof require!=='undefined'){if(!QSeq.ph)require('../photo-academy/common.js');if(!QSeq.sg)require('../signal-academy/common.js');if(!QSeq.st)require('../stat-academy/common.js');}
const {lin,rng,fft}=QSeq,PI=Math.PI;
/* Cromer–Mann coefficients for X-rays: f0(s) = Σ a_i exp(−b_i s²) + c, s = sinθ/λ in 1/Å */
const CM={H:[[.489918,.262003,.196767,.049879],[20.6593,7.74039,49.5519,2.20159],.001305,1],
 C:[[2.31,1.02,1.5886,.865],[20.8439,10.2075,.5687,51.6512],.2156,6],
 N:[[12.2126,3.1322,2.0125,1.1663],[.0057,9.8933,28.9975,.5826],-11.529,7],
 O:[[3.0485,2.2868,1.5463,.867],[13.2771,5.7011,.3239,32.9089],.2508,8],
 P:[[6.4345,4.1791,1.78,1.4908],[1.9067,27.157,.526,68.1645],1.1149,15],
 S:[[6.9053,5.2034,1.4379,1.5863],[1.4679,22.2151,.2536,56.172],.8669,16],
 SE:[[17.0006,5.8196,3.9731,4.3543],[2.4098,.2726,15.2372,43.8163],2.8409,34],
 FE:[[11.7695,7.3573,3.5222,2.3045],[4.7611,.3072,15.3535,76.8805],1.0369,26],
 ZN:[[14.0743,7.0318,5.1652,2.41],[3.2655,.2333,10.3163,58.7097],1.3041,30],
 HG:[[20.6809,19.0417,21.6575,5.9676],[.545,8.4484,1.5729,38.3246],12.6089,80]},
f0=(el,s)=>{const c=CM[el.toUpperCase()]||CM.C;let v=c[2];for(let i=0;i<4;i++)v+=c[0][i]*Math.exp(-c[1][i]*s*s);return v;},
Z=el=>(CM[el.toUpperCase()]||CM.C)[3],
/* electron scattering by the Mott–Bethe relation, in Å */
fe=(el,s)=>s>1e-6?.023934*(Z(el)-f0(el,s))/(s*s):.023934*(Z(el)*2),
/* --- unit cells ---------------------------------------------------------------------------- */
cell=(a,b,c,al=90,be=90,ga=90)=>{const r=Math.PI/180,ca=Math.cos(al*r),cb=Math.cos(be*r),cg=Math.cos(ga*r),
 V=a*b*c*Math.sqrt(1-ca*ca-cb*cb-cg*cg+2*ca*cb*cg),
 /* reciprocal metric */sa=Math.sin(al*r),sb=Math.sin(be*r),sg=Math.sin(ga*r),
 as=b*c*sa/V,bs=a*c*sb/V,cs=a*b*sg/V,
 cas=(cb*cg-ca)/(sb*sg),cbs=(ca*cg-cb)/(sa*sg),cgs=(ca*cb-cg)/(sa*sb);
 return {V,a,b,c,al,be,ga,
  dstar2:(h,k,l)=>h*h*as*as+k*k*bs*bs+l*l*cs*cs+2*h*k*as*bs*cgs+2*h*l*as*cs*cbs+2*k*l*bs*cs*cas,
  d:(h,k,l)=>1/Math.sqrt(Math.max(1e-12,h*h*as*as+k*k*bs*bs+l*l*cs*cs+2*h*k*as*bs*cgs+2*h*l*as*cs*cbs+2*k*l*bs*cs*cas))};},
/* --- model structures ---------------------------------------------------------------------- */
/* ideal backbone: helix (φ −57, ψ −47) or strand, returns Cα positions in Å */
chain=(n,kind='helix',seed=1)=>{const r=rng(seed),o=[];
 if(kind==='helix'){for(let i=0;i<n;i++){const t=i*100*PI/180;o.push([2.3*Math.cos(t),2.3*Math.sin(t),1.5*i]);}}
 else if(kind==='strand'){for(let i=0;i<n;i++)o.push([(i%2?1:-1)*.95,0,3.3*i]);}
 else {let p=[0,0,0],d=[1,0,0];for(let i=0;i<n;i++){o.push(p.slice());const e=[d[0]+.7*r.normal(),d[1]+.7*r.normal(),d[2]+.7*r.normal()],m=Math.hypot(...e);d=e.map(v=>v/m);p=p.map((v,k)=>v+3.8*d[k]);}}
 return o;},
/* a compact globular set of atoms inside a sphere, composition like a protein */
blob=(nat,R,seed=2)=>{const r=rng(seed),els=[],xyz=[];const mix=[['C',.52],['N',.15],['O',.22],['S',.01],['C',.1]];
 for(let i=0;i<nat;i++){let u=r(),el='C';for(const [e,w] of mix){if(u<w){el=e;break;}u-=w;}
  let x,y,z,d;do{x=(2*r()-1)*R;y=(2*r()-1)*R;z=(2*r()-1)*R;d=Math.hypot(x,y,z);}while(d>R);
  els.push(el);xyz.push([x,y,z]);}
 return {els,xyz};},
/* structure factor of atoms given in fractional coordinates */
sf=(h,k,l,frac,els,B,cl)=>{const s=Math.sqrt(cl.dstar2(h,k,l))/2;const damp=Math.exp(-B*s*s),fs={};let re=0,im=0;/* each element's factor once per reflection */
 for(let i=0;i<frac.length;i++){const f=fs[els[i]]??(fs[els[i]]=f0(els[i],s)*damp),p=2*PI*(h*frac[i][0]+k*frac[i][1]+l*frac[i][2]);re+=f*Math.cos(p);im+=f*Math.sin(p);}
 return [re,im];},
/* --- Fourier transforms -------------------------------------------------------------------- */
fft2=(re,im,N,inv)=>{const row=new Float64Array(N),rowi=new Float64Array(N);
 const run=(get,set)=>{for(let a=0;a<N;a++){for(let b=0;b<N;b++){const [x,y]=get(a,b);row[b]=x;rowi[b]=inv?-y:y;}fft(row,rowi);for(let b=0;b<N;b++)set(a,b,row[b],inv?-rowi[b]:rowi[b]);}};
 run((a,b)=>[re[a*N+b],im[a*N+b]],(a,b,x,y)=>{re[a*N+b]=x;im[a*N+b]=y;});
 run((a,b)=>[re[b*N+a],im[b*N+a]],(a,b,x,y)=>{re[b*N+a]=x;im[b*N+a]=y;});
 if(inv)for(let i=0;i<N*N;i++){re[i]/=N*N;im[i]/=N*N;}
 return [re,im];},
shift2=(z,N)=>{const o=new Float64Array(N*N),h=N>>1;for(let a=0;a<N;a++)for(let b=0;b<N;b++)o[a*N+b]=z[((a+h)%N)*N+((b+h)%N)];return o;},
/* --- geometry ------------------------------------------------------------------------------ */
cen=P=>{const m=[0,0,0];for(const p of P)for(let i=0;i<3;i++)m[i]+=p[i]/P.length;return P.map(p=>p.map((v,i)=>v-m[i]));},
/* Kabsch superposition: returns the lowest root mean square deviation in Å */
kabsch=(P,Q)=>{const A=cen(P),B=cen(Q),C=[[0,0,0],[0,0,0],[0,0,0]];
 for(let n=0;n<A.length;n++)for(let i=0;i<3;i++)for(let j=0;j<3;j++)C[i][j]+=A[n][i]*B[n][j];
 const M=[[0,0,0],[0,0,0],[0,0,0]];for(let i=0;i<3;i++)for(let j=0;j<3;j++)for(let k=0;k<3;k++)M[i][j]+=C[k][i]*C[k][j];
 const ev=QSeq.ph.eigs(M).map(x=>Math.sqrt(Math.max(0,x.e))).sort((a,b)=>b-a),
 detC=C[0][0]*(C[1][1]*C[2][2]-C[1][2]*C[2][1])-C[0][1]*(C[1][0]*C[2][2]-C[1][2]*C[2][0])+C[0][2]*(C[1][0]*C[2][1]-C[1][1]*C[2][0]),
 tr=ev[0]+ev[1]+(detC<0?-ev[2]:ev[2]);
 let s=0;for(let n=0;n<A.length;n++)for(let i=0;i<3;i++)s+=A[n][i]**2+B[n][i]**2;
 return Math.sqrt(Math.max(0,(s-2*tr)/A.length));},
dih=(a,b,c,d)=>{const sub=(u,v)=>u.map((x,i)=>x-v[i]),cr=(u,v)=>[u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]],
 dot=(u,v)=>u[0]*v[0]+u[1]*v[1]+u[2]*v[2],b1=sub(b,a),b2=sub(c,b),b3=sub(d,c),n1=cr(b1,b2),n2=cr(b2,b3),m=cr(n1,b2.map(v=>v/Math.hypot(...b2)));
 return Math.atan2(dot(m,n2),dot(n1,n2))*180/PI;},
/* --- common curves ------------------------------------------------------------------------- */
/* contrast transfer function of an electron microscope */
ctf=(q,dz,Cs,lam,w,B)=>{const chi=PI*lam*q*q*(dz-.5*Cs*lam*lam*q*q);return -(Math.sqrt(1-w*w)*Math.sin(chi)+w*Math.cos(chi))*Math.exp(-B*q*q/4);},
/* electron wavelength in Å from the accelerating voltage in kV */
elam=kV=>12.2639/Math.sqrt(kV*1e3*(1+9.78476e-7*kV*1e3)),
/* scattering of a sphere of radius R */
Fsph=(q,R)=>{const x=q*R;return x<1e-6?1:3*(Math.sin(x)-x*Math.cos(x))/(x*x*x);},
/* pair distance distribution of a uniform sphere */
prSphere=(r,R)=>{if(r>2*R)return 0;const x=r/(2*R);return r*r*(1-1.5*x+.5*x*x*x)/(R*R*R);},
/* sine transform between P(r) and I(q) */
iq=(qs,rs,p)=>qs.map(q=>{let s=0;for(let i=1;i<rs.length;i++){const r=rs[i],dr=rs[i]-rs[i-1];s+=4*PI*p[i]*(q*r<1e-9?1:Math.sin(q*r)/(q*r))*dr;}return s;}),
prFromI=(rs,qs,I)=>rs.map(r=>{let s=0;for(let i=1;i<qs.length;i++){const q=qs[i],dq=qs[i]-qs[i-1];s+=I[i]*q*q*(q*r<1e-9?1:Math.sin(q*r)/(q*r))*dq;}return s*r*r/(2*PI*PI);});
/* Bessel function of the first kind, order one (Abramowitz and Stegun 9.4) */
const besJ1=x=>{const a=Math.abs(x);let v;
 if(a<8){const y=x*x;v=x*(72362614232+y*(-7895059235+y*(242396853.1+y*(-2972611.439+y*(15704.48260+y*(-30.16036606))))))/(144725228442+y*(2300535178+y*(18583304.74+y*(99447.43394+y*(376.9991397+y)))));}
 else {const z=8/a,y=z*z,xx=a-2.356194491,
  p1=1+y*(.183105e-2+y*(-.3516396496e-4+y*(.2457520174e-5+y*(-.240337019e-6)))),
  p2=.04687499995+y*(-.2002690873e-3+y*(.8449199096e-5+y*(-.88228987e-6+y*.105787412e-6)));
  v=Math.sqrt(.636619772/a)*(Math.cos(xx)*p1-z*Math.sin(xx)*p2)*(x<0?-1:1);}
 return v;},
/* orientation-averaged form factor of a cylinder of radius R and length L */
Fcyl=(q,R,L,n=160)=>{let t=0;for(let i=0;i<n;i++){const a=(i+.5)*Math.PI/2/n,
 x=q*L*Math.cos(a)/2,y=q*R*Math.sin(a),
 f=(Math.abs(x)<1e-8?1:Math.sin(x)/x)*(y<1e-8?1:2*besJ1(y)/y);
 t+=f*f*Math.sin(a)*(Math.PI/2/n);}
 return t;};
QSeq.sb={CM,f0,fe,Z,cell,chain,blob,sf,fft2,shift2,kabsch,dih,cen,ctf,elam,Fsph,prSphere,iq,prFromI,besJ1,Fcyl};
if(typeof module!=='undefined')module.exports=QSeq.sb;})();

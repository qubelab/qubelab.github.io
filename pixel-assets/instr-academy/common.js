/* Laboratory Instruments Academy — shared helpers (QSeq.ins): error function, filtering a waveform through a
   frequency response, reading rise time, overshoot and settling off a trace, quantizing to an ADC, and cable
   bounces. Uses the tools of the mathematics, signal processing and electromagnetism academies. */
(()=>{'use strict';if(typeof require!=='undefined'){if(!QSeq.ma)require('../math-academy/common.js');if(!QSeq.sg)require('../signal-academy/common.js');if(!QSeq.em)require('../em-academy/common.js');}
const {fft,lin}=QSeq,{ifft}=QSeq.sg,{unit}=QSeq.em,PI=Math.PI,TAU=2*PI;
// error function, Abramowitz and Stegun 7.1.26 (|error| < 1.5e-7)
const erf=x=>{const s=Math.sign(x),a=Math.abs(x),t=1/(1+.3275911*a),y=1-((((1.061405429*t-1.453152027)*t+1.421413741)*t-.284496736)*t+.254829592)*t*Math.exp(-a*a);return s*y;};
// step with a Gaussian edge of 10–90 rise time tr, centred at t0
const edge=(t,t0,tr)=>.5*(1+erf((t-t0)/(Math.max(tr,1e-12)/2.5631*Math.SQRT2)));
// sine integral, for the step response of a sharp cut-off; series below 4, asymptotic above
const Si=x=>{const a=Math.abs(x);if(a<4){let s=0,term=a;for(let k=0;k<30;k++){s+=term/(2*k+1);term*=-a*a/((2*k+2)*(2*k+3));}return Math.sign(x)*s;}
 const f=(1-2/(a*a)+24/a**4)/a,g=(1-6/(a*a)+120/a**4)/(a*a);return Math.sign(x)*(PI/2-f*Math.cos(a)-g*Math.sin(a));};
// filter a real waveform through H(f) (f in the same units as 1/dt): H returns an amplitude, or [real, imaginary]
// for a causal response, whose negative frequencies are taken as the complex conjugate. Returns a new array
function filt(y,dt,H){const n=y.length,re=Float64Array.from(y),im=new Float64Array(n);fft(re,im);
 for(let i=0;i<n;i++){const f=(i<n/2?i:i-n)/(n*dt),h=H(Math.abs(f));
  if(typeof h==='number'){re[i]*=h;im[i]*=h;}
  else{const hr=h[0],hi=f<0?-h[1]:h[1],a=re[i],b=im[i];re[i]=a*hr-b*hi;im[i]=a*hi+b*hr;}}
 return ifft(re,im)[0];}
// step response of a response H: a Gaussian edge of rise time tr, filtered; returns [t, y] with the step at t = 0
function stepf(n,dt,tr,H,at=.25){const s=Math.max(tr,1e-12)/2.5631,t0=Math.round(n*at)*dt,d=new Float64Array(n);
 for(let i=0;i<n;i++){const x=(i*dt-t0)/s;d[i]=Math.exp(-x*x/2);}
 let a=0;for(let i=0;i<n;i++)a+=d[i];for(let i=0;i<n;i++)d[i]/=a;
 const g=filt(d,dt,H),y=new Array(n);let c=0;for(let i=0;i<n;i++){c+=g[i];y[i]=c;}
 return [Array.from({length:n},(_,i)=>i*dt-t0),y];}
// 10–90 rise time of a trace that goes from 0 to its final value; returns time in the units of t
function rise(t,y,lo=.1,hi=.9){const f=y[y.length-1],cross=l=>{for(let i=1;i<y.length;i++)if(y[i]>=l*f&&y[i-1]<l*f)return t[i-1]+(t[i]-t[i-1])*(l*f-y[i-1])/(y[i]-y[i-1]);return NaN;};const a=cross(lo),b=cross(hi);return Number.isFinite(a)&&Number.isFinite(b)?b-a:NaN;}
const over=(y,f)=>100*(Math.max(...y)-f)/Math.max(Math.abs(f),1e-18);
// time after the edge at which the trace stays inside tol (share of the final value)
function settle(t,y,f,tol){for(let i=y.length-1;i>0;i--)if(Math.abs(y[i]-f)>tol*Math.abs(f))return t[i];return t[0];}
// quantize to an ADC of n bits over ±half the full scale; clips
const adc=(v,full,bits)=>{const q=full/2**bits,c=Math.max(-full/2,Math.min(full/2-q,v));return Math.round(c/q)*q;};
const lsb=(full,bits)=>full/2**bits;
// reflections on a cable: list of [time, amplitude] of the steps seen at the sending end
function bounces(gs,gl,T,n){const o=[];let a=1;for(let k=0;k<n;k++){o.push([2*k*T,a*gl]);a*=gl*gs;}return o;}
QSeq.ins={erf,edge,Si,filt,stepf,rise,over,settle,adc,lsb,bounces,unit};if(typeof module!=='undefined')module.exports=QSeq.ins;})();

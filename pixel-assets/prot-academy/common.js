/* Protein Biophysics Academy — shared data and helpers (QSeq.pr).
   Residue properties: masses and volumes from Zamyatnin, hydrophobicity from Kyte and Doolittle and from
   Wimley and White, helix propensities from Pace and Scholtz, maximum accessible areas from Tien et al. */
(()=>{'use strict';if(typeof require!=='undefined'){if(!QSeq.ph)require('../photo-academy/common.js');if(!QSeq.sg)require('../signal-academy/common.js');if(!QSeq.st)require('../stat-academy/common.js');}
const AA={
 A:{n:'Ala',m:71.08,v:88.6,kd:1.8,ww:0.17,pk:0,q:0,hp:0.00,sa:129,cl:'hydrophobic'},
 R:{n:'Arg',m:156.19,v:173.4,kd:-4.5,ww:0.81,pk:12.5,q:1,hp:0.21,sa:274,cl:'basic'},
 N:{n:'Asn',m:114.10,v:114.1,kd:-3.5,ww:0.42,pk:0,q:0,hp:0.65,sa:195,cl:'polar'},
 D:{n:'Asp',m:115.09,v:111.1,kd:-3.5,ww:1.23,pk:3.9,q:-1,hp:0.69,sa:193,cl:'acidic'},
 C:{n:'Cys',m:103.14,v:108.5,kd:2.5,ww:-0.24,pk:8.3,q:0,hp:0.68,sa:167,cl:'special'},
 Q:{n:'Gln',m:128.13,v:143.8,kd:-3.5,ww:0.58,pk:0,q:0,hp:0.39,sa:225,cl:'polar'},
 E:{n:'Glu',m:129.12,v:138.4,kd:-3.5,ww:2.02,pk:4.2,q:-1,hp:0.40,sa:223,cl:'acidic'},
 G:{n:'Gly',m:57.05,v:60.1,kd:-0.4,ww:0.01,pk:0,q:0,hp:1.00,sa:104,cl:'special'},
 H:{n:'His',m:137.14,v:153.2,kd:-3.2,ww:0.96,pk:6.0,q:1,hp:0.61,sa:224,cl:'basic'},
 I:{n:'Ile',m:113.16,v:166.7,kd:4.5,ww:-0.31,pk:0,q:0,hp:0.41,sa:197,cl:'hydrophobic'},
 L:{n:'Leu',m:113.16,v:166.7,kd:3.8,ww:-0.56,pk:0,q:0,hp:0.21,sa:201,cl:'hydrophobic'},
 K:{n:'Lys',m:128.17,v:168.6,kd:-3.9,ww:0.99,pk:10.5,q:1,hp:0.26,sa:236,cl:'basic'},
 M:{n:'Met',m:131.19,v:162.9,kd:1.9,ww:-0.23,pk:0,q:0,hp:0.24,sa:224,cl:'hydrophobic'},
 F:{n:'Phe',m:147.18,v:189.9,kd:2.8,ww:-1.13,pk:0,q:0,hp:0.54,sa:240,cl:'aromatic'},
 P:{n:'Pro',m:97.12,v:112.7,kd:-1.6,ww:0.45,pk:0,q:0,hp:3.16,sa:159,cl:'special'},
 S:{n:'Ser',m:87.08,v:89.0,kd:-0.8,ww:0.13,pk:0,q:0,hp:0.50,sa:155,cl:'polar'},
 T:{n:'Thr',m:101.10,v:116.1,kd:-0.7,ww:0.14,pk:0,q:0,hp:0.66,sa:172,cl:'polar'},
 W:{n:'Trp',m:186.21,v:227.8,kd:-0.9,ww:-1.85,pk:0,q:0,hp:0.49,sa:285,cl:'aromatic'},
 Y:{n:'Tyr',m:163.18,v:193.6,kd:-1.3,ww:-0.94,pk:10.1,q:0,hp:0.53,sa:263,cl:'aromatic'},
 V:{n:'Val',m:99.13,v:140.0,kd:4.2,ww:0.07,pk:0,q:0,hp:0.61,sa:174,cl:'hydrophobic'}};
const ORD='ARNDCQEGHILKMFPSTWYV',
B62=[[4,-1,-2,-2,0,-1,-1,0,-2,-1,-1,-1,-1,-2,-1,1,0,-3,-2,0],
 [-1,5,0,-2,-3,1,0,-2,0,-3,-2,2,-1,-3,-2,-1,-1,-3,-2,-3],
 [-2,0,6,1,-3,0,0,0,1,-3,-3,0,-2,-3,-2,1,0,-4,-2,-3],
 [-2,-2,1,6,-3,0,2,-1,-1,-3,-4,-1,-3,-3,-1,0,-1,-4,-3,-3],
 [0,-3,-3,-3,9,-3,-4,-3,-3,-1,-1,-3,-1,-2,-3,-1,-1,-2,-2,-1],
 [-1,1,0,0,-3,5,2,-2,0,-3,-2,1,0,-3,-1,0,-1,-2,-1,-2],
 [-1,0,0,2,-4,2,5,-2,0,-3,-3,1,-2,-3,-1,0,-1,-3,-2,-2],
 [0,-2,0,-1,-3,-2,-2,6,-2,-4,-4,-2,-3,-3,-2,0,-2,-2,-3,-3],
 [-2,0,1,-1,-3,0,0,-2,8,-3,-3,-1,-2,-1,-2,-1,-2,-2,2,-3],
 [-1,-3,-3,-3,-1,-3,-3,-4,-3,4,2,-3,1,0,-3,-2,-1,-3,-1,3],
 [-1,-2,-3,-4,-1,-2,-3,-4,-3,2,4,-2,2,0,-3,-2,-1,-2,-1,1],
 [-1,2,0,-1,-3,1,1,-2,-1,-3,-2,5,-1,-3,-1,0,-1,-3,-2,-2],
 [-1,-1,-2,-3,-1,0,-2,-3,-2,1,2,-1,5,0,-2,-1,-1,-1,-1,1],
 [-2,-3,-3,-3,-2,-3,-3,-3,-1,0,0,-3,0,6,-4,-2,-2,1,3,-1],
 [-1,-2,-2,-1,-3,-1,-1,-2,-2,-3,-3,-1,-2,-4,7,-1,-1,-4,-3,-2],
 [1,-1,1,0,-1,0,0,0,-1,-2,-2,0,-1,-2,-1,4,1,-3,-2,-2],
 [0,-1,0,-1,-1,-1,-1,-2,-2,-1,-1,-1,-1,-2,-1,1,5,-2,-2,0],
 [-3,-3,-4,-4,-2,-2,-3,-2,-2,-3,-2,-3,-1,1,-4,-3,-2,11,2,-3],
 [-2,-2,-2,-3,-2,-1,-2,-3,2,-1,-1,-2,-1,3,-3,-2,-2,2,7,-1],
 [0,-3,-3,-3,-1,-2,-2,-3,-3,3,1,-2,1,-1,-2,-2,0,-3,-1,4]];
const blosum=(a,b)=>{const i=ORD.indexOf(a),j=ORD.indexOf(b);return i<0||j<0?0:B62[i][j];};
/* a few real sequences to work on */
const SEQ={
 Ubiquitin:'MQIFVKTLTGKTITLEVEPSDTIENVKAKIQDKEGIPPDQQRLIFAGKQLEDGRTLSDYNIQKESTLHLVLRLRGG',
 Lysozyme:'KVFGRCELAAAMKRHGLDNYRGYSLGNWVCAAKFESNFNTQATNRNTDGSTDYGILQINSRWWCNDGRTPGSRNLCNIPCSALLSSDITASVNCAKKIVSDGNGMNAWVAWRNRCKGTDVQAWIRGCRL',
 Barnase:'AQVINTFDGVADYLQTYHKLPDNYITKSEAQALGWVASKGNLADVAPGKSIGGDIFSNREGKLPGKSGRTWREADINYTSGFRNSDRILYSSDWLIYKTTDHYQTFTKIR',
 'α-synuclein':'MDVFMKGLSKAKEGVVAAAEKTKQGVAEAAGKTKEGVLYVGSKTKEGVVHGVATVAEKTKEQVTNVGGAVVTGVTAVAQKTVEGAGSIAAATGFVKKDQLGKNEEGAPQEGILEDMPVDPDNEAYEMPSEEGYQDYEPEA'};
const NTERM=9.0,CTERM=3.65;
/* net charge of a sequence at a given pH, with the two termini */
const charge=(s,pH)=>{let q=1/(1+Math.pow(10,pH-NTERM))-1/(1+Math.pow(10,CTERM-pH));
 for(const c of s){const a=AA[c];if(!a||!a.pk)continue;
  q+=a.q>0?1/(1+Math.pow(10,pH-a.pk)):-1/(1+Math.pow(10,a.pk-pH));}
 return q;};
const pI=s=>{let lo=0,hi=14;for(let k=0;k<60;k++){const m=(lo+hi)/2;if(charge(s,m)>0)lo=m;else hi=m;}return (lo+hi)/2;};
const mass=s=>[...s].reduce((a,c)=>a+(AA[c]?AA[c].m:0),0)+18.015;
const hydro=(s,w,key='kd')=>{const n=s.length,out=[],h=Math.floor(w/2);
 for(let i=0;i<n;i++){let t=0,c=0;for(let j=Math.max(0,i-h);j<=Math.min(n-1,i+h);j++){if(AA[s[j]]){t+=AA[s[j]][key];c++;}}out.push(c?t/c:0);}
 return out;};
const compose=s=>{const c={};for(const k in AA)c[k]=0;for(const x of s)if(c[x]!==undefined)c[x]++;return c;};
/* Henderson and Hasselbalch: fraction of the group that carries its proton */
const protonated=(pKa,pH)=>1/(1+Math.pow(10,pH-pKa));
/* Born desolvation of a charge moved into a low-dielectric interior, kcal/mol */
const born=(z,r,eIn,eOut)=>332*z*z/(2*r)*(1/eIn-1/eOut);
/* screened Coulomb energy between two charges, kcal/mol, with ionic strength in mol/L */
const debye=(I,T=298.15,e=78.5)=>3.04/Math.sqrt(Math.max(I,1e-9));          /* Å at 25 °C in water */
const coulomb=(z1,z2,r,e=40,I=0.1)=>332*z1*z2/(e*r)*Math.exp(-r/debye(I));
/* two-state folding */
const fracFolded=(dG,T=298.15)=>1/(1+Math.exp(-dG*1e3/(1.987*T)));
const gibbsHelmholtz=(dH,Tm,dCp,T)=>dH*(1-T/Tm)-dCp*((Tm-T)+T*Math.log(T/Tm));
const kcal=1.987e-3;                                                        /* R in kcal/(mol·K) */
QSeq.pr={AA,ORD,B62,blosum,SEQ,NTERM,CTERM,charge,pI,mass,hydro,compose,protonated,born,debye,coulomb,fracFolded,gibbsHelmholtz,kcal};
})();

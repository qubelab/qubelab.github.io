/* Molecular Biology Academy — shared helpers: genetic code, amino acids, protein sequences, integrators and random sequences. */
(()=>{'use strict';if(typeof require!=='undefined'&&!QSeq.st)require('../stat-academy/common.js');
// standard genetic code, codons in the order T C A G
const AA='FFLLSSSSYY**CC*WLLLLPPPPHHQQRRRRIIIMTTTTNNKKSSRRVVVVAAAADDEEGGGG',B='TCAG',CODE={};for(let i=0;i<64;i++)CODE[B[i>>4]+B[i>>2&3]+B[i&3]]=AA[i];
const translate=s=>{let p='';for(let i=0;i+3<=s.length;i+=3)p+=CODE[s.slice(i,i+3)];return p;},COMP={A:'T',T:'A',G:'C',C:'G'},rc=s=>[...s].reverse().map(c=>COMP[c]).join('');
// residue: name, average and monoisotopic mass (u), Kyte–Doolittle hydropathy, Eisenberg consensus hydrophobicity, Woese polar requirement
const RES={A:['Ala',71.0788,71.03711,1.8,.62,7],R:['Arg',156.1875,156.10111,-4.5,-2.53,9.1],N:['Asn',114.1038,114.04293,-3.5,-.78,10],D:['Asp',115.0886,115.02694,-3.5,-.9,13],C:['Cys',103.1388,103.00919,2.5,.29,4.8],Q:['Gln',128.1307,128.05858,-3.5,-.85,8.6],E:['Glu',129.1155,129.04259,-3.5,-.74,12.5],G:['Gly',57.0519,57.02146,-.4,.48,7.9],H:['His',137.1411,137.05891,-3.2,-.4,8.4],I:['Ile',113.1594,113.08406,4.5,1.38,4.9],L:['Leu',113.1594,113.08406,3.8,1.06,4.9],K:['Lys',128.1741,128.09496,-3.9,-1.5,10.1],M:['Met',131.1926,131.04049,1.9,.64,5.3],F:['Phe',147.1766,147.06841,2.8,1.19,5],P:['Pro',97.1167,97.05276,-1.6,.12,6.6],S:['Ser',87.0782,87.03203,-.8,-.18,7.5],T:['Thr',101.1051,101.04768,-.7,-.05,6.6],W:['Trp',186.2132,186.07931,-.9,.81,5.2],Y:['Tyr',163.176,163.06333,-1.3,.26,5.4],V:['Val',99.1326,99.06841,4.2,1.08,5.6]};
const mass=(s,mono)=>[...s].reduce((m,a)=>m+RES[a][mono?2:1],mono?18.01056:18.01528);
const PROT={'Ubiquitin (human)':'MQIFVKTLTGKTITLEVEPSDTIENVKAKIQDKEGIPPDQQRLIFAGKQLEDGRTLSDYNIQKESTLHLVLRLRGG',
 'Lysozyme (hen egg white)':'KVFGRCELAAAMKRHGLDNYRGYSLGNWVCAAKFESNFNTQATNRNTDGSTDYGILQINSRWWCNDGRTPGSRNLCNIPCSALLSSDITASVNCAKKIVSDGNGMNAWVAWRNRCKGTDVQAWIRGCRL',
 'Haemoglobin α (human)':'VLSPADKTNVKAAWGKVGAHAGEYGAEALERMFLSFPTTKTYFPHFDLSHGSAQVKGHGKKVADALTNAVAHVDDMPNALSALSDLHAHKLRVDPVNFKLLSHCLLVTLAAHLPAEFTPAVHASLDKFLASVSTVLTSKYR',
 'Haemoglobin β (human)':'VHLTPEEKSAVTALWGKVNVDEVGGEALGRLLVVYPWTQRFFESFGDLSTPDAVMGNPKVKAHGKKVLGAFSDGLAHLDNLKGTFATLSELHCDKLHVDPENFRLLGNVLVCVLAHHFGKEFTPPVQAAYQKVVAGVANALAHKYH',
 'α-Synuclein (human)':'MDVFMKGLSKAKEGVVAAAEKTKQGVAEAAGKTKEGVLYVGSKTKEGVVHGVATVAEKTKEQVTNVGGAVVTGVTAVAQKTVEGAGSIAAATGFVKKDQLGKNEEGAPQEGILEDMPVDPDNEAYEMPSEEGYQDYEPEA',
 'Bacteriorhodopsin':'QAQITGRPEWIWLALGTALMGLGTLYFLVKGMGVSDPDAKKFYAITTLVPAIAFTMYLSMLLGYGLTMVPFGGEQNPIYWARYADWLFTTPLLLLDLALLVDADQGTILALVGADGIMIGTGLVGALTKVYSYRFVWWAISTAAMLYILYVLFFGFTSKAESMRPEVASTFKVLRNVTVVLWSAYPVVWLIGSEGAGIVPLNIETLLFMVLDVSAKVGFGLILLRSRAIFGEAEAPEPSAGDGAAATSD'};
// first 30 codons of the human β-globin gene (HBB)
const HBB='ATGGTGCATCTGACTCCTGAGGAGAAGTCTGCCGTTACTGCCCTGTGGGGCAAGGTGAACGTGGATGAAGTTGGTGGTGAGGCCCTGGGC';
const dna=(r,n,gc=.5)=>{let s='';for(let i=0;i<n;i++){const g=r()<gc,h=r()<.5;s+=g?(h?'G':'C'):(h?'A':'T');}return s;};
const hill=(x,K,n)=>{const q=(Math.max(x,0)/K)**n;return q===Infinity?1:q/(1+q);};
// classical Runge–Kutta with n steps between the output times
const ode=(f,y0,ts,n=10)=>{let y=y0.slice(),t=ts[0];const out=[y];for(let i=1;i<ts.length;i++){const h=(ts[i]-ts[i-1])/n;for(let k=0;k<n;k++){const a=f(y,t),b=f(y.map((v,j)=>v+h*a[j]/2),t+h/2),c=f(y.map((v,j)=>v+h*b[j]/2),t+h/2),d=f(y.map((v,j)=>v+h*c[j]),t+h);y=y.map((v,j)=>v+h*(a[j]+2*b[j]+2*c[j]+d[j])/6);t+=h;}t=ts[i];out.push(y);}return out;};
// period and swing of a time trace from upward crossings of its middle, second half only; 0 if it does not oscillate
const period=(ts,y)=>{const a=y.length>>1,u=y.slice(a),t=ts.slice(a),lo=Math.min(...u),hi=Math.max(...u),q=u.length>>2,lo2=Math.min(...u.slice(-q)),hi2=Math.max(...u.slice(-q)),m=(lo+hi)/2,c=[];if(hi-lo<1e-3*Math.max(Math.abs(hi),1e-12)||hi2-lo2<.6*(hi-lo))return {T:0,lo,hi};for(let i=1;i<u.length;i++)if(u[i-1]<m&&u[i]>=m)c.push(t[i-1]+(m-u[i-1])/(u[i]-u[i-1])*(t[i]-t[i-1]));return {T:c.length>1?(c.at(-1)-c[0])/(c.length-1):0,lo,hi};};
const binom=(r,n,p)=>{if(p<=0||n<=0)return 0;if(p>=1)return n;if(n*p<30&&n>50){let k=0,s=0;for(;;){s+=Math.floor(Math.log(1-r())/Math.log1p(-p))+1;if(s>n)return k;k++;}}if(n<=50){let k=0;for(let i=0;i<n;i++)k+=r()<p;return k;}if(n*(1-p)<30)return n-binom(r,n,1-p);return Math.max(0,Math.min(n,Math.round(n*p+Math.sqrt(n*p*(1-p))*r.normal())));};
QSeq.mb={CODE,translate,rc,RES,mass,PROT,HBB,dna,hill,ode,period,binom,B};
if(typeof module!=='undefined')module.exports=QSeq.mb;})();

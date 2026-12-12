// Embodiment XVIII: exact rare-joint probability frontier; Node >=18, no dependencies.
function certificate(){
'use strict';
const check=(x,m)=>{if(!x)throw Error(m)};
const abs=x=>x<0n?-x:x, sign=x=>x<0n?-1n:x>0n?1n:0n;
const tuples=(a,k)=>k===0?[[]]:a.flatMap(x=>tuples(a,k-1).map(y=>[x,...y]));
const C=[[1,-1,-1,1],[1,-1,1,-1],[1,1,-1,-1],[1,1,1,1]],W=[48,48,48,27];
const means=b=>C.map(c=>c.reduce((s,z,j)=>s+BigInt(z)*b[j],0n));
const moments=(r)=>W.map((w,j)=>BigInt(w*r.reduce((s,z,i)=>s+z*C[i][j],0)));
const poly=(b,B)=>{const [a,c,e,d]=b, A=a*a,F=c*c,H=e*e;return 3n*A*F*H-2n*B**2n*(A*F+A*H+F*H)+5n*B**4n*(A+F+H)-4n*B**2n*a*c*e*d;};
const verts=tuples([-1,1],4).map(r=>{const b=moments(r);return {b,m:means(b)}});
const prob=(b,n,h,B)=>BigInt(n===2&&h===1?2:1)*(B+b)**BigInt(h)*(B-b)**BigInt(n-h);
const schedules=[];
for(let i=0;i<3;i++){const n=[2,2,2,0];n[i]=1;
 const hs=n.reduce((s,k)=>s.flatMap(h=>Array.from({length:k+1},(_,z)=>[...h,z])),[[]]);
 const g=hs.map(h=>C.map((_,y)=>sign(verts.reduce((s,v)=>s+v.m[y]*h.reduce((p,z,j)=>p*prob(v.b[j],n[j],z,256n),1n),0n))));
 schedules.push({n,hs,g});
}
let identities=0;
// Both polynomials have individual degree <=6; seven distinct values per variable suffice.
for(const r of tuples([-3,-2,-1,0,1,2,3],4)){
 const b=r.map(BigInt),m=means(b),B=4n;
 let direct=0n;
 for(const {n,hs,g} of schedules)hs.forEach((h,i)=>{direct+=h.reduce((p,z,j)=>p*prob(b[j],n[j],z,B),1n)*g[i].reduce((p,z,j)=>p+z*m[j],0n);});
 check(direct===48n*poly(b,B),'polynomial identity');identities++;
}
const scale=128,B=256n*BigInt(scale),den=50n*16n*B**6n;
const E=2n*65536n*BigInt(scale*scale),M=64080n;
const bits=tuples([0,1],4), pv=[[-1,1,1,-1],[1,-1,-1,1]];
const gcd=(a,b)=>b===0n?abs(a):gcd(b,a%b),frac=(a,b)=>{const g=gcd(a,b);return `${a/g}/${b/g}`};
const risk=(r,k)=>{const b=moments(r),m=means(b);return 100n*B**5n*m.reduce((s,z)=>s+abs(z),0n)-(50n-k)*poly(b,B)-k*8n*B**4n*b[3]**2n;};
// In the parity boxes |b_single|<=3/32, |b4|<=27/64.
// All following rational comparisons use denominator 2^30.
const Q=2n**30n, A=3n*Q/32n, D=27n*Q/64n;
check(3n*A+D/8n<D,'fixed oracle sign');
const derivA=5n*A/8n+A**3n/(2n*Q**2n)+3n*A**5n/(8n*Q**4n)+A*A*D/(4n*Q**2n);
const derivD=A**3n/(4n*Q**2n);
// Four summands rounded down by <1 unit each; add 4 units and round up.
check(3n*3n*(derivA+4n)/16n+27n*(derivD+1n)/256n+2n < 27n*Q/512n,'A monotonic bound');
check(D*27n/256n < 27n*Q/512n,'B monotonic bound');
const results=[];
for(const k of [0n,1n]){
 const cap=risk(pv[0].map(x=>x*scale),k);
 check(cap*8192n*50n===den*(27n*64n*50n-k*729n),'parity risk formula');
 const cache=new Map();let accepted=0,monotone=0,split=0,deepest=0,max=-1n;
 function at(r){const key=r.join(',');if(!cache.has(key))cache.set(key,risk(r,k));return cache.get(key);}
 function cert(lo,step){
  deepest=Math.max(deepest,Math.log2(scale*2/step));
  if(pv.some(v=>v.every((z,i)=>z===1?lo[i]>=7*scale/8:lo[i]+step<=-7*scale/8))){monotone++;return;}
  const mx=bits.reduce((s,v)=>{const a=at(lo.map((x,i)=>x+v[i]*step));return a>s?a:s;},-1n);
  check(mx<=cap,'counterexample to parity maximum');
  const upper=mx*E+den*M*BigInt(step*step);
  if(upper<=cap*E){accepted++;if(upper>max)max=upper;return;}
  check(step>1,'refinement exhausted');split++;
  for(const v of bits)cert(lo.map((x,i)=>x+v[i]*step/2),step/2);
 }
 cert(Array(4).fill(-scale),2*scale);
 check(accepted+monotone===1+15*split,'complete subdivision');
 results.push({q:`${k}/50`,exactWorst:frac(cap,den),decimal:Number(cap)/Number(den),points:cache.size,accepted,monotone,split,deepest,nonlocalUpper:frac(max,den*E)});
}
// Vertex-only optimum of the fixed A/B mixture, and counterexample at an interior point.
const qn=2179n,qd=90627n;
const general=(r)=>{const b=moments(r),m=means(b);return 2n*qd*B**5n*m.reduce((s,z)=>s+abs(z),0n)-(qd-qn)*poly(b,B)-qn*8n*B**4n*b[3]**2n;};
const gd=qd*16n*B**6n;
const p=general([1,-1,-1,1].map(x=>x*scale)),maj=general([1,1,1,-1].map(x=>x*scale)),single=general([1,1,1,1].map(x=>x*scale));
check(p===maj&&p>single,'vertex optimum');
const interior=general([15*scale/16,scale,scale,-scale]);
check(interior>p,'nonvertex defeats vertex optimum');
return {identities,results,vertexMixture:{q:frac(qn,qd),vertexWorst:frac(p,gd),nonvertexRisk:frac(interior,gd),nonvertexGap:frac(interior-p,gd),gapDecimal:Number(interior-p)/Number(gd)}};
}
console.log(JSON.stringify(certificate(),null,2));

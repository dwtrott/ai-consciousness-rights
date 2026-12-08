// Synthetic stress benchmark; Node >=18. Floating-point inference, not interval certified.
function benchmark(){
"use strict";
const assert=(v,m)=>{if(!v)throw Error(m)};
const kl=(p,q)=>(p===0?0:p*Math.log(p/q))+(p===1?0:(1-p)*Math.log((1-p)/(1-q)));
function low(k,n,a){
 if(!k||!n)return 0;
 const p=k/n,c=Math.log(1/a)/n;let l=0,h=p;
 for(let i=0;i<45;i++){const m=(l+h)/2;if(kl(p,m)>c)l=m;else h=m;}
 return Math.max(0,l-1e-12);
}
const upper=(k,n,a)=>1-low(n-k,n,a);
function direct(arms,a,B){
 return Math.max(-1,arms.reduce((s,arm)=>s+low(arm.reduce((t,row)=>t+row[0],0),arm.flat().reduce((t,x)=>t+x,0),a/2),0)-B-1);
}
function factor(arms,a,B,G){
 const J=arms.reduce((s,v)=>s+v.length,0),tail=a/(3*J);
 const rows=[];
 for(const arm of arms){
  const n=arm.flat().reduce((s,v)=>s+v,0);
  for(const [y,v,u] of arm){
   const m=low(y+v,n,tail),q=Math.max(m,low(y+v+u,n,tail)),p=low(y,y+v,tail);
   if(m&&p)rows.push({m,q,p});
  }
 }
 const f=s=>s/(G-(G-1)*s);
 const deriv=(r,s)=>r.m+(r.q-r.m)*G/(G-(G-1)*s)**2;
 const H=(r,s)=>r.m*s+(r.q-r.m)*f(s);
 if(!rows.length)return -1;
 let lo=0,hi=Math.max(...rows.map(r=>deriv(r,r.p)/r.m)),best=0;
 for(let i=0;i<55;i++){
  const lam=(lo+hi)/2;let value=-lam*B,spent=0;
  for(const r of rows){
   let s=0;
   if(lam*r.m>=deriv(r,r.p))s=r.p;
   else if(lam*r.m>deriv(r,0))s=Math.max(0,Math.min(r.p,(G-Math.sqrt((r.q-r.m)*G/(r.m*(lam-1))))/(G-1)));
   const d=r.m*(r.p-s);spent+=d;value+=H(r,s)+lam*d;
  }
  best=Math.max(best,value);
  if(spent>B)lo=lam;else hi=lam;
 }
 return Math.max(-1,best-1-1e-10);
}
// q, completion, true positive given completion, true positive if missing, false positive rate, false negative rate.
const selective=[
 [[.07,0,0,.4,0,0],[.52,.34,.94,.84,.008,.012],[.41,.42,.87,.75,.01,.01]],
 [[.13,0,0,.35,0,0],[.37,.29,.96,.88,.008,.012],[.50,.48,.89,.77,.01,.01]]];
const high=selective.map(arm=>arm.map(([q,t,p,z,e,f])=>[q,t? .93:0,p,z,e,f]));
const selection=selective.map(arm=>arm.map(([q,t,p,z,e,f])=>[q,t,t?.99:0,t?.10:.25,e,f]));
const drift=high.map(arm=>arm.map(([q,t,p,z,e,f])=>[q,t,t?.45:0,.40,t?.82:0,0]));
const nullLaw=high.map(arm=>arm.map(([q,t,p,z,e,f])=>[q,t,.50,.50,e,f]));
const specs=[["high-valid",high,0,0],["selective-valid",selective,0,0],["null-valid",nullLaw,0,0],["selection-violation",selection,0,0],["calibration-violation",drift,.002,0],["calibration-allowance",drift,.002,.40]];
const N=4000,M=8000,R=300,G=4;
let state=0x9c12d831;
const rnd=()=>{state=(Math.imul(1664525,state)+1013904223)>>>0;return state/4294967296};
function law(arms){
 let truth=0,err=0,maxOdds=1;
 const atomArms=arms.map(arm=>{
  assert(Math.abs(arm.reduce((s,x)=>s+x[0],0)-1)<1e-12,"mass");
  return arm.flatMap(([q,t,p,z,e,f],j)=>{
   truth+=q*(t*p+(1-t)*z);err+=q*t*((1-p)*e+p*f)/2;
   if(t>0&&t<1&&p>0&&p<1&&z>0&&z<1){const v=p*(1-z)/(z*(1-p));maxOdds=Math.max(maxOdds,v,1/v);}
   const y=p*(1-f)+(1-p)*e;
   return [[j,0,q*t*y],[j,1,q*t*(1-y)],[j,2,q*(1-t)]];
  });
 });
 return {D:truth-1,err,maxOdds,atomArms};
}
function sample(atoms){
 const c=Array.from({length:3},()=>[0,0,0]);
 for(let i=0;i<N;i++){
  let x=rnd(),a=atoms[atoms.length-1];for(const b of atoms){x-=b[2];if(x<0){a=b;break;}}
  c[a[0]][a[1]]++;
 }
 return c;
}
const results=[];
for(const [name,arms,calOverride,delta] of specs){
 const {D,err,maxOdds,atomArms}=law(arms);
 const cal=calOverride||err,valid=maxOdds<=G+1e-10&&err<=cal+delta+1e-10;
 const tally=Object.fromEntries(["direct","factor","unadjustedMax","splitMax"].map(k=>[k,{positive:0,violation:0,mean:0}]));
 for(let rep=0;rep<R;rep++){
  const data=atomArms.map(sample);let e=0;
  for(let i=0;i<M;i++)e+=rnd()<cal;
  const B=2*Math.min(1,upper(e,M,.01)+delta);
  const d=direct(data,.04,B),f=factor(data,.04,B,G);
  const s=Math.max(direct(data,.02,B),factor(data,.02,B,G));
  assert(s<=Math.max(d,f)+1e-8,"split must not improve either component");
  for(const [k,v] of Object.entries({direct:d,factor:f,unadjustedMax:Math.max(d,f),splitMax:s})){
   const a=tally[k];a.positive+=v>0;a.violation+=v>D+1e-8;a.mean+=v/R;
  }
 }
 results.push({name,D,err,cal,delta,maxOdds,valid,tally});
}
return {N,M,R,G,results};
}
console.log(JSON.stringify(benchmark(),null,2));

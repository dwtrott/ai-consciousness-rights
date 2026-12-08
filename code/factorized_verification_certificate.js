// Synthetic fixed-sample benchmark. Node >=18; no dependencies. Floating-point, not interval-certified.
const result = (function program(){
"use strict";
const assert=(v,m)=>{if(!v)throw Error(m)};
const kl=(p,q)=>(p===0?0:p*Math.log(p/q))+(p===1?0:(1-p)*Math.log((1-p)/(1-q)));
function low(k,n,a){
 if(!n||!k)return 0;
 const p=k/n,c=Math.log(1/a)/n;
 let l=0,h=p;
 for(let i=0;i<60;i++){let m=(l+h)/2;if(m===0||kl(p,m)>c)l=m;else h=m;}
 return Math.max(0,l-1e-13);
}
const upper=(k,n,a)=>n?Math.min(1,1-low(n-k,n,a)):1;
const f=(p,G)=>G===null?0:p/(G-(G-1)*p);
// G=null denotes unrestricted selection, not the finite-G endpoint.
function row(q,m,p,G){
 q=Math.max(q,m);
 if(!m||!p)return {cap:0,H:()=>0,choose:()=>0,slope:0};
 const H=t=>m*t+(q-m)*f(t,G);
 const deriv=t=>G===null?m:m+(q-m)*G/(G-(G-1)*t)**2;
 const slope=deriv(p)/m;
 function choose(lam){
   if(lam*m<=deriv(0))return 0;
   if(lam*m>=deriv(p))return p;
   return Math.min(p,Math.max(0,(G-Math.sqrt((q-m)*G/(m*(lam-1))))/(G-1)));
 }
 return {cap:m*p,H,choose,slope,m,p};
}
// Evaluate feasible dual multipliers; retain best lower bound, not a primal estimate.
function optimize(rows,B){
 const active=rows.filter(r=>r.cap>0);
 const cap=active.reduce((s,r)=>s+r.cap,0);
 if(B>=cap)return 0;
 const hi=Math.max(0,...active.map(r=>r.slope));
 let l=0,h=hi,best=0;
 for(let i=0;i<70;i++){
   const lam=(l+h)/2;let val=-lam*B,d=0;
   for(const r of active){const t=r.choose(lam),z=r.m*(r.p-t);d+=z;val+=r.H(t)+lam*z;}
   best=Math.max(best,val);
   if(d>B)l=lam;else h=lam;
 }
 return Math.max(0,best-1e-11);
}
function certificate(arms,a,B,G){
 const J=arms.reduce((s,r)=>s+r.length,0),tail=a/(3*J+2);
 let rows=[],direct=0;
 for(const arm of arms){
  const n=arm.flat().reduce((a,b)=>a+b,0);if(!n)return -1;
  direct+=low(arm.reduce((s,r)=>s+r[0],0),n,tail);
  for(const [y,v,u] of arm)rows.push(row(low(y+v+u,n,tail),low(y+v,n,tail),low(y,y+v,tail),G));
 }
 return Math.max(-1,direct-B-1-1e-11,optimize(rows,B)-1);
}
// Independent reimplementation of #51's baseline for paired comparison.
function old(arms,a,B,G){
 const J=arms.reduce((s,r)=>s+r.length,0),tail=a/(3*J+2);
 let rows=[],direct=0;
 for(const arm of arms){
  const n=arm.flat().reduce((a,b)=>a+b,0),r=Math.sqrt(Math.log(1/tail)/(2*n));
  direct+=Math.max(0,arm.reduce((s,v)=>s+v[0],0)/n-r);
  for(const [yy,vv,uu] of arm){
   const y=Math.max(0,yy/n-r),v=Math.min(1,vv/n+r),u=Math.max(0,uu/n-r);
   if(!y)continue;
   const den=y+(G||1)*v,a=G===null?y:y+u*y/den,s=G===null?1:1+u*G*(v+y)/den**2;
   rows.push([a,s,Math.min(y,a/s)]);
  }
 }
 let v=rows.reduce((s,r)=>s+r[0],0);
 for(const [,s,c] of rows.sort((a,b)=>b[1]-a[1])){const d=Math.min(B,c);B-=d;v-=d*s;}
 return {tangent:Math.max(0,v)-1,direct};
}
function tests(){
 let tails=0,worlds=0,alloc=0;
 for(let n=1;n<=35;n++)for(let j=1;j<20;j++)for(const a of [.01,.05,.2]){
   const p=j/20;let pr=(1-p)**n,fail=0;
   for(let k=0;k<=n;k++){if(low(k,n,a)>p)fail+=pr;pr*=((n-k)/(k+1))*p/(1-p);}
   assert(fail<=a+1e-10,"tail coverage");tails++;
 }
 for(let n=1;n<=7;n++)for(let m=1;m<=n;m++)for(let y=0;y<=m;y++)for(let x=0;x<=m;x++)for(let z=0;z<=n-m;z++)for(const G of [1,2,4,null]){
   if(G!==null&&(x*(n-m-z)>G*z*(m-x)||z*(m-x)>G*x*(n-m-z)))continue;
   const r=row(n/8,m/8,y/m,G),B=Math.abs(x-y)/8;
   assert(optimize([r],B)<=(x+z)/8+1e-9,"latent world");worlds++;
 }
 for(const G of [1,2,4,null])for(let i=1;i<=5;i++)for(let j=1;j<=5;j++){
  const a=row(.7,.2,i/5,G),b=row(.9,.4,j/5,G);
  for(let s=0;s<=10;s++){
   const B=s*.06,L=optimize([a,b],B);
   for(let k=0;k<=10;k++)for(let l=0;l<=10;l++){
    const d=a.cap*k/10,e=b.cap*l/10;
    if(d+e>B+1e-12)continue;
    assert(L<=a.H(a.p-d/a.m)+b.H(b.p-e/b.m)+1e-9,"dual lower");alloc++;
   }
   if(G===1){let d=Math.min(B,a.cap),e=Math.min(B-d,b.cap);
    const exact=a.H(a.p-d/a.m)+b.H(b.p-e/b.m);
    assert(Math.abs(L-exact)<1e-8,"linear exact");}
  }
 }
 return {tails,worlds,alloc};
}
function simulate(){
 let state=20261208;
 const uniform=()=>{state=(Math.imul(1664525,state)+1013904223)>>>0;return state/4294967296};
 const specs=[
 ["high coverage",[[.02,0,.1,0],[.49,.90,.96,.005],[.49,.85,.94,.005]]],
 ["selective coverage",[[.10,0,.1,0],[.45,.20,.95,.005],[.45,.25,.85,.005]]],
 ["null, selective",[[.10,0,.1,0],[.45,.20,.75,.005],[.45,.25,.30,.005]]]];
 const out=[];
 for(const [name,cs] of specs){
  const n=2000,M=4000,reps=500,D=2*cs.reduce((s,[q,m,p])=>s+q*p,0)-1;
  const err=cs.reduce((s,[q,m,p,e])=>s+q*m*e,0),atoms=[];
  cs.forEach(([q,m,p,e],i)=>{const r=p*(1-e)+(1-p)*e;atoms.push([i,0,q*m*r],[i,1,q*m*(1-r)],[i,2,q*(1-m)])});
  const tally={};
  for(const G of [null,1,4])for(const method of ["old","factorSameB","factorKL"]){tally[method+":"+G]={mean:0,positive:0,under:0};}
  for(let rep=0;rep<reps;rep++){
   const arms=[];
   for(let k=0;k<2;k++){const counts=cs.map(()=>[0,0,0]);for(let t=0;t<n;t++){let r=uniform(),hit=atoms[atoms.length-1];for(const a of atoms){r-=a[2];if(r<0){hit=a;break;}}counts[hit[0]][hit[1]]++;}arms.push(counts);}
   let e=0;for(let t=0;t<M;t++)if(uniform()<err)e++;
   const B0=2*Math.min(1,e/M+Math.sqrt(Math.log(100)/(2*M))),B1=2*upper(e,M,.01);
   for(const G of [null,1,4]){
    const o=old(arms,.04,B0,G);
    for(const [method,L] of [["old",Math.max(-1,o.tangent,o.direct-B0-1)-1e-12],["factorSameB",certificate(arms,.04,B0,G)],["factorKL",certificate(arms,.04,B1,G)]]){
     const t=tally[method+":"+G];t.mean+=L/reps;t.positive+=L>0;t.under+=L>D+1e-9;
    }
   }
  }
  const oracle={};
  for(const G of [null,1,4]){
   const rows=cs.map(([q,m,p,e])=>row(q,q*m,p*(1-e)+(1-p)*e,G));
   oracle[G]=optimize([...rows,...rows],2*err)-1;
  }
  out.push({name,D,err,oracle,tally});
 }
 return out;
}
return {tests:tests(),simulation:simulate()};
})();
console.log(JSON.stringify(result,null,2));

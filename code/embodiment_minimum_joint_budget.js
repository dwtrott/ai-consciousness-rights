// Embodiment XV: exact minimum budget certificate; Node >=18, no dependencies.
'use strict';
function main(){
 const check=(x,m)=>{if(!x)throw Error(m)};
 const C=[ [1,-1,-1,1],[1,-1,1,-1],[1,1,-1,-1],[1,1,1,1] ];
 const W=[48,48,48,27], B=4096n,D=2n*B,N=5, mass=D**5n;
 const abs=x=>x<0n?-x:x, sign=x=>x<0n?-1:x>0n?1:0;
 const vec=(r)=>W.map((w,j)=>BigInt(w*r.reduce((s,z,i)=>s+z*C[i][j],0)));
 const means=b=>C.map(x=>x.reduce((s,z,j)=>s+BigInt(z)*b[j],0n));
 const tuples=(vals,k)=>k===0?[[]]:vals.flatMap(x=>tuples(vals,k-1).map(y=>[x,...y]));
 const verts=tuples([-16,16],4).map(r=>{const b=vec(r);return {b,m:means(b)}});
 // Uniform prior on vertices, exact Bayes-optimal adaptive value at n=4.
 const memo=new Map();
 function dp(h,left){
  const key=h.join(',');if(memo.has(key))return memo.get(key);
  let ans=0n;
  if(left===0){
   const p=verts.map(v=>v.b.reduce((s,b,j)=>s*(B+b)**BigInt(h[2*j])*(B-b)**BigInt(h[2*j+1]),1n));
   ans=C.reduce((s,_,i)=>s+abs(verts.reduce((a,v,k)=>a+p[k]*v.m[i],0n)),0n);
  }else for(let j=0;j<4;j++){
   const a=h.slice(),b=h.slice();a[2*j]++;b[2*j+1]++;
   const val=dp(a,left-1)+dp(b,left-1);if(val>ans)ans=val;
  }
  memo.set(key,ans);return ans;
 }
 const base=verts.reduce((s,v)=>s+v.m.reduce((a,z)=>a+abs(z),0n),0n);
 const lowerN=base*D**4n-dp(Array(8).fill(0),4),lowerD=16n*8n*B*D**4n;
 check(lowerN*32768n===7407n*lowerD,'four-draw Bayes lower');
 check(lowerN*128n>27n*lowerD,'four-draw impossibility');
 // Two schedule orbits; choose A with 9/10, B with 1/10, permute singleton counts uniformly.
 const schedules=[];
 for(let k=0;k<3;k++){let a=[2,2,2,0],b=[1,1,1,1];a[k]=1;b[k]=2;schedules.push({n:a,q:9n},{n:b,q:1n});}
 const probs=(b,n)=>Array.from({length:n+1},(_,h)=>BigInt(n===2&&h===1?2:1)*(B+b)**BigInt(h)*(B-b)**BigInt(n-h));
 const hist=(ns)=>ns.reduce((hs,n)=>hs.flatMap(h=>Array.from({length:n+1},(_,k)=>[...h,k])),[[]]);
 const weight=(p,h)=>h.reduce((s,k,j)=>s*p[j][k],1n);
 for(const s of schedules){
  s.hs=hist(s.n);
  const p=verts.map(v=>v.b.map((b,j)=>probs(b,s.n[j])));
  s.g=s.hs.map(h=>C.map((_,i)=>sign(verts.reduce((a,v,k)=>a+weight(p[k],h)*v.m[i],0n))));
 }
 const den=30n*8n*B*mass, cache=new Map();
 function risk(r){
  const key=r.join(',');if(cache.has(key))return cache.get(key);
  const b=vec(r),m=means(b);let gain=0n;
  for(const s of schedules){
   const p=b.map((z,j)=>probs(z,s.n[j]));let total=0n;
   s.hs.forEach((h,k)=>{const v=weight(p,h);total+=v;gain+=s.q*v*s.g[k].reduce((a,z,i)=>a+BigInt(z)*m[i],0n);});
   check(total===mass,'mass');
  }
  const a=30n*mass*m.reduce((s,z)=>s+abs(z),0n)-gain;
  cache.set(key,a);return a;
 }
 const bits=tuples([0,1],4), coarse=Array.from({length:16},(_,i)=>-16+2*i);
 // M = 64080/65536 is a common coordinate curvature bound for both orbits.
 const M=64080n, E=33554432n; // interpolation error M/E at fine width 1/16; 4M/E at coarse
 check(M===((240n**2n-5n*48n**2n)/2n+171n*240n),'curvature');
 const upper=(lo,step)=>bits.reduce((a,v)=>{const z=risk(lo.map((x,i)=>x+v[i]*step));return z>a?z:a;},-1n)*E+den*M*BigInt(step*step);
 const ud=den*E, floor=27n*ud/128n;
 let coarseAccepted=0, refined=0,fineAccepted=0,max=-1n;
 for(const lo of tuples(coarse,4)){
  let u=upper(lo,2);
  if(u<floor){coarseAccepted++;if(u>max)max=u;}
  else {refined++;for(const v of bits){u=upper(lo.map((x,i)=>x+v[i]),1);check(u<floor,'fine bound');fineAccepted++;if(u>max)max=u;}}
 }
 check(coarseAccepted+refined===16**4&&fineAccepted===16*refined,'coverage');
 const gcd=(a,b)=>b===0n?abs(a):gcd(b,a%b);
 const frac=(a,b)=>{const d=gcd(a,b);return (a/d)+'/'+(b/d)};
 return {fourDrawLower:frac(lowerN,lowerD),dpStates:memo.size,coarseAccepted,refined,fineAccepted,uniqueWorlds:cache.size,continuousUpper:frac(max,ud),upperDecimal:Number(max)/Number(ud),strictMargin:Number(floor-max)/Number(ud),minimumBudget:5};
}
console.log(JSON.stringify(main(),null,2));

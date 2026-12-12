// Embodiment XVII: exact continuous cost-frontier certificate, Node >=18.
'use strict';
function main(){
 const check=(x,m)=>{if(!x)throw Error(m)};
 const C=[[1,-1,-1,1],[1,-1,1,-1],[1,1,-1,-1],[1,1,1,1]], W=[48,48,48,27];
 const B=8192n,D=2n*B,mass=D**5n;
 const abs=x=>x<0n?-x:x, sign=x=>x<0n?-1n:x>0n?1n:0n;
 const tuples=(a,k)=>k===0?[[]]:a.flatMap(x=>tuples(a,k-1).map(y=>[x,...y]));
 const vec=r=>W.map((w,j)=>BigInt(w*r.reduce((s,z,i)=>s+z*C[i][j],0)));
 const means=b=>C.map(c=>c.reduce((s,z,j)=>s+BigInt(z)*b[j],0n));
 const verts=tuples([-32,32],4).map(r=>{const b=vec(r);return {b,m:means(b)}});
 // Four-draw impossibility: independent uniform-vertex Bayes certificate.
 const memo=new Map();
 function dp(h,left){
  const key=h.join(','); if(memo.has(key))return memo.get(key);
  let val=0n;
  if(left===0){
   const p=verts.map(v=>v.b.reduce((s,b,j)=>s*(B+b)**BigInt(h[2*j])*(B-b)**BigInt(h[2*j+1]),1n));
   val=C.reduce((s,_,i)=>s+abs(verts.reduce((a,v,k)=>a+p[k]*v.m[i],0n)),0n);
  }else for(let j=0;j<4;j++){
   const a=h.slice(),b=h.slice();a[2*j]++;b[2*j+1]++;
   const z=dp(a,left-1)+dp(b,left-1);if(z>val)val=z;
  }
  memo.set(key,val);return val;
 }
 const base=verts.reduce((s,v)=>s+v.m.reduce((a,z)=>a+abs(z),0n),0n);
 const ln=base*D**4n-dp(Array(8).fill(0),4),ld=16n*8n*B*D**4n;
 check(ln*32768n===7407n*ld && ln*128n>27n*ld,'four-draw lower');
 // Choose one of three singleton-only allocations with probability 49/150
 // each, or only one joint draw with probability 3/150. Unused budget is idle.
 const schedules=[];
 for(let k=0;k<3;k++){const n=[2,2,2,0];n[k]=1;schedules.push({n,q:49n});}
 schedules.push({n:[0,0,0,1],q:3n});
 check(schedules.reduce((s,a)=>s+a.q,0n)===150n,'lottery normalization');
 const probs=(b,n)=>Array.from({length:n+1},(_,h)=>BigInt(n===2&&h===1?2:1)*(B+b)**BigInt(h)*(B-b)**BigInt(n-h));
 const hist=ns=>ns.reduce((hs,n)=>hs.flatMap(h=>Array.from({length:n+1},(_,k)=>[...h,k])),[[]]);
 const weight=(p,h)=>h.reduce((s,k,j)=>s*p[j][k],1n);
 for(const s of schedules){
  s.pad=D**BigInt(5-s.n.reduce((a,b)=>a+b,0));s.hs=hist(s.n);
  const p=verts.map(v=>v.b.map((b,j)=>probs(b,s.n[j])));
  s.g=s.hs.map(h=>C.map((_,i)=>sign(verts.reduce((a,v,k)=>a+weight(p[k],h)*v.m[i],0n))));
 }
 // Single joint observation must predict sign(z)*triple parity, no ties.
 for(let k=0;k<2;k++)check(schedules[3].g[k].every((v,i)=>v===BigInt((2*k-1)*C[i][3])),'joint decoder');
 const den=150n*8n*B*mass,cache=new Map();
 function risk(r){
  const key=r.join(',');if(cache.has(key))return cache.get(key);
  const b=vec(r),m=means(b);let gain=0n;
  for(const s of schedules){
   const p=b.map((z,j)=>probs(z,s.n[j]));let total=0n;
   s.hs.forEach((h,k)=>{const v=weight(p,h)*s.pad;total+=v;gain+=s.q*v*s.g[k].reduce((a,z,i)=>a+z*m[i],0n);});
   check(total===mass,'history mass');
  }
  const a=150n*mass*m.reduce((s,z)=>s+abs(z),0n)-gain;cache.set(key,a);return a;
 }
 const bits=tuples([0,1],4),coarse=Array.from({length:16},(_,i)=>-32+4*i);
 // Coordinate second derivative bound M/65536, valid for <=5 draws.
 const M=64080n,E=134217728n;check(M===((240n**2n-5n*48n**2n)/2n+171n*240n),'curvature');
 const ud=den*E,floor=27n*ud/128n;
 const upper=(lo,step)=>bits.reduce((a,v)=>{const z=risk(lo.map((x,i)=>x+v[i]*step));return z>a?z:a;},-1n)*E+den*M*BigInt(step*step);
 let accepted=[0,0,0],split=[0,0],max=-1n;
 function certify(lo,step,depth){const u=upper(lo,step);if(u<floor){accepted[depth]++;if(u>max)max=u;return;}check(step>1,"fine bound");split[depth]++;for(const v of bits)certify(lo.map((x,i)=>x+v[i]*step/2),step/2,depth+1);}
 for(const lo of tuples(coarse,4))certify(lo,4,0);
 check(accepted[0]+split[0]===16**4 && accepted[1]+split[1]===16*split[0] && accepted[2]===16*split[1] && max<floor,"coverage");
 const gcd=(a,b)=>b===0n?abs(a):gcd(b,a%b),frac=(a,b)=>{const d=gcd(a,b);return (a/d)+'/'+(b/d);};
 const vertexRisks=verts.map((v,i)=>risk(tuples([-32,32],4)[i]));
 const vertexMax=vertexRisks.reduce((a,b)=>a>b?a:b);
 const parityRisk=risk([-32,32,32,-32]);
 check(parityRisk*128n<27n*den,'parity strict');
 return {fourDrawLower:frac(ln,ld),dpStates:memo.size,accepted,split,uniqueWorlds:cache.size,continuousUpper:frac(max,ud),upperDecimal:Number(max)/Number(ud),strictMargin:Number(floor-max)/Number(ud),vertexMaximum:frac(vertexMax,den),vertexDecimal:Number(vertexMax)/Number(den),parityRisk:frac(parityRisk,den),minimumPathwiseCost:'max(5,c) for c>=1'};
}
console.log(JSON.stringify(main(),null,2));

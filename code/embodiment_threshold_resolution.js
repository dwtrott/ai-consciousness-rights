"use strict";
// Exact finite-horizon threshold gaps and terminal-row collision family.
// Node >=18. No dependencies. The hull is unfolded, not based on the new formula.
function verify(){
 const assert=(x,m)=>{if(!x)throw Error(m)};
 const gcd=(a,b)=>{while(b)[a,b]=[b,a%b];return a<0n?-a:a};
 const rat=(a,b)=>{const d=gcd(a,b);return [a/d,b/d]};
 const cmp=(x,y)=>{const z=x[0]*y[1]-y[0]*x[1];return z<0n?-1:z>0n?1:0};
 const sub=(x,y)=>rat(x[0]*y[1]-y[0]*x[1],x[1]*y[1]);
 const key=x=>x.join("/");
 function hull(pts){
  const d=new Map();for(const [c,g] of pts)if(!d.has(c)||d.get(c)<g)d.set(c,g);
  const h=[];for(const [c,g] of [...d].sort((x,y)=>x[0]<y[0]?-1:x[0]>y[0]?1:0)){
   if(h.length&&g<=h.at(-1)[1])continue;
   while(h.length>1){const [a,b]=h.slice(-2);
    if((b[1]-a[1])*(c-b[0])>(g-b[1])*(b[0]-a[0]))break;h.pop();}
   h.push([c,g]);
  }return h;
 }
 let configurations=0,gapChecks=0,collisionChecks=0,orderingChecks=0;
 function solve(J,P,Q){
  [P,Q]=rat(P,Q);const M=2*J+1,C=2n**BigInt(M),G=C*Q**BigInt(J),dp=new Map(),z=[[0n,0n]];
  const get=(a,b)=>dp.get(a+":"+b)||z;
  for(let a=J;a>=0;a--)for(let b=J;b>=0;b--){
   const w=a===b?C*P**BigInt(a)*Q**BigInt(J-a):0n,pts=[[0n,0n]];
   for(const [c,g] of get(a+1,b))for(const [d,h] of get(a,b+1)){
    assert((c+d)%2n===0n&&(g+h)%2n===0n,"integer scales");
    pts.push([C+(c+d)/2n,w+(g+h)/2n]);
   }dp.set(a+":"+b,hull(pts));
  }
  const tau=(a,b)=>{const [c,g]=get(a,b)[1];return rat(g*C,c*G)};
  const src=new Map();
  for(let a=1;a<=J;a++)for(let b=0;b<a;b++){
   const t=tau(a,b),k=key(t);if(!src.has(k))src.set(k,{t,states:[]});src.get(k).states.push([a,b]);
  }
  src.set("1/1",{t:[1n,1n],states:[[0,0]]});
  const entries=[...src.values()].sort((x,y)=>cmp(x.t,y.t)),root=get(0,0);
  assert(root.length===entries.length+1,"root count");
  const slopes=new Set(root.slice(1).map(([c,g],i)=>key(rat((g-root[i][1])*C,(c-root[i][0])*G))));
  assert(entries.every(x=>slopes.has(key(x.t))),"root slopes");
  const boundDen=Q**BigInt(J)*(BigInt(M)*C)**2n;let min=null,pair=null;
  for(let i=1;i<entries.length;i++){
   const x=entries[i-1],y=entries[i],d=sub(y.t,x.t);
   assert(d[0]*boundDen>=d[1],"rational separation");
   if(!min||cmp(d,min)<0){min=d;pair=[x.states,y.states]}gapChecks++;
  }
  configurations++;
  return {tau,report:{J,V:root.length,min:key(min),minApprox:Number(min[0])/Number(min[1]),pair,collisions:entries.filter(x=>x.states.length>1).map(x=>({price:key(x.t),states:x.states}))}};
 }
 const project=[];
 for(const J of [1,3,6,9,12,16])project.push(solve(J,3367n,4096n).report);
 const fixtures=[];
 for(let h=4;h<=8;h++)for(let J=h+1;J<=h+3;J++){
  const den=2n**BigInt(h+1)-9n,[P,Q]=rat(15n,den);
  const {tau,report}=solve(J,P,Q),t=rat(P**BigInt(J),15n*Q**BigInt(J));
  assert(cmp(tau(J,J-3),t)===0&&cmp(tau(J-1,J-1-h),t)===0,"terminal collision");collisionChecks++;
  if(h===5)fixtures.push(report);
 }
 // On either side of the exact collision, evaluate order using the independent hull.
 for(let h=4;h<=6;h++){
  const den=2n**BigInt(h+1)-9n,J=h+1;
  for(const sign of [-1n,1n]){
   const {tau}=solve(J,15000n+sign,1000n*den);
   assert(cmp(tau(J-1,J-1-h),tau(J,J-3))===Number(-sign),"local order reversal");orderingChecks++;
  }
 }
 return {configurations,gapChecks,collisionChecks,orderingChecks,project,fixtures};
}
console.log(JSON.stringify(verify(),null,2));

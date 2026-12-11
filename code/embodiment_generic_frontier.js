"use strict";
// Exact hull / threshold reachability / policy-polynomial regression.
// Node >=18; no dependencies.
function verify(){
 const assert=(x,m)=>{if(!x)throw Error(m)};
 const cmp=(x,y)=>x[0]*y[1]<y[0]*x[1]?-1:x[0]*y[1]>y[0]*x[1]?1:0;
 const gcd=(a,b)=>{while(b){[a,b]=[b,a%b]}return a};
 const key=([a,b])=>{const d=gcd(a,b);return `${a/d}/${b/d}`};
 function hull(points){
  const by=new Map();for(const [c,g] of points)if(!by.has(c)||by.get(c)<g)by.set(c,g);
  const h=[];for(const [c,g] of [...by].sort((x,y)=>x[0]<y[0]?-1:x[0]>y[0]?1:0)){
   if(h.length&&g<=h.at(-1)[1])continue;
   while(h.length>1){const [a,b]=h.slice(-2);if((b[1]-a[1])*(c-b[0])>(g-b[1])*(b[0]-a[0]))break;h.pop()}
   h.push([c,g]);
  }return h;
 }
 let configs=0,states=0,ancestors=0,polynomialChecks=0,smallR=0,collisionConfigs=0;
 const results=[],examples=[];
 function solve(J,P,Q){
  const C=2n**BigInt(2*J+1), G=C*Q**BigInt(J),z=[[0n,0n]],dp=new Map();
  const get=(a,b)=>dp.get(`${a},${b}`)||z;
  for(let a=J;a>=0;a--)for(let b=J;b>=0;b--){
   const w=a===b?G*P**BigInt(a)/Q**BigInt(a):0n, pts=[[0n,0n]];
   for(const [c,g] of get(a+1,b))for(const [d,h] of get(a,b+1)){
    assert((c+d)%2n===0n&&(g+h)%2n===0n,"scale");
    pts.push([C+(c+d)/2n,w+(g+h)/2n]);
   }dp.set(`${a},${b}`,hull(pts));
  }
  const tau=(a,b)=>{const [c,g]=get(a,b)[1]||[1n,0n];return [g*C,c*G]};
  const source=new Set([key(tau(0,0))]);
  for(let a=1;a<=J;a++)for(let b=0;b<a;b++){
   const t=tau(a,b);source.add(key(t));states++;
   assert(cmp(tau(a,b+1),t)>0,"strict inward");
   assert(cmp(tau(a-1,b),t)>0,"strict earlier");
   // Staircase to (b,b), then increase first coordinate.
   for(let i=0;i<b;i++){
    assert(cmp(tau(i,i),t)>0&&cmp(tau(i+1,i),t)>0,"staircase");ancestors+=2;
   }
   for(let i=b;i<a;i++){assert(cmp(tau(i,b),t)>0,"row path");ancestors++}
   // Recover a maximizing forced-start policy, including its reward coefficients.
   const memo=new Map();
   function policy(i,j,force=false){
    if(i>J||j>J||(!force&&cmp(tau(i,j),t)<=0))return [0n,Array(J+1).fill(0n)];
    const id=`${i},${j}`;if(memo.has(id))return memo.get(id);
    const [c,g]=policy(i+1,j),[d,h]=policy(i,j+1);
    assert((c+d)%2n===0n&&g.every((x,k)=>(x+h[k])%2n===0n),"coefficient scale");
    const v=[C+(c+d)/2n,g.map((x,k)=>(x+h[k])/2n+(i===j&&k===i?C:0n))];memo.set(id,v);return v;
   }
   const [cost,coef]=policy(a,b,true);
   assert(coef.slice(0,a).every(x=>x===0n)&&coef[a]>0n,"leading degree");
   const gain=coef.reduce((s,x,i)=>s+x*P**BigInt(i)*Q**BigInt(J-i),0n);
   assert(cmp([gain,cost*Q**BigInt(J)],t)===0,"policy price");polynomialChecks++;
  }
  const root=get(0,0),slopes=new Set();
  for(let i=1;i<root.length;i++)slopes.add(key([(root[i][1]-root[i-1][1])*C,(root[i][0]-root[i-1][0])*G]));
  assert(source.size===slopes.size&&[...source].every(x=>slopes.has(x)),"exact source set");
  assert(root.length===source.size+1,"exact vertex identity");
  const bound=2+J*(J+1)/2;
  if(root.length<bound){collisionConfigs++;if(examples.length<12)examples.push({J,r:key([P,Q]),V:root.length,bound})}
  if(P*(2n**BigInt(J+1)-1n)<3n*Q){
   assert(root.length===bound,"small-r interval");
   for(let a=1;a<=J;a++)for(let b=0;b<a;b++)assert(cmp(tau(a,b),[P**BigInt(a),Q**BigInt(a)*(2n**BigInt(a-b+1)-1n)])===0,"small-r formula");
   smallR++;
  }
  configs++;return {J,r:key([P,Q]),V:root.length,bound};
 }
 for(let J=1;J<=7;J++)for(let q=2;q<=12;q++)for(let p=1;p<q;p++)if(gcd(BigInt(p),BigInt(q))===1n)solve(J,BigInt(p),BigInt(q));
 for(let J=1;J<=12;J++){
  results.push(solve(J,3367n,4096n));
  solve(J,1n,2n**BigInt(J+1));
  for(let k=2;k<J;k++)solve(J,3n,2n**BigInt(k+1)-1n);
 }
 return {configs,states,ancestors,polynomialChecks,smallR,collisionConfigs,results,examples};
}
console.log(JSON.stringify(verify(),null,2));

// Embodiment XIV: exact grid and continuous interpolation certificate.
// Run: node code/embodiment_joint_calibration_certificate.js
'use strict';
function main() {
  const check = (x,msg) => {if(!x)throw Error(msg)};
  const reps = [[1,-1,-1],[1,-1,1],[1,1,-1],[1,1,1]];
  const C = reps.map(x=>[...x,x[0]*x[1]*x[2]]);
  const w=[48,48,48,27], ns=[2,2,2,1], D=4096n, B=2048n, mass=D**7n, den=8n*B*mass;
  const abs=x=>x<0n?-x:x;
  const sign=x=>x<0n?-1:x>0n?1:0;
  const bOf=r=>w.map((v,j)=>v*r.reduce((s,x,i)=>s+x*C[i][j],0));
  const mOf=b=>C.map(x=>x.reduce((s,v,j)=>s+v*b[j],0));
  const probs=(b,n)=>Array.from({length:n+1},(_,h)=>BigInt(n===2&&h===1?2:1)*(B+BigInt(b))**BigInt(h)*(B-BigInt(b))**BigInt(n-h));
  const histories=[];
  for(let a=0;a<=2;a++)for(let b=0;b<=2;b++)for(let c=0;c<=2;c++)for(let d=0;d<=1;d++)histories.push([a,b,c,d]);
  const vertices=Array.from({length:16},(_,i)=>Array.from({length:4},(_,j)=>i>>j&1?8:-8));
  const vertexData=vertices.map(r=>{let b=bOf(r);return {b,m:mOf(b),p:b.map((x,j)=>probs(x,ns[j]))}});
  const weight=(p,h)=>p[0][h[0]]*p[1][h[1]]*p[2][h[2]]*p[3][h[3]];
  // Uniform prior over all 16 vertex worlds; count factors are common across worlds.
  const g=histories.map(h=>reps.map((_,i)=>sign(vertexData.reduce((s,v)=>s+weight(v.p,h)*BigInt(v.m[i]),0n))));
  const evalRisk=(r)=>{
    const b=bOf(r), m=mOf(b), p=b.map((x,j)=>probs(x,ns[j]));
    let gain=0n, total=0n;
    for(let j=0;j<histories.length;j++){
      const v=weight(p,histories[j]);
      const dot=g[j].reduce((s,x,i)=>s+x*m[i],0);
      gain+=v*BigInt(dot);total+=v;
    }
    check(total===mass,"probability mass");
    return mass*m.reduce((s,x)=>s+BigInt(Math.abs(x)),0n)-gain;
  };
  const gcd=(a,b)=>b===0n?abs(a):gcd(b,a%b);
  const frac=(a,b)=>{let d=gcd(a,b);return `${a/d}/${b/d}`};
  const orbit={singleton:[],majority:[],parity:[]};
  for(let i=0;i<vertices.length;i++){
    const b=vertexData[i].b;
    const label=b.filter(x=>x!==0).length===4?"majority":b[3]!==0?"parity":"singleton";
    orbit[label].push(evalRisk(vertices[i]));
  }
  for(const a of Object.values(orbit))check(a.every(x=>x===a[0]),"orbit equality");
  check(orbit.singleton.length===6&&orbit.majority.length===8&&orbit.parity.length===2,"orbit sizes");
  check(orbit.singleton[0]*256n===den*51n,"singleton risk");
  let count=0, max=-1n, arg=null;
  for(let a=-8;a<=8;a++)for(let b=-8;b<=8;b++)for(let c=-8;c<=8;c++)for(let d=-8;d<=8;d++){
    const r=[a,b,c,d], v=evalRisk(r);count++;
    if(v>max){max=v;arg=r}
    check(v*256n<=den*51n,"grid bound");
  }
  check(max*256n===den*51n,"grid maximum");
  // Per-coordinate absolute second derivative bound on expected excess accuracy:
  // M = ((sum a)^2 - sum a^2)/2 + c sum a,
  // a=(48,48,48,48,48,48,27)/256 and c=171/256.
  const a=[48n,48n,48n,48n,48n,48n,27n], S=a.reduce((s,x)=>s+x,0n);
  const Mnum=(S*S-a.reduce((s,x)=>s+x*x,0n))/2n+171n*S, Mden=256n**2n;
  check(Mnum===96201n,"derivative bound");
  const upperN=51n*32768n+Mnum, upperD=8388608n;
  check(upperN===1767369n&&upperN*128n<27n*upperD,"strict continuous improvement");
  return {gridWorlds:count,histories:histories.length,gridMaximum:frac(max,den),arg,orbit:Object.fromEntries(Object.entries(orbit).map(([k,v])=>[k,{count:v.length,regret:frac(v[0],den),decimal:Number(v[0])/Number(den)}])),curvature:frac(Mnum,Mden),continuousUpper:frac(upperN,upperD),continuousUpperDecimal:Number(upperN)/Number(upperD),singletonOnlyLower:"27/128"};
}
console.log(JSON.stringify(main(),null,2));

"use strict";
// Execute with Node >=18. Exact integer objective comparisons; floating point only for policy display checks.
function run(){
  const check=(b,m)=>{if(!b)throw Error(m)};
  // a,b are endpoint signed masses in a common integer scale.
  function solve(d0,d1){
    const pairs=d0.map((v,i)=>({a:Math.abs(v),b:Math.abs(d1[i]),i})).filter(({i})=>d0[i]*d1[i]<0).sort((x,y)=>y.b*x.a-x.b*y.a);
    let A=0,B=pairs.reduce((s,x)=>s+x.b,0);
    const g=d0.map((v,i)=>Math.sign(v||d1[i]));
    for(const {i} of pairs)g[i]=Math.sign(d0[i]);
    let num=0,den=1;
    for(const {a,b,i} of pairs){
      if(A+a>=B-b){
        const k=B-A, l=a+b;
        check(k>=0&&k<=l,"mix fraction");
        g[i]=Math.sign(d0[i])*(1-2*k/l);
        num=A*l+a*k;den=l;break;
      }
      A+=a;B-=b;g[i]=Math.sign(d1[i]);
    }
    const dual=pairs.reduce((best,{a,b})=>{
      const n=pairs.reduce((s,x)=>s+Math.min(b*x.a,a*x.b),0),d=a+b;
      return n*best[1]>best[0]*d?[n,d]:best;
    },[0,1]);
    check(num*dual[1]===dual[0]*den,"primal/dual");
    for(const d of [d0,d1]){
      const regret=d.reduce((s,v,i)=>s+(Math.abs(v)-g[i]*v)/2,0);
      check(Math.abs(regret-num/den)<1e-9,"policy regret");
    }
    return [num,den];
  }
  function brute(d0,d1){
    const n=d0.length, pts=[];
    for(let mask=0;mask<2**n;mask++){
      let a=0,b=0;for(let i=0;i<n;i++){
        const sign=(mask>>i&1)?1:-1;
        a+=(Math.abs(d0[i])-sign*d0[i])/2;b+=(Math.abs(d1[i])-sign*d1[i])/2;
      }pts.push([a,b]);
    }
    let best=[Infinity,1];
    const offer=(n,d)=>{if(n*best[1]<best[0]*d)best=[n,d]};
    for(const [a,b] of pts)offer(Math.max(a,b),1);
    for(const [a,b] of pts)for(const [c,d] of pts){
      if(a<=b&&c>=d&&(b-a)+(c-d)>0){
        offer(a*(c-d)+c*(b-a),(b-a)+(c-d));
      }
    }
    return best;
  }
  let checks=0, comparisons=0, fixtures=0, boundChecks=0;
  // Independent enumeration of all 2-dimensional convex-hull edge intersections.
  for(let k=0;k<5**6;k++){
    let x=k;const v=[];for(let j=0;j<6;j++){v.push(x%5-2);x=Math.floor(x/5)}
    const d0=v.slice(0,3),d1=v.slice(3),a=solve(d0,d1),b=brute(d0,d1);
    check(a[0]*b[1]===b[0]*a[1],"brute equality");
    const gap=d0.reduce((s,v,i)=>s+Math.abs(v-d1[i]),0);
    check(4*a[0]<=gap*a[1],"endpoint diameter");checks++;comparisons+=64;boundChecks++;
  }
  // m=3 with only triple moment hidden. Each P is integer counts with total 4.
  const groups=new Map(), parity=x=>((x&1)+((x>>1)&1)+((x>>2)&1))%2;
  function visit(arr,left){
    if(arr.length===7){
      const p=[...arr,left],mom=Array.from({length:7},(_,a)=>p.reduce((s,v,z)=>s+v*(parity(a&z)?-1:1),0));
      const key=mom.join(",");const old=groups.get(key)||[];
      old.push(p);groups.set(key,old);return;
    }
    for(let i=0;i<=left;i++)visit([...arr,i],left-i);
  }
  visit([],4);
  const signed=p=>p.map((v,y)=>v-p[y^7]); // d in units 1/8 (no residual noise)
  for(const ps of groups.values()){
    const m=p=>p.reduce((s,v,z)=>s+v*(parity(z)?-1:1),0);
    ps.sort((a,b)=>m(a)-m(b));
    const lo=ps[0],hi=ps[ps.length-1],a=solve(signed(lo),signed(hi));
    // Positivity gives real endpoints, possibly fractional, but here integral as all
    // counts shift by equal signed amounts; check at least one zero on each side.
    check(lo.some((v,z)=>v===0&&!parity(z))&&hi.some((v,z)=>v===0&&parity(z)),"fiber endpoints");
    check(a[0]*2<=8*a[1],"global regret <= 1/2");fixtures++;
  }
  // Direct parity witnesses with equal known moments; endpoints are fully opposite.
  const plus=Array.from({length:8},(_,z)=>parity(z)?0:1),minus=plus.map(x=>1-x);
  const exact=solve(signed(minus),signed(plus));check(exact[0]===4*exact[1],"sharp regret 1/2");
  // Asymmetric scalar example, same optimal label cannot be guaranteed.
  const asym=solve([-1],[3]);check(asym[0]*4===3*asym[1],"asymmetric 3/4 units");
  return {checks,comparisons,boundChecks,fixtures,sharpRegret:exact[0]/exact[1]/8};
}
console.log(JSON.stringify(run(),null,2));

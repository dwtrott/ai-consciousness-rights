"use strict";
// Synthetic recovery-channel frontier. All tested comparisons are integer exact.
const D=4,Q=12,W=D*Q;
function check(x,msg){if(!x)throw Error(msg);}
function dot(a,b){return a.reduce((s,x,i)=>s+x*b[i],0);}
function compositions(n,k){if(k===1)return [[n]];return Array.from({length:n+1},(_,i)=>compositions(n-i,k-1).map(t=>[i,...t])).flat();}
function greedy(p,q,a){
  const r=p.map(()=>0),order=p.map((_,i)=>i).sort((i,j)=>{
    if(!q[i]||!q[j])return Number(q[i]!==0)-Number(q[j]!==0);
    return p[j]*q[i]-p[i]*q[j];
  });
  let rem=a*Q;
  for(const i of order){
    if(q[i]===0){r[i]=Q;continue;}
    r[i]=Math.min(Q,rem/q[i]);check(Number.isInteger(r[i]),"grid");rem-=r[i]*q[i];
  }
  check(rem===0,"risk saturation");return r;
}
function independent(p,q,a){
  // Image of the policy cube is the convex hull of deterministic operating points.
  const pts=Array.from({length:1<<p.length},(_,m)=>{
    const r=p.map((_,i)=>(m>>i)&1);return [dot(q,r),dot(p,r)];
  });
  let best=0;
  for(const [x,y] of pts)for(const [u,v] of pts){
    if(x===u){if(x===a)best=Math.max(best,y*Q,v*Q);continue;}
    if(x<=a&&a<=u){
      const num=Q*(y*(u-a)+v*(a-x));check(num%(u-x)===0,"hull grid");
      best=Math.max(best,num/(u-x));
    }
  }
  return best;
}
function run(){
  let channels=0,frontiers=0,privacyCases=0,witnesses=0,gridPolicies=0,gridFeasible=0,zeroRisk=0;
  const cs=compositions(D,3);
  for(const p of cs)for(const q of cs){
    channels++;const opt=[];
    for(let a=0;a<=D;a++){
      const r=greedy(p,q,a),b=dot(p,r),risk=a*Q;opt.push(b);frontiers++;
      check(dot(q,r)===risk&&b===independent(p,q,a),"independent hull agreement");
      check(b>=risk,"constant policy lower bound");
      if(a===0){check(b===Q*p.reduce((s,x,i)=>s+(q[i]===0?x:0),0),"zero risk support");zeroRisk++;}
      for(let d=0;d<=D;d++){
        const target=Math.min(b,(a+d)*Q,W);privacyCases++;
        // Mix optimal r/Q with constant a/D, with exact rational weights.
        const den=b-risk||1,num=b===risk?0:target-risk;
        const rr=r.map(x=>num*x+(den-num)*a*(Q/D));
        check(rr.every(x=>x>=0&&x<=den*Q),"witness bounds");
        check(dot(q,rr)===risk*den,"witness risk");
        check(dot(p,rr)===target*den,"witness progress");
        check(Math.abs(dot(p,rr)-dot(q,rr))<=d*Q*den,"witness privacy");witnesses++;
      }
    }
    for(let i=0;i<=D;i++)for(let j=0;j<=D;j++)for(let k=0;k<=D;k++){
      const r=[i,j,k],b=dot(p,r),v=dot(q,r);gridPolicies++;
      for(let a=0;a<=D;a++)for(let d=0;d<=D;d++){
        if(v<=a*D&&Math.abs(b-v)<=d*D){
          gridFeasible++;
          check(b*(Q/D)<=Math.min(opt[a],(a+d)*Q,W),"grid upper bound");
        }
      }
    }
  }
  const p=[3,0,1],q=[0,3,1],erased=[0,0,4];
  check(dot(p,greedy(p,q,0))===36,"available exact status");
  check(dot(erased,greedy(erased,erased,0))===0,"erased status");
  return {channels,frontiers,privacyCases,witnesses,gridPolicies,gridFeasible,zeroRisk,assertionFailures:0};
}
if(typeof module!=="undefined")module.exports={run};
if(typeof require!=="undefined"&&require.main===module)console.log(JSON.stringify(run(),null,2));

// Synthetic-only fixed-sample certificate; no dependencies. Node >=18.
"use strict";
function check(ok,msg){if(!ok)throw Error(msg);}
const clamp=(v)=>Math.max(0,Math.min(1,v));
function radius(n,a){return n===0?1:Math.min(1,Math.sqrt(Math.log(1/a)/(2*n)));}
function errorCap(errors,n,beta,drift=0){
  check(Number.isInteger(n)&&n>=0&&Number.isInteger(errors)&&errors>=0&&errors<=n,"calibration counts");
  check(beta>0&&beta<1&&drift>=0&&drift<=1,"calibration settings");
  return n===0?2:2*clamp(errors/n+radius(n,beta)+drift);
}
// g(d) with y lower, v upper, u lower, 0<=d<=y.
// For y=0 there is no validated positive mass, and no borrowing.
function cell(y,v,u,gamma){
  if(y===0)return {base:0,slope:0,cap:0};
  if(gamma===null)return {base:y,slope:1,cap:y};
  const den=y+gamma*v;
  const base=y+u*y/den;
  const slope=1+u*gamma*(v+y)/(den*den);
  return {base,slope,cap:Math.min(y,base/slope)};
}
function tangentLower(cells,B){
  let value=cells.reduce((s,c)=>s+c.base,0),left=B;
  for(const c of [...cells].sort((a,b)=>b.slope-a.slope)){
    const d=Math.min(left,c.cap);value-=d*c.slope;left-=d;
  }
  return Math.max(0,value);
}
// Each arm: exhaustive fixed cells, row = [oriented reference positive,
// oriented reference negative, reference missing]. An inaccessible proxy
// is its own cell with no reference. Baseline reference bits are complemented.
function certificate(arms,alpha,B,gamma){
  check(arms.length===2&&alpha>0&&alpha<1&&B>=0&&B<=2,"settings");
  check(gamma===null||(Number.isFinite(gamma)&&gamma>=1),"gamma");
  const J=arms.reduce((s,a)=>s+a.length,0), tail=alpha/(3*J+2);
  let direct=0, rows=[];
  for(const arm of arms){
    check(arm.length>0,"empty alphabet");
    for(const row of arm)check(row.length===3&&row.every(v=>Number.isInteger(v)&&v>=0),"counts");
    const n=arm.flat().reduce((a,b)=>a+b,0);
    if(n===0)return {lower:-1,direct:-1,tangent:-1};
    const r=radius(n,tail);
    direct+=clamp(arm.reduce((s,row)=>s+row[0],0)/n-r);
    for(const [y,v,u] of arm)rows.push(cell(clamp(y/n-r),clamp(v/n+r),clamp(u/n-r),gamma));
  }
  direct=Math.max(0,direct-B)-1;
  const tangent=tangentLower(rows,B)-1;
  // The small tolerance is a numerical guard, not certified interval arithmetic.
  return {lower:Math.max(-1,Math.max(direct,tangent)-1e-12),direct,tangent};
}
function regression(){
  let checked=0;
  // Enumerate true completed outcomes and all feasible unverified outcomes,
  // then deliberately loosen observed bounds. Compare to actual true mass.
  for(let n=1;n<=6;n++)for(let y=0;y<=n;y++)for(let v=0;v<=n-y;v++){
    const u=n-y-v;
    for(let fp=0;fp<=y;fp++)for(let fn=0;fn<=v;fn++)for(let z=0;z<=u;z++)
    for(const G of [1,2,4,null]){
      const x=y-fp+fn,f=v+fp-fn;
      if(G!==null&&x+f>0&&(x*(u-z)>G*z*f||z*f>G*x*(u-z)))continue;
      for(const slack of [0,1,2]){
        const c=cell(Math.max(0,y-slack)/n,Math.min(n,v+slack)/n,Math.max(0,u-slack)/n,G);
        check(tangentLower([c],fp/n)<=(x+z)/n+1e-10,"cell bound");
        checked++;
      }
    }
  }
  let alloc=0;
  // Integer error allocations are a subset of the continuous feasible set.
  // Check two-cell tangent optimizer against every small integer allocation
  // of actual errors for bounds on the nonlinear objective.
  const cases=[];
  for(let y=0;y<=4;y++)for(let v=0;v<=4-y;v++)cases.push([y/4,v/4,(4-y-v)/4]);
  for(const a of cases)for(const b of cases)for(const G of [1,2,4,null]){
    const rows=[a,b].map(r=>cell(...r,G));
    for(let B=0;B<=8;B++){
      const bound=tangentLower(rows,B/4);
      for(let i=0;i<=4*a[0];i++)for(let j=0;j<=4*b[0];j++){
        if(i+j>B)continue;
        const g=(r,d)=>{let x=r[0]-d;if(x===0||G===null)return x;return x+r[2]*x/(x+G*(r[1]+d));};
        check(bound<=g(a,i/4)+g(b,j/4)+1e-10,"shared budget bound");alloc++;
      }
    }
  }
  check(certificate([[[0,0,10]],[[0,0,10]]],.04,0,1).lower===-1,"no verified cases");
  check(certificate([[[0,0,0]],[[10,0,0]]],.04,0,1).lower===-1,"empty arm");
  check(errorCap(0,0,.01)===2,"no calibration");
  return {cellChecks:checked,allocationChecks:alloc};
}
// Fixed pseudo-random simulation of known mechanism laws. The first cell is
// inaccessible, so its true positive rate is unrestricted. Other cells have
// identical completed/noncompleted true rates (Gamma=1), but different
// completion rates and report errors. Both arms use the same ORIENTED law.
function simulate(){
  let state=20261208;
  function uniform(){state=(Math.imul(1664525,state)+1013904223)>>>0;return state/4294967296;}
  const specs=[
    {name:"high coverage",cells:[[.02,0,.1,0],[.49,.90,.96,.005],[.49,.85,.94,.005]],n:2000},
    {name:"selective coverage",cells:[[.10,0,.1,0],[.45,.20,.95,.005],[.45,.25,.85,.005]],n:2000},
    {name:"null, selective",cells:[[.10,0,.1,0],[.45,.20,.75,.005],[.45,.25,.30,.005]],n:2000}
  ];
  const out=[];
  for(const spec of specs){
    const cs=spec.cells, n=spec.n, reps=500, calN=4000;
    const D=2*cs.reduce((s,[q,m,p,e])=>s+q*p,0)-1;
    const error=cs.reduce((s,[q,m,p,e])=>s+q*m*e,0);
    // Report probability among completed is p(1-e)+(1-p)e.
    const atoms=[];
    cs.forEach(([q,m,p,e],i)=>{
      const r=p*(1-e)+(1-p)*e;
      atoms.push([i,0,q*m*r],[i,1,q*m*(1-r)],[i,2,q*(1-m)]);
    });
    const tally={unrestricted:{mean:0,positive:0,undercoverage:0},gamma1:{mean:0,positive:0,undercoverage:0},gamma4:{mean:0,positive:0,undercoverage:0}};
    for(let rep=0;rep<reps;rep++){
      const arms=[];
      for(let k=0;k<2;k++){
        const counts=cs.map(()=>[0,0,0]);
        for(let t=0;t<n;t++){
          let r=uniform(),hit=atoms[atoms.length-1];
          for(const a of atoms){r-=a[2];if(r<0){hit=a;break;}}
          counts[hit[0]][hit[1]]++;
        }
        arms.push(counts);
      }
      let errors=0;for(let t=0;t<calN;t++)if(uniform()<error)errors++;
      const B=errorCap(errors,calN,.01);
      for(const [key,G] of [["unrestricted",null],["gamma1",1],["gamma4",4]]){
        const L=certificate(arms,.04,B,G).lower,t=tally[key];
        t.mean+=L/reps;t.positive+=L>0;t.undercoverage+=L>D+1e-9;
      }
    }
    out.push({name:spec.name,trueEffect:D,calibrationError:error,reps,n,calN,tally});
  }
  return out;
}
function run(){return {regression:regression(),simulation:simulate()};}
if(typeof require!=="undefined"&&require.main===module)console.log(JSON.stringify(run(),null,2));

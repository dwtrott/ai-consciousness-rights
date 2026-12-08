// Synthetic exact-count regression; Node >=18, no dependencies.
// No AI systems, personal records or subjective labels.
const assert = (b,m) => { if (!b) throw Error(m); };
function vectors(caps) {
  let out=[[]];
  for(const c of caps) out=out.flatMap(v=>Array.from({length:c+1},(_,i)=>[...v,i]));
  return out;
}
const sum=v=>v.reduce((a,b)=>a+b,0);
function auditBounds(q,a,b) {
  assert(q.length===a.length && q.length===b.length,"length");
  for(let i=0;i<q.length;i++)
    assert(Number.isInteger(q[i]) && Number.isInteger(a[i]) && Number.isInteger(b[i])
      && a[i]>=0 && b[i]>=0 && a[i]+b[i]<=q[i],"incompatible counts");
  return [sum(a),sum(q)-sum(b)];
}
function feasible(q,a,b,x) {
  return x.every((v,i)=>a[i]<=v && v<=q[i]-b[i]);
}
// For each indicator, exact s=f=1/2. Indices 00,01,10,11.
function neutral(x,q) {
  const p=sum(x), n=sum(q);
  return 2*(x[2]+x[3])===p && 2*(x[1]+x[3])===p
    && 2*(q[2]+q[3]-x[2]-x[3])===n-p
    && 2*(q[1]+q[3]-x[1]-x[3])===n-p;
}
function range(xs) { assert(xs.length>0,"empty"); return [Math.min(...xs),Math.max(...xs)]; }
function eq(a,b) { return a.length===b.length && a.every((v,i)=>v===b[i]); }
function run(){
  const q=[2,2,2,2], zero=[0,0,0,0], xs=vectors(q);
  let designs=0,checks=0,compatible=0,neutralDesigns=0;
  const candidates=xs.filter(x=>neutral(x,q));
  assert(eq(range(candidates.map(sum)),[0,8]),"marginal nonidentification");
  assert(candidates.length===9,"two free diagonal counts");
  for(const a of xs) for(const b of xs){
    if(a.some((v,i)=>v+b[i]>q[i])) continue;
    designs++;
    const possible=[];
    for(const x of xs){
      checks++;
      if(feasible(q,a,b,x)){ possible.push(sum(x)); compatible++; }
    }
    assert(eq(range(possible),auditBounds(q,a,b)),"missingness endpoints");
    const c=candidates.filter(x=>feasible(q,a,b,x));
    // Under neutral marginal constraints, x00=x11, x01=x10.
    const lo=[Math.max(a[0],a[3]),Math.max(a[1],a[2])];
    const hi=[Math.min(q[0]-b[0],q[3]-b[3]),Math.min(q[1]-b[1],q[2]-b[2])];
    const empty=lo.some((v,i)=>v>hi[i]);
    assert(empty===(c.length===0),"joint feasibility");
    if(!empty){
      neutralDesigns++;
      assert(eq(range(c.map(sum)),[2*sum(lo),2*sum(hi)]),"joint endpoints");
    }
  }
  const parity=candidates.filter(x=>x[1]===0&&x[2]===0&&x[0]===2&&x[3]===2);
  assert(eq(range(parity.map(sum)),[4,4]),"perfect joint parity calibration");
  const one=[2,0,0,0], same=[2,0,0,2], otherNeg=[0,2,0,0];
  const get=(a,b)=>range(candidates.filter(x=>feasible(q,a,b,x)).map(sum));
  assert(eq(get(one,zero),[4,8]),"first audit");
  assert(eq(get(same,zero),[4,8]),"redundant audit");
  assert(eq(get(one,otherNeg),[4,4]),"complementary audit");
  assert(eq(auditBounds(q,same,zero),[4,8]),"biased sample");
  // Exact selective-audit sensitivity: audited positive/negative and missing
  // counts on total 12; impose |missing rate - audited rate| <= d/4.
  let sensitivityCases=0, sensitivityChecks=0;
  for(let r=1;r<12;r++) for(let a=0;a<=r;a++) for(let d=0;d<=4;d++){
    const m=12-r, actual=[];
    for(let u=0;u<=m;u++){
      sensitivityChecks++;
      if(4*Math.abs(u*r-a*m)<=d*r*m)actual.push(u);
    }
    const lo=Math.max(0,Math.ceil(m*(4*a-d*r)/(4*r)));
    const hi=Math.min(m,Math.floor(m*(4*a+d*r)/(4*r)));
    assert((lo>hi)===(actual.length===0),"sensitivity empty");
    if(actual.length)assert(eq(range(actual),[lo,hi]),"sensitivity endpoints");
    sensitivityCases++;
  }
  console.log(JSON.stringify({designs,checks,compatible,neutralDesigns,sensitivityCases,sensitivityChecks,allPassed:true}));
}
run();

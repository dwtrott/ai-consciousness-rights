// Embodiment XXXIX: exact zero-risk budget, three blind domains, K=2.
// Node >=18; no dependencies. All tested counts are exact safe integers.
function check(ok, msg) { if (!ok) throw Error(msg); }
function c3(n) { return n < 3 ? 0 : n*(n-1)*(n-2)/6; }
function pop(x) { let n=0; for(;x;x&=x-1)n++; return n; }
// Formula: maximize savings relative to four distinct reads per record.
function frontier(C,D) {
  check(Number.isInteger(C)&&C>=2&&Number.isInteger(D)&&D>=4,"domain");
  const H=c3(D), P=Math.min(C,Math.floor(D/2));
  const z=(H-C)/(D-3);
  const clamp=p=>Math.max(0,Math.min(P,p));
  let best={savings:4,kind:"empty",p:0,t:0};
  const take=(savings,kind,p,t)=>{if(savings>best.savings)best={savings,kind,p,t};};
  let t=Math.min(C-1,c3(D-1));
  take(3+t,"singleton",0,t);
  for(const p of new Set([0,P,clamp(Math.floor(z)),clamp(Math.ceil(z))])) {
    t=Math.min(C-p,H-p*(D-2));
    take(2*p+t,"pairs",p,t);
  }
  return {...best,budget:4*C-best.savings};
}
function witness(C,D,f) {
  // Explicit schedules are only generated for small tested D (bit masks).
  let rows=[], pairs=[];
  if(f.kind==="empty") rows.push(0);
  if(f.kind==="singleton") rows.push(1);
  if(f.kind==="pairs") for(let j=0;j<f.p;j++) {
    const s=(1<<(2*j))|(1<<(2*j+1)); pairs.push(s); rows.push(s);
  }
  let t=f.t;
  for(let s=0;s<(1<<D)&&t;s++) if(pop(s)===3 &&
    (f.kind!=="singleton"||!(s&1))&&pairs.every(p=>(s&p)!==p)) { rows.push(s); t--; }
  check(t===0,"witness triples");
  while(rows.length<C)rows.push(15);
  return rows;
}
function missedNumerator(rows,D) {
  // Direct union counting, independent of the formula.
  let n=0;
  for(let F=0;F<(1<<D);F++) if(pop(F)===3) {
    let m=0;for(const s of rows)if((s&F)===s)m++;
    n+=m*(m-1)/2;
  }
  return n;
}
function run() {
  let matrices=0, comparisons=0, witnesses=0, scanChecks=0;
  // Exhaust every labelled matrix, including empty rows and protected rows.
  for(let D=4;D<=8;D++)for(let C=2;C*D<=18;C++) {
    let best=Infinity, min6=Infinity;
    for(let mask=0;mask<2**(C*D);mask++) {
      matrices++;
      let rows=Array.from({length:C},(_,i)=>(mask>>>(i*D))&((1<<D)-1));
      let b=rows.reduce((s,r)=>s+pop(r),0), valid=true;
      for(let i=0;i<C;i++)for(let j=0;j<i;j++)if(pop(rows[i]|rows[j])<=3)valid=false;
      if(valid)best=Math.min(best,b);
      if(C===3&&D===5&&b===6)min6=Math.min(min6,missedNumerator(rows,D));
    }
    check(best===frontier(C,D).budget,"exhaustive optimum "+C+","+D);
    comparisons++;
    if(C===3&&D===5)check(min6===1,"strict positive risk fixture");
  }
  for(let D=4;D<=12;D++)for(let C=2;C<=250;C++) {
    const f=frontier(C,D), rows=witness(C,D,f);
    check(rows.length===C&&rows.reduce((s,r)=>s+pop(r),0)===f.budget,"budget");
    for(let i=0;i<C;i++)for(let j=0;j<i;j++)check(pop(rows[i]|rows[j])>=4,"pair union");
    witnesses++;
    let best=Math.max(4,3+Math.min(C-1,c3(D-1)));
    for(let p=0;p<=Math.min(C,Math.floor(D/2));p++)
      best=Math.max(best,2*p+Math.min(C-p,c3(D)-p*(D-2)));
    check(best===f.savings,"full pair count scan");
    scanChecks++;
  }
  check(frontier(3,5).budget===7,"obstruction budget");
  check(missedNumerator([3,12,17],5)===1,"obstruction witness");
  const examples=[2,3,6,8,10,20,200].map(C=>({C,D:5,...frontier(C,5)}));
  return {matrices,comparisons,witnesses,scanChecks,examples,assertionFailures:0};
}
const report=run();
if(typeof console!=="undefined") console.log(JSON.stringify(report,null,2));

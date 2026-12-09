// Exact finite-tree joint refinement, no dependencies. Node >=18.
"use strict";
function intern(keys) {
  const m = new Map();
  return keys.map(k => { const s=JSON.stringify(k); if(!m.has(s)) m.set(s,m.size); return m.get(s); });
}
// Layer nodes: base is a canonical tuple of required labels; actions are
// ordered by canonical action ID; edges are ordered by canonical input ID.
// p is a vector of nonnegative integer weights, with fixed denominator 4
// for every action and world in these fixtures. All worlds have positive
// history likelihood here. Terminal nodes have no actions.
function refine(layers) {
  const R=Array(layers.length);
  for(let t=layers.length-1;t>=0;t--) {
    const n=t+1<layers.length ? layers[t+1].length : 0;
    R[t]=intern(layers[t].map(h=>[h.base,h.actions.map(a=>{
      const mass=Array.from({length:2},()=>Array(n).fill(0));
      for(const e of a.edges) for(let w=0;w<2;w++) mass[w][R[t+1][e.to]]+=e.p[w];
      return [a.id,a.edges.map(e=>[e.u,R[t+1][e.to]]),mass];
    })]));
  }
  return R;
}
function partitions(n) {
  const out=[];
  function go(a,m) { if(a.length===n){out.push(a);return;}
    for(let i=0;i<=m+1;i++)go([...a,i],Math.max(m,i)); }
  go([],-1);return out;
}
let checks=0;
function check(x,msg){checks++;if(!x)throw Error(msg);}
function refines(p,q){return p.every((v,i)=>p.every((u,j)=>v!==u||q[i]===q[j]));}
// Independent pairwise predicate: compare named input successors and sum
// weights directly over each candidate successor block, rather than hashing.
function valid(layers,P) {
  for(let t=0;t<layers.length;t++)for(let i=0;i<layers[t].length;i++)for(let j=0;j<i;j++){
    if(P[t][i]!==P[t][j])continue;
    const x=layers[t][i],y=layers[t][j];
    if(JSON.stringify(x.base)!==JSON.stringify(y.base)||x.actions.length!==y.actions.length)return false;
    for(let k=0;k<x.actions.length;k++){
      const a=x.actions[k],b=y.actions[k];
      if(a.id!==b.id||a.edges.length!==b.edges.length)return false;
      for(const e of a.edges){
        const f=b.edges.find(f=>f.u===e.u);
        if(!f||P[t+1][e.to]!==P[t+1][f.to])return false;
      }
      for(const c of new Set(P[t+1]))for(let w=0;w<2;w++){
        const sum=A=>A.edges.filter(e=>P[t+1][e.to]===c).reduce((s,e)=>s+e.p[w],0);
        if(sum(a)!==sum(b))return false;
      }
    }
  }
  return true;
}
const gcd=(a,b)=>b?gcd(b,a%b):a;
const post=(a,b)=>{const g=gcd(a,b);return [a/g,b/g];};
const node=(base,actions=[])=>({base,actions});
const action=(edges)=>({id:0,edges});
const edge=(u,to,p)=>({u,to,p});
const p2=partitions(2),p4=partitions(4);
let designs=0,candidates=0,validCandidates=0;
for(let root=0;root<4;root++)for(let terminal=0;terminal<16;terminal++)
for(let a=1;a<=3;a++)for(let b=1;b<=3;b++)for(let c=1;c<=3;c++)for(let d=1;d<=3;d++){
  const ps=[[a,b],[4-a,4-b],[c,d],[4-c,4-d]];
  const layers=[
    [0,1].map(i=>node([(root>>i)&1,[1,1]],[action([0,1].map(u=>edge(u,2*i+u,ps[2*i+u])))])),
    ps.map((p,i)=>node([(terminal>>i)&1,post(...p)]))
  ];
  const R=refine(layers);designs++;check(valid(layers,R),"refinement invalid");
  for(const P of p2.flatMap(x=>p4.map(y=>[x,y]))){
    candidates++;
    if(valid(layers,P)){
      validCandidates++;check(P.every((p,t)=>refines(p,R[t])),"not coarsest");
    }
  }
}
// Prior audit's three-layer counterexample: both worlds identical, roots
// differ in probabilities of first input; terminal output i XOR y.
const fixture=[
  [1,3].map((q,i)=>node(["root"],[action([edge(0,2*i,[q,q]),edge(1,2*i+1,[4-q,4-q])])])),
  Array.from({length:4},(_,i)=>node(["middle"],[action([edge(0,2*i,[2,2]),edge(1,2*i+1,[2,2])])])),
  Array.from({length:8},(_,j)=>node([(Math.floor(j/2)%2)^(j%2)]))
];
const R=refine(fixture);
check(valid(fixture,R),"fixture invalid");
check(R[0][0]!==R[0][1],"root must split");
check(new Set(R[1]).size===2,"middle should have two classes");
check(new Set(R[2]).size===2,"terminal should have two classes");
// If first-input probabilities change to identical rows, roots can merge.
const same=JSON.parse(JSON.stringify(fixture));
same[0][1].actions[0].edges[0].p=[1,1];
same[0][1].actions[0].edges[1].p=[3,3];
check(new Set(refine(same)[0]).size===1,"unnecessary root split");
const result={designs,candidates,validCandidates,checks,fixtureClasses:R.map(p=>new Set(p).size),failures:0};
console.log(JSON.stringify(result));

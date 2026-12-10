"use strict";
// Exact integer, finite-layer assessment partition branch and bound.
function research(){
"use strict";
const pairs=n=>Array.from({length:n},(_,i)=>Array.from({length:i},(_,j)=>[j,i])).flat();
const size=p=>new Set(p).size;
function partitions(n){
 const out=[]; function visit(p,k){if(p.length===n){out.push(p);return;} for(let j=0;j<=k;j++)visit([...p,j],Math.max(k,j+1));}
 visit([],0);return out;
}
function validate(m){
 const {layers,D,e,w}=m;
 if(!Number.isSafeInteger(D)||D<=0||D>1e9||!Number.isSafeInteger(e)||e<0||e>D||layers.length!==w.length||w.some(x=>!Number.isSafeInteger(x)||x<=0))throw Error("bad model");
 if(!Number.isSafeInteger(layers.reduce((s,L,t)=>s+L.length*w[t],0)))throw Error("cost overflow");
 for(let t=0;t<layers.length;t++){
  if(!layers[t].length)throw Error("empty layer");
  for(const h of layers[t]){
   if(typeof h.label!=="string")throw Error("bad label");
   if(t+1<layers.length && (!h.next.length||h.next.length!==h.p.length||h.next.some(i=>!Number.isInteger(i)||i<0||i>=layers[t+1].length)||h.p.some(x=>!Number.isSafeInteger(x)||x<0||x>D)||h.p.reduce((a,b)=>a+b,0)!==D))throw Error("bad row");
  }
 }
}
function labelPartition(L){const ids=new Map();return L.map(h=>{if(!ids.has(h.label))ids.set(h.label,ids.size);return ids.get(h.label);});}
function feasible(m,P){
 const {layers,D,e}=m;
 for(let t=0;t<layers.length;t++)for(const [i,j] of pairs(layers[t].length))if(P[t][i]===P[t][j]){
  const a=layers[t][i],b=layers[t][j];
  if(a.label!==b.label)return false;
  if(t+1===layers.length)continue;
  if(a.next.length!==b.next.length||a.next.some((x,u)=>P[t+1][x]!==P[t+1][b.next[u]]))return false;
  const d=new Map();
  for(let u=0;u<a.next.length;u++){
   const z=P[t+1][a.next[u]];d.set(z,(d.get(z)||0)+a.p[u]-b.p[u]);
  }
  if([...d.values()].reduce((s,x)=>s+Math.abs(x),0)>2*e)return false;
 }
 return true;
}
const cost=(m,P)=>P.reduce((s,p,t)=>s+m.w[t]*size(p),0);
function solve(m,budget=Infinity){
 validate(m);
 const {layers,e}=m,H=layers.length;
 const pr=layers.map(L=>pairs(L.length));
 const terminal=labelPartition(layers[H-1]);
 let witness=layers.map((L,t)=>t===H-1?terminal:L.map((_,i)=>i));
 let upper=cost(m,witness),nodes=0,pruned=0,contradictions=0;
 const initial=layers.map((L,t)=>L.map((a,i)=>L.map((b,j)=>i===j?1:a.label!==b.label||(t+1<H&&a.next.length!==b.next.length)?-1:t===H-1?1:0)));
 const clone=R=>R.map(A=>A.map(r=>r.slice()));
 function closure(R){
  let changed=true,ok=true;
  function set(t,i,j,v){const old=R[t][i][j];if(old===v)return;if(old!==0){ok=false;return;} R[t][i][j]=R[t][j][i]=v;changed=true;}
  function components(A){const p=A.map(()=>-1);let k=0;for(let i=0;i<A.length;i++)if(p[i]<0){p[i]=k;const Q=[i];for(let s=0;s<Q.length;s++)for(let j=0;j<A.length;j++)if(p[j]<0&&A[Q[s]][j]!==-1){p[j]=k;Q.push(j);}k++;}return p;}
  while(changed&&ok){
   changed=false;
   for(let t=0;t<H;t++){
    const A=R[t],n=A.length;
    for(const [i,j] of pr[t])if(A[i][j]===1)for(let k=0;k<n;k++){
     if(A[i][k])set(t,j,k,A[i][k]);
     if(A[j][k])set(t,i,k,A[j][k]);
    }
   }
   if(!ok)break;
   for(let t=H-2;t>=0;t--){
    const c=components(R[t+1]);
    for(const [i,j] of pr[t])if(R[t][i][j]!==-1){
     const a=layers[t][i],b=layers[t][j],d=new Map();
     for(let u=0;u<a.next.length;u++){
      const x=a.next[u],y=b.next[u];
      if(R[t+1][x][y]===-1)set(t,i,j,-1);
      if(R[t][i][j]===1)set(t+1,x,y,1);
      d.set(c[x],(d.get(c[x])||0)+a.p[u]);
      d.set(c[y],(d.get(c[y])||0)-b.p[u]);
     }
     if([...d.values()].reduce((s,x)=>s+Math.abs(x),0)>2*e)set(t,i,j,-1);
    }
   }
  }
  return ok;
 }
 function clique(A){
  const order=A.map((r,i)=>[i,r.filter(x=>x===-1).length]).sort((a,b)=>b[1]-a[1]||a[0]-b[0]);
  const K=[];for(const [i] of order)if(K.every(j=>A[i][j]===-1))K.push(i);return K;
 }
 const bound=R=>R.reduce((s,A,t)=>s+m.w[t]*clique(A).length,0);
 const stack=[{R:initial,lb:bound(initial)}];
 while(stack.length&&nodes<budget){
  const {R,lb}=stack.pop();
  if(lb>=upper){pruned++;continue;}
  nodes++;
  if(!closure(R)){contradictions++;continue;}
  const B=bound(R);
  if(B>=upper){pruned++;continue;}
  let pick;
  for(let t=0;t<H&&!pick;t++)for(const [i,j] of pr[t])if(R[t][i][j]===0){pick=[t,i,j];break;}
  if(!pick){
   const P=R.map(A=>A.map(r=>r.indexOf(1)));
   if(!feasible(m,P))throw Error("invalid leaf");
   const C=cost(m,P);if(C<upper){upper=C;witness=P;}
   continue;
  }
  const [t,i,j]=pick;
  for(const v of [-1,1]){const C=clone(R);C[t][i][j]=C[t][j][i]=v;stack.push({R:C,lb:B});}
 }
 const lower=Math.min(upper,...stack.map(x=>x.lb));
 if(!feasible(m,witness)||cost(m,witness)!==upper)throw Error("bad incumbent");
 return {lower,upper,nodes,pruned,contradictions,pending:stack.length,witness};
}
function brute(m){
 const H=m.layers.length,terminal=labelPartition(m.layers[H-1]);let best=Infinity,examined=0;
 function visit(P){if(P.length===H-1){const full=[...P,terminal];examined++;if(feasible(m,full))best=Math.min(best,cost(m,full));return;}
 for(const p of partitions(m.layers[P.length].length))visit([...P,p]);}
 visit([]);return {best,examined};
}
function fixture(n,w=[1,1,1]){
 const mid=[],roots=[];
 function add(label,p){roots.push({label,next:[mid.length],p:[20]});mid.push({label:"M",next:[0,1],p:[20-p,p]});}
 for(let i=0;i<n;i++){add("g"+i,6);add("g"+i,10);}add("A",2);add("D",14);
 return {D:20,e:5,w,layers:[roots,mid,[{label:"0"},{label:"1"}]]};
}
function main(){
 let assertions=0,examined=0,fullNodes=0,fullPruned=0,nontrivial=0,seed=91721;
 const check=(v)=>{assertions++;if(!v)throw Error("assertion "+assertions);};
 const rnd=n=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return (seed>>>8)%n;};
 const fixtures=[];
 for(let n=1;n<=4;n++){
  const m=fixture(n),s=solve(m);
  check(s.lower===s.upper&&s.upper===Math.min(2*n+6,n+7));
  fixtures.push({n,lower:s.lower,upper:s.upper,nodes:s.nodes,pruned:s.pruned});
 }
 const weighted=solve(fixture(3,[1,5,1]));check(weighted.lower===weighted.upper&&weighted.upper===20);
 for(let k=0;k<120;k++){
  const roots=Array.from({length:3},(_,i)=>({label:String(rnd(2)),next:[2*i,2*i+1],p:[0,0]}));
  for(const r of roots){r.p[0]=1+rnd(19);r.p[1]=20-r.p[0];}
  const mid=Array.from({length:6},()=>{const p=1+rnd(19);return {label:String(rnd(2)),next:[0,1],p:[p,20-p]};});
  const m={D:20,e:rnd(11),w:[1+rnd(3),1+rnd(3),1+rnd(3)],layers:[roots,mid,[{label:"0"},{label:"1"}]]};
  const b=brute(m),s=solve(m);examined+=b.examined;fullNodes+=s.nodes;fullPruned+=s.pruned;
  check(s.lower===b.best&&s.upper===b.best);
  for(const limit of [0,1,3,10]){const a=solve(m,limit);check(a.lower<=b.best&&b.best<=a.upper);if(a.lower<a.upper)nontrivial++;}
 }
 return {fixtures,weighted:{lower:weighted.lower,upper:weighted.upper},randomModels:120,bruteCandidates:examined,fullNodes,fullPruned,budgetChecks:480,nontrivial,assertions};
}
return {main,solve,feasible,brute};
}
if (typeof module !== "undefined") { module.exports=research(); if (require.main===module) console.log(JSON.stringify(module.exports.main(),null,2)); }

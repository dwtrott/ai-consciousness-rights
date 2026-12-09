"use strict";
// Proof-carrying lower bounds for finite assessment partitions.
function proofModule(){
"use strict";
const need=(b,msg)=>{if(!b)throw Error(msg);};
const int=Number.isSafeInteger, count=p=>new Set(p).size;
function validate(m){
 need(m&&Array.isArray(m.layers)&&m.layers.length&&Array.isArray(m.w)&&m.w.length===m.layers.length&&int(m.D)&&m.D>0&&m.D<=1e9&&int(m.e)&&m.e>=0&&m.e<=m.D,"model");
 let total=0;
 for(let t=0;t<m.layers.length;t++){
  const L=m.layers[t];need(Array.isArray(L)&&L.length&&int(m.w[t])&&m.w[t]>0,"layer");
  total+=L.length*m.w[t];need(int(total),"cost overflow");
  for(const h of L){
   need(h&&typeof h.label==="string","label");
   if(t+1<m.layers.length)need(Array.isArray(h.next)&&Array.isArray(h.p)&&h.next.length>0&&h.next.length===h.p.length&&h.next.every(x=>int(x)&&x>=0&&x<m.layers[t+1].length)&&h.p.every(x=>int(x)&&x>=0&&x<=m.D)&&h.p.reduce((s,x)=>s+x,0)===m.D,"row");
  }
 }
}
function terminal(L){const a=new Map();return L.map(h=>{if(!a.has(h.label))a.set(h.label,a.size);return a.get(h.label);});}
// Direct check, with each probability row aggregated separately; no prior solver dependency.
function conflict(m,t,i,j,suffix){
 const a=m.layers[t][i],b=m.layers[t][j];
 if(a.label!==b.label)return true;
 if(t===m.layers.length-1)return false;
 if(a.next.length!==b.next.length)return true;
 for(let k=0;k<a.next.length;k++)if(suffix[a.next[k]]!==suffix[b.next[k]])return true;
 const row=h=>{const z=new Map();for(let k=0;k<h.p.length;k++){const c=suffix[h.next[k]];z.set(c,(z.get(c)||0)+h.p[k]);}return z;};
 const A=row(a),B=row(b);let d=0;
 for(const c of new Set([...A.keys(),...B.keys()]))d+=Math.abs((A.get(c)||0)-(B.get(c)||0));
 return d>2*m.e;
}
function cost(m,P){return P.reduce((s,p,t)=>s+m.w[t]*count(p),0);}
function witnessOK(m,P,U){
 need(Array.isArray(P)&&P.length===m.layers.length,"witness layers");
 for(let t=0;t<P.length;t++)need(Array.isArray(P[t])&&P[t].length===m.layers[t].length&&P[t].every(x=>int(x)&&x>=0&&x<P[t].length),"witness shape");
 for(let t=0;t<P.length;t++)for(let i=0;i<P[t].length;i++)for(let j=0;j<i;j++)if(P[t][i]===P[t][j])need(!conflict(m,t,i,j,P[t+1]),"invalid witness");
 need(cost(m,P)===U,"witness cost");
}
function root(m){const P=[];P[m.layers.length-1]=terminal(m.layers.at(-1));return {t:m.layers.length-2,p:[],P};}
function normalize(m,s){while(s.t>=0&&s.p.length===m.layers[s.t].length){const P=s.P.slice();P[s.t]=s.p;s={t:s.t-1,p:[],P};}return s;}
function choices(m,s){
 const k=count(s.p),out=[];
 for(let c=0;c<=k;c++){
  let ok=true;
  for(let j=0;j<s.p.length;j++)if(s.p[j]===c&&conflict(m,s.t,s.p.length,j,s.P[s.t+1]))ok=false;
  if(ok)out.push(c);
 }
 return out;
}
function child(s,c){return {t:s.t,p:[...s.p,c],P:s.P};}
function bound(m,s,K){
 let B=0;
 for(let t=s.t+1;t<m.layers.length;t++)B+=m.w[t]*count(s.P[t]);
 for(let t=0;t<s.t;t++)B+=m.w[t]*count(terminal(m.layers[t]));
 if(s.t<0){need(K.length===0,"terminal clique");return B;}
 need(K.every(i=>int(i)&&i>=0&&i<m.layers[s.t].length)&&count(K)===K.length,"clique indices");
 for(let i=0;i<K.length;i++)for(let j=0;j<i;j++)need(conflict(m,s.t,K[i],K[j],s.P[s.t+1]),"not a conflict clique");
 return B+m.w[s.t]*Math.max(count(s.p),K.length);
}
function greedy(m,s){
 if(s.t<0)return [];
 const n=m.layers[s.t].length,A=Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>i!==j&&conflict(m,s.t,i,j,s.P[s.t+1])));
 const order=A.map((r,i)=>[i,r.filter(Boolean).length]).sort((a,b)=>b[1]-a[1]||a[0]-b[0]),K=[];
 for(const [i] of order)if(K.every(j=>A[i][j]))K.push(i);
 return K;
}
// Generator is not trusted. False claims cause an explicit failure on a cheaper completion.
function produce(m,U){
 validate(m);need(int(U)&&U>=0,"claim");
 function go(raw){
  const s=normalize(m,raw),K=greedy(m,s);
  if(bound(m,s,K)>=U)return {clique:K};
  need(s.t>=0,"claim false: cheaper partition");
  return {children:choices(m,s).map(c=>go(child(s,c)))};
 }
 return go(root(m));
}
// Standalone lower-bound verifier: no search, clique discovery, incumbent or prior solver.
// Child order is canonical; omission of an admissible branch invalidates the proof.
function verifyLower(m,U,tree){
 validate(m);need(int(U)&&U>=0,"claim");
 let nodes=0,leaves=0,depth=0;
 function go(raw,node,d){
  nodes++;depth=Math.max(depth,d);
  const s=normalize(m,raw);need(node&&typeof node==="object"&&!Array.isArray(node)&&Object.keys(node).length===1,"proof node");
  if(Array.isArray(node.clique)){leaves++;need(bound(m,s,node.clique)>=U,"insufficient lower bound");return;}
  need(s.t>=0&&Array.isArray(node.children),"branch shape");
  const C=choices(m,s);need(node.children.length===C.length,"missing/extra branch");
  for(let i=0;i<C.length;i++)go(child(s,C[i]),node.children[i],d+1);
 }
 go(root(m),tree,0);return {nodes,leaves,depth};
}
function verify(m,cert){validate(m);need(cert&&int(cert.claim)&&cert.claim>=0,"claim");witnessOK(m,cert.witness,cert.claim);return verifyLower(m,cert.claim,cert.tree);}
function fixture(n,w=[1,1,1]){
 const mid=[],roots=[];
 function add(label,p){roots.push({label,next:[mid.length],p:[20]});mid.push({label:"M",next:[0,1],p:[20-p,p]});}
 for(let i=0;i<n;i++){add("g"+i,6);add("g"+i,10);}add("A",2);add("D",14);
 return {D:20,e:5,w,layers:[roots,mid,[{label:"0"},{label:"1"}]]};
}
function main(prior){
 let checks=0,rejections=0,models=0,nodes=0,leaves=0,bytes=0,maxNodes=0,seed=91721;
 const check=b=>{checks++;need(b,"test "+checks);};
 const reject=fn=>{let bad=false;try{fn();}catch(e){bad=true;}check(bad);rejections++;};
 const rnd=n=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return (seed>>>8)%n;};
 const fixtures=[];
 function run(m,expected){
  const s=prior.solve(m);check(s.lower===s.upper);if(expected!==undefined)check(s.upper===expected);
  const c={claim:s.upper,witness:s.witness,tree:produce(m,s.upper)};
  const q=verify(m,JSON.parse(JSON.stringify(c)));models++;nodes+=q.nodes;leaves+=q.leaves;maxNodes=Math.max(maxNodes,q.nodes);bytes+=JSON.stringify(c).length;
  reject(()=>verifyLower(m,s.upper+1,c.tree));
  reject(()=>produce(m,s.upper+1));
  return {claim:s.upper,...q,proofBytes:JSON.stringify(c).length,cert:c};
 }
 for(let n=1;n<=4;n++){const {cert,...q}=run(fixture(n),Math.min(2*n+6,n+7));fixtures.push({n,...q});}
 const weighted=run(fixture(3,[1,5,1]),20);
 const sample=run(fixture(2),9).cert;
 function corrupt(tree){if(tree.children){tree.children.pop();return true;}return false;}
 const bad=JSON.parse(JSON.stringify(sample));check(corrupt(bad.tree));reject(()=>verify(fixture(2),bad));
 const invalid=JSON.parse(JSON.stringify(sample));invalid.witness[2]=[0,0];reject(()=>verify(fixture(2),invalid));
 reject(()=>verifyLower(fixture(2),9,{clique:[0,0]}));
 reject(()=>verifyLower(fixture(2),9,{clique:[0,1]})); // same label, same successor map only if merged; root is mid, p=.3,.5 -> compatible
 reject(()=>verifyLower(fixture(2),9,{children:[]}));
 for(let k=0;k<120;k++){
  const roots=Array.from({length:3},(_,i)=>({label:String(rnd(2)),next:[2*i,2*i+1],p:[0,0]}));
  for(const r of roots){r.p[0]=rnd(21);r.p[1]=20-r.p[0];}
  const mid=Array.from({length:6},()=>{const p=rnd(21);return {label:String(rnd(2)),next:[0,1],p:[p,20-p]};});
  const m={D:20,e:rnd(11),w:[1+rnd(3),1+rnd(3),1+rnd(3)],layers:[roots,mid,[{label:"0"},{label:"1"}]]};
  run(m,prior.brute(m).best);
 }
 return {fixtures,weighted:{claim:weighted.claim,nodes:weighted.nodes},models,nodes,leaves,bytes,maxNodes,rejections,checks};
}
return {produce,verify,verifyLower,main};
}
if(typeof module!=="undefined"){module.exports=proofModule();if(require.main===module)console.log(JSON.stringify(module.exports.main(require("./global_partition_bounds.js")),null,2));}

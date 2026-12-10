"use strict";
function semanticModule(){
"use strict";
const assert=(v,msg)=>{if(!v)throw Error(msg)},int=Number.isSafeInteger;
const token=s=>typeof s==="string"&&/^[A-Za-z0-9][A-Za-z0-9._:/-]{0,127}$/.test(s);
const key=a=>JSON.stringify([a.id,a.version]);
const cmp=(a,b)=>a<b?-1:a>b?1:0;
function table(rows,tag){
 assert(Array.isArray(rows),tag+" rows");const out=new Map();
 for(const a of rows){assert(a&&token(a.id)&&token(a.version)&&token(a.provenance),tag+" identifier/provenance");const k=key(a);assert(!out.has(k),tag+" duplicate");out.set(k,a);}
 return out;
}
// manifest must be independently approved and bound to this exact model context.
// This adapter checks consistency, not authenticity or actual authorization.
function adapt(m,manifest){
 assert(m&&manifest&&token(m.context)&&m.context===manifest.context,"context");
 assert(Array.isArray(m.layers)&&m.layers.length>0&&Array.isArray(manifest.layers)&&manifest.layers.length===m.layers.length,"layers");
 assert(int(m.D)&&m.D>0&&m.D<=1e9&&int(m.e)&&m.e>=0&&m.e<=m.D,"probability scale");
 assert(Array.isArray(m.w)&&m.w.length===m.layers.length,"weights");
 let cost=0;
 const layers=m.layers.map((L,t)=>{
  assert(Array.isArray(L)&&L.length>0&&Array.isArray(manifest.layers[t])&&manifest.layers[t].length===L.length,"layer size");
  assert(int(m.w[t])&&m.w[t]>0,"weight");cost+=L.length*m.w[t];assert(int(cost),"cost");
  const terminal=t===m.layers.length-1;
  return L.map((h,i)=>{
   const a=manifest.layers[t][i];
   assert(h&&a&&token(h.history)&&h.history===a.history&&typeof h.label==="string"&&h.label===a.label,"history/label");
   assert(L.filter(x=>x&&x.history===h.history).length===1,"duplicate history");
   const row=table(h.inputs,"input"),expected=table(a.inputs,"manifest");
   assert(row.size===expected.size,"domain size");assert(terminal?row.size===0:row.size>0,"terminal/domain");
   const ids=[...row.keys()].sort(cmp);
   for(const k of ids){assert(expected.has(k)&&row.get(k).provenance===expected.get(k).provenance,"domain/provenance mismatch");}
   const label=JSON.stringify([h.label,ids]);
   if(terminal)return {label};
   const next=[],p=[];let sum=0;
   for(const k of ids){const z=row.get(k);assert(int(z.next)&&z.next>=0&&z.next<m.layers[t+1].length,"successor");assert(int(z.p)&&z.p>=0&&z.p<=m.D,"mass");sum+=z.p;assert(sum<=m.D,"mass sum");next.push(z.next);p.push(z.p);}
   assert(sum===m.D,"mass sum");return {label,next,p};
  });
 });
 return {D:m.D,e:m.e,w:m.w.slice(),layers};
}
function parts(n){const out=[];function rec(a,k){if(a.length===n){out.push(a);return;}for(let i=0;i<=k;i++)rec([...a,i],Math.max(k,i+1));}rec([],0);return out;}
// independent oracle: unsorted named input matching, L1 via block masses.
function namedOK(m,P){
 for(let t=0;t<P.length;t++)for(let i=0;i<P[t].length;i++)for(let j=0;j<i;j++)if(P[t][i]===P[t][j]){
  const a=m.layers[t][i],b=m.layers[t][j];if(a.label!==b.label||a.inputs.length!==b.inputs.length)return false;
  if(t===P.length-1)continue;
  const A=new Map(),B=new Map();
  for(const u of a.inputs){const v=b.inputs.find(v=>v.id===u.id&&v.version===u.version);if(!v||P[t+1][u.next]!==P[t+1][v.next])return false;const k=P[t+1][u.next],l=P[t+1][v.next];A.set(k,(A.get(k)||0)+u.p);B.set(l,(B.get(l)||0)+v.p);}
  let d=0;for(const k of new Set([...A.keys(),...B.keys()]))d+=Math.abs((A.get(k)||0)-(B.get(k)||0));if(d>2*m.e)return false;
 }return true;
}
function main(pb){
 let checks=0,models=0,partitions=0,permutations=0,rejected=0,seed=1827;
 const check=(v,msg)=>{checks++;assert(v,msg||"test "+checks)};
 const rnd=n=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return (seed>>>8)%n;};
 const copy=x=>JSON.parse(JSON.stringify(x));
 const input=(id,next,p,version="1",provenance="ref:approved")=>({id,version,provenance,next,p});
 const h=(history,label,inputs=[])=>({history,label,inputs});
 const mk=(roots,mid,terminal,D=3,e=0)=>({context:"model:v1",D,e,w:mid?[2,1,3]:[2,3],layers:mid?[roots,mid,terminal]:[roots,terminal]});
 const manifest=m=>({context:m.context,layers:m.layers.map(L=>L.map(h=>({history:h.history,label:h.label,inputs:h.inputs.map(({id,version,provenance})=>({id,version,provenance}))})))});
 function verify(m,man=manifest(m)){
  const q=adapt(m,man),F=pb.encode(q);let best=Infinity,orig=Infinity;
  function rec(P){if(P.length<m.layers.length){for(const a of parts(m.layers[P.length].length))rec([...P,a]);return;}partitions++;const ok=namedOK(m,P),w=pb.witness(q,F,P),sat=pb.satisfies(F,w),cost=P.reduce((s,p,t)=>s+new Set(p).size*m.w[t],0);check(ok===pb.direct(q,P));check(ok===sat);if(ok){best=Math.min(best,cost);orig=Math.min(orig,F.obj.reduce((s,[c,id])=>s+Number(c)*w[id],0));check(namedOK(m,pb.decode(F,w)));}}
  rec([]);check(best===orig);models++;return {q,best,opb:pb.opb(F)};
 }
 const terminals=[h("end:a","A"),h("end:b","B")];
 const base=mk([h("a","same",[input("u",0,3),input("v",1,0),input("w",0,0)]),h("b","same",[input("u",0,3),input("v",1,0),input("w",0,0)])],null,terminals);
 const man=manifest(base),baseResult=verify(base,man);check(baseResult.best===8);
 const orders=[[0,1,2],[0,2,1],[1,0,2],[1,2,0],[2,0,1],[2,1,0]];
 for(const a of orders)for(const b of orders){const m=copy(base);m.layers[0][0].inputs=a.map(i=>base.layers[0][0].inputs[i]);m.layers[0][1].inputs=b.map(i=>base.layers[0][1].inputs[i]);const z=verify(m,man);check(z.opb===baseResult.opb,"byte invariant");permutations++;}
 const different=copy(base);different.layers[0][1].inputs[1].id="other";check(verify(different).best===10,"different domains incl zero mass");
 const version=copy(base);version.layers[0][1].inputs[1].version="2";check(verify(version).best===10,"version");
 const evidence=copy(base);evidence.layers[0][1].inputs[0].provenance="ref:other-approved";check(verify(evidence).best===8,"provenance not semantic equivalence key");
 const mutations=[
  (m,a)=>m.context="other", (m,a)=>delete m.layers[0][0].inputs[0].provenance,
  (m,a)=>m.layers[0][0].inputs[0].provenance="unapproved",
  (m,a)=>m.layers[0][0].inputs.push(m.layers[0][0].inputs[0]),
  (m,a)=>a.layers[0][0].inputs.push(a.layers[0][0].inputs[0]),
  (m,a)=>m.layers[0][0].inputs.pop(),(m,a)=>m.layers[0][0].inputs[1].id="other",
  (m,a)=>m.layers[0][0].inputs[0].version="2",(m,a)=>m.layers[0][0].label="changed",
  (m,a)=>m.layers[0][0].history="changed",(m,a)=>m.layers[0][0].inputs[0].next=99,
  (m,a)=>m.layers[0][0].inputs[0].p=2,(m,a)=>m.layers[0][0].inputs[0].p=-1,
  (m,a)=>m.layers[1][0].inputs=[input("x",0,0)],(m,a)=>delete a.layers[0][0].inputs,
  (m,a)=>m.layers[0][0].inputs[0].id="u\n", (m,a)=>{m.layers[0][1].history="a";a.layers[0][1].history="a";}
 ];
 for(const mut of mutations){const m=copy(base),a=copy(man);mut(m,a);let no=false;try{adapt(m,a)}catch{no=true;}check(no,"mutation not rejected");rejected++;}
 for(let k=0;k<64;k++){
  const mkLayer=(prefix,n,successors)=>Array.from({length:n},(_,i)=>{const ids=["u","v","w"].slice(0,1+rnd(3)),p=ids.map(()=>0);for(let j=0;j<3;j++)p[rnd(ids.length)]++;return h(prefix+i,String(rnd(2)),ids.map((id,j)=>input(id,rnd(successors),p[j],String(1+rnd(2)))));});
  const m=mk(mkLayer("a",3,3),mkLayer("b",3,2),terminals,3,rnd(4));const a=manifest(m),before=verify(m,a);
  for(const L of m.layers)for(const h of L)h.inputs.reverse();const after=verify(m,a);check(before.opb===after.opb);permutations++;
 }
 // Matching but false manifest cannot be detected: both describe a changed domain.
 const spoof=copy(base);spoof.layers[0][1].inputs[1].id="other";check(verify(spoof,manifest(spoof)).best===10);
 return {models,partitions,permutations,rejected,checks,baseOptimum:8,differentDomainOptimum:10,versionMismatchOptimum:10,matchedFalseManifestAccepted:true};
}
return {adapt,main};
}
if(typeof module!=="undefined"){module.exports=semanticModule();if(require.main===module)console.log(JSON.stringify(module.exports.main(require("./partition_pb_encoding.js")),null,2));}

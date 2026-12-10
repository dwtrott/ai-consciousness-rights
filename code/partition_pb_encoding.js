"use strict";
// Exact pseudo-Boolean encoding of explicit layered memory partitions.
function modulePB(){
"use strict";
const need=(x,s)=>{if(!x)throw Error(s)},I=Number.isSafeInteger;
function validate(m){need(m&&Array.isArray(m.layers)&&m.layers.length&&Array.isArray(m.w)&&m.w.length===m.layers.length&&I(m.D)&&m.D>0&&m.D<=1e9&&I(m.e)&&m.e>=0&&m.e<=m.D,"model");let total=0;for(let t=0;t<m.layers.length;t++){let L=m.layers[t];need(Array.isArray(L)&&L.length&&I(m.w[t])&&m.w[t]>0,"layer");total+=L.length*m.w[t];need(I(total),"cost");for(const h of L){need(h&&typeof h.label==="string","label");if(t+1<m.layers.length)need(Array.isArray(h.next)&&Array.isArray(h.p)&&h.next.length&&h.next.length===h.p.length&&h.next.every(i=>I(i)&&i>=0&&i<m.layers[t+1].length)&&h.p.every(p=>I(p)&&p>=0&&p<=m.D)&&h.p.reduce((a,b)=>a+b,0)===m.D,"row");}}}
const pairs=n=>Array.from({length:n},(_,i)=>Array.from({length:i},(_,j)=>[j,i])).flat();
function encode(m){validate(m);let n=0;const rows=[],obj=[],bits=[];const v=()=>++n;
const X=m.layers.map(L=>L.map((_,i)=>Array.from({length:i},v))),R=m.layers.map(L=>L.map((_,i)=>Array.from({length:i+1},v)));
const x=(t,i,j)=>X[t][Math.max(i,j)][Math.min(i,j)];
function ge(terms,b){const a=new Map();for(const [c,id] of terms)a.set(id,(a.get(id)||0n)+BigInt(c));const r=[...a].filter(z=>z[1]!==0n).map(([id,c])=>[c,id]);if(!r.length){need(BigInt(b)<=0n,"constant contradiction");return;}rows.push({a:r,b:BigInt(b)});}
for(let t=0;t<m.layers.length;t++){const L=m.layers[t];for(const [i,j] of pairs(L.length)){let y=x(t,i,j);if(L[i].label!==L[j].label||(t+1<m.layers.length&&L[i].next.length!==L[j].next.length))ge([[-1,y]],0);
for(let k=j+1;k<L.length;k++){let z=x(t,i,k),u=x(t,j,k);ge([[-1,y],[-1,z],[1,u]],-1);ge([[-1,y],[1,z],[-1,u]],-1);ge([[1,y],[-1,z],[-1,u]],-1);}}
for(let i=0;i<L.length;i++){const r=R[t][i][i],prior=X[t][i];obj.push([BigInt(m.w[t]),r]);for(const a of prior)ge([[-1,r],[-1,a]],-1);ge([[1,r],...prior.map(a=>[1,a])],1);for(let k=0;k<i;k++){const s=R[t][i][k],a=x(t,k,i),b=R[t][k][k];ge([[1,a],[-1,s]],0);ge([[1,b],[-1,s]],0);ge([[1,s],[-1,a],[-1,b]],-1);}}
if(t+1===m.layers.length)continue;
for(const [i,j] of pairs(L.length)){const a=L[i],b=L[j],y=x(t,i,j);if(a.label!==b.label||a.next.length!==b.next.length)continue;
for(let u=0;u<a.next.length;u++)if(a.next[u]!==b.next[u])ge([[1,x(t+1,a.next[u],b.next[u])],[-1,y]],0);
const budget=[];for(let k=0;k<m.layers[t+1].length;k++){const z=[];for(let c=1;c<=m.D;c*=2)z.push([c,v()]);bits.push({t,i,j,k,z});budget.push(...z);
const d=[];for(let u=0;u<a.next.length;u++){if(a.next[u]>=k)d.push([-a.p[u],R[t+1][a.next[u]][k]]);if(b.next[u]>=k)d.push([b.p[u],R[t+1][b.next[u]][k]]);}
ge([...z,...d],0);}
ge([...budget.map(([c,id])=>[-c,id]),[-(m.D-m.e),y]],-m.D);}
}
return {n,rows,obj,X,R,bits};}
function witness(m,F,P){const a=Array(F.n+1).fill(0);const rep=P.map(p=>p.map(k=>p.indexOf(k)));for(let t=0;t<P.length;t++){for(const [i,j] of pairs(P[t].length))a[F.X[t][j][i]]=+(P[t][i]===P[t][j]);for(let i=0;i<P[t].length;i++)a[F.R[t][i][rep[t][i]]]=1;}
for(const {t,i,j,k,z} of F.bits){let d=0;const h=m.layers[t][i],g=m.layers[t][j];for(let u=0;u<h.p.length;u++){if(rep[t+1][h.next[u]]===k)d+=h.p[u];if(rep[t+1][g.next[u]]===k)d-=g.p[u];}d=Math.max(0,d);for(const [c,id] of z)a[id]=Math.floor(d/c)%2;}return a;}
function value(terms,a){let s=0n;for(const [c,id] of terms)s+=c*BigInt(a[id]);return s;}
function satisfies(F,a){return a.length===F.n+1&&a.slice(1).every(v=>v===0||v===1)&&F.rows.every(r=>value(r.a,a)>=r.b);}
function decode(F,a){return F.R.map(L=>L.map(r=>{const k=r.findIndex(id=>a[id]===1);need(k>=0,"no rep");return k;}));}
function direct(m,P){for(let t=0;t<P.length;t++)for(const [i,j] of pairs(P[t].length))if(P[t][i]===P[t][j]){const a=m.layers[t][i],b=m.layers[t][j];if(a.label!==b.label)return false;if(t+1===P.length)continue;if(a.next.length!==b.next.length||a.next.some((k,u)=>P[t+1][k]!==P[t+1][b.next[u]]))return false;const d=new Map();for(let u=0;u<a.p.length;u++){let k=P[t+1][a.next[u]],l=P[t+1][b.next[u]];d.set(k,(d.get(k)||0)+a.p[u]);d.set(l,(d.get(l)||0)-b.p[u]);}if([...d.values()].reduce((s,v)=>s+Math.abs(v),0)>2*m.e)return false;}return true;}
function opb(F){const fmt=a=>a.map(([c,id])=>(c>=0n?"+":"")+c+" x"+id).join(" ");return "* #variable= "+F.n+" #constraint= "+F.rows.length+"\nmin: "+fmt(F.obj)+" ;\n"+F.rows.map(r=>fmt(r.a)+" >= "+r.b+" ;").join("\n")+"\n";}
function parts(n){let out=[];function go(p,k){if(p.length===n){out.push(p);return;}for(let i=0;i<=k;i++)go([...p,i],Math.max(k,i+1));}go([],0);return out;}
function main(){let seed=3921,checks=0,partitions=0,feasible=0,assignments=0,satisfying=0, maxVars=0,maxRows=0;const check=(v)=>{checks++;need(v,"test "+checks)},rnd=n=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return(seed>>>8)%n;};
function enumerate(m){const F=encode(m);maxVars=Math.max(maxVars,F.n);maxRows=Math.max(maxRows,F.rows.length);let best=Infinity,pb=Infinity;function go(P){if(P.length<m.layers.length){for(const p of parts(m.layers[P.length].length))go([...P,p]);return;}partitions++;const a=witness(m,F,P),ok=direct(m,P),sat=satisfies(F,a),cost=P.reduce((s,p,t)=>s+new Set(p).size*m.w[t],0);check(sat===ok);check(value(F.obj,a)===BigInt(cost));if(ok){feasible++;best=Math.min(best,cost);pb=Math.min(pb,Number(value(F.obj,a)));check(direct(m,decode(F,a)));}}go([]);check(best===pb);check(opb(F).split("\n").length===F.rows.length+3);return best;}
for(let k=0;k<72;k++){const roots=Array.from({length:3},()=>{let d=rnd(3)+1,p=Array(d).fill(0);for(let j=0;j<3;j++)p[rnd(d)]++;return {label:String(rnd(2)),next:p.map(()=>rnd(3)),p};});const mid=Array.from({length:3},()=>{const p=rnd(4);return {label:String(rnd(2)),next:[0,1],p:[p,3-p]};});enumerate({D:3,e:rnd(4),w:[1+rnd(3),1+rnd(3),1+rnd(3)],layers:[roots,mid,[{label:"0"},{label:String(rnd(2))}]]});}
const tiny=[];for(const e of [0,1])for(const equal of [false,true]){const m={D:1,e,w:[2,3],layers:[[{label:"a",next:[0,1],p:[1,0]},{label:"a",next:[0,1],p:[0,1]}],[{label:"b"},{label:equal?"b":"c"}]]};const F=encode(m),best=enumerate(m);let min=Infinity,count=0;for(let mask=0;mask<2**F.n;mask++){assignments++;const a=[0,...Array.from({length:F.n},(_,i)=>(mask>>i)&1)];if(satisfies(F,a)){satisfying++;count++;const P=decode(F,a);check(direct(m,P));const cost=P.reduce((s,p,t)=>s+new Set(p).size*m.w[t],0);check(value(F.obj,a)===BigInt(cost));min=Math.min(min,cost);}}check(min===best);tiny.push({e,equal,vars:F.n,rows:F.rows.length,minimum:min,satisfying:count});}
return {models:76,partitions,feasible,assignments,satisfying,maxVars,maxRows,checks,tiny};}
return {encode,witness,satisfies,decode,direct,opb,main};
}
if(typeof module!=="undefined"){module.exports=modulePB();if(require.main===module)console.log(JSON.stringify(module.exports.main(),null,2));}

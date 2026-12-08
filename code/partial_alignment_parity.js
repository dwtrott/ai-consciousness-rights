// Exact synthetic parity-graph benchmark. Node >=18; no dependencies.
function benchmark(){
const assert=(x,msg)=>{if(!x)throw Error(msg)};
const edges=[];for(let i=0;i<4;i++)for(let j=i+1;j<4;j++)edges.push([i,j]);
const bit=(f,i)=>(f>>i)&1, diff=(f,i,j)=>bit(f,i)^bit(f,j);
const maps=Array.from({length:256},(_,n)=>Array.from({length:4},(_,i)=>(n>>(2*i))&3));
function compress(audit,n=4){
 const adj=Array.from({length:n},()=>[]);
 for(const [i,j,d] of audit){adj[i].push([j,d]);adj[j].push([i,d]);}
 const c=Array(n).fill(-1),s=Array(n).fill(0);let k=0;
 for(let i=0;i<n;i++)if(c[i]<0){c[i]=k++;const stack=[i];while(stack.length){const u=stack.pop();for(const [v,d] of adj[u]){if(c[v]<0){c[v]=c[u];s[v]=s[u]^d;stack.push(v)}else if((s[u]^s[v])!==d)throw Error("inconsistent audit")}}}
 return {c,s,k};
}
function bounds(audit,pairs,pre=null){
 const {c,s,k}=pre??compress(audit);let fixed=0;const groups=new Map();
 for(const [i,j,w] of pairs){if(!w)continue;const d=s[i]^s[j];if(c[i]===c[j])fixed+=w*d;else{const a=Math.min(c[i],c[j]),b=Math.max(c[i],c[j]),key=a*k+b;const e=groups.get(key)??[a,b,0,0];e[2+d]+=w;groups.set(key,e);}}
 const es=[...groups.values()];let L=fixed,U=fixed;const parent=Array.from({length:k},(_,i)=>i);const root=i=>{while(parent[i]!==i)i=parent[i];return i};let forest=true;
 for(const [a,b,w0,w1] of es){L+=Math.min(w0,w1);U+=Math.max(w0,w1);const x=root(a),y=root(b);if(x===y)forest=false;else parent[x]=y;}
 let lo=Infinity,hi=-Infinity;for(let mask=0;mask<2**k;mask++){let v=fixed;for(const [a,b,w0,w1] of es)v+=diff(mask,a,b)?w0:w1;lo=Math.min(lo,v);hi=Math.max(hi,v);}
 return {L,U,lo,hi,forest};
}
let cases=0,forest=0,strict=0,closure=0,point=0,rawChecks=0,noninjective=0;
for(let mask=0;mask<64;mask++)for(let f=0;f<16;f++){
 const audit=edges.filter((_,i)=>bit(mask,i)).map(([i,j])=>[i,j,diff(f,i,j)]);
 const admissible=Array.from({length:16},(_,i)=>i).filter(h=>audit.every(([i,j,d])=>diff(h,i,j)===d));
 const pre=compress(audit);assert(admissible.length===2**pre.k,"fiber");
 const observed=new Map(audit.map(([i,j,d])=>[i*4+j,d]));
 for(const g of maps)for(const weights of [[1,1,1,1],[1,2,3,4]]){
 const pairs=g.map((j,i)=>[i,j,weights[i]]);const B=bounds(audit,pairs,pre);let low=Infinity,high=-Infinity;
 for(const h of admissible){let v=0;for(const [i,j,w] of pairs)v+=w*diff(h,i,j);low=Math.min(low,v);high=Math.max(high,v);rawChecks++}
 assert(low===B.lo&&high===B.hi,"exact");
 assert(B.L<=low&&high<=B.U,"outer");
 if(B.forest){forest++;assert(B.L===low&&B.U===high,"forest")}
 if(B.L<low||B.U>high)strict++;
 let l=0,u=0;for(const [i,j,w] of pairs){if(i===j)continue;const d=observed.get(Math.min(i,j)*4+Math.max(i,j));if(d===undefined)u+=w;else{l+=w*d;u+=w*d}}
 assert(l<=B.L&&B.U<=u,"direct outer");
 if(high-low<u-l)closure++;
 if(low===high)point++;
 if(new Set(g).size<4)noninjective++;
 cases++;
 }
}
const g=[2,2,0,0],h=[3,3,1,1];assert(g.some((_,i)=>g[h[i]]!==h[g[i]]),"noncommutation");
const a=[[0,1,0],[2,3,0]], b=[...a,[0,2,1]];
for(const m of [g,h]){const p=m.map((j,i)=>[i,j,1]);const x=bounds(a,p),y=bounds(b,p);assert(x.lo===0&&x.hi===4&&y.lo===4&&y.hi===4,"alignment fixture")}
const triangle=bounds([],[[0,1,1],[1,2,1],[2,0,1],[3,3,1]]);assert(triangle.U===3&&triangle.hi===2,"cycle");
let rejected=false;try{compress([[0,1,0],[1,2,0],[0,2,1]])}catch{rejected=true}assert(rejected,"inconsistent");
return {cases,forest,strict,closure,point,rawChecks,noninjective,triangle};
}
console.log(JSON.stringify(benchmark(),null,2));

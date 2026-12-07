"use strict";
// Run node code/prefix_fair_service.js
function regression(){
 const ck=(x,m)=>{if(!x)throw Error(m)};
 function build(X,q){
  const T=X.length,n=X[0].length,m=X[0][0].length,A=[];let N=2;
  const S=0,Z=1,ids=k=>Array.from({length:k},()=>N++);
  const slots=Array.from({length:T},()=>ids(m)),entry=Array.from({length:T},()=>ids(n)),chain=Array.from({length:T},()=>ids(n));
  const add=(u,v,l,h,f,tag=null)=>A.push({u,v,l,h,f,tag});
  let total=0, cum=Array(n).fill(0);
  for(let t=0;t<T;t++){
   let rows=Array(n).fill(0),cols=Array(m).fill(0);
   for(let i=0;i<n;i++)for(let j=0;j<m;j++){
    const f=X[t][i][j];ck(Number.isInteger(f)&&f>=0,"input");
    rows[i]+=f;cols[j]+=f;add(slots[t][j],entry[t][i],0,f?1:0,f,[t,i,j]);
   }
   for(let j=0;j<m;j++){ck(cols[j]<=q,"slot");add(S,slots[t][j],0,1,cols[j]);total+=cols[j]}
   for(let i=0;i<n;i++){
    ck(rows[i]<=q,"claim");add(entry[t][i],chain[t][i],rows[i]===q?1:0,1,rows[i]);
    cum[i]+=rows[i];add(chain[t][i],t+1<T?chain[t+1][i]:Z,Math.floor(cum[i]/q),Math.ceil(cum[i]/q),cum[i]);
   }
  }
  add(Z,S,0,T*m,total);return {A,N};
 }
 function integral(A,N,L,U){
  const ss=N,tt=N+1,G=Array.from({length:N+2},()=>[]),b=Array(N).fill(0);
  function edge(u,v,c){const e={v,c,rev:G[v].length},r={v:u,c:0,rev:G[u].length};G[u].push(e);G[v].push(r);return e}
  const links=A.map(({u,v},k)=>{ck(L[k]<=U[k],"bounds");b[u]-=L[k];b[v]+=L[k];return edge(u,v,U[k]-L[k])});
  let demand=0;
  for(let i=0;i<N;i++){if(b[i]>0){edge(ss,i,b[i]);demand+=b[i]}else if(b[i]<0)edge(i,tt,-b[i])}
  let sent=0;
  while(true){const parent=Array(N+2).fill(null),queue=[ss];parent[ss]=[-1,-1];
   for(let h=0;h<queue.length&&!parent[tt];h++){const u=queue[h];for(let k=0;k<G[u].length;k++){const e=G[u][k];if(e.c>0&&!parent[e.v]){parent[e.v]=[u,k];queue.push(e.v)}}}
   if(!parent[tt])break;
   let d=Infinity;for(let v=tt;v!==ss;){const [u,k]=parent[v];d=Math.min(d,G[u][k].c);v=u}
   for(let v=tt;v!==ss;){const [u,k]=parent[v],e=G[u][k];e.c-=d;G[v][e.rev].c+=d;v=u}sent+=d;
  }
  ck(sent===demand,"circulation infeasible");
  return links.map((e,k)=>U[k]-e.c);
 }
 const stats={instances:0,schedules:0,prefixChecks:0,edgeChecks:0,mandatoryChecks:0};
 function test(X,q){
  const {A,N}=build(X,q),T=X.length,n=X[0].length,m=X[0][0].length;
  let F=A.map(a=>a.f),counts=X.map(row=>row.map(r=>r.map(()=>0)));
  function balance(v){const b=Array(N).fill(0);A.forEach((a,k)=>{b[a.u]-=v[k];b[a.v]+=v[k]});ck(b.every(x=>x===0),"balance")}
  balance(F);
  for(let k=q;k>0;k--){
   const L=A.map((a,j)=>Math.max(a.l,F[j]-(k-1)*a.h)),U=A.map((a,j)=>Math.min(a.h,F[j]-(k-1)*a.l));
   const y=integral(A,N,L,U);balance(y);
   const Y=X.map(row=>row.map(r=>r.map(()=>0)));
   A.forEach((a,j)=>{ck(Number.isInteger(y[j])&&y[j]>=L[j]&&y[j]<=U[j],"integer bounds");F[j]-=y[j];if(a.tag){const [t,i,s]=a.tag;Y[t][i][s]=y[j];counts[t][i][s]+=y[j]}});
   const c=Array(n).fill(0),f=Array(n).fill(0);
   for(let t=0;t<T;t++){
    for(let s=0;s<m;s++)ck(Y[t].reduce((a,r)=>a+r[s],0)<=1,"slot");
    for(let i=0;i<n;i++){
     const z=Y[t][i].reduce((a,b)=>a+b,0),p=X[t][i].reduce((a,b)=>a+b,0);ck(z<=1,"claim");
     if(p===q){ck(z===1,"mandatory");stats.mandatoryChecks++}
     for(let s=0;s<m;s++)ck(Y[t][i][s]===0||X[t][i][s]>0,"support");
     c[i]+=z;f[i]+=p;ck(Math.floor(f[i]/q)<=c[i]&&c[i]<=Math.ceil(f[i]/q),"prefix");stats.prefixChecks++;
    }
   }stats.schedules++;
  }
  ck(F.every(x=>x===0),"residual");
  X.forEach((r,t)=>r.forEach((v,i)=>v.forEach((x,j)=>{ck(x===counts[t][i][j],"exact marginal");stats.edgeChecks++})));stats.instances++;
 }
 for(const q of [2,3]){
  const matrices=[];
  for(let a=0;a<=q;a++)for(let b=0;b<=q;b++)for(let c=0;c<=q;c++)for(let d=0;d<=q;d++)if(Math.max(a+b,c+d,a+c,b+d)<=q)matrices.push([[a,b],[c,d]]);
  for(const a of matrices)for(const b of matrices)test([a,b],q);
  if(q===2)for(const a of matrices)for(const b of matrices)for(const c of matrices)test([a,b,c],q);
 }
 test(Array.from({length:8},()=>[[1],[1]]),2);
 test(Array.from({length:9},()=>[[1],[1],[1]]),3);
 // Online impossibility fixture: after serving A first, forced A next
 // and no service for B violates exact prefix 1 for both (and vice versa).
 // The actual fractional second round is half each, but eligible assignment
 // may be constrained by the first choice only in an adaptive environment.
 return stats;
}
console.log(JSON.stringify(regression(),null,2));

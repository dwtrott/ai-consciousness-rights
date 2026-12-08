// Independent-parent provenance: exhaustive synthetic regression.
// -1 means a permitted root; all other parent IDs precede the vertex.
function classify(P,s,t){
  const n=P.length, lo=Array(n).fill(false), hi=lo.slice(), roots=[];
  for(let v=0;v<n;v++){
    lo[v]=v===s||P[v].every(u=>u>=0&&lo[u]);
    hi[v]=v===s||P[v].some(u=>u>=0&&hi[u]);
    roots[v]=new Set();
    for(const u of P[v]) if(u<0)roots[v].add(v);else for(const r of roots[u])roots[v].add(r);
  }
  const sharedPossible=[...roots[s]].some(r=>roots[t].has(r));
  const sharedNecessary=s===t||flow(P,s,t)<2;
  return [lo[t],hi[t],sharedNecessary,sharedPossible].map(Number);
}

function flow(P,s,t){
  const n=P.length,S=2*n,T=S+1,N=T+1,g=Array.from({length:N},()=>[]);
  function add(u,v){const a={v,c:1,rev:g[v].length},b={v:u,c:0,rev:g[u].length};g[u].push(a);g[v].push(b);}
  for(let v=0;v<n;v++){add(2*v,2*v+1);for(const u of P[v])add(2*v+1,u<0?T:2*u);}
  add(S,2*s);add(S,2*t);
  let f=0;
  while(f<2){
    const prev=Array(N).fill(null),q=[S];prev[S]=[-1,-1];
    for(let i=0;i<q.length&&!prev[T];i++){const u=q[i];for(let j=0;j<g[u].length;j++){const e=g[u][j];if(e.c&&!prev[e.v]){prev[e.v]=[u,j];q.push(e.v);}}}
    if(!prev[T])break;
    for(let v=T;v!==S;){const [u,j]=prev[v],e=g[u][j];e.c--;g[v][e.rev].c++;v=u;}f++;
  }return f;
}

function regression(){
  const n=5,P=[],choice=[],stats={families:0,histories:0,pairQueries:0,endpointChecks:0};
  function check(){
    stats.families++;
    const lo=Array(n*n*2).fill(1),hi=lo.map(()=>0);
    function enumerate(v){
      if(v<n){for(const u of P[v]){choice[v]=u;enumerate(v+1);}return;}
      stats.histories++;
      const paths=Array.from({length:n},(_,i)=>{const p=[];for(let j=i;j>=0;j=choice[j])p.push(j);return p;});
      for(let s=0;s<n;s++)for(let t=0;t<n;t++){
        const k=2*(s*n+t),r=+paths[t].includes(s),a=+(paths[s].at(-1)===paths[t].at(-1));
        lo[k]&=r;hi[k]|=r;lo[k+1]&=a;hi[k+1]|=a;
      }
    }enumerate(0);
    for(let s=0;s<n;s++)for(let t=0;t<n;t++){
      const k=2*(s*n+t),got=classify(P,s,t),want=[lo[k],hi[k],lo[k+1],hi[k+1]];
      if(got.some((x,i)=>x!==want[i]))throw Error(JSON.stringify({P,s,t,got,want}));
      stats.pairQueries++;stats.endpointChecks+=4;
    }
  }
  function families(v){if(v===n){check();return;}for(let mask=1;mask<(1<<(v+1));mask++){P[v]=Array.from({length:v+1},(_,i)=>i-1).filter((_,i)=>mask&(1<<i));families(v+1);}}
  families(0);
  const bottleneck=[[-1],[-1],[0,1],[2],[2]];
  if(classify(bottleneck,3,4).slice(2).join()!=="1,1")throw Error("bottleneck");
  const alternative=[[-1],[0],[0,1]];
  if(classify(alternative,0,2).slice(0,2).join()!=="1,1")throw Error("alternative paths");
  return stats;
}

console.log(JSON.stringify(regression(),null,2));

// Synthetic constrained provenance audit. Node.js, no dependencies.
function edges(n) {
  const e=[]; for(let v=0;v<n;v++) for(let u=0;u<v;u++) e.push([u,v]); return e;
}

function encode(n,s,t,phi) {
  if(!Number.isInteger(n)||n<1||![s,t].every(x=>Number.isInteger(x)&&x>=0&&x<n)) throw Error("invalid vertices");
  const e=edges(n), m=e.length;
  if(!phi.every(c=>Array.isArray(c)&&c.every(l=>Number.isInteger(l)&&l!==0&&Math.abs(l)<=m))) throw Error("invalid edge literal");
  const cnf=phi.map(c=>c.slice()); let count=m+n;
  const r=v=>m+1+v;
  for(let v=0;v<n;v++){
    if(v===s){cnf.push([r(v)]);continue;}
    const terms=[];
    for(let i=0;i<m;i++) if(e[i][1]===v){
      const z=++count, x=i+1, p=r(e[i][0]);
      cnf.push([-z,x],[-z,p],[z,-x,-p]); terms.push(z);
    }
    for(const z of terms) cnf.push([-z,r(v)]);
    cnf.push([-r(v),...terms]);
  }
  return {cnf,count,q:r(t),e};
}

function solve(cnf,count) {
  function recurse(a) {
    while(true){
      let unit=0, branch=0;
      for(const c of cnf){
        let sat=false, free=0, last=0;
        for(const l of c){const v=a[Math.abs(l)]; if(v===Math.sign(l)){sat=true;break;} if(v===0){free++;last=l;}}
        if(sat) continue;
        if(free===0) return null;
        if(free===1){unit=last;break;}
        if(!branch) branch=last;
      }
      if(unit){a[Math.abs(unit)]=Math.sign(unit);continue;}
      if(!branch) return a.map(v=>v===0?-1:v);
      const b=a.slice(); b[Math.abs(branch)]=1;
      a[Math.abs(branch)]=-1;
      return recurse(b)||recurse(a);
    }
  }
  return recurse(Array(count+1).fill(0));
}

function classify(n,s,t,phi) {
  const {cnf,count,q,e}=encode(n,s,t,phi);
  const yes=solve([...cnf,[q]],count), no=solve([...cnf,[-q]],count);
  const witness=a=>a===null?null:e.map((_,i)=>a[i+1]===1);
  return {status:yes?(no?"undetermined":"necessary"):(no?"impossible":"inconsistent"),yes:witness(yes),no:witness(no)};
}

function reachable(n,e,bits,s,t) {
  const seen=Array(n).fill(false);seen[s]=true;
  for(let v=0;v<n;v++) for(let i=0;i<e.length;i++) if(e[i][1]===v&&bits[i]&&seen[e[i][0]]) seen[v]=true;
  return seen[t];
}

function check(n,phi) {
  const e=edges(n), worlds=[];
  for(let k=0;k<2**e.length;k++){
    const bits=e.map((_,i)=>Boolean((k>>i)&1));
    if(phi.every(c=>c.some(l=>bits[Math.abs(l)-1]===(l>0)))) worlds.push(bits);
  }
  let count=0;
  for(let s=0;s<n;s++) for(let t=0;t<n;t++){
    const a=classify(n,s,t,phi);
    const yes=worlds.some(b=>reachable(n,e,b,s,t)), no=worlds.some(b=>!reachable(n,e,b,s,t));
    const expected=yes?(no?"undetermined":"necessary"):(no?"impossible":"inconsistent");
    if(a.status!==expected) throw Error("wrong status");
    for(const [w,truth] of [[a.yes,true],[a.no,false]]){
      if(w===null){if(truth?yes:no)throw Error("missing witness");}
      else if(!worlds.some(b=>b.every((x,i)=>x===w[i]))||reachable(n,e,w,s,t)!==truth) throw Error("invalid witness");
    }
    count++;
  }
  return count;
}

function runTests(){
  let queries=0;
  // Every possible subset of the eight complete three-vertex DAGs.
  for(let family=0;family<256;family++){
    const phi=[];
    for(let k=0;k<8;k++) if(!((family>>k)&1)) phi.push([1,2,3].map(l=>(k>>(l-1))&1?-l:l));
    queries+=check(3,phi);
  }
  // Fixed reproducible pseudorandom CNFs over six edges.
  let seed=17; const next=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed;};
  for(let k=0;k<128;k++){
    const phi=Array.from({length:1+next()%12},()=>Array.from({length:1+next()%3},()=>{const z=next();return (1+(z>>>1)%6)*(z&1?1:-1);}));
    queries+=check(4,phi);
  }
  // Edge order 01,02,12. First family prohibits a complete path;
  // second requires either direct or indirect path.
  const a=classify(3,0,2,[[-2],[1,3],[-1,-3]]);
  const b=classify(3,0,2,[[2,1],[2,3]]);
  if(a.status!=="impossible"||b.status!=="necessary") throw Error("correlated fixture");
  return {families:384,queries,solverCalls:2*queries,correlatedFixtures:2};
}

if (typeof module !== 'undefined') { module.exports={classify,encode,solve}; if(require.main===module) console.log(runTests()); }

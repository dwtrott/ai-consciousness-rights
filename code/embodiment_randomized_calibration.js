// Embodiment X: exact integer finite-grid and finite-prior regressions.
function run() {
  const assert=(x,msg)=>{if(!x)throw Error(msg)};
  let grid=0, endpoints=0, dual=0, parity=0;
  for(let A=1;A<=4;A++)for(let B=1;B<=4;B++){
    let worst=0;
    for(let a=-20;a<=20;a++)for(let b=-20;b<=20;b++){
      if(Math.abs(a)+Math.abs(b)>20)continue;
      const x=A*Math.abs(a),y=B*Math.abs(b),m=Math.max(x,y);
      const r=A*(m-x)+B*(m-y);
      assert(r<=20*A*B,"two-sensor bound");
      worst=Math.max(worst,r);grid++;
    }
    assert(worst===20*A*B,"attainment");endpoints++;
  }
  const k=3,n=1<<k,den=4**k;
  const chi=(s,x)=>{let z=s&x,p=1;while(z){p=-p;z&=z-1}return p};
  const odd=[1,2,4,7],reps=[0,1,2,3];
  const norm=x=>x.reduce((a,b)=>a+Math.abs(b),0);
  const laws=[];
  for(let i=0;i<81;i++){
    let z=i;const f=Array(n).fill(0);
    for(const x of reps){f[x]=z%3-1;f[x^(n-1)]=-f[x];z=Math.floor(z/3)}
    laws.push({f,c:odd.map(s=>f.reduce((v,u,x)=>v+u*chi(s,x),0))});
  }
  const selections=[[1,2,4],[1,2],[3,4,8],[0,15],[1,6,10],[7,11,13,14]];
  for(const t of [[2,2,2],[2,3,4],[4,4,4]]){
    const w=odd.map(s=>t.reduce((v,u,i)=>v*((s>>i)&1?u:4),1));
    const data=laws.map(l=>({...l,v:Array.from({length:n},(_,x)=>l.c.reduce((a,c,j)=>a+c*w[j]*chi(odd[j],x),0))}));
    for(const ds of selections){
      const J=ds.length,miss=odd.map((_,s)=>ds.filter(d=>!(d&(1<<s))).length);
      const W=Math.max(...w.map((v,s)=>v*v*miss[s]));
      function gap(prior){
        let numerator=0;
        for(const d of ds){
          const groups=new Map();
          for(const l of prior){
            const key=l.c.filter((_,s)=>d&(1<<s)).join(",");
            if(!groups.has(key))groups.set(key,Array(n).fill(0));
            const g=groups.get(key);
            for(let x=0;x<n;x++)g[x]+=l.v[x];
            numerator+=norm(l.v);
          }
          for(const g of groups.values())numerator-=norm(g);
        }
        const L=prior.length,D=n*n*den;
        assert(numerator>=0,"nonnegative Jensen gap");
        assert(BigInt(numerator)**2n*BigInt(J*den*den)<=BigInt(L*J*D)**2n*BigInt(W),"spectral bound");
        dual++;
        return numerator;
      }
      for(let i=0;i<data.length;i++){
        for(let j=i;j<data.length;j++)gap([data[i],data[j]]);
        gap([data[i],data[(i+17)%81],data[(i+35)%81]]);
      }
      for(let s=0;s<odd.length;s++){
        const a=data.find(l=>l.c[s]===n),b=data.find(l=>l.c[s]===-n);
        assert(a&&b,"parity witnesses");
        assert(gap([a,b])===2*n*n*w[s]*miss[s],"parity lower bound");parity++;
      }
    }
  }
  return {two_sensor_grid:grid,attaining_reliability_pairs:endpoints,finite_prior_dual_checks:dual,parity_lower_checks:parity};
}
console.log(JSON.stringify(run(),null,2));

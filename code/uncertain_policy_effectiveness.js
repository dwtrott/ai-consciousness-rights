// Exact synthetic checks; Node >=18, no dependencies.
function verify(){
  const check=(condition)=>{if(!condition)throw Error("assertion failed")};
  const pop=(x)=>{let c=0;for(;x;x&=x-1)c++;return c};
  let local=0,assignments=0,family=0;
  for(let n=1;n<=5;n++){
    const masks=Array.from({length:1<<n},(_,x)=>x);
    const minima=new Map();
    for(const w of masks)for(const a of masks)for(const b of masks){
      assignments++;
      const key=[pop(w),pop(a),pop(b)].join(",");
      const v=minima.get(key)??Array(5).fill(Infinity);
      for(let p=0;p<=4;p++)v[p]=Math.min(v[p],p*pop(w&a)+(4-p)*pop(w&b));
      minima.set(key,v);
    }
    for(const [key,v] of minima){
      const [q,a,b]=key.split(",").map(Number);
      for(let p=0;p<=4;p++){
        check(v[p]===p*Math.max(0,a+q-n)+(4-p)*Math.max(0,b+q-n));
        local++;
      }
    }
  }
  // Two cells of n units; n target units in total, opposite arm marginal rates.
  // Conditional score denominator = 4*n, with exact integer numerator.
  for(let n=2;n<=40;n+=2)for(let a=n/2;a<=n;a++){
    const lows=[];
    for(let p=0;p<=4;p++){
      let best=Infinity;
      for(let q=0;q<=n;q++){
        const z=(s,t)=>Math.max(0,s+t-n);
        const v=p*(z(a,q)+z(n-a,n-q))+(4-p)*(z(n-a,q)+z(a,n-q));
        best=Math.min(best,v);
      }
      lows.push(best);
    }
    check(lows[0]===0&&lows[4]===0);
    check(Math.max(...lows)===lows[2]);
    check(lows[2]===4*a-2*n);
    family++;
  }
  return {latent_assignments:assignments,local_exact_checks:local,two_cell_fixtures:family};
}
console.log(JSON.stringify(verify()));

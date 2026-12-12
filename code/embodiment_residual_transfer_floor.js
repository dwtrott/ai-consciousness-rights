// Exact integer regression. Run: node code/embodiment_residual_transfer_floor.js
(function verify(log) {
  "use strict";
  const assert=(v,m)=>{if(!v)throw Error(m)};
  const choose=(n,k)=>{if(k<0||k>n)return 0;let z=1;for(let i=1;i<=k;i++)z=z*(n-i+1)/i;return z};
  const pop=n=>{let z=0;while(n){z+=n&1;n>>=1}return z};
  const hist=rows=>{let h=Array(7).fill(0);for(let omit=0;omit<4;omit++)for(let a=0;a<5;a++)for(let b=a+1;b<5;b++){let x=0;for(let i=0;i<4;i++)if(i!==omit)x+=pop(rows[i]&((1<<a)|(1<<b)));h[x]++}return h};
  const A=hist([1,2,28,28]), B=hist([3,3,12,20]);
  assert(A.join()==="0,2,26,6,6,0,0"&&B.join()==="0,4,18,16,2,0,0","witness histograms");
  const H=new Map();let designs=0;
  for(let a=0;a<32;a++)for(let b=a;b<32;b++)for(let c=b;c<32;c++)for(let d=c;d<32;d++){
    if(pop(a)+pop(b)+pop(c)+pop(d)!==8)continue;
    const h=hist([a,b,c,d]);H.set(h.join(),h);designs++;
  }
  assert(designs===6225&&H.size===101,"enumeration");
  function bern(p,l){
    const a=Array(7).fill(0);
    for(let j=0;j<=6;j++)for(let i=j;i<=6;i++)a[j]+=p[i]*choose(i,j)*l**(i-j)*2**(6-i);
    return a.map((_,k)=>a.slice(0,k+1).reduce((z,v,j)=>z+v*choose(k,j)*(60/choose(6,j)),0));
  }
  let certified=0;
  for(const h of H.values()){
    assert([0,1,2].some(t=>[0,1].every(l=>bern(h.map((v,i)=>2*v-t*A[i]-(2-t)*B[i]),l).every(x=>x>=0))),"dominance");
    certified++;
  }
  // d(i/N) = numerator / den; m,p are its negative/positive parts.
  const N=100000, n=BigInt(N), den=20n*n**4n;
  const m=[],p=[];
  for(let i=0;i<=N;i++){const k=BigInt(i),v=k*(n-k)**2n*(2n*k-n);m.push(v<0n?-v:0n);p.push(v>0n?v:0n)}
  function peak(a){let k=0;for(let i=1;i<=N;i++)if(a[i]>a[k])k=i;
    for(let i=1;i<=k;i++)assert(a[i]>=a[i-1],"left monotonicity");
    for(let i=k+1;i<=N;i++)assert(a[i]<=a[i-1],"right monotonicity");
    return k;
  }
  const km=peak(m),kp=peak(p);
  const clamp=(x,a,b)=>Math.min(b,Math.max(a,x));
  const mp=(r,e)=>{let l=Math.max(0,r-e),h=Math.min(N,r+e);return [m[clamp(km,l,h)],p[clamp(kp,l,h)]]};
  function floorGrid(e){
    let num=0n,div=1n,rbest=0;
    for(let r=0;r<=N;r++){
      let [a,b]=mp(r,e);
      if(a+b!==0n&&a*b*div>num*(a+b)){num=a*b;div=a+b;rbest=r}
    }
    return {num,div:div*den,rbest};
  }
  function le(a,b,c,d){return a*d<=c*b}
  let last={num:0n,div:1n},out=[];
  for(const e of [0,1000,5000,10000,15000,20000,25000,26000]){
    const f=floorGrid(e);assert(le(last.num,last.div,f.num,f.div),"radius monotonicity");last=f;
    // Lipschitz upper = grid lower + 1/(10N); exact rational comparisons.
    const ubn=f.num*(10n*n)+f.div,ubd=f.div*10n*n;
    const scale=1000000000n;
    const lo=f.num*scale/f.div,hi=(ubn*scale+ubd-1n)/ubd;
    out.push({epsilon:e/N,reference:f.rbest/N,lower:Number(lo)/Number(scale),upper:Number(hi)/Number(scale)});
    if(e===10000){
      assert(le(576000n,1000000000n,f.num,f.div),"known lower at r=1/2");
      // Two reference means .47,.53. Single threshold is >=.03 away from one.
      let v=[...mp(47000,e),...mp(53000,e)].reduce((a,b)=>a<b?a:b);
      // n_cal=10^6; Chebyshev bound 1/(n_cal*(.06)^2)=1/3600.
      const low=v*3599n,lowd=den*3600n;
      // Plug-in upper = floor bound + .1/(2 sqrt(10^6)) = +1/20000.
      assert(!le(low,lowd,ubn*20000n+ubd,ubd*20000n),"strict threshold failure");
      log({thresholdLower:Number(low)/Number(lowd),pluginUpper:Number(ubn)/Number(ubd)+1/20000});
    }
  }
  log({designs,certified,histograms:H.size,gridPoints:N+1,radii:out});
})(x=>console.log(JSON.stringify(x,null,2)));

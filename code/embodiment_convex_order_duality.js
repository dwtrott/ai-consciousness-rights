// Exact synthetic regression; Node >=18, no dependencies.
function run() {
  const pc = n => { let c=0; while(n){n&=n-1;c++;} return c; };
  const masks=(n,k)=>Array.from({length:1<<n},(_,i)=>i).filter(x=>pc(x)===k);
  function design(C,D,b){
    if(b>C){if(b>D)throw Error("not sparse");return design(D,C,b).map(i=>(i%C)*D+Math.floor(i/C));}
    return Array.from({length:b},(_,i)=>i*D+i%D);
  }
  const maskOf=arr=>arr.reduce((x,i)=>x|(1<<i),0);
  function rects(C,D,K,L){
    const out=[];
    for(const E of masks(C,K))for(const H of masks(D,L)){
      let r=0;
      for(let i=0;i<C;i++)if(E>>i&1)r|=H<<(i*D);
      out.push(r);
    }
    return out;
  }
  function hist(M,rr,T){
    const h=Array(T+1).fill(0);
    for(const r of rr)h[pc(M&r)]++;
    return h;
  }
  function tails(h){
    return h.map((_,t)=>h.reduce((s,c,j)=>s+c*Math.max(j-t,0),0));
  }
  const assert=(v,msg)=>{if(!v)throw Error(msg)};
  let configurations=0,matrixVisits=0,tailChecks=0,exactRiskChecks=0;
  for(let C=1;C<=4;C++)for(let D=1;D<=4;D++){
    const N=C*D,full=(1<<N)-1,s=Math.max(C,D);
    for(let K=1;K<=C;K++)for(let L=1;L<=D;L++){
      const T=K*L,rr=rects(C,D,K,L),opt=new Map();
      for(let b=0;b<=N;b++){
        if(b>s&&N-b>s)continue;
        const M=b<=s?maskOf(design(C,D,b)):full^maskOf(design(C,D,N-b));
        assert(pc(M)===b,"budget");
        opt.set(b,hist(M,rr,T));
        configurations++;
      }
      const ts=new Map([...opt].map(([b,h])=>[b,tails(h)]));
      for(let M=0;M<=full;M++){
        const b=pc(M);if(!opt.has(b))continue;
        matrixVisits++;
        const h=hist(M,rr,T),t=tails(h),best=ts.get(b);
        for(let j=0;j<=T;j++){
          assert(t[j]>=best[j],"convex stop loss");
          tailChecks++;
        }
        assert(t[0]===best[0],"equal mean");
        // q in {0, 1/2, 1}: common denominator 2^T for half.
        const w=a=>a.reduce((v,n,j)=>v+n*2**(T-j),0);
        assert(h[0]>=opt.get(b)[0]&&w(h)>=w(opt.get(b)),"risk");
        exactRiskChecks+=2;
      }
    }
  }
  const rr=rects(3,4,2,3);
  const a=hist(7|(11<<4)|(13<<8),rr,6),b=hist(1|(15<<4)|(15<<8),rr,6);
  assert(JSON.stringify(a)===JSON.stringify([0,0,0,0,6,6,0]),"fixture a");
  assert(JSON.stringify(b)===JSON.stringify([0,0,0,2,6,0,4]),"fixture b");
  return {configurations,matrixVisits,tailChecks,exactRiskChecks,fixtureHistograms:[a,b],assertionFailures:0};
}
console.log(JSON.stringify(run(), null, 2));

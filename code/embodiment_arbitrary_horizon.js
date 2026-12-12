"use strict";
// Exact finite regression, Node >=18, no dependencies.
function verify(){
  const assert=(v,m)=>{if(!v)throw Error(m)};
  const abs=x=>x<0?-x:x, gcd=(a,b)=>b?gcd(b,a%b):abs(a);
  const fmt=(a,b)=>{const g=gcd(a,b);return `${a/g}/${b/g}`};
  const choose=(n,k)=>{let z=1n;for(let i=1;i<=k;i++)z=z*BigInt(n-i+1)/BigInt(i);return z};
  function hull(points){
    const map=new Map();
    for(const [c,g] of points)if(!map.has(c)||map.get(c)<g)map.set(c,g);
    const sorted=[...map].sort((a,b)=>a[0]<b[0]?-1:a[0]>b[0]?1:0);
    const h=[];
    for(const p of sorted){
      if(h.length&&p[1]<=h[h.length-1][1])continue;
      while(h.length>=2){
        const a=h[h.length-2],b=h[h.length-1];
        if((b[1]-a[1])*(p[0]-b[0])>(p[1]-b[1])*(b[0]-a[0]))break;
        h.pop();
      }h.push(p);
    }return h;
  }
  const results=[];let policyChecks=0,tailChecks=0,gainChecks=0;
  for(let M=1;M<=17;M++){
    const J=Math.floor((M-1)/2),C=2n**BigInt(M),G=C*4096n**BigInt(J);
    const rew=(n,s)=>s===0?G*3367n**BigInt(n/2)/4096n**BigInt(n/2):0n;
    const dp=new Map(),key=(n,s)=>`${n},${Math.abs(s)}`;
    for(let n=M;n>=0;n--)for(let s=n%2;s<=n;s+=2){
      const a=[[0n,0n]];
      if(n<M)for(const p of dp.get(key(n+1,s+1)))for(const q of dp.get(key(n+1,s-1))){
        assert((p[0]+q[0])%2n===0n&&(p[1]+q[1])%2n===0n,"scale");
        a.push([C+(p[0]+q[0])/2n,rew(n,s)+(p[1]+q[1])/2n]);
      }dp.set(key(n,s),hull(a));
    }
    const H=dp.get(key(0,0)),Knum=BigInt(2*J+1)*choose(2*J,J),Kden=4n**BigInt(J);
    const fixed=[[0n,0n]];let g=0n;
    for(let n=1;n<=M;n++){
      if(n%2){const j=(n-1)/2;g+=rew(2*j,0)*choose(2*j,j)/4n**BigInt(j)}
      fixed.push([BigInt(n)*C,g]);
    }
    const FH=hull(fixed);
    assert(H.at(-1)[1]===FH.at(-1)[1],"maximum gain");
    if(M===5)assert(H.map(p=>fmt(p[0],C)).join(",")==="0/1,1/1,5/2,13/4,33/8","previous five-draw frontier");
    for(let i=1;i<H.length;i++){
      // Choose a resource price strictly between neighboring slopes.
      const a=H[i-1],b=H[i],u=H[i+1]||[b[0]+1n,b[1]];
      const lnum=b[1]-a[1],lden=b[0]-a[0],rnum=u[1]-b[1],rden=u[0]-b[0];
      const num=lnum*rden+rnum*lden,den=2n*lden*rden;
      const val=new Map(),go=new Map();
      for(let n=M;n>=0;n--){
        let stopped=false;
        for(let s=n%2;s<=n;s+=2){
          let p=[0n,0n];
          if(n<M){
            const x=val.get(key(n+1,s+1)),y=val.get(key(n+1,s-1));
            const z=[C+(x[0]+y[0])/2n,rew(n,s)+(x[1]+y[1])/2n];
            if(z[1]*den>z[0]*num)p=z;
          }
          const cont=p[0]>0n;
          assert(!(stopped&&cont),"noncentral rule");if(!cont)stopped=true;
          val.set(key(n,s),p);go.set(key(n,s),cont);
        }
      }
      const p=val.get(key(0,0));assert(p[0]===b[0]&&p[1]===b[1],"exposed vertex");policyChecks++;
      function law(t,v){
        let reach=new Map([[0,1n]]),scale=1n,spent=0n,terminal=0n;const tails=[],ties=[];
        for(let n=0;n<=M;n++){
          let survive=0n,tie=0n;const next=new Map();
          for(const [s,mass] of reach){
            if(go.get(key(n,s))){
              survive+=mass;if(s===0)tie+=mass;
              for(const z of [-1,1])next.set(s+z,(next.get(s+z)||0n)+mass*(v+BigInt(z)*t));
            }else terminal+=BigInt(Math.sign(s))*mass*(2n*v)**BigInt(M-n);
          }
          tails.push([survive,scale]);ties.push([tie,scale]);
          spent+=survive*(2n*v)**BigInt(M-n);
          reach=next;scale*=2n*v;
        }
        return {tails,ties,spent,terminal,den:(2n*v)**BigInt(M)};
      }
      const nullLaw=law(0n,1n);
      assert(nullLaw.spent*C===p[0]*nullLaw.den,"null cost");
      for(let j=0;j<=J;j++)assert(nullLaw.ties[2*j][0]*4n**BigInt(j)<=choose(2*j,j)*nullLaw.ties[2*j][1],"tie mass");
      let last=nullLaw;
      for(let k=0;k<=16;k++){
        const t=27n*BigInt(k),v=1024n,z=law(t,v);
        for(let n=0;n<=M;n++){
          assert(z.tails[n][0]*last.tails[n][1]<=last.tails[n][0]*z.tails[n][1],"tail monotonicity");tailChecks++;
        }
        last=z;
        // Verify gain formula d*E(sign stopped sum)/2 using exact common denominator.
        let sum=0n;
        for(let j=0;j<=J;j++){
          const [a,div]=nullLaw.ties[2*j];
          sum+=a*(v*v-t*t)**BigInt(j)*v**BigInt(2*(J-j))*(4n**BigInt(J)/div);
        }
        assert(z.terminal*v**BigInt(2*J+1)*4n**BigInt(J)===z.den*t*sum,"gain identity");gainChecks++;
        // Transfer bound, in correlation form (G(d)=d*correlation/2).
        const parity=law(27n,64n);
        assert((27n*parity.terminal*v*z.den-t*z.terminal*64n*parity.den)*Kden*64n*v
          <=Knum*(27n*27n*v*v-t*t*64n*64n)*parity.den*z.den,"gain deficit");
      }
    }
    results.push({M,vertices:H.length,lastCount:fmt(H.at(-1)[0],C),K:fmt(Knum,Kden),maxGainNormalized:fmt(H.at(-1)[1],G),hull:[5,7,9].includes(M)?H.map(([c,g])=>[fmt(c,C),fmt(g,G)]):undefined});
  }
  // A sign-symmetric but noncentral policy continues after agreement, not disagreement.
  assert(2n*4096n+4096n/2n+729n/2n>2n*4096n+4096n/2n,"noncentral counterexample");
  return {results,policyChecks,tailChecks,gainChecks};
}
console.log(JSON.stringify(verify(), null, 2));

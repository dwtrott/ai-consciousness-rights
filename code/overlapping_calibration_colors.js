// Dependency-free Node >=18; synthetic checks only.
function regression(){
  const assert=(b)=>{if(!b)throw Error("assertion failed")};
  const sum=a=>a.reduce((x,y)=>x+y,0);
  const sq=a=>sum(a.map(x=>x*x));
  let packedChecks=0, designs=0, rareChecks=0, pairChecks=0, marginalChecks=0, varianceChecks=0;
  for(let C=1;C<=5;C++)for(let M=1;M<=5;M++){
    const maxima=new Map();
    function visit(a){
      if(a.length<C){for(let j=1;j<=M;j++)visit([...a,j]);return;}
      const N=sum(a), v=Array(C).fill(1);let left=N-C;
      for(let j=0;j<C;j++){const d=Math.min(left,M-1);v[j]+=d;left-=d;}
      assert(sq(a)<=sq(v));packedChecks++;
      maxima.set(N,Math.max(maxima.get(N)||0,sq(a)));
    }
    visit([]);
    for(const [N,s] of maxima){
      const v=Array(C).fill(1);let left=N-C;
      for(let j=0;j<C;j++){const d=Math.min(left,M-1);v[j]+=d;left-=d;}
      assert(sq(v)===s);designs++;
    }
  }
  // Couple groups by prefixes of the same independent base-three draws.
  for(let a=1;a<=5;a++)for(let b=1;b<=5;b++)for(let c=1;c<=5;c++){
    const sizes=[a,b,c], L=Math.max(...sizes), total=3**L;
    for(let threshold=1;threshold<=2;threshold++){
      let zero=0;const counts=sizes.map(g=>Array(2**g).fill(0));
      for(let x=0;x<total;x++){
        let z=x;const bits=[];for(let j=0;j<L;j++){bits.push(+(z%3<threshold));z=Math.floor(z/3);}
        if(sum(bits)===0)zero++;
        sizes.forEach((g,i)=>{let mask=0;for(let j=0;j<g;j++)mask+=bits[j]*2**j;counts[i][mask]++;});
      }
      assert(zero===(3-threshold)**L);rareChecks++;
      sizes.forEach((g,i)=>counts[i].forEach((v,mask)=>{
        let ones=0;for(let j=0;j<g;j++)ones+=(mask>>j)&1;
        assert(v===threshold**ones*(3-threshold)**(g-ones)*3**(L-g));marginalChecks++;
      }));
    }
  }
  // All nonzero linear forms on F_2^d: pairwise independent, not jointly independent.
  const parity=x=>{let v=0;while(x){v^=x&1;x>>=1;}return v;};
  for(let d=2;d<=7;d++){
    const q=2**d;let zeros=0;
    for(let u=0;u<q;u++){if(Array.from({length:q-1},(_,i)=>parity((i+1)&u)).every(v=>v===0))zeros++;}
    assert(zeros===1);
    for(let a=1;a<q;a++)for(let b=a+1;b<q;b++){
      const counts=[0,0,0,0];for(let u=0;u<q;u++)counts[2*parity(a&u)+parity(b&u)]++;
      assert(counts.every(v=>v===q/4));pairChecks++;
    }
  }
  // Proportional class sizes and shared fair bits attain the variance proxy.
  for(let g=1;g<=5;g++)for(let a=1;a<=4;a++)for(let b=1;b<=4;b++)for(let c=1;c<=4;c++){
    const weights=[a,b,c], W=sum(weights), N=g*W;
    let second=0;
    for(let x=0;x<2**g;x++){
      const count=Array.from({length:g},(_,j)=>(x>>j)&1).reduce((u,v)=>u+v,0)*W;
      second+=(2*count-N)**2;
    }
    assert(second===2**g*g*W*W);varianceChecks++;
  }
  const example=[90,10].map(g=>g*100);
  const D=sum(example.map(Math.sqrt))**2;
  const rho=Math.sqrt((5*Math.log(2)+Math.log(40))*D/(2*1000**2));
  return {packedChecks,designs,rareChecks,marginalChecks,pairChecks,varianceChecks,example:{D,effective:1000**2/D,rho},assertionFailures:0};
}
console.log(JSON.stringify(regression(),null,2));

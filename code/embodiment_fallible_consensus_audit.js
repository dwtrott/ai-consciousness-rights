// Exact rational regression for fallible consensus audits; Node or plain V8.
function choose(n,k) {
  if(k<0||k>n)return 0n;
  k=Math.min(k,n-k);let v=1n;
  for(let i=1;i<=k;i++)v=v*BigInt(n-k+i)/BigInt(i);
  return v;
}
function assert(ok,msg){if(!ok)throw Error(msg);}
function risks(C,K,b,a,z) {
  // q=a/z; all returned risks have denominator choose(C,b)*z^b.
  let den=choose(C,b)*z**BigInt(b), conditional=0n;
  for(let j=0;j<=Math.min(K,b);j++)
    conditional+=choose(K,j)*choose(C-K,b-j)*a**BigInt(j)*z**BigInt(b-j);
  let marginal=(a*choose(C,b)+(z-a)*choose(C-K,b))*z**BigInt(Math.max(0,b-1));
  if(b===0)marginal=1n;
  return {conditional,marginal,den};
}
function run(){
  let cases=0,subsets=0,census=0;
  for(let C=1;C<=10;C++)for(let K=1;K<=C;K++)for(let b=0;b<=C;b++)
  for(let a=0n;a<=4n;a++){
    let z=4n,r=risks(C,K,b,a,z),sum=0n,common=0n,count=0n;
    // Independent bitmask enumeration of all b-subsets; first K bits are bad.
    for(let mask=0;mask<2**C;mask++){
      let size=0,hits=0;
      for(let i=0;i<C;i++)if(mask&(1<<i)){size++;if(i<K)hits++;}
      if(size!==b)continue;
      count++;subsets++;
      sum+=a**BigInt(hits)*z**BigInt(b-hits);
      common+=hits===0?z**BigInt(b):a*z**BigInt(b-1);
    }
    assert(count*z**BigInt(b)===r.den,"normalization");
    assert(sum===r.conditional&&common===r.marginal,"enumeration");
    assert(r.conditional<=r.marginal&&r.marginal<=r.den,"ordering");
    if(b===C){
      assert(r.conditional===a**BigInt(K)*z**BigInt(C-K),"census conditional");
      assert(r.marginal*z===r.den*a,"census marginal");census++;
    }
    if(b<C){let s=risks(C,K,b+1,a,z);
      assert(s.conditional*r.den<=r.conditional*s.den,"conditional monotone");
      assert(s.marginal*r.den<=r.marginal*s.den,"marginal monotone");
    }
    cases++;
  }
  let examples=[];
  for(let a of [0n,1n,2n,5n,10n,20n]){
    let C=200,K=20,z=100n,bc=null,bm=null;
    for(let b=0;b<=C;b++){
      let r=risks(C,K,b,a,z);
      if(bc===null&&20n*r.conditional<=r.den)bc=b;
      if(bm===null&&20n*r.marginal<=r.den)bm=b;
    }
    examples.push({q:Number(a)/100,conditionalBudget:bc,marginalBudget:bm});
  }
  return {cases,subsets,census,examples};
}
const result=run();
if(typeof console!=="undefined")console.log(JSON.stringify(result,null,2));

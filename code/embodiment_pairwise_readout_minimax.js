// Exact, dependency-free Node >=18 regression. No live AI or personal data.
function verify() {
  "use strict";
  const ok=(v,msg)=>{if(!v)throw Error(msg)};
  const min=(a,b)=>a<b?a:b;
  const sum=(arr,f)=>arr.reduce((s,v,i)=>s+f(v,BigInt(i)),0n);
  function checkMoments(q,d,n,a,b){
    ok(q.every(x=>x>=0n)&&sum(q,x=>x)===d,"mass");
    ok(b*sum(q,(x,j)=>x*j)===d*n*a,"first");
    ok(b*b*sum(q,(x,j)=>x*j*(j-1n))===d*n*(n-1n)*a*a,"pair");
  }
  function bayesTwice(q){return sum(q,(x,j)=>min(x,q[q.length-1-Number(j)]))}
  let small=0,large=0,states=0;
  for(let b=2n;b<=60n;b++)for(let a=0n;2n*a<=b;a++){
    const d=2n*b*b,t=3n*a>b?a*(3n*a-b):0n;
    const q=[d-6n*a*b+6n*a*a-t,6n*a*b-12n*a*a+3n*t,6n*a*a-3n*t,t];
    checkMoments(q,d,3n,a,b);
    const want=min(6n*a*a,2n*a*b);
    ok(bayesTwice(q)===2n*want,"three Bayes");
    const q0=[d-6n*a*b+6n*a*a,6n*a*b-12n*a*a,6n*a*a,0n];
    checkMoments(q0,d,3n,a,b);
    ok(q0[2]+q0[3]===6n*a*a,"majority worst witness");
    small++;
  }
  const cases=[];
  for(let k=1n;k<=250n;k++){
    const n=4n*k+1n,d=8n*(k+1n)**2n,D=d/4n;
    const q=Array(Number(n)+1).fill(0n);
    q[Number(k-1n)]=k*(4n*k+3n);
    q[Number(2n*k)]=q[Number(2n*k+1n)]=3n*k+2n;
    q[Number(k)]=d-sum(q,x=>x);
    checkMoments(q,d,n,1n,4n);
    ok(bayesTwice(q)===2n*(3n*k+2n),"Bayes certificate");
    const Q=j=>(j-k)*(j-k+1n);
    for(let j=0n;j<=n;j++){
      const A=Q(j),B=Q(n-j);
      ok(A>=0n&&B>=0n&&A+B>=D,"quadratic envelope");
      ok(A*D<=A*(A+B),"randomized decision domination");
      states++;
    }
    ok(sum(q,(x,j)=>x*Q(j))===(3n*k+2n)*D,"matching risk");
    large++;
    if([1n,2n,5n,25n,250n].includes(k)){
      let bin=1n,tail=0n;
      for(let j=0n;j<=n;j++){
        if(2n*j>n)tail+=bin*3n**(n-j);
        if(j<n)bin=bin*(n-j)/(j+1n);
      }
      const den=4n**n;
      // Convert exact rational with fixed significant decimal precision (avoid Infinity).
      const decimal=(a,b)=>{let e=0;while(a&&a<b){a*=10n;e--;}return a?`${Number(a*1000000000000n/b)/1e12}e${e}`:"0"};
      cases.push({n:Number(n),minimax:`${3n*k+2n}/${d}`,risk:Number(3n*k+2n)/Number(d),iid:decimal(tail,den)});
    }
  }
  const majority5=[4n,15n,0n,5n,0n,0n];
  checkMoments(majority5,24n,5n,1n,4n);
  ok(majority5[3]===5n,"five majority witness");
  for(let j=0n;j<=5n;j++)ok((j>=3n?6n:0n)<=j*(j-1n),"five majority envelope");
  return {threeConfigurations:small,largeConfigurations:large,quadraticStateChecks:states,cases,majority5:"5/24"};
}
console.log(JSON.stringify(verify(), null, 2));

// Synthetic regression; Node >=18, no dependencies.
function regression(){
  let seed=917263, checks=0, strict=0, massMismatch=0, fixture=0, validNew=0, validOld=0, bestNew=0,bestOld=0;
  const assert=(b)=>{checks++;if(!b)throw Error("assertion "+checks)};
  const rng=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296};
  const vec=n=>{let x=Array.from({length:n},()=>Math.floor(rng()*9));if(!x.some(Boolean))x[0]=1;let s=x.reduce((a,b)=>a+b,0);return x.map(v=>v/s)};
  const arr=(n,f)=>Array.from({length:n},(_,i)=>f(i));
  const sum=x=>x.reduce((a,b)=>a+b,0),l1=(a,b)=>sum(a.map((v,i)=>Math.abs(v-b[i]))),tol=1e-10;
  // Independent latent process: three classes, two hidden states, two actions, two worlds.
  for(let rep=0;rep<500;rep++){
    const Z=3,A=2,W=2,H=4,L=Z*2,pi=vec(W).map(v=>.1+.8*v);
    let d=vec(Z), r=arr(Z,()=>vec(W)), p=arr(W,()=>vec(L));
    const proxy=(d,r,w)=>d.map((v,z)=>v*r[z][w]/pi[w]);
    const marginal=v=>arr(Z,z=>v[2*z]+v[2*z+1]);
    let B=arr(W,w=>l1(marginal(p[w]),proxy(d,r,w))),old=B.slice();
    for(let t=0;t<H;t++){
      const mu=arr(Z,()=>vec(A)),x=arr(Z,z=>mu[z].map(v=>v*d[z]));
      const M=arr(Z,()=>arr(A,()=>vec(Z))),K=arr(W,()=>arr(Z,()=>arr(A,()=>vec(Z))));
      const R=arr(W,()=>arr(L,()=>arr(A,()=>vec(L))));
      const rr=arr(Z,()=>vec(W));
      const dd=arr(Z,j=>sum(x.map((row,z)=>sum(row.map((v,a)=>v*M[z][a][j])))));
      const pp=arr(W,w=>arr(L,j=>sum(p[w].map((v,i)=>v*sum(mu[Math.floor(i/2)].map((u,a)=>u*R[w][i][a][j]))))));
      for(let w=0;w<W;w++){
        let f=arr(Z,()=>0), rowabs=0, uncertain=0;
        for(let z=0;z<Z;z++)for(let a=0;a<A;a++){
          const e=arr(Z,j=>M[z][a][j]*rr[j][w]-r[z][w]*K[w][z][a][j]);
          const weight=x[z][a]/pi[w];
          for(let j=0;j<Z;j++)f[j]+=weight*e[j];
          rowabs+=weight*sum(e.map(Math.abs));
          const eta=Math.max(...arr(2,h=>l1(marginal(R[w][2*z+h][a]),K[w][z][a])/2));
          uncertain+=2*weight*r[z][w]*eta;
        }
        const agg=sum(f.map(Math.abs));
        assert(agg<=rowabs+tol);
        if(agg<rowabs-tol)strict++;
        B[w]+=uncertain+agg;old[w]+=uncertain+rowabs;
        const m=proxy(dd,rr,w),q=marginal(pp[w]),s=sum(m);
        assert(l1(q,m)<=B[w]+tol);
        assert(B[w]<=old[w]+tol);
        assert(Math.abs(1-s)<=B[w]+tol);
        if(Math.abs(1-s)>tol)massMismatch++;
        const score=arr(Z,rng),g=sum(m.map((v,j)=>v*score[j])),truth=sum(q.map((v,j)=>v*score[j]));
        assert(truth>=g-(B[w]+s-1)/2-tol);
        assert(truth<=g+(B[w]+1-s)/2+tol);
      }
      const q0=marginal(pp[0]),q1=marginal(pp[1]),m0=proxy(dd,rr,0),m1=proxy(dd,rr,1);
      // Public transcript is terminal class in this synthetic test.
      assert(l1(q0,q1)<=l1(m0,m1)+B[0]+B[1]+tol);
      p=pp;d=dd;r=rr;
    }
  }
  // Exact integer fixture: theta_i = i/100, scaled probabilities denominator 2000.
  // True success numerators = 9i+j and i+9j; proxy = 5(i+j).
  // Aggregate L1 bound numerator 8|i-j|; rowwise 8(i+j).
  for(let i=0;i<=100;i++)for(let j=0;j<=100;j++){
    const s0=9*i+j,s1=i+9*j,proxy=5*(i+j),bn=8*Math.abs(i-j),bo=8*(i+j);
    assert(2*Math.abs(s0-proxy)===bn&&2*Math.abs(s1-proxy)===bn);
    assert(bn<=bo);
    assert(Math.abs(s0-s1)===bn);
    assert(Math.min(s0,s1)===proxy-bn/2);
    if(bn===0){validNew++;bestNew=Math.max(bestNew,Math.min(s0,s1))}
    if(bo===0){validOld++;bestOld=Math.max(bestOld,Math.min(s0,s1))}
    fixture++;
  }
  assert(validNew===101&&validOld===1&&bestNew===1000&&bestOld===0);
  // If initial class is included in public transcript, cancellation is forbidden.
  assert(l1([.45,.05,.05,.45],[.05,.45,.45,.05])/2===.8);
  return {models:500,worldStages:4000,strict,massMismatch,fixture,validNew,validOld,bestNew:bestNew/2000,bestOld:bestOld/2000,checks};
}
console.log(JSON.stringify(regression(),null,2));

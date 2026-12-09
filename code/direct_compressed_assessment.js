// Synthetic certificate regression, no packages. Run: node code/direct_compressed_assessment.js
function regression() {
  let seed=492019, checks=0, worldStages=0, privacyChecks=0, scoreChecks=0, informative=0, nonzeroDefects=0;
  const rng=()=>((seed=(Math.imul(1664525,seed)+1013904223)>>>0)/4294967296);
  const sum=a=>a.reduce((s,v)=>s+v,0), arr=(n,f)=>Array.from({length:n},(_,i)=>f(i)), norm=a=>a.map(v=>v/sum(a));
  const l1=(a,b)=>sum(a.map((v,i)=>Math.abs(v-b[i])));
  const check=(v,msg)=>{checks++; if(!v)throw Error(msg);};
  const tol=1e-10, W=2,Z=3,A=2,H=4;
  const randomRow=()=>norm(arr(Z,()=>.2+rng()));
  for(let trial=0;trial<500;trial++){
    const near=trial%2===0, pi=[.5,.5];
    // Both hidden values possible; h persists and cannot be used by compressed policy.
    let P=arr(W,()=>{const row=norm(arr(Z*2,()=>.2+rng()));return arr(Z,z=>row.slice(2*z,2*z+2));});
    let d=arr(Z,z=>sum(arr(W,w=>pi[w]*sum(P[w][z]))));
    let r=arr(H+1,t=>arr(Z,z=>{const u=t===0?pi[0]*sum(P[0][z])/d[z]:(near?.5+.02*(rng()-.5):.05+.9*rng());return [u,1-u];}));
    let B=arr(W,w=>l1(P[w].map(sum),d.map((v,z)=>v*r[0][z][w]/pi[w])));
    for(let t=0;t<H;t++){
      const policy=arr(Z,()=>norm([.1+rng(),.1+rng()]));
      const x=arr(Z,z=>policy[z].map(v=>d[z]*v));
      const base=arr(Z,()=>arr(A,randomRow));
      const K=arr(W,w=>arr(Z,z=>arr(A,a=>arr(2,h=>{const u=randomRow();return base[z][a].map((v,j)=>(1-(near?.03:1))*v+(near?.03:1)*u[j]);}))));
      const g=arr(W,w=>arr(Z,z=>arr(A,a=>{const u=rng();return [u,near?Math.min(1,Math.max(0,u+.02*(rng()-.5))):rng()];})));
      const M=arr(Z,z=>arr(A,a=>arr(Z,j=>sum(arr(W,w=>r[t][z][w]*K[w][z][a][0][j])))));
      const nd=arr(Z,j=>sum(arr(Z,z=>sum(arr(A,a=>x[z][a]*M[z][a][j])))));
      const NP=arr(W,w=>arr(Z,j=>arr(2,h=>sum(arr(Z,z=>sum(arr(A,a=>P[w][z][h]*policy[z][a]*K[w][z][a][h][j])))))));
      const NB=arr(W,w=>{
        let e=0, actualScore=0, nominalScore=0, gamma=0, mass=0;
        for(let z=0;z<Z;z++)for(let a=0;a<A;a++){
          const q=r[t][z][w], weight=x[z][a]/pi[w];
          const row=K[w][z][a][0], eta=.5*l1(row,K[w][z][a][1]);
          const defect=sum(arr(Z,j=>Math.abs(M[z][a][j]*r[t+1][j][w]-q*row[j])));
          if(defect>tol)nonzeroDefects++;
          e+=weight*(2*q*eta+defect);
          mass+=weight*q;
          nominalScore+=weight*q*g[w][z][a][0];
          gamma+=weight*q*Math.abs(g[w][z][a][0]-g[w][z][a][1]);
          actualScore+=sum(arr(2,h=>P[w][z][h]*policy[z][a]*g[w][z][a][h]));
        }
        check(actualScore>=nominalScore-(B[w]+mass-1)/2-gamma-tol,"lower score");
        check(actualScore<=nominalScore+(B[w]+1-mass)/2+gamma+tol,"upper score");scoreChecks+=2;
        return B[w]+e;
      });
      for(let w=0;w<W;w++){
        const proxy=nd.map((v,z)=>v*r[t+1][z][w]/pi[w]);
        check(l1(NP[w].map(sum),proxy)<=NB[w]+tol,"flow bound"); worldStages++;
        if(NB[w]<.5)informative++;
        check(Math.abs(sum(NP[w].map(sum))-1)<tol,"true normalization");
      }
      const proxies=arr(W,w=>nd.map((v,z)=>v*r[t+1][z][w]/pi[w]));
      check(.5*l1(NP[0].map(sum),NP[1].map(sum))<=.5*(l1(proxies[0],proxies[1])+NB[0]+NB[1])+tol,"privacy");privacyChecks++;
      P=NP;d=nd;B=NB;
    }
  }
  // One-dimensional direct synthesis fixture. Easy cases always succeed.
  // Hard cases are reviewed with probability theta. Hidden bit success rates .7/.9,
  // bit-one probabilities .25/.75. Nominal success .8, radius .1.
  const q=.1, delta=.01, cost=.08, eta=.1;
  const theta=Math.min(1,cost/q,delta/(2*q*eta));
  const lower=t=>1-q+q*t*(.8-eta);
  const actual=t=>1-q+q*t*.75;
  const actualTV=t=>q*t*.1;
  const exactTheta=Math.min(1,cost/q,delta/(q*.1));
  check(Math.abs(theta-.5)<tol,"direct optimum");
  check(Math.abs(lower(theta)-.935)<tol,"certified coverage");
  check(Math.abs(actual(theta)-.9375)<tol,"actual coverage");
  check(Math.abs(actualTV(theta)-.005)<tol,"actual privacy");
  check(Math.abs(exactTheta-.8)<tol,"exact optimum");
  let feasibleGrid=0;
  for(let i=0;i<=1000;i++){
    const t=i/1000;
    if(q*t<=cost+tol&&2*q*eta*t<=delta+tol){feasibleGrid++;check(lower(t)<=lower(theta)+tol,"LP optimum grid");}
    check(actual(t)>=lower(t)-tol,"fixture coverage");
    check(actualTV(t)<=2*q*eta*t+tol,"fixture privacy");
  }
  return {checks,worldStages,privacyChecks,scoreChecks,informative,nonzeroDefects,feasibleGrid,theta,certifiedCoverage:lower(theta),actualCoverage:actual(theta),actualPrivacy:actualTV(theta),exactTheta,exactCoverage:actual(exactTheta),exactPrivacy:actualTV(exactTheta)};
}
console.log(JSON.stringify(regression(),null,2));

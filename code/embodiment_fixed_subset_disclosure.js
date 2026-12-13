"use strict";
// Exact BigInt regression and floating-point asymptotic constant diagnostics.
function main(){
 const choose=(n,k)=>{if(k<0||k>n)return 0n;let v=1n;for(let i=1;i<=k;i++)v=v*BigInt(n-i+1)/BigInt(i);return v};
 const pow=(x,n)=>x**BigInt(n);
 const weight=(n,i,a,b)=>choose(n,i)*pow(a,i)*pow(b-a,n-i);
 const sum=(arr)=>arr.reduce((x,y)=>x+y,0n);
 const assert=(ok,msg)=>{if(!ok)throw Error(msg)};
 let policies=0,cases=0,identities=0,orthogonal=0;
 for(let n=1;n<=6;n++)for(let mask=0;mask<2**(n+1);mask++){
  policies++;const w=Array.from({length:n+1},(_,i)=>BigInt((mask>>i)&1));
  const ds=[w];for(let l=1;l<=n;l++)ds.push(ds[l-1].slice(1).map((v,i)=>v-ds[l-1][i]));
  for(const [a,b] of [[1n,3n],[1n,2n],[2n,3n]])for(let k=1;k<=n;k++){
   cases++;
   const coeff=Array.from({length:k+1},(_,l)=>sum(ds[l].map((v,i)=>v*weight(n-l,i,a,b))));
   const E=(j,l)=>sum(Array.from({length:l+1},(_,i)=>choose(j,i)*choose(k-j,l-i)*pow(b-a,i)*pow(-a,l-i)));
   for(let j=0;j<=k;j++){
    const lhs=pow(b,k)*sum(Array.from({length:n-k+1},(_,s)=>w[j+s]*weight(n-k,s,a,b)));
    const rhs=sum(coeff.map((v,l)=>v*E(j,l)));
    assert(lhs===rhs,"conditional expansion");identities++;
   }
   // e_l numerator orthogonality, denominator b^(l+h+k)
   for(let l=0;l<=k;l++)for(let h=0;h<=l;h++){
    const lhs=sum(Array.from({length:k+1},(_,j)=>weight(k,j,a,b)*E(j,l)*E(j,h)));
    const rhs=l===h?choose(k,l)*pow(a*(b-a),l)*pow(b,k):0n;
    assert(lhs===rhs,"orthogonality");orthogonal++;
   }
  }
 }
 // Floating point benchmark constants, not certified values or finite-n optima.
 const r=.4982230939034332,g=-4.175938545218719,m=.0014677318587550886,p=.0009485205066434516;
 function constant(k){
  const probs=[(1-r)**k];for(let j=1;j<=k;j++)probs.push(probs[j-1]*(k-j+1)/j*r/(1-r));
  let C=Infinity,index=-1;
  for(let t=0;t<=k;t++){let v=0;for(let j=0;j<=k;j++){const x=Math.abs(g)*(t-j);v+=probs[j]*Math.max(-m*x,p*x)}
   if(v<C){C=v;index=t}
  }
  return {k,C,index,scaled:C/Math.sqrt(k)};
 }
 const rows=[1,2,3,5,10,20,50,100,200].map(constant);
 const single=Math.abs(g)*Math.min(m*r,p*(1-r));
 assert(Math.abs(rows[0].C-single)<1e-14,"single bit limit");
 for(let i=1;i<rows.length;i++)assert(rows[i].C>=rows[i-1].C-1e-14,"monotonicity diagnostic");
 return {policies,cases,identities,orthogonal,rows};
}
console.log(JSON.stringify(main(),null,2));

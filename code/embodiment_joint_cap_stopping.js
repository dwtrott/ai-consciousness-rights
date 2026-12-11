"use strict";
// Embodiment XX: exact finite regressions; analytical proof in companion note.
function main(){
 const assert=(x,m)=>{if(!x)throw Error(m)};
 const Dn=27n,Dd=64n,den=128n**4n, ratioN=Dd*Dd-Dn*Dn,ratioD=Dd*Dd;
 const trees=n=>n===0?[null]:[null,...trees(n-1).flatMap(a=>trees(n-1).map(b=>[a,b]))];
 let cases=0;
 for(const tree of trees(4)){
  const leaves=new Map();
  for(let mask=0;mask<16;mask++){
   const signs=Array.from({length:4},(_,i)=>(mask>>i)&1?1:-1);
   let node=tree,j=0;while(node!==null){node=node[signs[j]===1?1:0];j++;}
   const key=signs.slice(0,j).join(",");
   let w=[1n,1n,1n];for(const s of signs){w[0]*=64n;w[1]*=64n+BigInt(s)*27n;w[2]*=64n-BigInt(s)*27n;}
   const a=leaves.get(key)||{j,signs,w:[0n,0n,0n]};
   for(let i=0;i<3;i++)a.w[i]+=w[i];leaves.set(key,a);
  }
  let p=0n,s=0n,v=0n,c=0n,abs=0n,parV=0n;
  for(const a of leaves.values()){
   const [w0,wp,wm]=a.w;if(a.j>=1)p+=w0;if(a.j>=2)s+=w0;
   if(a.j>=3&&a.signs[0]!==a.signs[1]){v+=w0;parV+=wp+wm;}
   c+=BigInt(a.j)*w0;abs+=wp>wm?wp-wm:wm-wp;
  }
  assert(parV*ratioD===2n*v*ratioN,"likelihood ratio");
  assert(2n*v<=s && s<=p && c>=p+s+v,"null count bounds");
  assert(abs*Dd*ratioD===2n*Dn*(p*ratioD+v*ratioN),"posterior increments");
  assert(3n*v<=c-p,"cost inequality");cases++;
 }
 // q,b multiples of 1/6000, mixture mass denominator 18000.
 const min=(a,b)=>a<b?a:b;let caps=0,strict=0;
 for(let qi=0n;qi<=80n;qi++)for(let bi=0n;bi<=240n;bi++){
  const q=3n*qi,b=3n*bi,p=min(q,b);
  const x=min(p,2n*(b-p)/3n);
  const y2=min(2n*p,b-p);
  assert(x>=0n&&x<=p&&2n*p+3n*x<=2n*b,"adaptive cap");
  assert(2n*x>=y2,"fixed comparison");
  if(2n*x>y2)strict++;
  for(let pp=0n;pp<=p;pp+=3n){
   const xx=min(pp,2n*(b-pp)/3n);
   assert(2n*p*ratioD+x*ratioN>=2n*pp*ratioD+xx*ratioN,"monotonic access");
  }
  caps++;
 }
 let gainChecks=0;
 for(let k=-27n;k<=27n;k++){
  let corr=0n,stopCorr=0n,count=0n;
  for(let mask=0;mask<8;mask++){
   const s=Array.from({length:3},(_,i)=>(mask>>i)&1?1n:-1n);
   const w=s.reduce((a,z)=>a*(64n+k*z),1n);
   const sum=s.reduce((a,z)=>a+z,0n);const maj=sum>0n?1n:-1n;
   const stop=s[0]===s[1];corr+=maj*w;stopCorr+=(stop?s[0]:s[2])*w;count+=(stop?2n:3n)*w;
  }
  const d=128n**3n;
  assert(corr===stopCorr,"majority identity");
  assert(count*2n*64n**2n===d*(5n*64n**2n-k*k),"uniform cost");
  gainChecks++;
 }
 return {stoppingTrees:cases,capGrid:caps,strictGridComparisons:strict,majorityAndCostChecks:gainChecks,assertions:"passed"};
}
console.log(JSON.stringify(main(),null,2));

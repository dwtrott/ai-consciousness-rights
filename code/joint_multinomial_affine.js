// Joint multinomial affine certificate. Node >=18. No dependencies.
// Floating point is used only for search proposals and display; certification is BigInt.
const result=(function program(){
"use strict";
const assert=(x,m)=>{if(!x)throw Error(m)};
const D=1024n,S=4096n;
const pow=(x,n)=>x**BigInt(n);
function choose(n,k){let r=1n;for(let i=1;i<=k;i++)r=r*BigInt(n-i+1)/BigInt(i);return r}
function region(c,A=1n,C=50n){
 const n=c.reduce((a,b)=>a+b,0);assert(n>0,"empty arm");
 let coeff=1n,left=n,prod=1n;
 for(const k of c){coeff*=choose(left,k);left-=k;prod*=pow(BigInt(k),k)}
 const num=A*pow(BigInt(n),n),den=C*choose(n+c.length-1,c.length-1)*coeff*prod;
 assert(num<=den,"likelihood ratio threshold >1");
 return {n,num,den};
}
// Largest grid point at or below the lower likelihood-ratio root.
function low(k,n,num,den,scale=S){
 if(!k||!n)return 0n;
 const K=BigInt(k),N=BigInt(n);
 const rhs=num*pow(scale,n)*pow(K,k)*pow(N-K,n-k);
 const multiplier=den*pow(N,n);
 let l=0n,h=K*scale/N+1n;
 while(h-l>1n){const j=(l+h)/2n;if(multiplier*pow(j,k)*pow(scale-j,n-k)<=rhs)l=j;else h=j}
 return l;
}
function weights(arm,reg,G,t){
 const w=[];
 for(const [y,v,u] of arm){
  const m=y+v;
  if(G===null||!m){w.push(D,0n,0n);continue}
  const r=low(u,m+u,reg.num,reg.den),h=BigInt(G*16-(G-1)*t);
  const a=BigInt(G*256),b=BigInt((G-1)*t*t),h2=h*h;
  w.push(D+D*a*r/(h2*(S-r)),0n,-((D*b+h2-1n)/h2));
 }
 return w;
}
// Weighted AM-GM, exact integer floor of the geometric mean in score-grid units.
function score(c,w,reg,shift){
 const r=w.map(x=>x+shift);assert(r.every(x=>x>0n),"nonpositive shift");
 let target=reg.num;for(let i=0;i<c.length;i++)target*=pow(r[i],c[i]);
 let l=0n,h=r.reduce((a,b)=>a>b?a:b,0n)+1n;
 while(h-l>1n){const j=(l+h)/2n;if(reg.den*pow(j,reg.n)<=target)l=j;else h=j}
 return l-shift;
}
// Floating-point shift search is merely a heuristic; every returned bound uses exact score().
function bestScore(c,w,reg){
 const min=w.reduce((a,b)=>a<b?a:b),max=w.reduce((a,b)=>a>b?a:b);
 const start=1n-min,span=Number(max-min+1n);
 function logBig(x){const s=x.toString();return Math.log(Number(s.slice(0,15)))+(s.length-Math.min(s.length,15))*Math.log(10)}
 const logz=(logBig(reg.num)-logBig(reg.den))/reg.n;
 let best=-Infinity,shift=start;
 for(let i=-6;i<=24;i++){
  const s=start+BigInt(Math.ceil(span*2**(i/2)));
  const obj=Math.exp(logz+c.reduce((a,k,j)=>a+k*Math.log(Number(w[j]+s)),0)/reg.n)-Number(s);
  if(obj>best){best=obj;shift=s}
 }
 return score(c,w,reg,shift);
}
function cert(arms,e,M,G){
 const regs=arms.map(a=>region(a.flat())), Bnum=2n*(S-low(M-e,M,1n,100n)), Bden=S;
 let best=-D*Bden;
 for(const t of G===null||G===1?[0]:[0,4,8,12,16]){
  let sum=0n,maxW=0n;
  for(let i=0;i<arms.length;i++){
   const c=arms[i].flat(),w=weights(arms[i],regs[i],G,t);
   sum+=bestScore(c,w,regs[i]);
   for(const x of w)if(x>maxW)maxW=x;
  }
  const val=(sum-D)*Bden-maxW*Bnum;
  if(val>best)best=val;
 }
 return {lower:Number(best)/Number(D*Bden),positive:best>0n,B:Number(Bnum)/Number(Bden)};
}
function tests(){
 let coverage=0,scoreChecks=0,latent=0,profile=0;
 const n=4, cs=[];
 for(let a=0;a<=n;a++)for(let b=0;b<=n-a;b++)cs.push([a,b,n-a-b]);
 for(let i=0;i<=8;i++)for(let j=0;j<=8-i;j++){
  const p=[i,j,8-i-j];let fail=0n;
  for(const c of cs){
   const reg=region(c,1n,5n);
   let prob=choose(n,c[0])*choose(n-c[0],c[1]);for(let k=0;k<3;k++)prob*=pow(BigInt(p[k]),c[k]);
   if(prob*5n*choose(n+2,2)<pow(8n,n)){fail+=prob;continue}
   // For points inside the actual region, all shifted-score lower bounds must hold.
   for(const w of [[D,0n,0n],[2n*D,0n,-D/4n],[0n,D,3n*D]]){
    const s=score(c,w,reg,4n*D);
    assert(8n*s<=w.reduce((a,x,k)=>a+x*BigInt(p[k]),0n),"score bound");scoreChecks++;
   }
   if(c[0]+c[1]>0){
    const r=low(c[2],n,reg.num,reg.den);
    assert(8n*r<=S*BigInt(p[2]),"profile bound");profile++;
   }
  }
  assert(5n*fail<=pow(8n,n),"coverage");coverage++;
 }
 // Independent latent-world check, all counts up to 5, integer Gamma and tangent choices.
 for(let m=1;m<=5;m++)for(let u=0;u<=5;u++)for(let x=0;x<=m;x++)for(let z=0;z<=u;z++)for(const G of [1,2,4]){
  if(G*z*(m-x)<x*(u-z))continue;
  for(let y=0;y<=m;y++)for(const t of [0,4,8,12,16]){
   const h=BigInt(G*16-(G-1)*t),h2=h*h,a=BigInt(G*256),b=BigInt((G-1)*t*t);
   // Use exact true ratio here; a lower ratio only decreases wY.
   const wy=D+D*a*BigInt(u)/(h2*BigInt(m)),wu=-((D*b+h2-1n)/h2);
   const d=BigInt(Math.max(0,y-x));
   assert(D*BigInt(x+z)>=wy*(BigInt(y)-d)+wu*BigInt(u),"latent bound");latent++;
  }
 }
 return {coverage,scoreChecks,profile,latent};
}
const fixtures=[
 ["high",[[0,0,40],[845,37,98],[790,43,147]],8,4000],
 ["selective",[[0,0,200],[171,9,720],[191,34,675]],4,4000],
 ["selective x4",[[0,0,800],[684,36,2880],[764,136,2700]],16,16000],
 ["zero-reference",[[0,0,2000]],0,4000],
 ["unequal strata",[[0,0,100],[288,32,480],[530,70,500]],10,4000]
];
const out=[];for(const [name,a,e,M] of fixtures)for(const G of [null,1,4])out.push({name,G,...cert([a,a],e,M,G)});
return {tests:tests(),fixtures:out};
})();
console.log(JSON.stringify(result,null,2));

// Exact integer regression for optional costly calibration; Node >= 18.
const ok=(v,msg)=>{if(!v)throw Error(msg)};
const den=20n*1000n**4n;
const dnum=(i,N)=>i*(N-i)**2n*(2n*i-N);
const m=-dnum(180n,1000n),p=dnum(695n,1000n);
const r=280n,s=595n,D=1000n;
// G = sqrt(17)/4335 lies between these rational bounds.
const scale=10000000n, glo=9511n,ghi=9512n;
ok((glo*4335n)**2n<17n*scale**2n && (ghi*4335n)**2n>17n*scale**2n,"G bracket");
const cden=4000n;
// One mandatory trial: prior chosen to cancel the coefficient of w_1.
ok(s*(D-r)>r*(D-s),"one-trial dual sign");
const num1=m*p*r,den1=den*(m*r+p*s);
ok((num1*cden+den1)*scale>ghi*den1*cden,"one mandatory trial worse");
const choose=(n,k)=>{let a=1n;for(let j=1n;j<=k;j++)a=a*(n-j+1n)/j;return a};
for(const n of [2n,3n]){
 let overlap=0n;
 for(let j=0n;j<=n;j++){
  const a=choose(n,j)*r**j*(D-r)**(n-j);
  const b=choose(n,j)*s**j*(D-s)**(n-j);
  overlap+=a<b?a:b;
 }
 const num=m*p*overlap, dd=den*(m+p)*D**n;
 ok((num*cden+n*dd)*scale>ghi*dd*cden,"mandatory "+n+" trials worse");
}
ok(4n*scale>ghi*cden,"all n>=4 worse");
// Optional policy: probability 1/10 of observing one Bernoulli trial,
// choose A if no miss; otherwise choose A with probability 766834/1000000
// on the NO-sample branch. (On sampled miss choose B.)
const N=100000n,wd=10000000n,ld=20n*N**4n*wd;
const cost=ld/40000n;
ok(ld%40000n===0n,"exact cost");
let max=0n;
for(let i=0n;i<=N;i++){
 const lo=i<=N/2n;
 const ref=i+(lo?10000n:-10000n);
 const W=9n*766834n+1000000n-10n*ref;
 ok(W>=0n&&W<=wd,"action probability");
 const dn=dnum(i,N);
 const loss=lo?-dn*(wd-W)+cost:dn*W+cost;
 if(loss>max)max=loss;
}
// Grid bound <= 0.0009485. Global Lipschitz <= .105; mesh 1/100000.
// Thus maximum <= .0009485+.105/(2*100000)=.000949025.
ok(max*10000000n<=9485n*ld,"grid bound");
ok(949025n*scale<glo*1000000000n,"continuous upper beats G");
console.log("100001 exact grid values; mandatory n=1,2,3 and n>=4 excluded; all assertions pass.");

// Node >=18; exact integer boundary and mass calculations, decimals only for output.
function study(){
 const P=(a,n)=>BigInt(a)**BigInt(n),sum=a=>a.reduce((x,y)=>x+y,0n),r=(a,b)=>Number(a)/Number(b),assert=(c)=>{if(!c)throw Error("regression")};
 function choose(n,k){let c=1n;for(let j=1;j<=k;j++)c=c*BigInt(n-j+1)/BigInt(j);return c}
 function ec(n,x,t,u,A){return P(u[0]*t[1],x)*P((u[1]-u[0])*t[1],n-x)>=BigInt(A)*P(t[0]*u[1],x)*P((t[1]-t[0])*u[1],n-x)}
 function fc(n,x,t,A){let z=0n;for(let k=0;k<=x;k++)z+=choose(n,k)*P(t[0],k)*P(t[1]-t[0],n-k);return BigInt(A)*z<P(t[1],n)}
 function hits(B,p,cross){let live=[1n],h=Array(B+1).fill(0n),D=P(p[1],B);for(let n=1;n<=B;n++){let next=Array(n+1).fill(0n);for(let x=0;x<live.length;x++){next[x]+=live[x]*BigInt(p[1]-p[0]);next[x+1]+=live[x]*BigInt(p[0])}for(let x=0;x<=n;x++)if(cross(n,x)){h[n]+=next[x]*P(p[1],B-n);next[x]=0n}live=next}assert(sum(h)+sum(live)===D);return {h,D}}
 function brute(B,p,cross){let h=Array(B+1).fill(0n);for(let m=0;m<2**B;m++){let x=0,t=0,w=1n;for(let n=1;n<=B;n++){let bit=(m>>(n-1))&1;x+=bit;w*=BigInt(bit?p[0]:p[1]-p[0]);if(!t&&cross(n,x))t=n}if(t)h[t]+=w}return h}
 const cdf=h=>{let z=0n;return h.map(x=>z+=x)};
 function compare(B,a,b){let f=cdf(a.h),g=cdf(b.h),adapt=0n,fixed=0n,split=0;for(let n=0;n<=B;n++){adapt+=a.h[n]*g[B-n];let v=f[n]*g[B-n];if(v>fixed){fixed=v;split=n}}assert(adapt>=fixed);return {adaptive:r(adapt,a.D*b.D),fixed:r(fixed,a.D*b.D),split}}
 let checks=0;
 for(const t of [[3,10],[1,10],[1,2]])for(const u of [[1,50],[1,20]])for(const A of [5,20,40])for(let B=1;B<=8;B++){const c=(n,x)=>ec(n,x,t,u,A),a=hits(B,u,c),b=brute(B,u,c);assert(a.h.every((v,i)=>v===b[i]));checks++;const h=hits(B,t,c);assert(BigInt(A)*sum(h.h)<=h.D);checks++}
 const B=80,A=40,t1=[3,10],t2=[1,10],u1=[1,20],u2=[1,50];
 const a=hits(B,u1,(n,x)=>ec(n,x,t1,u1,A)),b=hits(B,u2,(n,x)=>ec(n,x,t2,u2,A));
 function terminal(n,t,u){let s=0n;for(let x=0;x<=n;x++)if(fc(n,x,t,A))s+=choose(n,x)*P(u[0],x)*P(u[1]-u[0],n-x);return s*P(u[1],B-n)}
 const f=Array.from({length:B+1},(_,n)=>terminal(n,t1,u1)),g=Array.from({length:B+1},(_,n)=>terminal(n,t2,u2));let best=0n,pair=[0,0];for(let i=0;i<=B;i++)for(let j=0;j<=B-i;j++){let v=f[i]*g[j];if(v>best){best=v;pair=[i,j]}}
 const naive=hits(B,t1,(n,x)=>fc(n,x,t1,20)),safe=hits(B,t1,(n,x)=>ec(n,x,t1,u1,20));
 return {checks,...compare(B,a,b),bestFixedTerminal:r(best,a.D*b.D),pair,naiveNull:r(sum(naive.h),naive.D),safeNull:r(sum(safe.h),safe.D)}
}
console.log(JSON.stringify(study(),null,2));

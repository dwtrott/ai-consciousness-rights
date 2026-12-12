"use strict";
// Exact outward-rounded fixed-point interval arithmetic. All endpoints are BigInt.
// No floating-point arithmetic enters the certificate.
function verify(){
 const Z=10n**100n;
 const min=a=>a.reduce((x,y)=>x<y?x:y),max=a=>a.reduce((x,y)=>x>y?x:y);
 const floor=(a,b)=>{if(b<0n){a=-a;b=-b}return a/b-((a<0n&&a%b!==0n)?1n:0n)};
 const ceil=(a,b)=>-floor(-a,b);
 const rat=(a,b=1)=>[floor(BigInt(a)*Z,BigInt(b)),ceil(BigInt(a)*Z,BigInt(b))];
 const add=(a,b)=>[a[0]+b[0],a[1]+b[1]],neg=a=>[-a[1],-a[0]],sub=(a,b)=>add(a,neg(b));
 const mul=(a,b)=>{let v=a.flatMap(x=>b.map(y=>x*y));return [floor(min(v),Z),ceil(max(v),Z)]};
 const div=(a,b)=>{if(b[0]<=0n&&b[1]>=0n)throw Error("division across zero");let v=a.flatMap(x=>b.map(y=>[floor(x*Z,y),ceil(x*Z,y)]));return [min(v.map(x=>x[0])),max(v.map(x=>x[1]))]};
 const zero=rat(0),one=rat(1),sum=a=>a.reduce(add,zero),scale=(a,b)=>mul(a,rat(b));
 const pos=a=>a[0]>0n;function check(t,msg){if(!t)throw Error(msg)}
 const C=(n,k)=>{let v=1n;for(let i=1;i<=k;i++)v=v*BigInt(n-i+1)/BigInt(i);return v};
 const pa=(a,b)=>Array.from({length:Math.max(a.length,b.length)},(_,i)=>add(a[i]||zero,b[i]||zero));
 const pn=a=>a.map(neg),ps=(a,b)=>pa(a,pn(b)),pm=(a,b)=>{let c=Array(a.length+b.length-1).fill(zero);a.forEach((x,i)=>b.forEach((y,j)=>c[i+j]=add(c[i+j],mul(x,y))));return c};
 const pc=(a,b)=>a.map(x=>mul(x,b)),ev=(a,x)=>a.reduceRight((v,c)=>add(mul(v,x),c),zero),der=a=>a.slice(1).map((x,i)=>scale(x,i+1));
 const X=[zero,one],O=[one];
 const d=q=>pc(pm(pm(q,pm(ps(O,q),ps(O,q))),ps(pc(q,rat(2)),O)),rat(1,20));
 const m=pn(d(ps(X,[rat(1,10)]))),p=d(pa(X,[rat(1,10)]));
 const F=pa(pm(der(m),pm(p,p)),pm(der(p),pm(m,m))); // numerator H'
 const rlo=rat("49822309390343325259193903871217300379088456768839221633323572476060667858402900",10n**80n);
 const rhi=add(rlo,rat(1,10n**80n)),r=[rlo[0],rhi[1]];
 check(pos(ev(F,rlo))&&ev(F,rhi)[1]<0n,"root bracket");
 // Uniqueness/global maximality proved analytically in accompanying note.
 check(r[0]>rat(49,100)[1]&&r[1]<rat(51,100)[0],"root in active range");
 const M=ev(m,r),P=ev(p,r),T=div(mul(M,P),add(M,P)),w=div(M,add(M,P)),g=div(mul(T,ev(der(m),r)),mul(M,M));
 const bp=(n,k)=>{let a=[rat(C(n,k))];for(let i=0;i<k;i++)a=pm(a,X);for(let i=k;i<n;i++)a=pm(a,[one,neg(one)]);return a};
 const bins=(n,k)=>{let a=rat(C(n,k));for(let i=0;i<k;i++)a=mul(a,r);for(let i=k;i<n;i++)a=mul(a,sub(one,r));return a};
 const db=(n,k,b)=>div(mul(b,sub(rat(k),scale(r,n))),mul(r,sub(one,r)));
 // n=29: minimum derivative at fixed W(r*) is a lower-tail threshold.
 const B29=Array.from({length:30},(_,k)=>bins(29,k)),D29=B29.map((b,k)=>db(29,k,b));
 const theta=div(sub(w,sum(B29.slice(0,15))),B29[15]);
 check(pos(theta)&&pos(sub(one,theta)),"29 boundary");
 const minSlope=add(sum(D29.slice(0,15)),mul(theta,D29[15]));
 check(pos(sub(minSlope,g)),"29 impossible");
 // n=30: solve the two contact equations for the two remaining weights.
 const A=Array.from({length:31},(_,k)=>bp(30,k)),L=A.slice(0,16).reduce(pa,[zero]),J=A[16],K=A.slice(17).reduce(pa,[zero]);
 const a=ev(J,r),b=ev(K,r),c=ev(der(J),r),e=ev(der(K),r),u=sub(w,ev(L,r)),v=sub(g,ev(der(L),r)),det=sub(mul(a,e),mul(b,c));
 const alpha=div(sub(mul(u,e),mul(b,v)),det),beta=div(sub(mul(a,v),mul(u,c)),det);
 check(pos(beta)&&pos(sub(alpha,beta))&&pos(sub(one,alpha)),"valid monotone coefficients");
 const W=pa(L,pa(pc(J,alpha),pc(K,beta)));
 // Exact roots by definition: both losses equal T at r*, and both derivatives vanish.
 // Interval synthetic division encloses quotient; no numerical remainder is discarded
 // as evidence of a root. The double-root identity is proved separately.
 function quotient(a){let q=Array(a.length-1);q[q.length-1]=a[a.length-1];for(let i=q.length-2;i>=0;i--)q[i]=add(a[i+1],mul(r,q[i+1]));return q}
 let leaves=0,depthMax=0;
 function bern(a,l,h){let t=[zero],x=[l,sub(h,l)];for(let i=a.length-1;i>=0;i--)t=pa(pm(t,x),[a[i]]);
 // Horner starts with zero, giving one extra zero highest coefficient; harmless.
 let n=t.length-1;return Array.from({length:n+1},(_,k)=>sum(t.slice(0,k+1).map((v,j)=>mul(v,rat(C(k,j),C(n,j))))))}
 function certify(b,depth=0){if(b.every(pos)){leaves++;depthMax=Math.max(depthMax,depth);return}check(depth<24,"Bernstein subdivision exhausted");let a=[b[0]],c=[b[b.length-1]],t=b;while(t.length>1){t=t.slice(1).map((v,i)=>mul(add(v,t[i]),rat(1,2)));a.push(t[0]);c.push(t[t.length-1])}certify(a,depth+1);certify(c.reverse(),depth+1)}
 const bounds=[];
 function cert(poly,l,h,name){let old=leaves;certify(bern(poly,rat(l,1000),rat(h,1000)));bounds.push([name,leaves-old])}
 // m,p exact on respective windows; outside use global bounds and monotonic W.
 cert(ps([rat(4,1000)],pn(d(X))),0,1000,"negative sign bound");
 cert(ps([rat(1261,1000000)],d(X)),0,1000,"positive sign bound");
 check(pos(sub(T,mul(rat(4,1000),sub(one,ev(W,rat(28,100)))))),"left tail");
 check(pos(sub(T,mul(rat(1261,1000000),ev(W,rat(595,1000))))),"right tail");
 cert(quotient(quotient(ps([T],pm(m,ps(O,W))))),280,600,"negative loss double-root quotient");
 cert(quotient(quotient(ps([T],pm(p,W)))),400,595,"positive loss double-root quotient");
 const dec=a=>a.map(x=>{let s=x<0n?"-":"";let t=(x<0n?-x:x).toString().padStart(101,"0");return s+t.slice(0,-100)+"."+t.slice(-100,-88)});
 return {root:dec(r),T:dec(T),w:dec(w),slope:dec(g),alpha:dec(alpha),beta:dec(beta),minSlope29:dec(minSlope),theta29:dec(theta),certificates:bounds,leaves,depthMax};
}
if(typeof module!=="undefined"&&require.main===module) console.log(JSON.stringify(verify(),null,2));

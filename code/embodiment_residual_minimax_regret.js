// Exact finite certificate; Node >=18, no dependencies.
"use strict";
(function(){
const ok=(x,msg)=>{if(!x)throw Error(msg)};
const pc=x=>{let n=0;while(x){n+=x&1;x>>=1}return n};
const choose=(n,k)=>{if(k<0||k>n)return 0n;let v=1n;for(let i=1;i<=k;i++)v=v*BigInt(n-i+1)/BigInt(i);return v};
const A=[0,2,26,6,6,0,0], B=[0,4,18,16,2,0,0];
const H=new Map();let count=0;
const pairs=[];for(let j=0;j<5;j++)for(let k=j+1;k<5;k++)pairs.push((1<<j)|(1<<k));
function hist(M){const h=Array(7).fill(0);for(const f of pairs){const a=M.map(x=>pc(x&f)),s=a.reduce((u,v)=>u+v,0);for(const x of a)h[s-x]++}return h}
function visit(M,lo,b){if(M.length===4){if(b!==0)return;count++;const h=hist(M);H.set(h.join(","),h);return}for(let x=lo;x<32;x++){const p=pc(x);if(p<=b)visit([...M,x],x,b-p)}}
visit([],0,8);ok(count===6225&&H.size===101,"enumeration");
ok(hist([1,2,28,28]).join()===A.join()&&hist([3,3,12,20]).join()===B.join(),"witness");
const diff=(a,b)=>a.map((x,i)=>x-b[i]);
// Bernstein coefficients for 64*(h-base)((shift+t)/2), scaled by 60.
// Exact nonnegative coefficients certify an entire closed half interval.
function bern(d,shift){const a=Array(7).fill(0n);for(let i=0;i<=6;i++)for(let j=0;j<=i;j++)a[j]+=BigInt(d[i])*choose(i,j)*BigInt(shift)**BigInt(i-j)*2n**BigInt(6-i);
return a.map((_,k)=>a.slice(0,k+1).reduce((v,x,j)=>v+x*choose(k,j)*(60n/choose(6,j)),0n))}
// Arithmetic in Z[sqrt(17)], with denominator 16^6 for evaluations.
const add=([a,b],[c,d])=>[a+c,b+d], neg=([a,b])=>[-a,-b], sub=(a,b)=>add(a,neg(b)), mul=([a,b],[c,d])=>[a*c+17n*b*d,a*d+b*c], scale=([a,b],k)=>[a*k,b*k];
function sign([a,b]){if(a===0n)return b>0n?1:b<0n?-1:0;if(b===0n)return a>0n?1:-1;if(a>0n&&b>0n)return 1;if(a<0n&&b<0n)return -1;const z=a*a-17n*b*b;return z===0n?0:(z>0n?(a>0n?1:-1):(b>0n?1:-1))}
function eval16(d,s){let v=[0n,0n],pow=[1n,0n];for(let i=0;i<=6;i++){v=add(v,scale(pow,BigInt(d[i])*16n**BigInt(6-i)));pow=mul(pow,[7n,BigInt(s)])}return v}
const delta=diff(A,B);
const low=neg(eval16(delta,-1)),high=eval16(delta,1);
// raw polynomial is 40*R. m=(107+51sqrt17)/81920, P=(-107+51sqrt17)/81920.
ok(sub(scale(low,81920n),scale([107n,51n],40n*16n**6n)).every(x=>x===0n),"m");
ok(sub(scale(high,81920n),scale([-107n,51n],40n*16n**6n)).every(x=>x===0n),"P");
let coeffs=0,dual=0,pure=0,ties=[];
for(const h of H.values()){
 ok(h.reduce((a,b)=>a+b,0)===40&&h.reduce((a,b,i)=>a+b*i,0)===96,"histogram totals");
 for(const [base,shift] of [[A,0],[B,1]])for(const v of bern(diff(h,base),shift)){ok(v>=0n,"envelope");coeffs++}
 const d=diff(h,A), z=add(mul([-107n,51n],eval16(d,-1)),mul([107n,51n],eval16(d,1)));
 ok(z[0]===0n&&z[1]>=0n,"dual");dual++;if(z[1]===0n)ties.push(h.join(","));
 const rminus=eval16(diff(h,A),-1),rplus=eval16(diff(h,B),1);
 ok(sign(sub(rminus,high))>=0||sign(sub(rplus,high))>=0,"single shape regret");pure++;
}
ok(ties.sort().join(";")===[A,B,[0,3,22,11,4,0,0]].map(h=>h.join(",")).sort().join(";"),"dual equality faces");
const result={sortedRowDesigns:count,histograms:H.size,bernsteinCoefficients:coeffs,dualChecks:dual,singleShapeChecks:pure,dualTies:ties,mixtureWeightA:0.5+107*Math.sqrt(17)/1734,optimalRegret:Math.sqrt(17)/4335,bestSingleShapeRegret:(-107+51*Math.sqrt(17))/81920};
if(typeof console!=="undefined")console.log(JSON.stringify(result,null,2));
return result;
})()

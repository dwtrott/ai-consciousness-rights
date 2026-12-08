// Exact support-function checks for two deadline-limited audit classes.
// Node >=18; no dependencies. Probabilities are integer hundredths.
const D=100n;
const pow=(a,n)=>a**BigInt(n);
function check(m,k,a,b,q,wa,wb){
  const H=m+k, memo=new Map();
  // i,j: agreement counts, -1: dead test, m: certificate.
  // Return weighted terminal reward multiplied by D^(H-t).
  function dp(t,i,j,available){
    if(t===H)return (i===m?wa:0n)+(j===m?wb:0n);
    const key=[t,i,j,available].join(",");
    if(memo.has(key))return memo.get(key);
    let best=D*dp(t+1,i,j,available); // idle
    if(i>=0&&i<m){
      const x=a*dp(t+1,i+1,j,available)+(D-a)*dp(t+1,-1,j,available);
      if(x>best)best=x;
    }
    if(available&&t<m&&j>=0&&j<m){
      const x=b*dp(t+1,i,j+1,available)+(D-b)*dp(t+1,i,-1,available);
      if(x>best)best=x;
    }
    memo.set(key,best);
    return best;
  }
  const actual=q*dp(0,0,0,true)+(D-q)*dp(0,0,0,false);
  const A=pow(a,m),B=pow(b,m),N=H+1;
  // Compare DP with the two explicit policies on common integer scale D^N.
  const p0=wa*A*pow(D,N-m);
  const p1=p0-wa*q*A*pow(b,k)*pow(D,N-m-k-1)+wb*q*B*pow(D,N-m-1);
  if(actual!==(p0>p1?p0:p1))throw Error("support mismatch: "+[m,k,a,b,q,wa,wb]);
}
let n=0;
for(let m=1;m<=5;m++)for(let k=0;k<m;k++)
for(const a of [40n,80n,100n])for(const b of [50n,90n,100n])
for(const q of [0n,30n,100n])
for(const [wa,wb] of [[0n,1n],[1n,0n],[1n,1n],[1n,3n],[4n,1n]]){
  check(m,k,a,b,q,wa,wb);n++;
}
for(const [wa,wb] of [[1n,1n],[1n,2n],[2n,1n]]){
  check(10,5,97n,96n,70n,wa,wb);n++;
}
// tau=1/3, alpha=1/40: first zero-disagreement crossing at 10.
if(!(3n**9n<40n*2n**9n && 3n**10n>=40n*2n**10n))throw Error("boundary");
const rA=.97**10,rB=.96**10,s=.96**5,q=.7;
const fair=Math.min(q*rB,rA*s/(rA+s));
console.log(JSON.stringify({supportChecks:n,firstA:[rA,0],deadlineFirst:[rA*(1-q*s),q*rB],fair,theta:fair/(q*rB),access20:.2*rB,fixedNoSalvage:Math.min(q*rB,rA*rB/(rA+rB))},null,2));

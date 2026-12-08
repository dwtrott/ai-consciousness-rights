// Exact integer regression, node code/priority_conditional_fairness.js
"use strict";
function check(b){if(!b)throw Error("assertion failed")}
function pop(x){let n=0;for(;x;x&=x-1)n++;return n}
function neighbors(g,s){let z=0;for(let i=0;i<g.length;i++)if(s>>i&1)z|=g[i];return z}
function rank(g,s){let best=0;function go(i,used,k){if(i===g.length){best=Math.max(best,k);return}go(i+1,used,k);if(s>>i&1)for(let v=g[i]&~used;v;v&=v-1)go(i+1,used|(v&-v),k+1)}go(0,0,0);return best}
function floor(g,M){let all=(1<<g.length)-1, p=1,q=1;for(let s=1;s<=all;s++){let b=pop(s&~M);if(!b)continue;let a=pop(neighbors(g,s))-pop(s&M);if(a*q<p*b){p=a;q=b}}return [p,q]}
function byRank(g,M){let p=1,q=1,all=(1<<g.length)-1;for(let s=1;s<=all;s++)if(!(s&M)){let a=rank(g,M|s)-pop(M),b=pop(s);if(a*q<p*b){p=a;q=b}}return [p,q]}
// Independent integer feasibility: demand p or q clones; each resource has q copies.
function cloned(g,m,M,p,q){const left=[];for(let i=0;i<g.length;i++)for(let k=0;k<((M>>i&1)?q:p);k++)left.push(i);
let owner=Array(m*q).fill(-1);function augment(a,seen){for(let j=0;j<m*q;j++)if((g[left[a]]>>(Math.floor(j/q))&1)&&!seen[j]){seen[j]=true;if(owner[j]<0||augment(owner[j],seen)){owner[j]=a;return true}}return false}
for(let a=0;a<left.length;a++)if(!augment(a,Array(m*q).fill(false)))return false;return true}
function run(){let graphs=0, mandatory=0, fractions=0, zero=0, priorityLoss=0, rejected=0;
for(let n=1;n<=3;n++)for(let m=1;m<=3;m++)for(let id=0;id<2**(n*m);id++){graphs++;let g=Array.from({length:n},(_,i)=>(id>>(i*m))&((1<<m)-1)),all=(1<<n)-1,R=rank(g,all);
for(let M=0;M<all;M++){if(rank(g,M)!==pop(M)){rejected++;continue}mandatory++;let [p,q]=floor(g,M),[a,b]=byRank(g,M);check(p*b===a*q);if(!p)zero++;let [u,v]=floor(g,0);if(p*v<u*q)priorityLoss++;
let extend=false;for(let S=0;S<=all;S++)if((S&M)===M&&pop(S)===R&&rank(g,S)===R)extend=true;check(extend);
for(let d=1;d<=n;d++)for(let c=0;c<=d;c++){fractions++;check(cloned(g,m,M,c,d)===(c*q<=p*d))}
}}
check(floor([1,1,2],1)[0]===0);let [p,q]=floor([3,1,2],1);check(2*p===q);check(rank([1,1],3)===1);
return {graphs,mandatory,fractions,zero,priorityLoss,rejected}}
console.log(JSON.stringify(run()));

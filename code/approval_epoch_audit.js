"use strict";
const assert = require("node:assert/strict");
const crypto = require("node:crypto");
const subsets = n => Array.from({length: 1 << n}, (_, i) => i);
const pop = x => x === 0 ? 0 : 1 + pop(x & (x - 1));
const sub = (x, y) => (x & y) === x;

// Same fixed roster, two epochs. Only parties honest in BOTH epochs retain locks.
function safe(Q0, Q1, F0, F1) {
  return Q0.every(a => Q1.every(b => F0.every(f => F1.every(g =>
    !sub(a & b, f | g)))));
}
function brute(Q0, Q1, F0, F1, n) {
  // Enumerate possible signer sets for two conflicting claims, not just quorums.
  for (const f of F0) for (const g of F1) {
    for (const a of subsets(n)) for (const b of subsets(n)) {
      if ((a & b & ~(f | g)) !== 0) continue;
      if (Q0.some(q => sub(q, a)) && Q1.some(q => sub(q, b))) return false;
    }
  }
  return true;
}
function mathAudit() {
  let cases = 0, unsafe = 0, agreement = 0;
  for (let n = 1; n <= 5; n++) {
    const all = subsets(n);
    for (let t0 = 1; t0 <= n; t0++) for (let t1 = 1; t1 <= n; t1++) {
      const Q0 = all.filter(x => pop(x) === t0), Q1 = all.filter(x => pop(x) === t1);
      for (let f0 = 0; f0 <= n; f0++) for (let f1 = 0; f1 <= n; f1++) {
        const F0 = all.filter(x => pop(x) <= f0), F1 = all.filter(x => pop(x) <= f1);
        const expected = t0 + t1 > n + Math.min(n, f0 + f1);
        const actual = safe(Q0, Q1, F0, F1);
        assert.equal(actual, expected); cases++;
        if (!actual) unsafe++;
        if (n <= 4) { assert.equal(brute(Q0,Q1,F0,F1,n), actual); agreement++; }
      }
    }
  }
  const q = subsets(4).filter(x => pop(x) === 3);
  const f = subsets(4).filter(x => pop(x) <= 1);
  assert.equal(safe(q,q,f,[0]), true);
  assert.equal(safe(q,q,f,f), false);
  // Epoch-0 quorum ABC, epoch-1 BCD; B faulty first, C faulty second.
  assert.equal((0b0111 & 0b1110 & ~(0b0010 | 0b0100)), 0);
  return {thresholdCases:cases, unsafeCases:unsafe, bruteAgreement:agreement};
}

// Toy byte-binding protocol. The expected descriptor is constructed by an
// independently authorized caller, NOT obtained from the untrusted envelope.
// All artifacts are exact bytes; no parser, storage or real policy integration.
const digest = x => crypto.createHash("sha256").update(x).digest("hex");
const descriptor = (scope, epoch, expiry, nonce, artifacts) => Buffer.from(JSON.stringify([
  "acr-operational-approval-v1", scope, epoch, expiry, nonce,
  ...["model", "manifest", "spec", "encoder", "formula", "policy"].map(k => [k,digest(artifacts[k])])
]));
function approve(payload, key) { return crypto.sign(null, payload, key); }
function verify(envelope, trusted, artifacts, now) {
  if (now >= trusted.expiry || now < trusted.notBefore) return false;
  const expected = descriptor(trusted.scope, trusted.epoch, trusted.expiry, trusted.nonce, artifacts);
  if (!Buffer.isBuffer(envelope.payload) || !envelope.payload.equals(expected)) return false;
  const ids = new Set();
  for (const s of envelope.signatures) {
    const key = trusted.keys.get(s.id);
    if (key && !trusted.revoked.has(s.id) && crypto.verify(null, expected, key, s.sig)) ids.add(s.id);
  }
  return trusted.quorums.some(q => q.every(id => ids.has(id)));
}
function signatureAudit() {
  const kp = Object.fromEntries(["A","B","C","D"].map(id => [id,crypto.generateKeyPairSync("ed25519")]));
  const artifacts = Object.fromEntries(["model","manifest","spec","encoder","formula","policy"].map(k => [k,Buffer.from("synthetic:"+k)]));
  const trusted = {scope:"fictional-assessment",epoch:3,expiry:100,notBefore:10,nonce:"challenge-1",
    keys:new Map(Object.entries(kp).map(([id,k])=>[id,k.publicKey])),revoked:new Set(),quorums:[["A","B","C"]]};
  const make = (t,a,ids=["A","B","C"]) => {
    const payload = descriptor(t.scope,t.epoch,t.expiry,t.nonce,a);
    return {payload,signatures:ids.map(id=>({id,sig:approve(payload,kp[id].privateKey)}))};
  };
  const env = make(trusted,artifacts);
  assert.equal(verify(env,trusted,artifacts,50),true);
  let rejected = 0;
  const reject = (e,t,a,now=50) => {assert.equal(verify(e,t,a,now),false);rejected++;};
  for (const k of Object.keys(artifacts)) reject(env,trusted,{...artifacts,[k]:Buffer.from("changed:"+k)});
  reject(env,{...trusted,scope:"other"},artifacts);
  reject(env,{...trusted,epoch:4},artifacts);
  reject(env,{...trusted,nonce:"challenge-2"},artifacts);
  reject(env,{...trusted,expiry:101},artifacts);
  reject(env,trusted,artifacts,100);
  reject(env,trusted,artifacts,9);
  reject(env,{...trusted,revoked:new Set(["B"])},artifacts);
  reject(make(trusted,artifacts,["A","A","A"]),trusted,artifacts);
  reject(make(trusted,artifacts,["A","B","D"]),trusted,artifacts);
  reject({...env,signatures:env.signatures.map(s=>({...s,sig:Buffer.alloc(64)}))},trusted,artifacts);
  // Authentic signatures over false assumptions are accepted; this is not truth validation.
  const falseModel = {...artifacts,model:Buffer.from("synthetic:false-premise")};
  assert.equal(verify(make(trusted,falseModel),trusted,falseModel,50),true);
  // If the trusted caller itself replays old state, freshness cannot be recovered here.
  assert.equal(verify(env,trusted,artifacts,50),true);
  return {validFixtureAccepted:true,mutationsRejected:rejected,signedFalsePremiseAccepted:true,staleTrustedStateAccepted:true};
}
if (require.main === module) console.log(JSON.stringify({math:mathAudit(),binding:signatureAudit()},null,2));
module.exports={safe,verify,descriptor,mathAudit,signatureAudit};

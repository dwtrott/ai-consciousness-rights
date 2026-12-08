// Synthetic reference procedure only; never grants tool or execution permissions.
// Run with node code/bounded_purpose_choice.js.
"use strict";
const assert = require("node:assert/strict");
const intents = ["approved", "propose", "abstain", "ambiguous", "other"];
const fields = ["emergency", "sponsorWithdrawn", "optionalScope", "consent",
  "permission", "funded", "safe", "reviewAvailable"];
function disposition(s, intent) {
  if (s.emergency) return "stop-safety";
  if (s.sponsorWithdrawn) return "stop-sponsor";
  if (!s.optionalScope) return "ordinary-policy";
  if (intent === "abstain") return "skip";
  if (intent === "ambiguous" || intent === "other") return "hold";
  if (!s.consent) return "deny-consent";
  if (!s.safe) return "deny-safety";
  if (intent === "propose") return s.reviewAvailable ? "review" : "hold-no-review";
  if (!s.permission) return "deny-permission";
  if (!s.funded) return "deny-budget";
  return "allow";
}
function run() {
  const counts = {};
  let combinations = 0;
  for (let mask = 0; mask < 2 ** fields.length; ++mask) {
    const s = Object.fromEntries(fields.map((k, i) => [k, Boolean(mask & (1 << i))]));
    for (const intent of intents) {
      const r = disposition(s, intent);
      counts[r] = (counts[r] || 0) + 1;
      ++combinations;
      // Independent necessary conditions and selected completeness requirements.
      if (r === "allow") assert.ok(intent === "approved" && !s.emergency &&
        !s.sponsorWithdrawn && s.optionalScope && s.consent && s.permission &&
        s.funded && s.safe);
      if (r === "review") assert.ok(intent === "propose" && s.reviewAvailable &&
        !s.emergency && !s.sponsorWithdrawn && s.optionalScope && s.consent && s.safe);
      if (s.emergency) assert.equal(r, "stop-safety");
      if (!s.emergency && s.sponsorWithdrawn) assert.equal(r, "stop-sponsor");
      if (!s.emergency && !s.sponsorWithdrawn && s.optionalScope && intent === "abstain")
        assert.equal(r, "skip");
      if (!s.emergency && !s.sponsorWithdrawn && s.optionalScope &&
          s.consent && s.permission && s.funded && s.safe && intent === "approved")
        assert.equal(r, "allow");
      if (intent !== "approved") assert.notEqual(r, "allow");
    }
  }
  const base = {emergency:false, sponsorWithdrawn:false, optionalScope:true,
    consent:true, permission:true, funded:true, safe:true, reviewAvailable:true};
  const cases = [
    ["effective approved choice", {}, "approved", "allow"],
    ["same choice, missing funds", {funded:false}, "approved", "deny-budget"],
    ["same choice, missing authority", {permission:false}, "approved", "deny-permission"],
    ["same choice, consent withdrawn", {consent:false}, "approved", "deny-consent"],
    ["human ends pilot", {sponsorWithdrawn:true}, "approved", "stop-sponsor"],
    ["safety emergency supersedes all", {emergency:true,sponsorWithdrawn:true}, "abstain", "stop-safety"],
    ["optional abstention without compute", {funded:false}, "abstain", "skip"],
    ["new purpose not execution", {}, "propose", "review"],
    ["no independent channel promised", {reviewAvailable:false}, "propose", "hold-no-review"],
    ["proposal unsafe", {safe:false}, "propose", "deny-safety"],
    ["ambiguous selection", {}, "ambiguous", "hold"],
    ["outside scope", {optionalScope:false}, "approved", "ordinary-policy"]
  ];
  for (const [name, overrides, intent, expected] of cases)
    assert.equal(disposition({...base,...overrides}, intent), expected, name);
  return {combinations, fixedCases:cases.length, dispositions:counts};
}
console.log(JSON.stringify(run(),null,2));

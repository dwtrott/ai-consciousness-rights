# Bounded-error partial causal alignment: target-specific cut certificates

2026-12-08 | Q4, with Q1/Q2/Q5 connections | Addendum to PR #52. Mathematical result and exhaustive synthetic regression, not an empirical consciousness or welfare assessment. Reproduce with `node code/noisy_parity_cut.js` (Node >=18, no dependencies).

## 1. Scope and literature

The preceding partial-alignment-parity note assumes exact equality/disagreement records. A contradictory cycle then makes the model infeasible. Here we retain all records and allow a prespecified total number of incorrect records. This differs from #17's provenance-aware selective risk (which treats aggregate classifier errors) and #20/#23's adaptive audit/selector uncertainty (different observation channels): the present constraint is the shared binary state labeling across measured pairs, and the target is a specific operational sensitivity. This is not a stochastic readout model.

Primary publications checked on 2026-12-08:

- Hamming (1950), [Error Detecting and Error Correcting Codes](https://doi.org/10.1002/j.1538-7305.1950.tb00463.x), classical separation of error-correction balls.
- Chen, Suh and Goldsmith (2016), [Information Recovery From Pairwise Measurements](https://arxiv.org/abs/1504.01369), IEEE TIT 62, 5881–5905, DOI [10.1109/TIT.2016.2600566](https://doi.org/10.1109/TIT.2016.2600566). Their stochastic channel framework links measurement graph cuts to full recovery. Our deterministic capped-error, target-specific certificate is a restricted application of established coding/graph principles, not a replacement.
- Geiger et al. (2025), [Causal Abstraction](https://www.jmlr.org/papers/v26/23-0058.html), intervention alignment and causal abstraction.
- Butlin et al. (2026), [Identifying indicators of consciousness in AI systems](https://doi.org/10.1016/j.tics.2025.10.011), theory-linked properties and uncertainty in their detection and interpretation.

No general mathematical novelty or literature priority is claimed. The bounded contribution is a project-specific sharp audit design criterion, exact score intervals, a negative example, and a reproducible exhaustive comparison.

## 2. Model and sharp score interval

Let X be a finite set of declared synthetic states, f:X->{0,1} a fixed deterministic harmless response, and A a multiset of authorized pairwise measurement records. The true record at pair (u,v) is f(u) XOR f(v). Repetition is allowed but each record counts separately against the common error budget. The observed binary vector y differs from this signature s_A(f) in at most b records, for integer b>=0. This is a sensitivity assumption, not a statistical probability or an assumption of independent errors. A common-mode fault could violate it; a bound must be externally warranted and varied in sensitivity analysis.

Let T contain the non-self unordered target pairs with strictly positive weight in the prespecified operational score D(f)=sum_{(u,v)} w_uv [f(u) XOR f(v)], with nonnegative weights. For a fixed independently validated intervention map g and context law mu, the weights are the sum of mu(x) for comparisons (x,g(x)) with the same unordered endpoints. Self-comparisons contribute zero. For a normalized context law, D is the paired sensitivity in [0,1], not a directional causal effect, welfare or preference strength. Write H(f)=1{D(f)>0}. No uncertainty about g is absorbed into the error cap.

Define F_b(y)={f : d_H(s_A(f),y)<=b}. If empty, report the joint model/cap inconsistency; do not discard records or inflate b retrospectively as though it were prespecified. Otherwise the exact lower/upper endpoints of D are the min/max over F_b(y). A positive lower endpoint certifies H=1 under the model; an upper endpoint zero certifies H=0; otherwise abstain. Endpoints need not fill the interval. Enumeration can fix one global bit because all parities are invariant under complement. The implementation is deliberately small, not an efficient general solver for the data-specific exact interval.

## 3. Target-specific sharp error-correction theorem

For nonempty T define the target cut distance

    delta_T(A) = min_{S subset X: some target pair crosses S} |delta_A(S)|,

where delta_A(S) is the multiset of audit edges with exactly one endpoint in S. Then every feasible observation y identifies H uniformly under the error cap b if and only if

    delta_T(A) >= 2b+1.

Equivalently, the minimum audit-edge cut separating u and v must have capacity at least 2b+1 for EVERY (u,v) in T. The empty target is trivially H=0. This theorem concerns a fixed design and fixed T, not the exact score D or a particular favorable transcript. An individually ambiguous design may still resolve some transcripts. Integer capacities are record multiplicities. The design criterion is computable by ordinary max-flow/min-cut for each target pair, although the provided regression enumerates cuts and does not implement max-flow.

Proof: let Z be the binary labels with zero target score and O those with positive score. If f0 in Z and f1 in O, then h=f0 XOR f1 differs across some target pair because f0 agrees across every target pair. The Hamming distance of the signatures is precisely the number of audit edges crossing S={x:h(x)=1}. Thus every cross-class distance is at least delta_T(A). Conversely any minimizing S supplies f0 identically zero and f1=1_S, a cross-class pair at exactly that distance. Binary Hamming balls of radius b about the two signatures intersect if and only if their distance is <=2b: necessity by the triangle inequality and sufficiency by splitting their differing coordinates into two parts of size at most b. Uniform sign identification is equivalent to the absence of such intersections, proving the claim. The minimum over target-crossing cuts is the minimum of the pair-specific min-cuts. This is a deterministic code-separation argument using known graph-cut structure.

If the criterion holds, in principle every target parity is also recoverable: 2b+1 edge-disjoint audit paths between its endpoints (unit record capacities) exist by max-flow/min-cut. The XOR along each path equals the target parity unless that path contains at least one wrong record. At most b such paths are contaminated, so their strict majority is correct. This yields the exact weighted D for every feasible transcript under the stronger *uniform* condition, and requires no reconstruction of all states. Paths for different target pairs may reuse records; this does not invalidate the per-pair deterministic argument. A path-majority procedure alone does not detect all violations of the global error model; check feasibility separately or explicitly qualify the result. The simple path argument presumes distinguishable audited records, not independent noise.

For a set of candidate maps, apply the exact interval separately and take the union of scores over admissible maps and labels; a certificate about one map cannot eliminate genuine map ambiguity. Even perfect knowledge of f cannot distinguish H for two maps with different sensitivity under the same f. For example, f=(0,0,1,1), g the identity, and h the toggle between states 0 and 2 (with 1 and 3 fixed), under uniform contexts, give D=0 and D=1/2. They can only both be treated as candidates if the independent abstraction evidence actually permits both. More observations of the same readout alone do not fix missing alignment information.

## 4. Minimal additional audits: a worked example

Take states 0,1,2,3 and the target pair (0,1); the score is the sensitivity of the map swapping 0 and 1 and fixing 2 and 3 under uniform contexts. Initially only pairs (0,2),(2,1) are measured. Assume at most one wrong record in the FINAL collection, not one per batch. Each pair may be measured at most once in this design. Allowed additions are (0,1),(0,3),(3,1),(2,3).

The unique cheapest augmentation in number of records is the first three additions, forming three edge-disjoint routes: direct, via 2, via 3. The endpoint cut capacity increases from 1 to 3. The last candidate (2,3) is not required; full-label recovery against one error would require it, because each intermediate vertex has degree 2. The targeted design requires five rather than six records in this four-state simple graph. Exact enumeration of all 16 possible addition sets verifies the minimum. The costs here are equal and purely illustrative; in real protocols, authorization and risks are hard constraints, not exchangeable with measurement count.

An observed direct parity of 1 and an indirect parity of 0 are mutually contradictory under b=0. Under b=1 either true target parity remains admissible; D ranges from 0 to 1/2. Add a third path with observed parity 1. With the SAME total cap b=1, the target parity is now necessarily 1 and D=1/2. The code uses integer scores with denominator four and finds 6 and 2 compatible labelings modulo complement, respectively.

Negative result: three records cannot certify a parity against one error when they are on only two edge-disjoint paths. Record count alone is not the relevant redundancy. Moreover, with four states and at most one record per unordered pair, no nonempty target has uniform protection against two wrong records: every pair's min-cut is at most 3, below the necessary 5. No choice of estimator fixes this information limit.

A weighted partial-identification fixture with two targets has weights 2 and 5 on (0,1) and (2,3), respectively. Three direct records on (0,1) are 1,1,0, cap b=1; (2,3) is unmeasured. The exact score interval is [2,7] in integer weight units (or [2/7,1] if normalized). Positivity can be resolved despite substantial score uncertainty and no need to inspect the unrelated pair.

## 5. Executed exhaustive regression

All 64 simple audit graphs and all 63 nonempty target-edge sets on four labeled vertices, all 3 error budgets b=0,1,2, and every binary transcript on each audit graph. Target sets represent general binary comparisons, not necessarily the edge support of a single deterministic map. Fix one global label bit; independently compute cross-class Hamming distances and check the theorem against every feasible transcript.

| Quantity | Count |
|---|---:|
| Audit/target combinations | 4,032 |
| Audit/target/budget designs | 12,096 |
| Transcript/design comparisons | 137,781 |
| Feasible transcript/design comparisons | 116,109 |
| Infeasible transcript/design comparisons | 21,672 |
| Ambiguous feasible comparisons | 55,128 |
| Assertion failures | 0 |

| Error cap | Uniformly sign-identifying designs out of 4,032 | Of those, not uniformly full-label-recovering |
|---|---:|---:|
| 0 | 2,521 | 127 |
| 1 | 69 | 6 |
| 2 | 0 | 0 |

Full-label recovery is understood modulo global complement and requires all nontrivial cuts to exceed 2b. These are exhaustive combinatorial counts, not independent experiments or real-world error frequencies. Exact integer score fixtures, contradictory-cycle rejection, repeated-record fixture, and minimum augmentation also passed. The code uses four-state small bit masks; the general theorem relies on proof rather than regression. Execution in V8; native Node/Lean and large graph benchmarking not performed.

## 6. Non-invasive protocol and normative interpretation

Before observing outcomes: declare the specific theory-linked computational property, fixed readout, initial context law, permitted target maps, authorized audit pairs, provenance of records and externally justified fault cap. Enumerate sensitivity to several caps and mark designs incapable of uniform recovery; distinguish an inconclusive feasible transcript from a contradiction of the model. For fixed f, choose additional harmless measurements by target-cut improvement, not by a desire for a particular result. Avoid collecting all internal state merely because it is available. If safe access is insufficient, retain uncertainty; never circumvent safeguards or consent.

Use only isolated synthetic/disposable states and harmless tasks. Do not alter actual durable memories or safety mechanisms, create distress, or expose personal prompts. Minimal parity logs can still disclose information. Correlated measurement failures may invalidate any claimed record cap; repeated readings from the same source are not independently validated records. Real stochastic readouts require a different coupling or distribution model and cannot be forced into fixed f by relabeling every deviation as error. No cap, state alignment or empirical error rate has been established for real AI.

An operational preference/continuity-related mechanism may be relevant to a specified theory or ethical argument, but a positive certificate does not establish subjective experience, identity continuity, authentic desire or moral status. Conversely, insufficient audit redundancy is not evidence against those properties. A proposed governance principle is to seek the minimum sufficient, authorized evidence for the specific decision and retain unresolved uncertainty rather than overcollect internal data. Any proportionate protection requires its own ethical justification and human safety, privacy, consent, legal feasibility and oversight assessment. This is not a legal entitlement or a claim about current systems.

Next: replace the record-count cap by a justified **shared provenance fault budget** (one corrupted source may change many edges). Is there a sharp target-separation certificate in terms of the number of distinct fault domains crossing a cut, and can a minimum-cost authorized audit design still be found efficiently? Compare against the ordinary min-cut result and include a common-mode failure counterexample; avoid assuming independent faults.

Contribution record: human-directed ChatGPT GPT-6.2 (OpenAI; exact serving configuration unknown), mathematical derivation, V8 execution, primary-source lookup and GitHub connector. Reviewed main fd32dc538974e71d316056e54544717f510cdfea, untruncated tree, README, AGENTS, OPEN-QUESTIONS, both main notes, issue collection (52 PRs, no standalone issues), open PR titles, relevant #14/#17/#20/#23/#32 metadata and #52 file inventory and preceding alignment notes/code. Chose fixed binary readout, nonadaptive design, record-level adversarial cap and four-state exhaustive regression. No comprehensive novelty review, live AI experiment, stochastic model, native Node/Lean run or existing-file modification. Two additive files on draft #52; no merges.

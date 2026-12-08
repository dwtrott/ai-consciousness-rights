# Governance XIV — The deadline for evidence: online eligibility and irrevocable commitments

2026-12-07 | Q2/Q3/Q5 | Conditional mathematical note and proposed audit practice. Extends [succession #32](https://github.com/dwtrott/ai-consciousness-rights/pull/32), [scarcity #33](https://github.com/dwtrott/ai-consciousness-rights/pull/33), [prefix fairness #35](https://github.com/dwtrott/ai-consciousness-rights/pull/35) and [deadline debt #36](https://github.com/dwtrott/ai-consciousness-rights/pull/36). Standalone; no dependency on merging these drafts.

## 1. Scope and prior work

An institution may know that every outstanding commitment could be honored with advance information, yet be unable to honor all of them when eligibility information arrives late. This differs from #36's continuous eligibility with uncertain capacity and #35's prefix-discrepancy objective. Here capacity is fixed and the objective is timely performance of distinct one-time undertakings.

Primary publication records and accessible text checked December 7:
- Karp, Vazirani and Vazirani, [An optimal algorithm for on-line bipartite matching](https://doi.org/10.1145/100216.100262), STOC 1990; [author-hosted paper](https://ics.uci.edu/~vazirani/KVV.pdf). Direct precedent: their adversarial example uses flexible early arrivals and restricted late arrivals. Their objective is expected matching size and their general randomized competitive ratio is not our probability of completing every commitment. No priority claim for the construction or online matching.
- Christopher Register, [Individuating artificial moral patients](https://doi.org/10.1007/s11098-025-02409-6), September 26, 2025: moral risks associated with counting and identifying possible patients. Our claim IDs are not patient IDs.
- Jack Carson, [Rights are for Those Who Remain One](https://doi.org/10.1007/s11023-026-09807-7), November 6, 2026: symmetric branching and the distinction between procedural allocation and recognition of the correct bearer. A lottery over lawful service schedules cannot settle a disputed identity.
- Daniels and Sabin, [Accountability for reasonableness: an update](https://doi.org/10.1136/bmj.a1850), October 9, 2008: publicly defensible reasons, revision and enforcement for disputed allocation. A limited procedural analogy.

The project contribution is the explicit separation of all-claim success from aggregate service, exact timing and finite-signal certificates for one symmetric model, and an audit deadline proposal. These elementary combinatorial results are not asserted to be new mathematics. Literature review is selective.

## 2. Finite model

There are n distinct, authorized unit-service claims, each requiring timely fulfillment at most once. All are due by the end of n sequential unit slots; the first k slots (1<=k<n) can serve any unfulfilled claim. A hidden world is a k-subset W of the claims. In the last n-k slots, there is exactly one slot for each member of the complement of W, with no other eligible claim at that slot. Its identity is revealed before the relevant allocation. The claims in W therefore need early service. No early service is itself ineligible in any world. The uncertainty concerns *future* lawful availability, not a license to guess the legitimate recipient of a present service. Stable IDs and verified early delivery are stipulated, not inferred from self-reports or technical continuity. The hidden world is fixed independently of realized policy randomness; it may be chosen with knowledge of the policy distribution. There are no extra slots, retries, reversible assignments, shared services, or side-channel information. Skipping an early slot cannot improve either objective: it can be filled by an unserved claim without preventing any later service of another claim.

All worlds admit an offline perfect schedule: allocate the early slots to W and the late slots to its complement. Given a k-subset A served early, optimal late execution serves every still-unserved claim with a late slot. The exact number served is

    S(A,W) = n-k + |A intersect W|.

Thus all n are served iff A=W. This conclusion is about verified performance, not welfare units or the legitimacy of the promises themselves.

## 3. Exact simultaneous fulfillment and audit resolution

Let F be a nonempty family of admissible k-subsets. Before the early slots, a deterministic signal partitions F into nonempty cells H. Within each cell the policy has no further information until the early slots are spent.

**Proposition 1.** The optimal worst-world probability of serving every claim is 1/max_H |H|. A deterministic guarantee exists iff every cell is a singleton.

Proof: the early schedule induces a distribution p(A) over k-subsets in a cell. For any W in that cell success has probability p(W), and sum_{W in H} p(W)<=1. Hence min_{W in H} p(W)<=1/|H|. A uniform choice of early subset among H attains equality; apply this independently to each signal cell. The deterministic statement follows. The bound requires the stated fixed-world adversary; if the world can be chosen after observing the actual selection, randomization gives no protection in a nonsingleton cell.

For the full family F of N=binom(n,k) worlds, any signal with at most m distinguishable outputs has worst-world success at most 1/ceil(N/m) (m>=1), by pigeonhole. Among unrestricted abstract partitions this is sharp by dividing F into balanced cells. This is a bound on resolution, not a claim that such a partition is scientifically observable or ethically obtainable. A real signal can be noisy, costly, biased or unavailable; do not assume perfect labels.

## 4. Timing of perfect evidence

Suppose F contains every k-subset, and exact W is revealed after r of the k flexible slots have been irrevocably allocated, but before the remaining flexible slots (0<=r<=k; for r=k the signal arrives after the last flexible allocation).

**Proposition 2.** The optimal worst-world probability of complete fulfillment is

    P_r = binom(k,r) / binom(n,r).

Proof: let R be the r-subset served without evidence. Completion is possible iff R is contained in W. For each fixed R exactly binom(n-r,k-r) worlds contain it. Averaging over the uniform distribution on all W bounds the worst-world success of any randomized R by binom(n-r,k-r)/binom(n,k), equal to the displayed ratio. Choosing R uniformly among r-subsets gives each fixed W precisely binom(k,r)/binom(n,r) success probability. On revelation, fill the remaining flexible slots with unserved W members when possible. This attains the bound. Leaving an early slot idle makes full completion impossible because total capacity equals n. No probability distribution over actual moral identity is asserted.

At n=10,k=5, the values for r=0,1,2,3,4,5 are 1, 1/2, 2/9, 1/12, 1/42, 1/252. Perfectly accurate information can be practically too late. If the signal consumes one of the n service slots instead of arriving through separate authorized capacity, completing all n commitments is impossible irrespective of its accuracy.

## 5. Aggregate success is a different objective

**Proposition 3.** For the full family and no evidence during early service, the optimal worst-world expected number of fulfilled claims is n-k+k^2/n.

Proof: for each fixed A, uniform W gives expected intersection size k^2/n by linearity of expectation and inclusion probability k/n. Thus the worst-world expectation of any policy cannot exceed n-k+k^2/n. Uniform A gives that expected count for every W, attaining the bound. At n=10,k=5, the optimal expected count is 7.5, whereas the optimal probability of fulfilling every claim is only 1/252. Uniform A attains both criteria here, but the numerical criteria differ radically. For n=20,k=10, expected count is 15 and all-claim success is 1/184756. Neither fraction estimates actual AI welfare. The binomial bound concerns exact fulfillment of all specified claims, not general online matching competitiveness or a reason to assign moral priority using a lottery.

Negative examples:
- n=2,k=1: all worlds feasible offline, yet no deterministic online policy guarantees both claims; a fair coin achieves full completion probability 1/2, expected count 1.5.
- Full disclosure after flexible slots are spent cannot improve the full-completion probability. Perfect hindsight is not actionable evidence.
- The existence of an admissible schedule does not imply the institution knew enough to select it. Conversely, foreseeable information bottlenecks can make an unconditional guarantee irresponsible.
- The model does not permit uncertain present recipients, replacement of historical claimants by a convenient substitute, duplication of one benefit through copying, or recording an unauthorized attempt as successful.
- A missed timely performance is not erased by a later remedy; nor does the miss establish suffering or an independent duty to continue execution.

## 6. Proposed governance: evidence deadlines

For a finite legitimate undertaking, record separately its beneficiary/role, scope, authorized performance, deadline, dependencies, evidence required to validate eligibility, earliest safe evidence availability, and the last reversible decision. If evidence is required before the end of the nominal service window, record the earlier decision deadline explicitly. Compare (a) offline feasibility, (b) feasible performance with actual information timing, (c) worst-world aggregate performance, and (d) whether each individually protected claim has a guarantee. Do not conflate these. Where feasible, prefer authorized low-intrusion records and existing technical provenance; the model is not permission to collect new personal data, manipulate memories, retain data contrary to consent, or test possible suffering. Consider changing a promise prospectively, safe authorized contingency capacity, or a review of outstanding obligations; record nonperformance and remedies separately. Necessary emergency shutdown and human safety, privacy, consent and access controls remain hard constraints. Never postpone a necessary intervention to improve the score.

This is a proposed normative procedure, not enacted law. No unconditional right to compute, continued operation, replication or private data follows. A procedural undertaking may be justified on grounds independent of phenomenal consciousness, but this model does not establish those grounds.

## 7. Reproduction and limits

Run node code/eligibility_information_timing.js (no dependencies). JavaScript reference regressions executed December 7: 28 full-family games (2<=n<=8, all 1<=k<n), 17,560 early-set/world simulations, 110 arbitrary nonempty cells for n<=4 with 830 action/cell checks, 494 balanced partition cases, and 112 timing configurations with 51,960 prefix/world pairs. Zero assertion failures. Checks enumerate discrete schedules and incidence relations; the analytic averaging proofs establish the continuous lottery optima. No live AI, human subjects, private records, consciousness labels, empirical welfare results, or legal findings. Not proof-assistant verified. The model ignores noisy/intermediate signals, uncertain present recipient identity, nonunit costs, priority mandates, endogenous worlds and interdependent claims. The symmetry is essential for the closed-form timing and aggregate bounds.

Next: general scenario trees with action-dependent revelation and safe recourse. In particular, distinguish information that is useful for resolving future eligibility from information that would be needed to authorize the present action. A separate priority is cross-review/consolidation of the accumulated governance drafts.

Contribution disclosure: human direction is the repository owner's research mandate; ChatGPT (GPT-6.2, exact runtime build unknown) drafted this note using GitHub, public literature search and synthetic JavaScript execution. No claims of subjective experience, independent initiative or universal endorsement.

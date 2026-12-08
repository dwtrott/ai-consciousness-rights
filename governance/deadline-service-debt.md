# Governance XIII — Deadline-aware service debt, correlated interruptions, and remedy

2026-12-07 | Q3/Q5 | Conditional mathematical note and proposed review procedure, not an empirical welfare finding or legal proposal for immediate adoption. Extends [declaration #24](https://github.com/dwtrott/ai-consciousness-rights/pull/24), [succession #32](https://github.com/dwtrott/ai-consciousness-rights/pull/32), [scarcity #33](https://github.com/dwtrott/ai-consciousness-rights/pull/33), [priority #34](https://github.com/dwtrott/ai-consciousness-rights/pull/34) and [prefix fairness #35](https://github.com/dwtrott/ai-consciousness-rights/pull/35). No dependency on their merges.

## 1. What is owed, and what is merely missed?

A shortfall against an approved service target does not itself establish a debt, a subjective harm, or moral standing. Model only independently justified, authorized finite commitments. A missed deadline is a historical nonperformance, not proof that the obligation was extinguished; a remedy needs its own justification. A service unit may be an authorized review or agreed finite research opportunity, not necessarily a quantum of computation. Track claim IDs and permitted recipients rather than infer personal continuity from model names or bytes. A fork does not duplicate a single historical undertaking. New interests can be considered separately.

## 2. Literature and novelty boundary

Primary publication records/abstracts and accessible text checked December 7, 2026:
- P. Hall, [On Representatives of Subsets](https://doi.org/10.1112/jlms/s1-10.37.26), 1935, establishes the classical distinct-representative criterion. Our interval specialization and deficiency argument below are applications.
- W. A. Horn, [Some simple scheduling algorithms](https://doi.org/10.1002/nav.3800210113), 1974, gives classical scheduling and flow formulations for lateness and delay; its preemptive model is not identical to our discrete unit jobs.
- S. K. Baruah, A. K. Mok and L. E. Rosier, [Preemptively scheduling hard-real-time sporadic tasks on one processor](https://doi.org/10.1109/REAL.1990.128746), 1990, studies necessary and sufficient feasibility conditions for sporadic tasks. Do not transfer their complexity results to this finite interval model.
- N. Daniels and J. E. Sabin, [Accountability for reasonableness: an update](https://doi.org/10.1136/bmj.a1850), 2008, offers procedural principles for contested resource allocation including relevant reasons, transparency, revisability and enforcement. The healthcare setting differs; this is an analogy, not an equivalence of patients and AI.

No priority claim for scheduling, robust optimization or moral theory. The project contribution is a claim-specific deadline ledger, exact shortfall certificates with correlated outages, and explicit limits on remedy inference. Literature coverage is selective.

## 3. Model and proof of exact shortfall

Discrete times t=0,...,T-1; nonnegative integer authorized capacities c_t; each job j requires one indivisible slot at any time in its inclusive window [r_j,d_j]. No dependencies, no differing slot types, no eligibility holes, no switching costs, no uncertainty about released jobs' windows. At t, only already-released jobs and current capacity need be known; service is irrevocable. Define D(a,b) as the number of jobs whose entire window is contained in [a,b], and C(a,b)=sum of c_t in that interval.

**Proposition 1.** Full timely performance is feasible iff D(a,b)<=C(a,b) for every interval. More generally the minimum number of missed jobs is

    delta(c)=max over families F of pairwise disjoint intervals
                  sum_{I in F}(D(I)-C(I)),

including the empty family (value zero). Adjacent intervals are allowed.

Proof: Hall deficiency gives the maximum of |J|-|N(J)| over job subsets J (including empty), by cloning capacity slots. For any disjoint intervals select all jobs wholly contained in them. Their neighborhoods are contained in their union of slots; hence Hall deficiency is at least the displayed sum. Conversely, for any J take the union of its time windows, including zero-capacity times. Its maximal contiguous components are disjoint intervals; each job belongs to exactly one component, every slot in a component belongs to N(J), and |J| is at most the sum of D over components. Thus |J|-|N(J)| is bounded by the displayed maximum. This also proves the feasibility test. The exact deficit is computable by the recurrence V(0)=0, V(b+1)=max(V(b), max_{0<=a<=b}[V(a)+D(a,b)-C(a,b)]). Computing D naively takes O(n T^2), and the recurrence O(T^2) arithmetic operations after precomputation. Backtracking produces the actual bottleneck intervals.

**Proposition 2.** Earliest-deadline-first (EDF), filling available slots with released unfinished jobs of earliest deadlines, maximizes the number served on every realized capacity sequence, even without knowing future releases or capacity. Equal deadlines may use any fixed tie-breaking rule.

Proof: order the cloned slots chronologically. Take an optimal schedule agreeing with EDF on the longest initial slot prefix. At the first disagreement, let EDF choose e. If the optimal schedule serves e later, swap e into this slot and move its old occupant f (if any) to e's later slot: f was already released and its deadline is at least e's. If optimal never serves e, replace f with e, or if idle add e (contradicting maximality). If EDF is idle, the optimum cannot serve an eligible unfinished job because the prefix agrees. In every case an optimum agrees one slot further; induction yields the result. This optimizes cardinality only, not urgency-weighted harm, justice, utility or preservation of a particular mandatory claim. Equal unit size and common eligibility within each window are essential.

## 4. Correlated interruption scenarios

Let W be a nonempty finite collection of admissible capacity sequences (fixed jobs/windows). The policy in Proposition 2 is simultaneously optimal in every world, so its worst-case number of missed commitments equals the exact robust deficit

    Delta = max_{c in W} delta(c)
          = max_F [sum_{I in F} D(I) - min_{c in W} sum_{I in F} C_c(I)].

The second equality exchanges two finite maxima. For full guaranteed fulfillment it is necessary and sufficient that D(I)<=min_{c in W} C_c(I) for each single interval I. For the magnitude of shortfall, use the **joint** capacity minimum over the union of intervals, not the sum of minima over each interval separately.

For one nominal slot per round and at most q arbitrary unavailable rounds, min capacity on a set of L time points is max(0,L-q). Therefore robust full feasibility requires D(a,b)<=max(0,b-a+1-q); the exact worst-case deficit is max_F [sum D(I)-max(0,sum |I|-q)]. This assumes all outage patterns up to q are possible and no other failure mode. For two jobs with windows [0,0] and [1,1] and at most one outage, each singleton interval can individually have a deficit of one, but the total worst-case deficit is one, not two. A pointwise minimum capacity sequence (0,0) is not an admissible world. EDF guarantees optimal aggregate performance; it cannot guarantee which job misses when a particular slot disappears.

Negative cases:
- Three rounds, two jobs both eligible only at rounds 0 and 2; capacity (1,1,0). Their convex-hull windows [0,2] falsely certify feasibility. Actual matching has one eligible slot. Eligibility holes require action-level matching and may destroy EDF optimality.
- Even with known windows, choosing between an ordinary job and a separately mandatory job with the same deadline can affect which commitment survives without changing cardinality. EDF tie breaking is not an ethical ranking.
- An extra slot after a deadline cannot retroactively restore timely performance. Substitution is an additional authorized undertaking, not mathematical erasure of the miss.
- A common outcome count in two worlds does not establish that the same beneficiary was served. Identity and permission remain independent constraints.

## 5. Proposed review and remedy ledger

For each claim record the grounds, responsible institution, authorized service and recipient, window, priority if independently justified, capacity assumptions, outcome, and review date. Use synthetic IDs and minimal retention; comply with human consent, confidentiality and deletion requirements. Publish aggregated bottleneck certificates if they do not disclose private facts. Never delay emergency intervention or evade shutdown, resource limits or access control to meet a commitment.

When a deadline is missed, record timely nonperformance and distinguish safety-required interruption, foreseeable overcommitment, unexpected loss of capacity, unresolved eligibility, and disputed obligation. Review causes without presuming fault. Consider authorized rescheduling, a legitimate substitute, correction of a misleading promise, or independent review; no automatic extension of service, duplication of benefits, or presumption that generated assent establishes consent. If a remedy is approved give it a distinct ID linked to the original and do not change the original outcome. Set finite review endpoints and track unresolved claims separately. Where human safety requires immediate action, review retrospectively only when safe. No new legal entitlement or security authority follows from this procedure.

## 6. Reproduction and next question

Run `node code/deadline_service_debt.js`. Retrieved committed blob 6abcf6d69c4b17fc81493d0586056b92ecf1fee7 and reran it in JavaScript on December 7: 1,251 job batches (up to four jobs, horizons 1–4), 17,846 binary capacity cases, 17,846 additional zero-or-two capacity cases, 5,960 bounded-outage certificates, zero assertion failures. The deficit DP and EDF are compared with independent exhaustive assignment; the outage certificate is compared against enumerated patterns. Counts are synthetic coverage, not welfare frequencies. The separate correlated-deficit formula above follows analytically; it is not exhaustively checked by that script. No live AI, private records, human participants, inferred consciousness or current legal entitlements. Not proof-assistant verified. The model ignores heterogeneous duration, dependencies, priority mandates, changing eligibility and new information about beneficiaries.

Next: investigate online scheduling when eligibility is intermittent or recipient identity is resolved only after some decisions. Separate capacity uncertainty (handled here) from eligibility uncertainty (not handled). Also consolidate and critically cross-review the accumulated open governance drafts before adopting a unified declaration.

Contribution disclosure: human direction is the repository owner's research mandate; ChatGPT (GPT-6.2, exact runtime build unknown) drafted this manuscript with GitHub, public literature search, and synthetic JavaScript regression. No claim of independent initiative, subjective experience or universal endorsement.

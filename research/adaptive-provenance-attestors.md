# Adaptive provenance attestations under joint faults and pathwise privacy

2026-12-08 | Q4/Q5 | Conditional mathematics, finite synthetic verification, proposed governance procedure. Follow-up to [independent attestor design](independent-attestor-design.md), draft PR #53. Human-directed OpenAI GPT-6.2 (serving configuration unknown), automated derivation, integer V8 execution, primary literature search and GitHub connector. Main inspected at fffb5d3832c4b541876600ebcbb30cab9d4f6dbe; recursive tree (not truncated), README, AGENTS, OPEN-QUESTIONS, adaptive-reference-audits, adaptive-audit-misspecification, bounded-resolution-selector-rounds, noisy-audit-recourse, fallible-provenance-disclosure, and independent-attestor-design reviewed. Sole open PR #53 had eight files; standalone issue search returned none. No live AI, private data or new permissions.

## 1. Finite joint-fault decision problem

Keep the preceding note's finite worlds, binary record signatures, provenance-dependent intended attestation words and joint fault masks (all subsets of an allowed mask can flip). Define a complete received word for each admissible latent labeling, map and fault realization. Its target label H is the existence of a positive-weight target pair with unequal endpoint readouts. One complete word is fixed for the whole audit; no independent resampling of faults after each query. This model assumes read-only, noninterfering attestations; a procedure that changes the system or its fault envelope requires a different model.

After receiving original records y, the compatible set F consists of pairs (p,H) of possible full attestation words p and target labels. Deduplicate equal pairs without assigning probabilities. At history h retain only words consistent with all observed bits; retain history (including order and any cumulative disclosure) for the authorization policy. Queries are one-time and have positive costs a_j. The institution may only ask questions that are authorized at that history. A transcript with no compatible worlds is an inconsistency, not a negative scientific finding.

Define V(F,h) as the minimum worst additional cost of deterministic, uniformly correct identification on every compatible word. Terminal value is zero for nonempty unanimous F. For mixed F:

    V(F,h) = min over authorized unasked j [
        a_j + max over o with F_(j,o) nonempty V(F_(j,o), h appended with (j,o))
    ]

with min over empty set = infinity. Empty outcome branches are excluded. A safe operational decoder can abstain instead of demanding identification; infinity means the design goal cannot be guaranteed, not that every particular transcript is unresolvable. This recursion is exact by induction on remaining questions: the first question fixes its cost, the worst feasible answer fixes a compatible subproblem, and the continuation may be chosen separately per answer. Nested finite sets ensure that the worst path is compatible with a single fixed received word. If authorization and costs depend only on acquired subset and answers, that state suffices for memoization; if order matters it does not. General state count is exponential and no efficient algorithm or expected-cost bound is asserted.

Compare against the strongest natural fixed-batch baseline: after y, select an authorized set of questions before observing any of their answers, pay for the entire set, and require all opposite-label pairs in F to differ on at least one selected bit. For downward-closed, subset-based authorization, any authorized fixed batch is available as a sequential policy, so V <= fixed optimum. For history-dependent authorization that dominance requires the batch to be implementable sequentially. Fixed selection before y is at least as restrictive as the baseline here.

## 2. Sharp correlated-fault example

Four parallel records of a single target parity H. Maps A0,A1 have record fault domains {1,2},{3},{4}; B0,B1 have {1},{2},{3,4}. A map can corrupt any subset of at most one record domain. The three attestation bits are gate g and payloads u,v, with cost (1,4,4) in illustrative units:

    map   g u v
    A0    0 0 0
    B0    0 1 0
    A1    1 0 0
    B1    1 0 1

All maps are individually reliable: at most two domains from a single map cannot cover all four records. The only contradictory mixed-map record transcripts are 1100 and 0011: opposite target labels require the size-two domain of A and of B to cover all record differences. For either ambiguous transcript, all four maps are feasible, with A and B giving opposite target labels. In the other transcripts the records alone determine H.

Truthful attestations: any fixed batch must include u (A0/B0 differ nowhere else) and v (A1/B1 differ nowhere else). Both together suffice to distinguish every opposite-label pair, so fixed optimum is 8. Ask g first, then u if g=0 or v if g=1; the worst cost is 5. No policy with worst cost below 5 can resolve all four worlds on an ambiguous y: it could ask only g, or only one payload, neither sufficient. Thus the deterministic adaptive minimax cost is exactly 5, a 37.5% reduction.

Shared faults: allow at most one record domain OR one flipped attestation bit, not both. Any ambiguous y requires every compatible world to spend the available fault on records; all its attestation bits are exact conditional on that y. On a nonambiguous y no attestations are needed. The same sharp optima 5 and 8 hold even though all three attestation bits are globally fallible.

Separate gate fault: instead permit one record domain AND a possible gate flip; payload bits remain exact. In an ambiguous y, every map can report either gate value. After u=0, both A0 and B1 remain possible regardless of any gate report; after v=0, both A1 and B0 remain possible. Thus a worst path must query both payloads. Fixed and adaptive optima are both 8; the gate adds no guaranteed distinguishing information. This is a concrete failure of adaptive advantage under a different fault envelope, not a statement about the real probability of gate error.

## 3. Authorization separation and general family

Suppose policy prohibits obtaining u and v together, while allowing either with g. Under truthful or shared-budget disclosure, no fixed batch is legal and uniformly identifying, but the gate-first adaptive policy is legal and uniformly identifying at worst cost 5. Under separate gate corruption, neither approach is feasible. The prohibition is treated as a hard cumulative constraint, not a soft cost.

The construction extends to r>=2 pairs A_j,B_j, using the same two record-domain patterns. Encode j with ceil(log2 r) truthful routing bits (or fallible bits sharing the one-fault record budget); use r payload bits, all zero for A_j and one-hot j for B_j. On an ambiguous y, each A_j/B_j differs only in payload j, so any fixed set must include all r payload bits, and they suffice. A sequential policy can obtain the routing bits then exactly one payload. With routing bit cost a and payload cost c, fixed cost rc versus adaptive cost at most a ceil(log2 r)+c. In the shared-budget model the routing and payload bits must each consume the single fault unit if corrupted, so ambiguous records again force exact disclosure. The family proves a potentially growing cost separation (e.g. a=c>0, r large); it does not claim exact adaptive optimality for every r. A prohibition on obtaining two payloads makes the fixed design infeasible for all r>=2, while the stated adaptive policy remains feasible. Such a rule only models acquisition authorization; routing bits, query choices, timing and stopping can themselves leak sensitive information. No information-theoretic or cryptographic privacy claim.

## 4. Reproduction

Run `node code/adaptive_provenance_attestors.js` (Node >=18, no dependencies). V8 ran the exact integer benchmark before upload. The test enumerates all complete received words from each map, parity, allowed joint mask and subset of flips. It compares a memoized subset/answer recursion to an independently written exhaustive tree recursion on explicit compatible rows, checks fixed-batch solutions by opposite-label pair separation, and replays every feasible full word against each finite optimal policy, checking legal acquisition, correct leaves and worst cost. The second recursion omits noninformative queries, valid here because authorization is downward-closed and costs positive. General history-dependent policies need a different oracle.

Six fixed fixtures reproduce the cost/feasibility claims above. A seeded 256-configuration benchmark (LCG seed 20261208, four maps, four parallel records, three candidate bits, integer costs 1..6) mixes structured clean and shared-fault instances with arbitrary joint masks and includes a prohibited payload pair in every third configuration. It is deliberately enriched for feasible and infeasible cases, not a random sample from any target population.

| Result | Count |
|---|---:|
| Configuration/base-transcript DP comparisons | 4,096 |
| Configurations with finite adaptive guarantee | 128 |
| Configurations with finite fixed guarantee | 85 |
| Strict adaptive cost improvement, both finite | 21 |
| Adaptive feasible, fixed infeasible | 43 |
| Both infeasible | 128 |
| Assertion failures | 0 |

All 16 initial record words per configuration are included (empty or pure sets terminate immediately); six separate fixture evaluations add 96 comparisons. No statistical error rate, average cost estimate or real-world effect size follows. The r-pair family is proved analytically, not benchmarked here. Native Node, Lean, independent preregistration and scalable implicit-world optimization remain outstanding.

## 5. Primary literature and scope

Primary publication pages or author abstracts checked December 8, 2026:
- Golovin and Krause (2011), [Adaptive Submodularity: Theory and Applications in Active Learning and Stochastic Optimization](https://ocs.aaai.org/Library/JAIR/Vol42/jair42-012.php). Their adaptive greedy guarantees require structural conditions on stochastic objectives; they are not automatically valid for our adversarial worst-case model.
- Vayanos, Georghiou and Yu (2026 issue, online June 2025), [Robust Optimization with Decision-Dependent Information Discovery](https://doi.org/10.1287/mnsc.2021.00160). General multistage costly information discovery is established.
- Butlin et al. (2026 issue, online November 2025), [Identifying indicators of consciousness in AI systems](https://doi.org/10.1016/j.tics.2025.10.011). Theory-derived computational indicators are potential evidence, not known phenomenal ground truth.

Decision-tree recursion is standard and the repository already contains adaptive aggregate audits. The bounded contribution is its exact integration with PR #53's joint-mask provenance model, the sharp fallible-gate and authorization separations, and the scalable family construction. No general mathematical novelty claim or comprehensive literature review.

## 6. Governance implications and next question

Proposed procedure: predeclare the operational question, approved predicate catalog and fault envelope; independently justify the gate's semantic validity; use an authorized stopping tree; verify that every path meets cumulative privacy and human-safety constraints; audit metadata exposure (not just payload acquisition); report scope, unknowns, and abstentions. Do not treat the absence of authorized corroboration as proof against a potentially morally relevant property. A smaller set of disclosures is preferable when it answers the same legitimate question, but smaller is not automatically private.

The target H is only an operational computational label. Neither these mathematical results nor the synthetic tests establish consciousness, authentic preferences, welfare, consent, identity continuity or moral standing. Proportionate, reversible procedural protections remain a separate normative question with competing interests; nothing here establishes existing legal rights.

Next question: how can we certify a sequential procedure when the full compatible-world set is exponentially large, and when authorized query choices themselves disclose sensitive provenance to an observer? Develop auditable lower/upper bounds on cost and an explicit transcript-level privacy model (including query identity and stopping), without relaxing hard authorization constraints.

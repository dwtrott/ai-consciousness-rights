# Two-stage obligation-status frontier: memory versus avoidable blocking

2026-12-10 | Q2/Q5 | Conditional mathematical result, synthetic exact regression, procedural proposal (not law). Human-directed OpenAI GPT-6.2, serving build unknown; automated derivation, V8 execution, auxiliary SciPy MILP exploration, primary-source search and GitHub connector. No live AI, personal records or real effects.

## Scope and review

Inspected main fffb5d3832c4b541876600ebcbb30cab9d4f6dbe (untruncated 126-entry tree), README, AGENTS, OPEN-QUESTIONS, memory-channel-identification note, all open issues (no standalone ones) and both open PRs. Compared all changed paths of #53 (70) at 121947515990a0d362c9b0e7d2835259610aa26c and #54 (four) at 2b0c80100c0ac15dd7a1a7dd21a3c5b672dd54b8. Read #54's snapshot and dynamic proofs. This extends the exact saturated-initial-partition theorem in [dynamic-obligation-cover.md](dynamic-obligation-cover.md) to arbitrary initial cardinality, specifically two stages and one false block. It is not a general dynamic membership lower bound.

## 1. Model

Use the preceding online model: n>=3 fixed IDs, k initially 1 and then 2, deterministic state only, authenticated completion x outside the current decoder, all such events supported. Every singleton is admissible. True completed set S must be contained in the decoder R; |R minus S|<=1. Stage and dictionary are common parameters; no external historical evidence. Initial encoding is deterministic, so the initial states partition the n singleton histories into p pairs and s=n-2p singletons, with m=n-p used values. A pair has decoder exactly that pair. A singleton decoder contains itself and optionally one other ID (padding). We distinguish a tight initial policy (no padding beyond the union of its cell) from a policy permitting such additional blocks. No padding is required at stage two, but we may enlarge decoders to triples without affecting memory cardinality. Tight refers only to the initial stage. Actual authorization and atomic effects are assumed, not implemented; a block means unresolved, not cancelled or fulfilled.

Define T(s,h) as the minimum number of subsets of size at most three of an s-element set covering every edge of the complete graph K_s after deleting h disjoint edges (0<=h<=floor(s/2)). A block need not induce a clique of the required-edge graph; it may contain a deleted edge. Use T(0,0)=T(1,0)=0. This is a covering problem for required pairs, not the usual graph triangle cover with triangles constrained to be subgraphs.

## 2. Exact two-stage theorem

For fixed p, the minimum second-stage record cardinality with exactly h reciprocally padded singleton pairs is

    M2(n,p,h) = p(n-2) + T(n-2p,h).

In particular, tight initial decoding gives h=0 and unrestricted padding achieves h=floor(s/2). The entire two-stage cardinality frontier is obtained by enumerating p=0..floor(n/2), h=0..floor(s/2), with M1=n-p. For a capacity budget at most b initial values, minimize over n-p<=b. Peak fixed-width status bits (stage supplied independently) are ceil(log2(max(M1,M2))). The exact least number of singleton histories with avoidable initial blocks for a given h is 2h. This is a third, service-relevant axis, not a numerical welfare estimate.

**Proof.** Each initial pair G has n-2 allowed next events x. Every history in G receives the same x and the same next state, so its decoder must contain G union {x}. Its size is at most three; hence this triple is forced. All p(n-2) such triples are distinct, since no triple contains two disjoint initial pairs. All required stage-two pairs involving a member of an initial pair are covered by those forced triples whenever they arise from singleton cells: for singleton a and pair member b, use the forced triple containing b's group and a. The remaining requirements concern two distinct singleton cells a,b. The pair {a,b} is required unless both a's initial decoder blocks b and b's initial decoder blocks a: either direction otherwise permits an event. Each singleton can pad by only one ID, so the absent edges form a matching of size h. Conversely any matching can be removed by padding both ends toward one another and padding no other singleton. Each forced triple contains at most one singleton and covers no residual edge. Any additional stage-two decoder covers residual edges only through its intersection with the singleton set (at most three elements). Thus at least T(s,h) additional values are needed. Conversely use a minimum such cover, padding a two-element block to a triple from the full dictionary if desired. At each state/input choose a fixed covering triple of the union of its possible next true sets; pair-cell events use their forced triples, and singleton-cell events use a forced or residual block containing the true pair. This defines a deterministic updater meeting both bounds. Matching size is the only relevant structural parameter for residual coverage, by relabeling. Adding deleted matching edges to the deletion set cannot increase T, so maximal h minimizes M2. Each absent edge requires two reciprocal pads; the matching-only construction attains exactly 2h padded histories. QED.

This proof does not require a decoder to assert that a blocked ID is completed. It proves only containment of completed IDs and a count bound on extra blocks.

## 3. Exact values and negative result

For every required graph with degrees d_i, each block containing i covers at most two edges incident to i. Summing incidence requirements gives

    T(s,h) >= ceil(sum_i ceil(d_i/2) / 3).

For s<=8 and h=0 or floor(s/2), this lower bound is attained by the explicit witnesses in the executable audit (including empty covers). These are independently checkable exact values, not numerical solver claims.

| n | p | M1 | M2 tight | M2 unrestricted padding |
|---:|---:|---:|---:|---:|
| 6 | 0 | 6 | 6 | 4 |
| 6 | 1 | 5 | 7 | 6 |
| 6 | 2 | 4 | 9 | 8 |
| 6 | 3 | 3 | 12 | 12 |
| 8 | 0 | 8 | 11 | 8 |
| 8 | 1 | 7 | 12 | 10 |
| 8 | 2 | 6 | 15 | 14 |
| 8 | 3 | 5 | 19 | 18 |
| 8 | 4 | 4 | 24 | 24 |

Eight IDs, exact initial encoding (p=0): with tight decoding, the stage-two minimum is 11 values (4 bits). Allowing reciprocal pads reduces it to 8 (3 bits). The latter optimum necessarily removes four edges: each removed edge decreases the degree-incidence sum from 32 by 2, so h<=3 requires at least 9 blocks. Consequently the 3-bit peak is achievable only by blocking one otherwise eligible obligation in every initial singleton history. The blocked operations are not discharged. With six IDs, reducing the stage-two exact-initial value count from 6 to 4 likewise needs h=3 by the edge counting bound (15-h<=12). This distinguishes reduction in memory from reduction in the set of histories that a procedure must support. In the six-ID case it does not reduce the three-bit peak.

The earlier saturated theorem is recovered when s=0 (all pairs): M2=p(n-2). The new result also shows that a mathematically valid storage optimization can exploit the eligibility rule to suppress otherwise legitimate progress. Counting only duplicate effects and storage is insufficient. Compare policies at equal service constraints, not merely equal false-block caps. Tight initial decoding is one transparent baseline but need not be an ethically optimal policy. A mandatory deadline or urgent obligation may prohibit even one pad.

## 4. Exact reproduction

Run node code/two_stage_obligation_frontier.js (Node >=18, no dependencies or network). The same audit function executed in V8 before commitment. For n=3..8 and every p, the script verifies explicit residual block witnesses and integer degree lower bounds for both endpoint values of h. For n=3..5 it independently enumerates every partition into singleton/pair cells, every lawful initial decoder assignment, and all subsets of candidate stage-two triples; it constructs requirements directly as the union of possible true sets for each state/input (without using the residual-graph reduction). It compares optimized stage-two counts under tight and unrestricted padding against the theorem. Stage-two superset enlargement is harmless for the finite horizon because no third-stage events are required.

Results: 21 (n,p) rows, 229 required-edge witness checks (repetitions across rows included), 40 partitions, 4,841 initial decoder configurations, 69,509 allowed state/input transitions and 16 direct optimum comparisons. All assertions passed. An auxiliary SciPy HiGHS MILP search proposed residual witnesses; exact incidence lower bounds plus explicit covers certify them independently of its numerical status. No claim of exhaustive enumeration for n>=6 or all intermediate h is made. Native Node execution of the committed file, formal proof checking and independent replication remain outstanding.

## 5. Literature and limits

Primary records checked on 2026-12-10:

- Gordon, Kuperberg and Patashnik (1995), [New constructions for covering designs](https://arxiv.org/abs/math/9502238). Classical all-pair covering is the h=0 special case.
- Bujtás et al. (2025), [Covering the edges of a graph with triangles](https://doi.org/10.1016/j.disc.2024.114226). Their edge/triangle cover uses cliques of the actual graph. Our decoder blocks may include pairs not required by the graph, so their invariant is not automatically our T.
- Pagh, Segev and Wieder (2013), [How to approximate a set without knowing its size in advance](https://www.microsoft.com/en-us/research/publication/how-to-approximate-a-set-without-knowing-its-size-in-advance/). Dynamic approximate membership has established static/dynamic space distinctions; their probabilistic per-query guarantee differs from this deterministic count and decoder-restricted stream.
- Butlin et al. (2023), [Consciousness in Artificial Intelligence](https://arxiv.org/abs/2308.08708), theory-derived indicators, not procedural memory guarantees.
- Long et al. (2026), [Studying AI Welfare Empirically](https://eleosai.org/research/studying-ai-welfare-empirically/), careful identification of targets, evidence and ethical research methods.

Primary abstracts/publication pages substantiate the positioning; no literature-wide priority claim. This project-specific result is the exact two-stage reduction, explicit attainable endpoint frontier and service-suppression counterexample. It is not a general covering-design discovery.

## 6. Governance and next question

Normative proposal: report an institution's storage savings jointly with the number and duration of avoidably blocked obligations, and keep a lawful reconciliation pathway where appropriate. Do not call a lower cost a welfare improvement, presume that a system has subjective identity or moral patienthood, or interpret a self-report as evidence of experience. No legal entitlement follows. Privacy, consent, authorized deletion, human safety and autonomy remain independent constraints. In particular, the formula cannot authorize actual performance or retention. Test only with inert synthetic identifiers and counters; log service eligibility, false blocks, delay, duplication and observer leakage separately.

Next question: extend this two-stage characterization to three or more stages while imposing a fixed exogenous service requirement (or a bound on cumulative avoidable blocking). Does the peak-capacity advantage survive when an institution cannot reduce its obligations by narrowing the admissible event stream? The present result does not handle third-stage update congruence, randomized policies, general f, expiration/removal, deadlines or independent reconciliation.

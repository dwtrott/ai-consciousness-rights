# Embodiment XL — Exact low-degree profile reduction for the full blind-domain audit frontier

2026-12-12 | Q4/Q6 with methodological implications for Q2/Q3/Q5. Conditional mathematics and synthetic regression. Human-directed OpenAI GPT-6.2 (exact serving configuration unknown); automated derivation, V8 regression, primary-source search and GitHub connector.

## Scope and literature

Inspected main fffb5d3832c4b541876600ebcbb30cab9d4f6dbe (126 recursive entries, untruncated), README, AGENTS, OPEN-QUESTIONS, open issues (only PRs #53–55), the complete changed-path inventories of all three open PRs, and #55 head 37bd2a1b53dbf05c3893d9297ac0555e56f3e8d2. Read XXXVII–XXXIX and #53 overlapping-calibration-colors. The present result extends the zero-risk packing result to a computationally exact positive-risk frontier for arbitrary fault cap, without claiming a closed form for the general intermediate regime.

Primary publication pages checked December 12:
- Federgruen and Groenevelt (1986), [The greedy procedure for resource allocation problems](https://doi.org/10.1287/opre.34.6.909), publisher abstract: classical discrete concave allocation and greedy methods. The separable marginal allocation below is established mathematics.
- Maisano, Ferrara and Franceschini (2025), [Characteristic curves for multiple-inspector sampling plans with inspection errors](https://doi.org/10.1002/qre.70058), publisher abstract and introduction: stochastic inspector-specific misclassification and aggregation. Their model differs from our adversarial fixed blind domains.
- Butlin et al. (2023), [Consciousness in artificial intelligence](https://arxiv.org/abs/2308.08708), author abstract: theory-derived computational indicators, not independently validated phenomenal labels.
- Butlin and Lappas (2025), [Principles for responsible AI consciousness research](https://arxiv.org/abs/2501.07290), author abstract: responsible investigation and communication.

Specific project contribution: elimination of all degree-f and protected-row allocation variables by exact conditional water filling, a reproducible all-budget solver, and an analytical strict incidence obstruction beyond the preceding three-record example. No general priority claim; targeted review, not systematic.

## 1. Contract and minimax reduction

Retain XXXVI–XXXIX: C>=1 frozen binary operational records, D>=2 equally costly authorized verification fault domains, 1<=f<D fixed globally blind domains at most, K in [1,C] hidden erroneous records under the alternative, hard budget b of distinct record/domain reads. All pairs accessible with authorization; blind domains always CLEAR; nonblind domains perfectly flag errors; no false positives, residual misses or nonresponse. The adversary fixes error and fault sets before private randomization. Clean power one. These are mathematical assumptions requiring separate operational validation.

Write S_i for row i's assigned domain set. For each f-element fault set F, m_F counts rows S_i contained in F, including empty rows. By the earlier clean-path and symmetry reduction,

    R*(b) = min sum_F choose(m_F,K) / [choose(D,f) choose(C,K)].

The minimum is over designs using at most b reads. Each deterministic adaptive policy's clean path must certify, and averaging over uniformly selected K error records and f blind domains gives the displayed lower bound; independently uniform row/domain permutations of an optimal design attain it. Exactly K errors and f blind domains suffice by monotonicity. This requires no stochastic independence of the fault mechanisms.

## 2. Theorem: exact profile elimination

For b >= (f+1)C the risk is zero. Otherwise any optimal design can be assumed to use exactly b reads and no row with more than f+1 reads: trim higher degrees (protected rows stay protected) and restore budget by adding unused domain reads to rows below f+1. This is feasible because D>=f+1 and total capacity is (f+1)C. No m_F increases.

Let L_f = sum_{j=0}^{f-1} choose(D,j). Introduce only the multiplicities x_S of the L_f possible row types of size strictly less than f. For a profile x define

    L = sum_S x_S,
    c = sum_S |S| x_S,
    R = C-L,
    h_F = sum_{S subset F, |S|<f} x_S.

For this profile to extend to an exact-budget design, it is necessary and sufficient that L<=C and

    c + f R <= b <= c + (f+1)R.

Indeed the remaining R rows must have degree f or f+1. Exactly t = c+(f+1)R-b rows must have degree f, and R-t are protected. Each degree-f row contributes one unit to precisely its own fault set; each protected row contributes zero. Thus the conditional optimum is

    min_{y_F>=0 integer, sum y_F=t} sum_F choose(h_F+y_F,K).

It is attained by assigning each next unit to a currently smallest count. Proof: the marginal cost of raising m to m+1 is choose(m,K-1), nondecreasing in m. The marginal-cost sequences for each F are individually nondecreasing. Merging these sequences in sorted order minimizes the sum of t selected marginal costs; choosing the smallest current count is such a merge, even with ties. Hence a single conditional completion is optimal for every K. The outer minimizing low-degree profile may depend on K; no simultaneous global optimizer is claimed.

Equivalently find the largest integer level ell with W(ell)=sum_F max(0,ell-h_F)<=t, and e=t-W(ell). The exact conditional numerator is

    sum_F choose(max(h_F,ell),K) + e choose(ell,K-1).

Here e remaining increments go to distinct bins of count ell. Minimize this expression over feasible x to obtain the exact global numerator. This is both a lower certificate and a constructive upper bound: realize x as rows, assign t f-sets according to the water-fill increments, and fill remaining rows with any f+1-set. Use the independent uniform permutations in the minimax protocol.

The theorem eliminates choose(D,f) multiplicity variables plus all protected-row choices, without discarding any realizable optimum. In particular for f=3 it searches only empty, singleton and pair multiplicities; triples and protected rows are solved exactly. The previous zero-risk characterization and sparse/high-budget results remain useful shortcuts.

## 3. Complexity and reproduction

There are P=choose(C+L_f,L_f) nonnegative integer profiles of total at most C (include a slack variable). A direct algorithm enumerates these, forms h, and for each feasible profile uses level search in [0,C+1] and exact binomial evaluations. For fixed D and f this is polynomial in the number C of explicitly listed records, not in log C, and the exponent grows with D. No fixed-parameter tractability or efficient large-D solution is claimed. The all-budget implementation instead visits t=0,...,R once per profile, updating the numerator with one exact marginal increment. A simple conservative arithmetic bound is O(P H (L_f+C K)) with H=choose(D,f), using direct scans and binomial evaluation (plus output and mask enumeration); it is not a bit-complexity claim. Memory can be bounded by the profile recursion, H counters and O(C) frontier entries.

Run node code/embodiment_fault_profile_frontier.js (Node >=18, no dependencies). Small-instance mask implementation, not a production large-D solver. Exact numerators use BigInt, counts and bit masks use safe small integers. Executed in V8 before committing at 77a20000f328ca7a4f85aafb17fc187428c6c3aa, then fetched the committed blob 92bfa5a30ed2c1cce67f34d4b8109fd4429acbcc and re-executed it:
- 75 (C,D,f,K) configurations, including all K and f<D for nine (C,D) pairs;
- 1,303,296 labeled matrix visits in the independent exhaustive evaluator (repeated across parameter configurations);
- 29,114 low-degree profile visits, 34,343 exact completions;
- 743 all-budget numerator comparisons, zero assertion failures;
- independent larger synthetic frontier C=6,D=5,f=3,K=2, 74,613 profiles and 100,947 completions; both preceding zero-risk/positive-risk fixtures checked.

The independent evaluator enumerates labeled row masks including degrees greater than f+1 and directly counts each fault set's vulnerable records. The general theorem is analytical; finite tests do not establish physical reliability. Native standalone Node execution, formal verification and independent replication remain outstanding.

## 4. Analytical negative control and a complete small frontier

C=6,D=5,f=3,K=2,b=12. The degree-aware counting relaxation balances all row degrees at two (the shadow function for degrees 0..4 is 10,6,3,1,0 with strictly increasing differences). It predicts a minimum total of 18 fault-set incidences, which if freely balanced across ten fault triples gives numerator 8. This is unattainable.

Proof: trim and pad as in section 2. Any unequal degree distribution with mean two has a strictly larger integer shadow total, at least 19. Convex balancing then gives numerator at least nine. If all degrees are two, interpret the six row sets as edges of a multigraph on five vertices. Two different edge records sharing one endpoint contribute one to the numerator; parallel edges contribute three (they are contained in three fault triples); disjoint edges contribute zero. Thus the numerator is at least sum_v choose(d_v,2), because parallel pairs are counted twice in this degree sum. Degrees sum to twelve, so discrete convexity gives at least nine (balanced degrees 3,3,2,2,2). A simple five-cycle plus one chord attains nine, since all overlapping edge pairs share exactly one endpoint. Hence the exact risk is 9/150=6%, not the relaxed 8/150. This is a second analytical incidence obstruction and does not rely on the solver.

The exact solver gives the following complete intermediate frontier for this synthetic frame (denominator 150):

| Reads b | Exact numerator | Minimax miss probability |
|---:|---:|---:|
| 6 | 48 | 32% |
| 7 | 39 | 26% |
| 8 | 31 | 20.6667% |
| 9 | 24 | 16% |
| 10 | 18 | 12% |
| 11 | 13 | 8.6667% |
| 12 | 9 | 6% |
| 13 | 6 | 4% |
| 14 | 4 | 2.6667% |
| 15 | 2 | 1.3333% |
| 16–24 | 0 | 0% |

So 13 reads are necessary and sufficient for <=5% risk in this model, versus 16 for zero risk and 24 for zero risk against even one error. This is a planning example, not measured performance. In particular a clean K=2 certificate cannot exclude a single erroneous record.

## 5. Protocol and boundaries

Use authorized synthetic fixtures (e.g. fixed harmless transition-log consistency predicates) to validate the implementation and independently investigate whether proposed fault domains have substantively distinct failure mechanisms. Preregister K, risk tolerance, budget, clean-power requirement, target predicate, fault cap and private randomization. Report the exact conditional guarantee, unverified assumptions, and abstain if the contract is not supported. Retain only necessary authorized incidence/provenance information; aggregate multiplicities are not automatically private. No mathematical budget reduction authorizes access or overrides human safety, consent, privacy or autonomy.

Normative proposal: do not conflate population assurance with an individual right to review or remedy. The tolerance K is a policy choice requiring independent ethical justification, not a measure of moral standing. Operational continuity is not numerical identity; a computational indicator is not subjective experience. Neither positive nor negative findings establish consciousness, welfare, moral status or legal rights. No live AI testing, private data, empirical welfare claims or legal proposal.

Next: exploit the graph structure of f=3 low-degree profiles to avoid exhaustive profile enumeration. In particular, characterize when balanced degree-two graphs minimize the global objective at b=2C and K=2 (the five-vertex example proves one instance, not a general theorem). Then examine heterogeneous authorization/cost and imperfect surviving domains. The existing equal-cost model now has an exact all-budget algorithm, but a scalable general solution and real-world calibration remain open.

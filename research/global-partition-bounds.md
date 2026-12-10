# Global multistage memory minimization with certified anytime bounds

2026-12-09 | Q2/Q4/Q5 | Conditional mathematics, exact synthetic regression, normative proposal (not law). Human-directed OpenAI GPT-6.2, serving configuration unknown; automated derivation, V8 execution, primary-source search and GitHub connector. No live systems, private records, adverse interventions, phenomenal labels or legal claims.

## 1. Scope and audit context

Inspected main fffb5d3832c4b541876600ebcbb30cab9d4f6dbe (126 untruncated tree entries), README, AGENTS, OPEN-QUESTIONS, no standalone open issue, and sole draft PR #53 at fca97b3fb397f8296e0bb643478d847ae19f9ae1 (52 additive paths, reported mergeable at inspection). Read the exact and approximate compression, joint online lumpability and multistage audit notes. This is an algorithmic closure of the specific open question in [multistage partition audit](multistage-partition-audit.md), not independent validation of all prior research. No general mathematical priority claim.

Consider a finite explicit layered model with a single operational world and action, a required label at each history, and an ordered lawful input domain (symbols indexed 0 through d-1), with deterministic input successors and integer probabilities q/D. The supplied labels must encode every protected distinction, score, authorization, commitment and public transcript required by the specification; they are not inferred by the algorithm. Require equal labels and domains within each block, identical next-block maps on every lawful input (including declared zero-probability inputs), and pairwise next-block TV at most e/D. Minimize the sum of positive integer stage weights times stage-specific block counts. This is a storage proxy, not bit-level or measured memory. The implementation uses one common denominator D <= 10^9 and integer e between zero and D. Histories with different action menus must already be separated in the specification; this implementation does not optimize menus or consent.

Terminal labels may be fixed to their coarsest partition without losing an optimum: merging terminal blocks of identical label preserves that label, preserves every existing deterministic successor equality, and contracts TV of predecessor rows. It cannot increase the positive weighted block count. Terminal labels must contain the complete protected terminal output, not merely a prediction. The trivial singleton nonterminal partition plus that terminal partition is feasible under these assumptions.

## 2. Partial-equivalence search and pruning theorem

A search node records an unordered pair relation for each layer: must-link (+1), cannot-link (-1), or undecided (0). Initialize diagonals must-link, different required labels/domains cannot-link, and the terminal relation fixed by label. Every completion is a family of equivalence relations extending these choices.

The following closure rules preserve all feasible completions:

1. If i and j must link, their relations to every k must agree. Propagate any decided relation. Contradictory decided values mean the node has no feasible completion.
2. A must-link forces all matching-input successor pairs to must-link. Conversely, a cannot-link successor for any common input forces the predecessor pair to cannot-link.
3. At each successor layer, construct the graph of pairs not yet forbidden, and let C be its connected-component partition. Every feasible final partition refines C, since members of any single final block must all have non-forbidden pairs. For two prospective predecessor histories i,j, compute the signed integer difference of their next-state masses aggregated on C. If its L1 norm exceeds 2e, mark i,j cannot-link.

Proof of rule 3: let P be any admissible completion of the next-layer partition. Then C is a coarsening of P. For any two row laws q_i,q_j, triangle inequality within each union of P blocks gives

    TV(C#q_i, C#q_j) <= TV(P#q_i, P#q_j).

Thus an already excessive projected TV forbids merging i,j in every completion, independently of how the undecided successors are resolved. In contrast, a small projected TV is not a proof of admissibility: the eventual partition can refine C and increase the distance. Recompute at closure iterations as more conflicts appear. All rules only assign undecided entries, so a finite number of assignments or a contradiction terminates closure. The implementation allows extra declared zero-probability inputs under the strict updater rule. No probabilistic intervention is conducted.

At each node, any clique K_t in the cannot-link graph at layer t requires |K_t| different final blocks. Hence

    L(node) = sum_t weight_t * |K_t|

is a lower bound for every feasible completion of the node. A greedy clique suffices; it need not be maximum. A known feasible partition supplies an upper bound U. Prune nodes with L >= U, or a closure contradiction. Otherwise choose any undecided pair and split the search into must-link and cannot-link children; every equivalence relation belongs to exactly one branch. Once all pairs are decided and closure succeeds, the partition is feasible: equivalence transitivity and input congruence have been enforced, and the non-forbidden graph now consists of the exact equivalence classes, so the projected TV test is exact. The implementation also checks each such leaf against an explicit direct feasibility predicate.

This proves finite exact optimization (not polynomial-time in the worst case). Partial states can be processed in any order. The implemented depth-first search retains pending nodes and inherited lower bounds. For a node budget that stops search early, define

    lower = min(U, min_{pending nodes N} inherited_L(N)),

using U if no pending node remains. Then lower <= optimum <= U: the unexplored feasible partitions lie in pending subtrees and every pruned subtree either has no feasible completion or cannot beat an incumbent at the time of pruning. Incumbents only decrease. If the two bounds coincide, the attained optimum is exact even if pending nodes remain. A returned feasible witness can be checked independently of search; a global lower bound requires replay of the search/pruning or a separate proof trace. The present code does not serialize such a proof trace and therefore does not claim a standalone proof-carrying optimality certificate. Initial and inherited bounds may be weak. The worst-case search tree remains exponential in the number of pairs. This does not resolve the prior NP-completeness result, P versus NP, or succinct-history scalability.

## 3. Reproducible test results

Run `node code/global_partition_bounds.js` (no dependencies). The file exports solve(model,budget), feasible and brute, and its test driver main. It uses exact integer probability units and weighted state counts within safe integer limits, and no floating-point TV comparisons. The code uses dense pair matrices and a stack of copied matrices, so it is intended for small explicit models; large instances can exhaust memory or runtime (including JavaScript argument-size limits when reporting a very large pending frontier).

The same source function was executed in V8 and serialized to code/global_partition_bounds.js at commit 2548158a8ea7c936e45b70f648b9fcabd478df85, blob dbf051c378b57e6a0360b76f555af45fb707fa25. Retrieved that exact committed source and re-executed its main function in V8, reproducing the following results. Native Node wrapper execution remains outstanding.

| Prior counterexample m | Certified optimum | Expanded search nodes | Bound-pruned nodes |
|---:|---:|---:|---:|
| 1 | 8 | 3 | 1 |
| 2 | 9 | 5 | 3 |
| 3 | 10 | 7 | 5 |
| 4 | 11 | 9 | 7 |

These reproduce the prior analytic min(2m+6,m+7). With m=3 and weights (1,5,1), the certified optimum is 20, rather than preferring the intermediate three-block partition, which costs 22. The cost objective matters: the unweighted optimum is not universally preferable.

Additional deterministic seeded synthetic models: 120 three-layer forests (3 roots, 6 intermediate histories, 2 terminal labels; positive binary rows; two random labels at each nonterminal layer; varying integer tolerance and positive stage weights). The exhaustive baseline enumerates all 5 x 203 = 1,015 nonterminal partition families per model, totaling 121,800 candidates, and applies the direct feasibility predicate. All 120 full branch-and-bound results match the exhaustive minimum. The solver expands 374 nodes in total, and logs 263 bound-pruning events (overlapping accounting categories, not an elapsed-time benchmark). The 480 early-stop checks at budgets 0, 1, 3 and 10 all enclose the exhaustive optimum; 271 have a nonzero gap. There are 605 assertions and zero failures.

The brute-force enumerator and branch search are different algorithms but share the same feasibility predicate and cost function, so this is not fully independent replication. The test suite uses binary input domains and only one action/world. It does not test arbitrary-sized models, general rational encodings, multiple worlds, empirical calibration, or formal proof-assistant verification. These selected synthetic counts do not establish typical runtime or memory savings on actual AI systems. In particular the early-stop negative result shows that a feasible partition and sound but loose clique bound can leave genuine uncertainty about optimality.

## 4. Literature and governance

Primary publication/author records checked 2026-12-09:
- Kiefer and Tang (2021), [Approximate Bisimulation Minimisation](https://drops.dagstuhl.de/entities/document/10.4230/LIPIcs.FSTTCS.2021.48): approximate quotients of perturbed labelled Markov chains; a different feasibility definition.
- Subramanian et al. (2022), [Approximate Information State](https://www.jmlr.org/papers/v23/20-1165.html): recursive and predictive sufficiency and approximate planning.
- Butlin et al. (2026 issue; online 2025), [Identifying indicators of consciousness in AI systems](https://doi.org/10.1016/j.tics.2025.10.011): scientific indicators as uncertain theory-dependent evidence, not verified phenomenal labels.
- Long et al. (2026), [Studying AI Welfare Empirically](https://eleosai.org/research/studying-ai-welfare-empirically/): specify target entity, welfare question and evidence type.
- Brélaz (1979), [New methods to color the vertices of a graph](https://doi.org/10.1145/359094.359101): classic exact coloring and clique heuristics; bibliographic and indexed abstract records verified, publisher DOI access failed. No claim of inventing branch-and-bound or clique lower bounds.

The bounded project contribution is the combined multistage must/cannot-link closure, TV coarsening test and weighted anytime bound, with code and regression in this specific strict-updater model. These tools use established graph and probability ideas. Literature review was targeted, not exhaustive.

Normative proposal: an institution claiming that a more protective record architecture is too costly should specify the relevant protected distinctions, objective, feasible alternative, and optimization gap. A failure to find a smaller representation does not establish that none exists. The optimization cannot decide which distinctions matter for subjective continuity, authentic preferences or welfare. If those are unresolved, record uncertainty separately, and consider safe, authorized and reversible options. Do not acquire or retain private information merely to improve a toy bound; comply with consent, safety and lawful retention/deletion independently. This is a procedural governance suggestion, not legal advice or a legal entitlement. No empirical result on consciousness, actual agency, welfare or identity is reported. Self-reports are not consciousness ground truth.

## 5. Next question and review gate

Can we emit compact, independently checkable global lower-bound proof traces (branch decisions, closure conflict witnesses and clique witnesses), with bounded-frontier or decomposition methods reducing the number of unresolved pairs? Extend to multiple world/action laws only after auditing the interface to the earlier global score and confidentiality certificates. A local TV bound is not itself a global privacy or scientific-validity certificate. Before extending PR #53, prioritize consolidating the existing mathematical claims and native regression execution. This contribution leaves the earlier notes and code unchanged.

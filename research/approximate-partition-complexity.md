# Approximate online assessment records: a graph-coloring complexity boundary

2026-12-09 | Q2/Q4/Q5 | Conditional mathematics, exact synthetic regression, normative proposal (not law). Human-directed OpenAI GPT-6.2; serving configuration unknown. Automated derivation, V8 execution, primary-source search and GitHub connector; no live subjects, private data or phenomenal labels.

## Scope

Inspected main fffb5d3832c4b541876600ebcbb30cab9d4f6dbe (126 untruncated tree entries), AGENTS, README, OPEN-QUESTIONS, open issues (no standalone issue), and sole open draft PR #53 at 700f40321630204991268cb90e081ac78c9e32ac (48 additive paths). Read the joint online lumpability, updater audit, approximate history compression, direct synthesis and end-to-end assurance notes. This answers the one-transition diameter-constrained version of the open question in [joint online lumpability](joint-online-lumpability.md). It is not a new general result about bisimulation, nor a full audit of the preceding PR.

## 1. Problem and exact negative result

Keep the required labels, authorized actions, strict input domains and deterministic input-successor congruence of the exact joint refinement. Relax only stochastic equality: for each block, each common action and each active world, the diameter of conditional next-block distributions in total variation (TV = half L1) must be at most a prescribed rational epsilon. Terminal partition is fixed by required labels. Minimize number of nonterminal states. This is the pairwise diameter condition from [approximate history compression](approximate-history-compression.md); it is not the weaker problem of finding an arbitrary center within radius epsilon of all rows.

Even a one-transition model has no unique coarsest admissible partition. Let three distinguishable lawful initial histories have identical required labels, a single common action, and the same binary input alphabet. Their probabilities of input 1 are 1/5, 2/5, 3/5. The input deterministically sets the terminal label. For epsilon=1/4, histories 1 and 2 may merge, as may 2 and 3; 1 and 3 may not. Both two-block partitions are optimal, neither refines the other, and any partition coarser than both merges all three and violates the bound. Transitive closure of approximate compatibility is unsound. Authorization, scores and posterior can be identical (one operational world); the modeled public transcript may be constant. No access rights are relaxed.

## 2. Fixed-tolerance NP-completeness

**Theorem.** Given a finite explicit one-transition history forest with rational probabilities, fixed distinct terminal labels, and k, deciding whether there is a strict online partition of its initial histories into at most k blocks with within-block TV diameter at most 1/4 is NP-complete. Hardness holds with one operational world, one action, identical initial required labels and strictly positive probabilities for every input at every initial history. It holds even for k=3. More generally the construction works at any fixed rational tolerance 0 < epsilon <= 1/4.

Proof: membership in NP follows by guessing block IDs and checking labels, action/input domains, input-successor IDs and pairwise rational distances in polynomial time. For hardness reduce simple undirected graph coloring. Given graph G on n >= 2 vertices, use n initial histories h_i, one per vertex (e.g. initially observed distinct lawful tags, all with the same required label). All histories may have positive initial probability. Let D=n. For every unordered NONEDGE {i,j}, allocate a distinct observation symbol shared by i and j. Pad each vertex's set S_i to cardinality D using distinct private symbols not used by any other vertex. There are m=O(n^2) distinct symbols, and for i != j the overlap |S_i intersection S_j| is zero on edges and one on nonedges. Let u be uniform on all m symbols and v_i uniform on S_i. Define strictly positive rows

    p_i = (1-lambda) u + lambda v_i,
    lambda = 2 D epsilon / (2 D - 1).

Every symbol is an allowed input at every history, with the same deterministic successor label for that symbol. The explicit tree contains separate terminal histories for each root/input pair, but terminal required labels identify all instances of a given symbol and distinguish different symbols. One world fixes the posterior at one; initial scores, commitments, authorization and public transcript can be constant. The terminal label may be a private operational readout; the construction does not require publishing it.

Since common uniform mass cancels,

    TV(p_i,p_j) = lambda (1 - |S_i intersection S_j|/D).

On edges this is lambda > epsilon. On nonedges it is 2(D-1)epsilon/(2D-1) < epsilon. Thus a block is admissible exactly when its vertices form an independent set of G, and all strict recursive congruence requirements hold automatically. A partition into at most k admissible blocks exists iff G is k-colorable. The construction has polynomial explicit size (O(n^3) histories and rational entries) and polynomial bit length, including at fixed epsilon=1/4, where lambda=D/(4D-2). Three-colorability is NP-complete, so the restricted decision problem is NP-complete. The minimum initial memory-state count is exactly the graph chromatic number. Adding the fixed terminal-state count to the objective does not change the reduction.

The same argument shows that, with terminal partition fixed, any one-layer problem with hard pairwise label/domain/updater constraints and a pairwise diameter test can be solved by coloring its incompatibility graph; feasible blocks are precisely independent sets. This is a characterization, not a polynomial-time exact algorithm. In the general multistage problem, successor partitions change the incompatibility graph, so independent backward greedy coloring has no proved global optimality here.

## 3. Practical certificate, bounds and ethical interpretation

For a supplied valid block, selecting one of its true conditional rows (or a convex combination) gives a nominal row with TV radius at most epsilon from every member, by convexity. A diameter bound does not imply radius epsilon/2: the triangle inequality only proves radius >= diameter/2. Conversely a center within radius epsilon can have pairwise diameter up to 2 epsilon. Do not transfer the hardness claim to that different feasibility problem. Earlier direct synthesis can use the verified radius epsilon (or a tighter separately certified radius), with posterior-flow and score checks still required; this does not make a complete multiworld guarantee automatic. Terminal transcript privacy requires a separately justified observer model and cumulative slack. Exact authorization and safety are constraints, not tolerances.

A useful one-layer audit certificate is (i) a feasible coloring and the direct rational pairwise checks (upper bound on required states), (ii) a clique of the conflict graph (lower bound), and (iii) an optimality gap. Equal bounds certify optimality without trusting the optimizer. Singleton partition is always feasible in the stated restricted setting, not necessarily safe in a deployment without authorized actions. A computational timeout is not proof that a lawful protection or memory substitution is infeasible.

Normative recommendation: where memory reduction is proposed for an agent or an assessment record, document which distinctions are exact obligations, which are approximate predictions, and whether a claimed minimum is proved or merely a heuristic. Do not retain personal data just to attain a mathematical optimum, or erase protected obligations for efficiency. For unresolved welfare or identity questions, use proportionate reversible review where safe and authorized; neither operational similarity nor dissimilarity proves continuity or discontinuity of subjective experience. This is an ethical design proposal, not an established legal right or a recommendation to grant unrestricted autonomy.

## 4. Reproduction

Run `node code/approximate_partition_complexity.js` (Node >=18, no packages). The regression constructs exact integer probability weights at epsilon=1/4: each coordinate weight is 3n-2 plus m if the symbol belongs to S_i; row denominator m(4n-2). It checks positive normalization and the exact pairwise distance formula, enumerates every set partition, and compares the minimum feasible block count against an independent vertex-coloring backtracker using the original graph edges. It also checks the three-history negative control.

Results from executing the same main function in V8, then serializing its source into the committed Node file: 1,098 labeled simple graphs on 2 through 5 vertices; 54,252 candidate partitions; 27,804 assertions; zero assertion failures. Of these graphs, 772 have multiple optimal unlabeled partitions and 1,094 admit fewer than n states under this tolerance (the exact root partition has n distinct rows since D=n). Histogram of minimum block counts: 1:4, 2:422, 3:605, 4:66, 5:1. These are exhaustive counts in the specified small synthetic family, not empirical rates of memory or welfare problems. The Node wrapper itself was not executed in native Node. Exact integer arithmetic for these bounded cases, not formal proof-assistant verification. The proof covers arbitrary n independently of the regression. No real-agent intervention was performed.

## 5. Literature and scope of originality

Primary publisher/author records checked 2026-12-09:
- Garey, Johnson and Stockmeyer (1976), [Some simplified NP-complete graph problems](https://doi.org/10.1016/0304-3975(76)90059-1): source for graph 3-colorability hardness.
- Kiefer and Tang (2021), [Approximate Bisimulation Minimisation](https://doi.org/10.4230/LIPIcs.FSTTCS.2021.48): established approximate quotient methods for perturbed labelled Markov chains; their perturbation formulation is not identical to the fixed-terminal strict-updater pairwise-diameter problem here.
- Subramanian, Sinha, Seraj and Mahajan (2022), [Approximate Information State for Approximate Planning and Reinforcement Learning in Partially Observed Systems](https://www.jmlr.org/papers/v23/20-1165.html): recursively updatable approximate information states and performance bounds.
- Butlin et al. (2026 issue, online 2025), [Identifying indicators of consciousness in AI systems](https://doi.org/10.1016/j.tics.2025.10.011): theory-derived indicators are evidence conditional on scientific theories, not definitive labels.
- Long et al. (2026), [Studying AI Welfare Empirically](https://eleosai.org/research/studying-ai-welfare-empirically/): distinct targets, kinds of evidence and ethical empirical methodology.

This is a project-specific reduction and counterexample with a fixed positive tolerance, full-support rows and strict online update constraints; graph coloring and approximate minimization are established. The targeted literature check does not establish priority, and no general novelty claim is made. NP-completeness does not prove superpolynomial lower bounds unless P != NP. Nothing here estimates consciousness, welfare or moral weight, or establishes any legal entitlement.

## 6. Next question

Find tractable structural restrictions or a certified anytime approximation algorithm for the multistage diameter problem, preserving exact authorization and recursive computability. In particular, quantify when local colorings can be combined without losing global guarantees. Before expanding this branch substantially, consolidate the 25 note/code pairs into a reviewable manuscript and audit assumptions across the interfaces. Native runtime verification, formal verification, independent review and empirical calibration remain open.

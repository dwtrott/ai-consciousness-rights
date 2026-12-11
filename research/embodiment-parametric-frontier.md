# Embodiment XXIII — Polynomial-size exact parametric stopping frontiers

2026-12-11 | Q6/Q4; methodological Q5. Human-directed OpenAI GPT-6.2 (serving configuration unknown), automated derivation, exact BigInt V8 execution, primary-source record review and GitHub connector. Inspected main fffb5d3832c4b541876600ebcbb30cab9d4f6dbe, its nontruncated 126-entry tree, AGENTS, README, OPEN-QUESTIONS, open issues (no standalone issue returned) and all three open PR inventories (#53–55). Read XXII and its code at PR #55 head a9aaa99f1a79eb3724ace1a3b3584f6c6528da81. This is an additive continuation of XXII, not a new empirical consciousness study.

## 1. Result and scope

XXII gives an exact arbitrary-finite-horizon normalized gain versus expected-null-count frontier for a fair binary sign walk, and transfers it to a continuous three-sensor minimax problem under a restricted access cap. Its hull construction formed Cartesian products of child vertices. Here we prove a polynomial bound on the number of vertices and give a direct parametric algorithm, resolving the computational representation question without asserting equality of the observed combinatorial counts.

Write M>=1, J=floor((M-1)/2), m=2J+1, r=1-D^2 (D=27/64 in the project, r=3367/4096). At price lambda>=0 define

    F(n,s;lambda)=max(0, w(n,s)-lambda
                    +(F(n+1,s+1;lambda)+F(n+1,s-1;lambda))/2),
    w(n,s)=r^(n/2) if s=0, otherwise 0,
    F(M,s;lambda)=0.

A stop gives zero incremental gain/cost. Continue earns w and costs one unit. Under the fair null law, expected gain and count of any stopping policy are G,C; F(0,0;lambda)=max(G-lambda*C). Use the normalized gain of XXII, not its prediction accuracy in physical units. All claims below concern this finite DP; the continuous-cube interpretation retains every assumption and the inherited certificate of XXII and XVIII, not reverified here.

Theorem: for 0<r<=1 the number V of nondominated upper-hull vertices (including origin) satisfies

    V <= 2 + J(J+1)/2.

For rational r=P/Q, 0<P<=Q integers, the entire exact frontier can be constructed in O(M^4) rational arithmetic operations, with polynomial bit complexity in M and the bit lengths of P,Q. A full deterministic policy for any exposed vertex can be reconstructed by one O(M^2) Bellman pass at an interior supporting price. These are polynomial in the explicit horizon M, not in log M.

## 2. One price threshold per state

By finite backward induction, F is continuous, nonnegative, nonincreasing and convex piecewise affine in lambda; equivalently, the maximum of finitely many affine policy values G-lambda*C. The untruncated continuation value A=w-lambda+(F_++F_-)/2 is continuous and strictly decreasing: for lambda2>lambda1, A(lambda2)-A(lambda1)<=-(lambda2-lambda1). At lambda>=1 every future reward is at most the per-draw price and all F vanish. Hence each state has at most one strictly positive stopping threshold tau, and the canonical rule (continue iff A>0, stop on equality) is nested in price. Dead states have no positive threshold. The set of breakpoints of F at a state lies in the union of its own threshold and those of its descendants, since sums of affine functions introduce no new breakpoints. The same statement follows by holding the canonical policy fixed on any open interval avoiding all thresholds. This yields an O(M^2) bound on breakpoints, even before the refinement below.

## 3. Sharper combinatorial bound

No reward can occur after n=2J; the optional even last draw has no value. A state with |s|>2J-n cannot reach a rewarding tie before the last useful draw and has zero continuation value at every nonnegative price. Sign symmetry folds s to |s|. In the remaining reachable diamond, let i=(n+|s|)/2 and j=(n-|s|)/2. The states correspond exactly to integer pairs 0<=j<=i<=J. Their count is S=(J+1)(J+2)/2.

Balanced states (2j,0) have threshold tau=r^j: for lambda>=r^j all remaining rewards <=lambda, so future F vanish, while lambda<r^j makes their immediate continuation strictly profitable. Every noninitial balanced threshold is irrelevant as a *source* of root breakpoints. Indeed at lambda=r^j>0, at time 2j-1 all states have zero immediate reward and all children at 2j have F=0 because every later reward is at most lambda. Their continuation expression equals -lambda<0. By continuity and finiteness they strictly stop in an open neighborhood of this price. Thus no policy selected by the canonical Bellman rule can reach time 2j near this threshold. The root cannot acquire a new breakpoint from that balanced state, even if another earlier nonbalanced state has a coincident threshold (that other source is counted separately). Excluding J balanced states other than the initial one leaves S-J possible sources.

Every nondominated upper-hull vertex is exposed on a nonempty interval of nonnegative price, including the origin at large price and the least-cost maximum-gain point at small positive price. Collinear nonvertices and higher-cost equal-gain points are omitted. The number of such vertices is at most one plus the number of distinct positive root breakpoints, hence S-J+1 = 2+J(J+1)/2. This is an upper bound, not an all-horizon equality theorem.

## 4. Polynomial algorithm

Represent a state support function by ordered price intervals, each labelled with the affine line G-lambda*C. Terminal/dead states have only the zero line. For a live state:
1. Merge the sorted breakpoint lists of both children in a single linear scan.
2. On each interval the candidate continuation line has C=1+(C_++C_-)/2 and G=w+(G_++G_-)/2.
3. If it crosses zero within the interval, truncate at lambda=G/C and append the zero line; since the candidate is strictly decreasing no further interval can be useful. Otherwise append the line and continue, coalescing identical adjacent lines.
4. The root line labels in reverse price order are the nondominated upper hull. Adjacent labels give the optimal randomized mixtures at intermediate budgets, as in XXII.

Each list has O(S)=O(M^2) entries because every breakpoint comes from at most one threshold per descendant state. Merging two such lists is O(S); processing S states uses O(S^2)=O(M^4) arithmetic operations. The implementation stores all state lists (O(M^4) records); retaining just successive layers would use O(M^3) records plus output. No claim of optimal asymptotic runtime is made.

Exact scaling: let C0=2^m and G0=2^m Q^J. Each deterministic policy's conditional expected count times C0 and gain times G0 is an integer, since fair transitions introduce at most m factors of 1/2 and rewards have denominator dividing Q^J. Store these integer labels c,g and price in units G0/C0, so line intersections are (g1-g2)/(c1-c2) and zero crossing g/c. Every c,g has magnitude at most m*C0,m*G0 respectively. Intermediate integer sums and cross-products have O(M(1+log Q)+log M) bits; rational comparisons do not require multiplying an unbounded chain of denominators. Thus arithmetic and bit complexity are polynomial. This is not a claim about unrestricted parametric MDPs, correlated observations, or more than two actions.

## 5. Exact computations and negative control

Run node code/embodiment_parametric_frontier.js (Node >=18; no dependencies). The function was executed in V8 with BigInt before committing. It merges affine intervals using the scaled integers above, asserts exact adjacent-line continuity, strict gain/count order, and the triangular bound, and independently compares the root's full ordered cost/gain pairs against the old Cartesian-product hull method on 29 configurations. The larger runs do not perform the old-hull cross-check. All assertions passed. The test prints counts rather than every coordinate, but the exact line labels are held internally in the root list.

| M | vertices at r=3367/4096 | upper bound | affine merge iterations |
|---:|---:|---:|---:|
| 5 | 5 | 5 | 12 |
| 9 | 12 | 12 | 60 |
| 17 | 38 | 38 | 482 |
| 25 | 80 | 80 | 1930 |
| 33 | 138 | 138 | 5422 |
| 49 | 302 | 302 | 24483 |
| 65 | 530 | 530 | 73107 |

At M=65 the live state count is 561 and total stored line segments 73668. All project-reliability horizons 1–17 and 25,33,49,65 attain the bound. Additional controls at r=1/10,1/2,9/10 for M=5,9,17,25 also attain it. At the formal endpoint r=1, the counts are instead 4,9,29,67 (bounds 5,12,38,80). This is a negative result for an unrestricted equality conjecture about the normalized DP, not a counterexample at the project's reliability: D=0 there and physical parity gain k=D^2/2 vanishes. The interior equality conjecture for 0<r<1 is neither proved nor refuted. Native standalone Node execution and independent external replication were not performed.

## 6. Literature and interpretation

Primary records checked December 11, 2026:
- Nitinawarat, Atia and Veeravalli, [Controlled Sensing for Multihypothesis Testing](https://arxiv.org/abs/1205.0858) (2012 preprint / 2013 publication): established sequential controlled sensing and adaptive versus open-loop analysis.
- Bayraktar, Ekström and Guo, [Disorder detection with costly observations](https://www.cambridge.org/core/journals/journal-of-applied-probability/article/abs/disorder-detection-with-costly-observations/982D0805ECB8C6827BE2FC1700E592D7) (2022): optimal stopping with costly observations in a different continuous-time model.
- Butlin et al., [Identifying indicators of consciousness in AI systems](https://pubmed.ncbi.nlm.nih.gov/41219038/) (2026 issue): theory-derived indicators can inform credence rather than certify experience.
- Long et al., [Studying AI Welfare Empirically](https://eleosai.org/research/studying-ai-welfare-empirically/) (2026): ethically conducted and transparent targeted empirical inquiry.

Parametric dynamic programming, affine policy envelopes and optimal stopping are established techniques. The project-specific contribution is the explicit triangular upper bound, including the exclusion of unreachable balanced thresholds, and the exact merge solver for XXII's benchmark. Selective author/publisher abstract review, not systematic priority search; no global novelty claim.

Methodological proposal: use the full exact frontier as a transparent scripted negative control for metacognitive performance, rather than interpreting resource-efficient stopping as evidence of subjective experience. Report the full feasible accuracy-burden tradeoff and stopping policy alongside a single score; explicitly separate individual exposure limits and aggregate expected counts. Ethical choices of price, exposure caps, consent, privacy and human safety require independent justification. The price here is mathematical, not a valuation of suffering, and the bound neither establishes consciousness nor a legal or moral entitlement. No live systems, personal data, distress induction, compelled disclosures, or safety bypass.

Next question: for the project's r, does every nonbalanced threshold cause a distinct reachable root breakpoint at every horizon? More broadly, is triangular equality true for all 0<r<1, or can distinct thresholds collide or become unreachable? A proof or exact interior counterexample would settle the observed combinatorial pattern. Larger access caps and correlated/nonstationary observations remain separate open problems.

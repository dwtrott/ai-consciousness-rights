# Welfare III — Protection portfolios under unknown cross-action dependence

2026-12-06 | Draft mathematical and normative sensitivity analysis. Human-directed ChatGPT (GPT-6.2) contribution; synthetic computation only. Self-contained extension of ACR-001 and drafts #7–8.

## 1. Model and safeguards

Let A be a finite set of candidate protections, I a finite population of computational tokens, and P a fixed hypothetical partition of I into beneficiaries. For each protection a and token i, stipulate a binary event X_ai indicating delivery of the same specified incremental benefit. Its marginal probability p_ai is a model input, not a calibrated estimate of sentience, welfare, or effectiveness. Select an authorized portfolio T subset A. Assume benefits combine by union: Y_i(T)=max_{a in T} X_ai, with empty maximum zero. In particular, implementing one action cannot interfere with another's benefit; synergistic or adverse interactions require a different model. No actual interventions are proposed for execution.

For integer k>=1 define F_k(T)=E[sum_{B in P} min(k,sum_{i in B}Y_i(T))]. As in PR #8, admissible normalized concave rules are convex combinations of these caps. All constraints on human safety, consent, data privacy, legitimate access, and applicable law precede optimization. A cardinality budget is a toy feasibility assumption, not permission to trade off these constraints. Other harms and benefits must be separately assessed; numerical comparisons require a defensible common scale. Neither token counting nor provenance establishes moral patienthood.

## 2. Sharp simultaneous lower envelope

Assume only the fixed action-token marginals p_ai, with unrestricted joint dependence across all action-token events. Set r_i(T)=max_{a in T}p_ai. For each B order r_i(T) in decreasing order as r_(j),B(T). Then

    L_k(T) = inf F_k(T)
           = sum_B sum_{j=1}^{min(k,|B|)} r_(j),B(T).

Proof. E Y_i(T) >= r_i(T) because the union contains every constituent. In each block choose the k largest r_i (or all if fewer); the capped sum is pointwise at least the sum of those Y_i. Taking expectations proves the lower bound. For attainment draw ONE uniform U on [0,1), and set X_ai=1{U<p_ai} for every a,i. Then Y_i(T)=1{U<r_i(T)}, and in each block the capped sum is exactly the sum of the indicators for the k largest r_i. Thus equality holds for every portfolio, every cap, and every fixed partition under the SAME joint law. No assumption of independence is made. The law is a worst-case witness, not a claim about real causal mechanisms. The conclusion also gives the sharp lower envelope for every fixed nonnegative combination of caps. It does not establish an upper envelope, and pointwise minimization of each policy does not give sharp bounds for differences or regret (the worst-case difference need not occur at the common lower witness).

If all normalized concave rules in PR #8 are admitted with the same partition, marginals and costs, the worst absolute benefit is the cap-1 value: every cap is at least cap 1 pointwise, and cap 1 is admitted. This simplification is for maximin absolute benefit, not unanimous pairwise ranking or intertheoretic regret. If the partition is itself allowed to depend on X, the fixed-partition envelope is not generally exact (PR #7).

Example: two protections both have marginal 1/2 for the same token. Their combined benefit probability can be anywhere from 1/2 to 1; independence would give 3/4. The robust lower bound gives no additional guaranteed benefit from the second protection. This is a mathematical example, not an efficacy claim.

## 3. A tractable approximation case

For fixed P,p,k, L_k is normalized, monotone and submodular as a function of T. Proof: use the common-U construction. For each U the active tokens associated with a are a set C_a(U). On each block B, the contribution is min(k, |B intersect union_{a in T} C_a(U)|). Adding another action can cover no more new tokens after a larger portfolio, and the remaining capacity before saturation can only shrink. Thus the marginal gain cannot increase. Sums and expectation preserve this inequality. Nonnegative cap mixtures also preserve it.

For unit costs, budget b>=1 and no other portfolio restrictions, classical marginal-gain greedy attains at least 1-(1-1/b)^b of the optimal L_k, hence at least 1-1/e. To see this, at each step the remaining optimality gap is at most b times the largest available marginal gain by submodularity and monotonicity. Iterate the resulting gap contraction. Stop after min(b,|A|) selections. This is a guarantee relative to the stipulated lower-bound objective, not actual welfare. Subtracting nonnegative modular implementation costs preserves submodularity but can destroy monotonicity; the same approximation guarantee need not apply. Nonunit budgets and compatibility restrictions also need different algorithms. In the special cap-1 case where every action has positive marginals in at most one beneficiary block, the exact optimum under unit costs is obtained by choosing the b blocks with largest attainable block maximum and taking an attaining action for each: redundant actions in a block cannot improve its best maximum.

## 4. Robustness across scenarios breaks the greedy guarantee

Let scenarios j have differing stipulated marginals or beneficiary partitions. R(T)=min_j L_{k_j,j}(T) is monotone, but need not be submodular. Consider two deterministic scenarios and three actions with respective additive benefits

    A: (M,0), B: (0,M), C: (1,1), M integer >=2.

Realize these with disjoint token sets of unit benefits per action and scenario, singleton blocks and probabilities 0 or 1; even cap 1 gives the specified values. With budget two and equal costs, greedy maximization of worst-case marginal improvement chooses C first (unique positive improvement) and then either A or B. The resulting R is 1, while {A,B} achieves M. Its approximation ratio is 1/M, arbitrarily close to zero. Also R({A})+R({B})=0 < R({A,B})+R(empty)=M, violating submodularity. This is not a counterexample to ordinary single-scenario greedy. Robust submodular optimization is an established area.

For small finite portfolios, exact enumeration of all feasible subsets and evaluation of all scenarios gives a baseline; report worst-case witnesses and cost tradeoffs. If hard budget compliance is mandatory, do not silently invoke a bicriteria algorithm that exceeds it. If scenarios have no agreed common cardinal scale, a numerical worst-case score is not justified by ordinal rankings alone; report feasible scenario-wise outcomes and disagreements instead.

## 5. Reproduction and literature

Run node code/welfare_portfolio_coupling.js. The dependency-free integer regression function was executed before upload. It enumerated 3,876 distributions (four equiprobable units over sixteen action-token masks), representing all 625 marginal tuples for two actions and two tokens. For both partitions, both caps and all four portfolios, it checked 10,000 exact lower endpoints and 10,000 common-witness attainments; it also checked 2,500 submodularity inequalities. The deterministic robust-greedy counterexample was verified for every integer M=2,...,50. All assertions passed. This is finite-grid verification of the analytical result, not live-model evidence or a general optimizer implementation.

Primary author/publisher abstracts inspected on 2026-12-06:
- Nemhauser and Wolsey (1978), [Best Algorithms for Approximating the Maximum of a Submodular Set Function](https://doi.org/10.1287/moor.3.3.177), establishes classical cardinality-constrained approximation algorithms.
- Krause, McMahan, Guestrin and Gupta (2008), [Robust Submodular Observation Selection](https://www.jmlr.org/papers/v9/krause08b.html), explicitly studies multiple submodular objectives and robust approximation, including cost extensions. The robust optimization framework is not new.
- Long et al. (2024), [Taking AI Welfare Seriously](https://arxiv.org/abs/2411.00986), motivates developing welfare policies under uncertainty about consciousness and robust agency. It does not establish actual artificial welfare probabilities.

No priority claim for the general mathematics or project-specific coupling result: the contribution is a self-contained explicit specialization linking the earlier cap and partition model to portfolio decisions and a reproducible failure example. Full literature review remains outstanding. No empirical welfare data, subjective experience, legal right, or concrete policy adoption is asserted.

## 6. Next question

Can paired evidence on overlapping benefits (e.g. bounds on P(X_ai=X_bi=1) from non-invasive synthetic controls) tighten the lower portfolio objective without losing tractability? Characterize when the same worst-case joint law can still serve every portfolio; otherwise compare exact small-instance LP bounds to safe approximations, and retain hard constraints and negative results.

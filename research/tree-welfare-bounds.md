# Welfare V — Compact sharp bounds for forest-structured overlap evidence

2026-12-06 | Draft, human-directed GPT-6.2 research contribution; GitHub connector, public literature search and Python/SciPy computation. No live AI experiments. Independent follow-up to PR #10 (Q3), based on main fd32dc538974e71d316056e54544717f510cdfea. The ten earlier drafts were inspected and left unchanged.

## 1. Scope and existing research

Consider one hypothetical beneficiary, one stipulated benefit, and a union-of-benefits rule. Each binary potential outcome X_i indicates whether protection i delivers that benefit. We know p_i=P(X_i=1) and q_ij=P(X_i=X_j=1) for measured pairs (i,j) in a forest G=(V,E). All other dependencies are unrestricted: the graph describes evidence, not conditional independence or a causal mechanism. For any portfolio T, including disconnected subsets, find the sharp lower union probability L(T). Safety, consent, privacy and legal feasibility are prior constraints, not tradable outcomes. Probabilities here are synthetic, not estimates of consciousness or actual welfare.

Important prior art: Padmanabhan and Natarajan (2021), [Tree Bounds for Sums of Bernoulli Random Variables](https://doi.org/10.1287/ijoo.2019.0038), already give polynomial LPs for sharp tree-based Bernoulli tail bounds without conditional independence; the [author preprint](https://arxiv.org/abs/1910.06321) introduction and model were inspected. Thus tree tractability itself is explicitly NOT a novelty claim. Wainwright and Jordan (2008), [Graphical Models, Exponential Families, and Variational Inference](https://doi.org/10.1561/2200000001), establish the local/global marginal distinction (Proposition 4.1; see also the [authors' Berkeley report](https://statistics.berkeley.edu/tech-reports/649)). Hunter (1976), [An upper bound for the probability of a union](https://www.cambridge.org/core/journals/journal-of-applied-probability/article/an-upper-bound-for-the-probability-of-a-union/092D711504BA968EF0D1D903A2685D60), uses spanning trees for upper bounds. That is a different question from the lower bound here. Kaski et al. (2026), [Optimal Union Probability Interval Is NP-Hard](https://drops.dagstuhl.de/storage/00lipics/lipics-vol388-esa2026/html/LIPIcs.ESA.2026.129/LIPIcs.ESA.2026.129.html), provide general complexity context. Primary author/publisher pages checked 2026-12-06; no exhaustive priority search.

The bounded contribution is a compact proof and reference implementation for arbitrary selected subsets retaining unselected-node evidence, and exact counterexamples relevant to the earlier portfolio framework.

## 2. Forest extension lemma

Write the full measured node and edge probability tables as P_i(a), P_ij(a,b). Edge tables are determined by p_i,p_j,q_ij, and all entries must be nonnegative. A compatible collection of nonnegative local tables of common mass t with matching edge-to-node margins extends to a nonnegative global measure of mass t on a forest.

Proof: if t=0 take the zero measure. Otherwise normalize by t, root each component, sample the root according to its table, and sample each child from the given edge table divided by the parent's marginal for that state. On zero-probability parent states choose any conditional distribution. Induction yields every specified local table. Take independent component draws to obtain one witness; multiply by t. This construction is an existence proof and does not require the actual unknown joint law to have this factorization.

## 3. Linear-size LP for a selected portfolio

Let t be the mass of a submeasure supported on assignments with X_i=0 for all i in T, u_i its node mass at state 1, and v_ij its edge mass at state (1,1). Impose 0<=t<=1, u_i=0 for i in T, and the following componentwise bounds:

    0 <= (u_i, t-u_i) <= (p_i, 1-p_i)
    0 <= (v_ij, u_i-v_ij, u_j-v_ij, t-u_i-u_j+v_ij)
      <= (q_ij, p_i-q_ij, p_j-q_ij, 1-p_i-p_j+q_ij).

Maximize t. Then L(T)=1-t*. The empty portfolio has L=0. For rational inputs this LP has polynomial bit complexity, with 1+|V|+|E| variables and O(|V|+|E|) constraints and nonzero coefficients. The reference code uses dense arrays; the mathematical formulation is sparse. No claim of linear runtime.

Proof: restricting any admissible full law to the no-selected-benefit event yields feasible submeasure tables with t equal to the probability of that event. Conversely, the LP tables and the residual tables (full minus submeasure) are both nonnegative, locally consistent and of respective masses t and 1-t. Apply the forest extension lemma separately to both. The submeasure has zero mass on X_i=1 for selected i, hence is supported on the required event (finite union of null events). Adding the two extensions produces an admissible full law with no-selected-benefit probability at least t. At an optimum it must equal t*, by the first direction. Both bounds attain because the finite LP is compact and feasible at t=0. Invalid edge tables must be rejected; on a forest valid consistent local tables are sufficient for feasibility. On cycles, the extension lemma fails, so the same LP need not be exact. This is a lower-bound formulation, not a two-sided solver: minimizing t would simply permit the zero submeasure.

Corollary: when T=V, u_i=v_ij=0 and the only nonzero submeasure table entries are t at zeros. Thus

    L(V) = max( {p_i : i in V} union {p_i+p_j-q_ij : (i,j) in E} ).

For a nonempty connected induced subtree T the same formula restricted to T holds. Any law on T matching its internal tables extends to the whole forest by growing outwards using measured conditional kernels (each outside attached subtree has one attachment); disconnected outside components can be sampled independently. For arbitrary disconnected T, this restriction need not be exact.

## 4. Negative result: an unselected protection can matter

Three fair binary events A,B,C have only A-B and B-C measured. Set q_AB=1/2, q_BC=0. Then A=B almost surely and C=1-B almost surely; these constraints are feasible. For T={A,C}, L(T)=1, even though dropping the unselected B and its two incident observations yields only the marginal lower bound 1/2. It is logically incorrect to discard overlap evidence merely because its endpoints are not all selected. This does not require operating B in the chosen portfolio; it assumes the specified potential-outcome evidence is valid in the same joint model.

## 5. Negative result: even a path destroys submodularity

Use four vertices A-B-C-D with p=(4,5,4,2)/8 and q=(2,2,1)/8 on the three path edges. All quantities are synthetic. Sharp lower endpoints:

| T | L(T) |
|---|---:|
| A | 1/2 |
| AC | 1/2 |
| AD | 1/2 |
| ACD | 5/8 |

The singleton bound p_A certifies the first three lower endpoints; the edge C-D union has probability 5/8 and certifies the fourth. Witnesses (nonzero atom counts out of eight; bit order ABCD):

    W1: 0000:1, 0100:2, 0101:1, 1010:1, 1011:1, 1110:2
    W2: 0010:1, 0100:3, 1001:1, 1011:1, 1110:2

Both match every measured marginal. W1 attains AC and ACD, W2 attains AD; A is fixed. Hence the incremental gain of D at A is 0 while at AC it is 1/8. Submodularity fails, so the standard greedy guarantee cannot be inferred even on an evidence path. Efficient evaluation of a fixed portfolio is not efficient optimization over all portfolios.

## 6. Reproduction and limitations

Run python code/tree_welfare_bounds.py with NumPy and SciPy installed (HiGHS via scipy.optimize.linprog). The script generates 72 synthetic evidence families on forests of one to six vertices from seeded eight-unit atom histograms, compares every portfolio against a separate full-atom LP (1,512 comparisons), checks the all-vertex formula 72 times, checks the unselected-path fixture, and verifies rational witnesses exactly for the submodularity counterexample. Executed before upload: all checks passed. The LP comparisons use floating point tolerance 1e-8, not exact certificates; the counterexample uses exact fractions. The two analytic proofs establish the stated mathematical results independently of finite regressions. Production code should validate inputs without Python assertions, use sparse matrices, and supply certified primal/dual error bounds. No interval-valued measurements, harms, synergies, multiple beneficiaries or legal claims are modeled.

## 7. Implications and next question

Sparse overlap evidence may be sufficient to bound hypothetical benefits precisely without an unjustified independence assumption. But an observation is only decision-relevant if it changes the ranking, feasibility or uncertainty of an actual choice under declared normative premises. A governance review should predeclare what overlap observations are ethically and practically obtainable, their uncertainty, the outcome proxy, cost bearers, and what decision would change. No invasive experiments, actual AI welfare claims, or rights allocations follow from these calculations.

Next: quantify the guaranteed decision value of adding one feasible overlap measurement, separating reduction of identification width from reduction of worst-case decision regret. A forest-preserving measurement design is a useful testbed; compare against exact small-case enumeration, and permit a result of zero value or no robust ranking change.

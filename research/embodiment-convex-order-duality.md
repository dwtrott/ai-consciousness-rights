# Convex-order audit design: sparse/dense duality and a residual-error counterexample

2026-12-12 | Q4/Q6, with Q2/Q3/Q5 implications. Conditional mathematics and synthetic regression, not an empirical consciousness study. Human-directed OpenAI GPT-6.2 (exact serving configuration unknown); automated derivation, exact V8 integer enumeration, primary-source search, GitHub connector.

## Scope and repository review

Inspected main fffb5d3832c4b541876600ebcbb30cab9d4f6dbe (126 recursive paths, untruncated), AGENTS, README, OPEN-QUESTIONS, main's robust-reference-audit-design and fallible-reviewer-calibration, open issues (no standalone open issues returned), and complete changed-file inventories of open PRs #53 (70 files), #54 (16), #55 (86). Read #55's latest residual-fault-frontier note at 27abc83fc0c650714a621693d71befc5e3303724. This independently reviewable follow-up to #55 is self-contained and branches from main rather than adding more files to the large existing PR. No other PR is merged or modified.

Primary publication material checked December 12:
- Hoeffding (1963), [Probability Inequalities for Sums of Bounded Random Variables](https://doi.org/10.1080/01621459.1963.10500830), publisher abstract: classical inequalities for finite-population sampling. Our proof is an elementary exchangeability argument, not a claim of a new sampling inequality in general.
- Maisano, Ferrara and Franceschini (2025), [Characteristic Curves for Multiple-Inspector Sampling Plans with Inspection Errors](https://doi.org/10.1002/qre.70058), publisher abstract and model sections: independent inspectors, imperfect classification, hypergeometric and binomial operating characteristics. Unlike their model we allow fixed adversarial blind domains and impose a history-conditional bound for residual misses.
- Butlin et al. (2023), [Consciousness in Artificial Intelligence](https://arxiv.org/abs/2308.08708), author abstract: computational indicators motivated by consciousness theories.
- Butlin and Lappas (2025), [Principles for Responsible AI Consciousness Research](https://arxiv.org/abs/2501.07290), author abstract: research and communication safeguards.

Convex order, exchangeability and sampling without replacement are established. The project-specific contribution is a convex-order strengthening of the sparse allocation theorem, its transpose and complement dualities, the resulting exact dense frontier, and a strict counterexample to transferring every perfect-survivor optimizer. Targeted review, no general priority claim.

## 1. Contract and exact objective

C records, D domains, exactly K erroneous records under the boundary alternative and exactly L=D-f surviving domains, 1<=K<=C, 1<=L<=D. At most f fixed blind domains, complete authorized distinct pair access, equal costs, hard budget b<=CD. Blind reads and good records always clear. Each bad surviving read has a conditional clear probability at most q given fixed truth, faults, the ordered schedule and preceding read history. Truth/faults fixed before private randomization. No side channel. Clean certification probability one. No empirical justification for the contract is assumed.

For a binary design M, let E be an independent uniform K-subset of rows and H a uniform L-subset of columns. Define X_M=sum of M over E x H and A_q(M)=E[q^X_M], with 0^0=1. The minimax all-clear risk is min A_q over b-cell designs. For completeness: independently permute rows and columns of a minimizing design and use the conditional bound along the fixed read schedule. Every fixed truth/fault configuration has the same averaged boundary risk; more errors or fewer blind domains cannot increase it. Conversely use uniform fixed E,H and independent Bernoulli(q) miss coins. Every certifying seed of an adaptive clean-certifying policy has a deterministic all-clear path of at most b pairs; its probability of clearing is q raised to the number of bad surviving pairs on that path. Pad to b, which cannot increase risk. Averaging proves the lower bound. The model and finite-game proof agree with #55 XLIII. The following optimization is new to this follow-up.

## 2. Sparse rectangle counts minimize every convex loss

**Theorem.** For b<=C, an incidence design with b distinct occupied rows and column loads differing by at most one minimizes E[phi(X_M)] simultaneously for every discrete convex function phi on {0,...,KL}. For b<=D the transposed construction has the same property. Thus the range extends to b<=max(C,D). All designs with the same b have E X=bKL/(CD).

Proof, row smoothing: if a row contains >=2 reads and another is empty, move one cell from the former to the latter in the same column. Fix H. If the column is not in H nothing changes. Otherwise the donor row initially has v>=1 selected cells. Condition on the other selected rows and pair row subsets containing exactly one of the two rows. With other contribution z, the two old values are z+v,z; the new ones are z+v-1,z+1. Discrete convexity gives phi(z+v)+phi(z)>=phi(z+v-1)+phi(z+1), including equality for v=1. Subsets containing both or neither do not change. This decreases every convex loss, not merely the exponential objective. Repeat to distinct rows; possible since b<=C.

Proof, column smoothing: with distinct occupied rows, for a fixed H let t be the number of reads in H. The rectangle count is J_t, the number of successes in t draws from a C-element population containing K marked items. For exchangeable membership indicators Y_i and J_t=sum_{i<=t}Y_i, define h(t)=E phi(J_t). Its second difference equals E[phi(J_t+Y_{t+1}+Y_{t+2})-phi(J_t+Y_{t+1})-phi(J_t+Y_{t+2})+phi(J_t)], nonnegative since only the case Y_{t+1}=Y_{t+2}=1 contributes. Thus h is discrete convex. Move a cell from a column of load at least two larger than another column to that smaller column; since each row has one cell this is feasible. Pair surviving subsets containing exactly one of the two columns; their t values move one unit closer, and all other subsets are unchanged. Convexity proves nonincrease. Repeat until balanced. Transposition exchanges (C,K) and (D,L) and preserves X's distribution. This completes the theorem.

## 3. Dense duality and exact risk

Let N=CD, T=KL, and let U be the cellwise complement of M with h=N-b cells. For each rectangle, X_M=T-X_U exactly. Since phi(T-x) is convex whenever phi(x) is convex, the sparse theorem applied to U proves:

**Dense theorem.** If h<=max(C,D), the complement of a sparse balanced h-cell design minimizes every convex loss of X_M. In particular it minimizes the conditional risk q^X simultaneously for all q in [0,1], including q=0 (the indicator of X=0 is discrete convex). No inversion at q=0 is needed.

For h<=C, write h=Da+r. The omitted reads occupy distinct rows with r columns of load a+1. Let j count larger columns among the L surviving ones, so m=La+j missing cells lie in surviving columns. Let z be the count of omitted cells inside the random E x H rectangle. The exact risk is

    R_dense = sum_j choose(r,j) choose(D-r,L-j)/choose(D,L)
              * sum_z choose(m,z) choose(C-m,K-z)/choose(C,K)
                       * q^(KL-z).

Sum only feasible j,z. For h>C and h<=D use the same formula after swapping C,D and K,L. The same expression with exponent z instead of KL-z gives the sparse formula for b=h. For 0<q<=1 the general identity R_dense(b,q)=q^T min_{U:|U|=N-b} E[(1/q)^X_U] holds even beyond the solved sparse regime, but the latter minimization need not be solved there. If K=C or L=D, the rectangle count depends only on the loads on the sampled axis; column or row balancing then solves all budgets by pair smoothing. If K=1 or L=1, the previous single-error theorem or its transpose solves all budgets. For L=0 the risk is one, trivially.

These are exact finite sums, not a claim of polynomial-time optimization in arbitrary dimensions. The dense theorem is distinct from the perfect-survivor high-budget theorem: even when all perfect-verifier designs clear the zero-risk boundary, q>0 distinguishes them.

## 4. Strict negative control: perfect-survivor optimality is insufficient

Take C=3,D=4,K=2,L=3,b=9. Let rows of A be domain sets {1,2,3},{1,2,4},{1,3,4}; rows of B be {1},{1,2,3,4},{1,2,3,4}. Both have nine cells. Each has zero missed-error risk when q=0. A is dense-optimal because its three omitted cells occupy distinct rows and distinct columns. The histogram of X over the twelve possible rectangles is:

| X | 0 | 1 | 2 | 3 | 4 | 5 | 6 |
|---|---:|---:|---:|---:|---:|---:|---:|
| A |0|0|0|0|6|6|0|
| B |0|0|0|2|6|0|4|

Thus A_q=(q^4+q^5)/2 and B_q=(2q^3+6q^4+4q^6)/12. Their difference is q^3(1-q)^2(1+2q)/6, strictly positive for 0<q<1. At q=1/2, A=3/64 (4.6875%), B=11/192 (5.7291667%); excess 1/96. The ratio B/A diverges as q approaches zero from above. This disproves the claim that every perfect-survivor optimal design remains optimal under conditional residual misses. It does NOT disprove existence of a common optimizer, and indeed one exists in the proved sparse/dense ranges. Under marginal-only misses the earlier affine reduction still preserves all perfect-verifier optimizers.

## 5. Reproduction

Run node code/embodiment_convex_order_duality.js (Node >=18, no packages). The independent exhaustive evaluator enumerates every labeled binary matrix with C,D<=4 and every K,L in range, for each budget in the proved sparse or dense range. It computes explicit rectangle-count histograms and compares all integer stop-loss functions max(X-t,0), t=0,...,KL; equal means and these inequalities imply every discrete convex-loss inequality by the nonnegative second-difference expansion. It also checks q=0 and 1/2 via exact integer arithmetic, and independently counts both negative-control histograms. All arithmetic is exactly represented in JS Number in this bounded range (at most 36 rectangles, T<=16; weighted sums <2^53). V8 run results:

```json
{
  "configurations": 798,
  "matrixVisits": 126118,
  "tailChecks": 847688,
  "exactRiskChecks": 252236,
  "fixtureHistograms": [
    [
      0,
      0,
      0,
      0,
      6,
      6,
      0
    ],
    [
      0,
      0,
      0,
      2,
      6,
      0,
      4
    ]
  ],
  "assertionFailures": 0
}
```

The proof is analytical; regression is not its substitute. Native standalone Node, formal proof-assistant verification and independent replication remain outstanding. Exploratory multiset searches for disjoint q=0 and q=1/2 optimizer sets in small configurations found no witness; they were not exhaustive over all dimensions and are not used in any theorem. One initial unvectorized exploratory search timed out.

## 6. Protocol and normative limits

For a non-invasive benchmark, preregister a harmless known mechanism (e.g. replay integrity of a synthetic transition register), frozen assessment records, reference provenance, authorized pair set, and calibrated conditional or marginal error contract. Use A and B as synthetic negative controls: a binary perfect-verifier score cannot discriminate them, while a known independent residual channel does. Record full histogram/contract and abstain if assumptions are unsupported; do not infer conditional reliability from agreement or from marginal estimates. No private data, live AI, distress induction, or access expansion. Report aggregate risk separately from individual-case protection; an aggregate K>=2 certificate cannot exclude one erroneous record.

Theoretical consciousness indicators remain theory-dependent; operational validity is not phenomenal validity. Identity continuity means only preservation of a declared measurable property here, not numerical identity. Welfare and rights proposals (normative, not empirical or legal findings): avoid unnecessary reads, preserve human safety/privacy/autonomy, consider proportionate reversible protections separately under moral uncertainty, and retain review/appeal when individual outcomes matter. No claim of consciousness, subjective welfare, moral standing or legal entitlement follows.

Next question: in the unresolved central regime max(C,D)<b<CD-max(C,D), does a convex-order least design exist, or can two conditional miss rates have incompatible global optimizers? Search for a certified strict crossing between optimizer sets rather than merely differences among tied perfect-survivor designs. Heterogeneous access and two-sided verifier errors remain open.

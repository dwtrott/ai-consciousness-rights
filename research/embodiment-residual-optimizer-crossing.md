# Central-budget audit design: incompatible residual-error optimizers

2026-12-12 | Q4/Q6 with Q2/Q3/Q5 implications. Conditional mathematics and synthetic exact enumeration. Human direction: research charter and scheduled research request. OpenAI GPT-6.2 (exact serving configuration unknown); automated derivation, exploratory NumPy enumeration, native Node exact integer regression, primary-source search and GitHub connector.

## Scope and literature

Inspected main fffb5d3832c4b541876600ebcbb30cab9d4f6dbe, untruncated recursive 126-path inventory, AGENTS, README, OPEN-QUESTIONS, robust-reference-audit-design, fallible-reviewer-calibration, verification-stress-benchmark, open issue search (no standalone open issues), all four open PRs and their changed-file inventories (#53:70, #54:16, #55:86, #56:2). Read the complete convex-order-duality note at #56 head 3a076d06cc45d6ca38fe7717a495f5b24eb80f55. This is a direct continuation in #56, with two additive files. Its sparse/dense theorem leaves central budgets unresolved.

Primary publication material checked December 12:
- Maisano, Ferrara and Franceschini (2025), [Characteristic Curves for Multiple-Inspector Sampling Plans with Inspection Errors](https://doi.org/10.1002/qre.70058), publisher abstract and model sections: heterogeneous independent inspector errors and operating-characteristic curves. Our model instead allows fixed adversarial blind domains and history-conditional residual misses.
- Butlin et al. (2023), [Consciousness in Artificial Intelligence](https://arxiv.org/abs/2308.08708), author abstract: theory-derived computational indicators, not phenomenal ground truth.
- Butlin and Lappas (2025), [Principles for Responsible AI Consciousness Research](https://arxiv.org/abs/2501.07290), author abstract: research and communication safeguards.
- Butlin et al. (2026), [Identifying indicators of consciousness in AI systems](https://doi.org/10.1016/j.tics.2025.10.011), PubMed author abstract and publication record: need for rigorous assessment despite theoretical uncertainty.

This is a targeted check, not a systematic literature review. The contribution is an exact project-specific counterexample to universal optimality in the prior note's central regime; no general mathematical priority claim.

## 1. Contract and theorem

Use #56's contract: C frozen records, D verification domains, at least K erroneous records, at most D-L globally blind domains, complete authorized access to distinct record/domain pairs at equal cost, hard budget b, clean records and blind reads always clear. A bad surviving read clears with conditional probability at most q given truth, faults, fixed schedule and earlier observations. Truth and faults precede private randomization; no side channels; require certain clean certification.

For a binary C by D matrix M of b reads, X is the number of occupied cells inside the independently uniform K-row and L-column rectangle. The minimax risk is min_M E[q^X], as shown in #56 by permutation symmetry and the adaptive all-clear-path lower bound. This also holds for q in (0,1) with full budget: padding cannot increase risk.

**Finite exact counterexample.** Take C=4,D=5,K=3,L=2,b=8, strictly between max(C,D)=5 and CD-max(C,D)=15. There is no design optimal at both q=1/4 and q=3/4. In particular no convex-order least rectangle-count law exists at these parameters. This is a computer-assisted finite proof, not a general classification or extrapolation.

For each M define h_x as the number of rectangles with X=x (x=0,...,6). There are 40 rectangles, and every design has sum h_x=40 and sum x*h_x=96. At q=a/4 the risk numerator is the integer S_a=sum h_x*a^x*4^(6-x); denominator 40*4^6=163840.

| Quantity | q=1/4 (a=1) | q=3/4 (a=3) |
|---|---:|---:|
| Exact minimum numerator | 9184 | 84000 |
| Sorted-row designs attaining minimum | 10 | 90 |
| Best numerator among optimizers at the OTHER q | 9760 | 84192 |

The optimizer sets have empty intersection. The minimum cross-gaps are 576 and 192 numerator units respectively. The enumeration is complete: encode each row by a 5-bit integer; row permutations do not affect the rectangle histogram, so enumerate every nondecreasing tuple of four row masks 0 through 31 with total popcount eight. Recursion visits exactly 6225 feasible tuples, yielding 101 distinct histograms. For every tuple explicitly count X in all 40 rectangles and evaluate both integer numerators; compare all ties. All intermediates are integers within the exact JS Number range. This proves the finite claim with a short independently runnable certificate.

The impossibility also covers a single q-independent randomized or adaptive policy in the stated contract: its clean all-clear paths induce a probability distribution over padded matrices independent of q. Against the uniform fixed truth/fault and independent residual Bernoulli(q) adversary, its risk is the average of the matrix risks. Attaining the minimum requires probability one on minimizers at each q, impossible for disjoint sets. An adaptive policy that is told q in advance is not subject to this restriction. Uncertainty about q alone does not imply a nontrivial worst-case robust design problem: the risk is monotone in q, so minimizing absolute worst-case risk over an interval is equivalent to optimizing its upper endpoint. Regret or simultaneous performance guarantees are different objectives.

## 2. Witness designs and exact crossing

Use row-mask convention bit j means domain j+1. A=[1,2,28,28] (two singleton rows, two identical triple rows); B=[3,3,12,20] (four pair rows).

| X | 0 | 1 | 2 | 3 | 4 | 5 | 6 |
|---|---:|---:|---:|---:|---:|---:|---:|
| A |0|2|26|6|6|0|0|
| B |0|4|18|16|2|0|0|

A minimizes at q=1/4 and B at q=3/4; both attain the best cross-score among the respective optimizer sets. Their exact risk difference is

    R_A(q)-R_B(q) = q*(1-q)^2*(2q-1)/20.

They tie at q=0, 1/2, 1, and their preference reverses at 1/2. The pairwise crossing alone would not prove global incompatibility; the exhaustive certificate does. At q=1/4, A has risk 9184/163840 and B has 9760/163840. At q=3/4, A has 84192/163840 and B has 84000/163840.

## 3. General second-moment certificate (analytical)

There is a useful complementary necessary condition for convex-order optimality. Let r_i,c_j be row and column loads and define alpha=K/C, alpha2=K(K-1)/(C(C-1)), beta=L/D, beta2=L(L-1)/(D(D-1)), with C,D>=2. Counting unordered pairs of occupied cells yields exactly

    E choose(X,2) = alpha2*beta2*choose(b,2)
      + (alpha-alpha2)*beta2*sum_i choose(r_i,2)
      + alpha2*(beta-beta2)*sum_j choose(c_j,2).

The three terms distinguish pairs in different rows/columns, the same row, or the same column. Since E X is fixed, minimizing this expression minimizes variance. For 2<=K<C and 2<=L<D both coefficients of the degree sums are strictly positive. Both degree sums can attain their balanced minima simultaneously: choose row loads differing by at most one and fill each successive row with that many columns from a single cyclic stream of column indices, advancing the stream after each row. No row repeats a column because its load is <=D; column loads differ by at most one. Discrete convexity of choose(n,2) then proves that every variance minimizer has balanced row and column loads. Any universally convex-optimal design must be among these. This does not suffice to optimize every convex loss.

In the crossing witness, A's row loads (1,1,3,3) are not balanced while B's are (2,2,2,2); both have balanced column loads (up to permutation). E X^2 is 256/40 for A and 252/40 for B. The unbalanced design can nevertheless be better at small positive q. Thus variance alone is an inadequate proxy for reliability in the central regime.

## 4. Reproduction and limitations

Run node code/embodiment_residual_optimizer_crossing.js (Node >=18, no dependencies). Exploratory Python/NumPy search found the candidate, and a native Node run of the exact tuple enumerator reproduced the count, both minima, tie counts, cross-minima and disjointness. No floating-point probability comparisons are used. The certificate checks exactly the stated finite instance; minimality across dimensions is not claimed. Formal proof-assistant verification, external replication, empirical calibration and a general central-budget classification remain outstanding.

For a non-invasive known-mechanism benchmark, use a synthetic frozen transition register, with a declared operational predicate and calibrated independent residual miss channels of 1/4 and 3/4. Preregister both designs, blind-domain selection, full rectangle histograms and comparison rules; report the theoretical risks separately from any future measured frequencies. No live AI or human participants, private data, distress induction or access expansion occurred. These rates are stipulated synthetic fixtures, not estimates for actual AI evaluators.

Operational indicators remain theory-dependent; auditing a declared preserved property across a system transition is not a proof of numerical identity or subjective experience. Normative proposals: disclose dependence on reliability assumptions, allow abstention, preserve individual review and human safety/privacy/autonomy, and consider proportionate reversible protections separately under moral uncertainty. No legal entitlement, moral standing, consciousness or subjective welfare follows from the mathematics.

Next open question: derive the exact lower envelope of the finite risk polynomials in this witness over the whole interval q in [0,1], with certified switch points, then test whether near-optimal or minimax-regret mixtures give useful robust guarantees when q is only partially calibrated. Extend to incomplete authorized access and two-sided errors only after clarifying the reliability contract.

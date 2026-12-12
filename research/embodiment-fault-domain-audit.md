# Embodiment XXXVI — Allocating finite-frame audits across bounded blind domains

2026-12-11 | Q4/Q6, methodological Q2/Q3/Q5 implications. Conditional mathematics, synthetic exact regression, proposed protocol. Human-directed OpenAI GPT-6.2 (serving configuration unknown); automated derivation, V8 execution, primary-publication web review and GitHub connector.

## Scope and literature

Inspected main fffb5d3832c4b541876600ebcbb30cab9d4f6dbe (126 recursive entries, not truncated), README, AGENTS, OPEN-QUESTIONS, open issues/PRs #53–55 and their full changed-file inventories. No standalone open issue returned. Read XXXV (c988779), main robust-reference-audit-design, #53 independent-attestor-design and Embodiment VII overlapping-fault-moments. This note extends XXXV's frozen consensus audit to a bounded number of globally blind verification domains. It differs from #53's semantic-attestation set cover and the earlier stochastic parity fault model: here the objective is finite-population false certification, not deterministic transcript identifiability or population Bayes accuracy.

Primary sources checked December 11:
- Maisano, Ferrara & Franceschini (2025), [Characteristic Curves for Multiple-Inspector Sampling Plans with Inspection Errors](https://doi.org/10.1002/qre.70058), publisher full text: multiple inspectors, independent inspection-error models, hypergeometric operating characteristics and aggregation. Prior art for multiple-inspector sampling; our fixed adversarial blind-domain contract is different.
- Waudby-Smith & Ramdas (2020), [Confidence sequences for sampling without replacement](https://arxiv.org/abs/2006.04347), author abstract and NeurIPS record: finite-population inference, including sequential coverage. The present risk result is a fixed hard-budget test, not their confidence sequence.
- Butlin et al. (2023), [Consciousness in Artificial Intelligence](https://arxiv.org/abs/2308.08708), author abstract: theory-derived indicators rather than established consciousness labels.
- Butlin & Lappas (2025), [Principles for Responsible AI Consciousness Research](https://arxiv.org/abs/2501.07290), author abstract: voluntary commitments on responsible research and communication.

Finite minimax games, symmetry, hypergeometric sampling, discrete convex balancing and linear programming are established methods. Project-specific contribution: exact two-regime risk formulas and an asymmetric-cost example for a particular domain fault model. No general priority claim or systematic review.

## 1. Model and exact finite game

C>=1 frozen consensus records, of which at least K (1<=K<=C) are wrong with respect to a separately defined binary operational truth. D>=1 authorized verification domains; each record/domain pair can be read once. A domain is a mechanism sharing a possible global blind spot, not simply a separate model name. An unknown fixed set F of at most f<=D domains is blind: all its reads CLEAR. Other domains FLAG bad records and CLEAR good records. These are idealized one-sided outcomes. All good records clear in every domain; no false positives, unavailable reads, stochastic residual errors or domain changes during the audit. The adversary chooses truth and F before private audit randomization, not after seeing the realized schedule. All pairs are accessible, with no informative side channels; the cost and accessibility restrictions below are hard limits, not permission to acquire new data. Neither domain membership nor the bound f is inferred from agreement.

Test clean consensus against >=K hidden errors, requiring clean certification probability 1, with at most b<=CD unit-cost reads. A design is a C-by-D binary incidence matrix. Write U_F(M) for the count of rows touched by a nonblind domain. Against uniform K bad rows and uniform f blind columns the miss probability is

    V(M) = average over |F|=f of h(U_F(M)),
    h(t)=choose(C-t,K)/choose(C,K).

Use zero for out-of-range binomial coefficients. Exactly K bad rows and exactly f blind columns suffice for worst-case analysis by monotonicity.

**Reduction theorem.** With equal costs and unrestricted pair access, the exact minimax risk is min_M V(M), with exactly b ones. This includes arbitrary adaptive policies and early stopping. Lower: on a clean transcript every query returns CLEAR, so each random seed of a clean-certifying policy specifies a deterministic clean path with <=b distinct pairs. It certifies on every alternative that produces the identical all-clear path; the uniform adversary gives at least V(M), which cannot increase on adding unused pairs. Averaging over seeds proves the lower bound. Upper: take a minimizing matrix, uniformly permute rows and columns independently, read its pairs and certify only if all clear. Every fixed bad set and blind set of the stipulated sizes now has the same miss probability V(M). This is finite group symmetrization, not a claim of computational efficiency. An adaptive adversary seeing the realized schedule is not covered.

With clean power >=1-beta (0<=beta<1), independent thinning gives the exact factor (1-beta) in this ideal clean channel: the lower proof averages only the clean-certifying seeds. Random withholding is not recommended as a substitute for adequate evidence.

## 2. Exact sparse-budget theorem: b<=C

Write b=D*a+r with 0<=r<D. Then

    R*(C,D,f,K,b) =
      sum_j choose(r,j)*choose(D-r,f-j)*choose(C-b+f*a+j,K)
      / [choose(D,f)*choose(C,K)].

Optimal design: audit b DISTINCT rows, assign a+1 rows to r domains and a rows to the rest, randomize domain labels and row identities.

Proof: any matrix with column counts l_d has U_F <= sum_(d outside F) l_d; since b<=C the right side is <=C. The bound is attained simultaneously for all F by using distinct rows. Therefore minimize the average h(sum outside F l_d) over integer counts summing to b. On integers 0..C, h is decreasing and discretely convex: h(t)-h(t+1)=choose(C-t-1,K-1)/choose(C,K), nonincreasing in t (K=1 gives a constant). Suppose l_x>=l_y+2. Move one read from x to y. Group fault subsets by which other columns fail. Subsets where both or neither of x,y fail have unchanged sums. The two subsets where exactly one fails have surviving sums differing by l_x-l_y; transferring one unit brings them closer by two without changing their total. Discrete convexity implies their summed h cannot increase. Repeated smoothing terminates at balanced counts (strictly decreases sum l_d^2). A uniform f-subset contains j of the r larger columns with weight choose(r,j)*choose(D-r,f-j)/choose(D,f), and removes f*a+j reads. Substitution proves the formula, including f=0,D and b=0. For D=1 the expression reduces to perfect sampling if f=0, or risk one if f=1.

Interpretation: in this sparse-budget regime, broad record coverage and balanced domain use are simultaneously optimal; redundant inspection of the same record cannot improve worst-case risk.

## 3. Exact single-hidden-error theorem at every budget

For K=1, write b=C*t+s with 0<=s<C. Define g(t)=choose(D-t,f-t)/choose(D,f) for 0<=t<=D and g(D+1)=0. Then

    R*(C,D,f,1,b) = [(C-s)*g(t)+s*g(t+1)]/C.

Optimal design: give each row t distinct domain reads and s rows one additional distinct domain read; independently randomize row/domain identities by global permutations. No requirement to balance column degrees in this K=1 regime.

Proof: a row with u distinct domain reads is missed precisely when all its domains lie in F, giving g(u). Thus V(M) is the mean of g(row degree). For u<=D-1, g(u)-g(u+1) = g(u)*(D-f)/(D-u), equivalently choose(D-u-1,f-u)/choose(D,f) when f<D; these decrements are nonincreasing as u grows (ratio (f-u)/(D-u-1) when positive and denominator nonzero). For f=D, g is identically one on 0..D. Consequently g is discretely convex on 0..D and balancing row degrees minimizes their mean by the same pairwise smoothing argument. Every balanced degree sequence is feasible by selecting distinct domains for each row. The reduction theorem supplies minimax optimality.

For f<D, zero risk holds iff b>=C*(f+1), since a degree<=f has positive chance of all domains being blind. This lower bound also applies to deterministic zero-risk designs. When f=D no audit can certify even one hidden error absent additional information. The one-error guarantee is much stronger than detection of a large bad subset; the two thresholds should not be conflated.

## 4. Synthetic planning and a heterogeneous cost game

C=200, D=4, f=1, K=20, equal costs:

| b | Optimal miss probability |
|---:|---:|
| 20 | 0.1936120064 |
| 40 | 0.03235723244 |
| 80 | 0.00051262399 |
| 120 | 0.000002723107 |
| 200 | 2.9207715e-14 |

At b=40, placing all reads in one domain has worst-case risk one (the adversary blinds that domain), whereas balanced allocation guarantees approximately 3.24%. With K=1 the risk is 0.25 at b=200, 0.125 at b=300, 0.05 at b=360, and zero at b=400. These are conditional model calculations, not empirical failure rates. Domain fault cap is not a probability that one inspector fails.

If costs differ by domain, preserve only row permutation symmetry. For each hard-budget feasible incidence matrix M, define v_F(M)=h(U_F(M)). Choose a probability distribution x_M on feasible matrices minimizing z subject to sum_M x_M v_F(M)<=z for every |F|=f, x_M>=0 and sum x_M=1. This finite LP is exact by the same all-clear path argument, now row-symmetrizing any policy and preserving its distribution over matrices; the upper is achieved by choosing M and randomizing rows. No efficient generation claim.

Analytic example C=2,D=2,K=1,f=1; domain costs 1 and 2, total budget 2. The two undominated designs are reading both rows in the cheap domain or one random row in the expensive domain. Let x be probability of choosing cheap. If cheap is blind the risk is (1+x)/2, and if expensive is blind the risk is 1-x. Equalizing gives x=1/3 and sharp risk 2/3; either deterministic domain allocation has worst-case risk one. This is an analytic example, not part of the executable regression. Real costs must include privacy, time and burden, and hard authorization must override the optimization.

## 5. Reproducibility and safeguards

Run node code/embodiment_fault_domain_audit.js (Node>=18, no dependencies). Independently enumerate every incidence matrix, fixed bad-row subset, fixed blind-domain subset for C=1..3, D=1..4, all K and f. Compare the exact minimum average miss count at each budget against the two formulas in their proved regimes. V8 execution: 84 parameter configurations, 71,520 incidence-matrix instances, 562 theorem comparisons, zero assertion failures. Counts use exact BigInt; printed illustrative probabilities use Number conversion. This is a regression of the finite-game formulas, not exhaustive verification of all adaptive policies or formal proof-assistant checking.

Proposed protocol: preregister a verifiable operational predicate (e.g. known synthetic transition-log integrity), permissible records, domain provenance and declared fault families, threshold K, cost cap and risk target. Use harmless synthetic fixtures including deliberate shared blind-mode copies; separately test the residual assumption that nonblind mechanisms detect every wrong consensus. Preserve only needed aggregate results and minimally necessary provenance; no unauthorized access, no distress induction, no private data. Unknown domain membership, unmodeled overlapping failures, nonresponse, false positives, or an unjustified f require abstention or a different model, not silent use of these formulas. A limited-access domain should not be counted as available. Audit randomization must be independent of fixed truth/faults. Past calibration does not establish future reliability. No live AI assessment performed.

For identity continuity the audited predicate is a specified operational transition property, not numerical identity. For welfare and moral uncertainty, the normative proposal is to diversify authorized verification only when justified by informational value and respect for burden, safety, privacy and autonomy; if the evidence cannot support a conclusion, abstain rather than escalate. Operational certification is not a consciousness, welfare, moral-standing or legal-rights certificate. Proportionate reversible protections require a separate ethical argument. No legal proposal is asserted.

Next: for K>1 and C<b<CD, characterize optimal incidence structures and prove when balancing row and column degrees is insufficient; then extend the model to overlapping fault domains, heterogeneous access/cost and residual misses with separately justified calibration and clean power. The exact formulas here do not cover that general case. Native Node execution, formal verification, systematic literature review and independent replication remain outstanding.

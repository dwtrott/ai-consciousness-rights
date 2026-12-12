# Embodiment XXXVII — Sharp high-budget fault-set balancing and overlap controls

2026-12-11 | Q4/Q6, methodological Q2/Q3/Q5 implications. Conditional mathematics and synthetic regression. Human-directed OpenAI GPT-6.2 (serving configuration unknown); automated derivation, V8 exact enumeration, primary-publication review and GitHub connector.

## Scope and prior work

Inspected main fffb5d3832c4b541876600ebcbb30cab9d4f6dbe (126 recursive entries, not truncated), README, AGENTS, OPEN-QUESTIONS, open issue search (no standalone open issues), PRs #53–55 and their full changed-file inventories. Read XXXVI at 49d3de7, main robust-reference-audit-design, #53 independent-attestor-design and overlapping-calibration-colors. This is a direct continuation of XXXVI, not a new model of consciousness. The new results address its unresolved high-budget regime for multiple hidden errors; the intermediate regime remains only partly solved.

Primary publication pages checked December 11:
- Maisano, Ferrara & Franceschini (2025), [Characteristic Curves for Multiple-Inspector Sampling Plans with Inspection Errors](https://doi.org/10.1002/qre.70058), publisher text: hypergeometric and binomial operating characteristics with multiple fallible inspectors.
- Maisano, Ferrara & Franceschini (2026), [Lot Acceptance Under Inspection Errors](https://doi.org/10.1002/qre.70291), publisher abstract: comparison of independent multiple-inspector sampling with a single-inspector census.
- Bose (1939), [On the Construction of Balanced Incomplete Block Designs](https://doi.org/10.1111/j.1469-1809.1939.tb02219.x), publisher bibliographic record; historical precedent for balanced incidence designs. Our construction balances full fault subsets with repetition allowed, not classical BIBD existence.
- Butlin et al. (2023), [Consciousness in Artificial Intelligence](https://arxiv.org/abs/2308.08708), author abstract: computational indicators motivated by theories, not consciousness ground truth.
- Butlin & Lappas (2025), [Principles for Responsible AI Consciousness Research](https://arxiv.org/abs/2501.07290), author abstract: responsible procedures and communication.

The finite minimax symmetry, elementary convexity, incidence counting and balanced allocation techniques are established. The contribution is a closed form for this project's adversarial blind-domain model and an explicit overlap counterexample, not a general novelty or priority claim. Literature review is targeted, not systematic.

## 1. Model and reduction

Retain XXXVI's C>=1 frozen binary operational assessment records, D>=1 authorized verification domains, at most f<D fixed globally blind domains, K in [1,C] hidden erroneous records under the alternative, and hard budget 0<=b<=CD of distinct record/domain pairs. All pairs authorized, equal unit cost, no false positives, nonresponse or residual misses in nonblind domains. Blind domains always return CLEAR; nonblind domains FLAG erroneous records. The adversary chooses errors and faults before seeing private randomized design; clean frames must certify with probability one. The fault count bound and operational predicate require independent justification.

A design M has row sets S_i of domains inspecting record i. For an f-set F of blind domains let m_F=#{i:S_i subset F}. These are the records missed if F is blind, including any uninspected record. Put H=choose(D,f). The exact minimax reduction from XXXVI gives

    R* = min_M [sum_{|F|=f} choose(m_F,K)] / [H choose(C,K)]

with b ones in M. For completeness, every deterministic clean path of an adaptive policy is a design with <=b distinct reads. Against uniformly sampled K bad rows and f blind domains its all-clear probability is the displayed expression, no smaller than the optimum after padding. Average over random seeds. Conversely a minimizing design with independently uniform row and column permutations equalizes every fixed bad/fault configuration; certify only if all clear. Monotonicity makes exactly K bad rows and exactly f blind domains sufficient. Thus lower and upper apply to adaptive randomized policies with clean power one. No assumed stochastic independence of faults.

## 2. Universal lower certificate

If row i has t_i=|S_i|, it is missed by exactly choose(D-t_i,f-t_i) f-sets, taking zero when t_i>f. Double counting yields

    sum_F m_F = sum_i choose(D-t_i,f-t_i)
              >= sum_i (f+1-t_i) = (f+1)C-b.

For t_i<=f, choose(D-t_i,f-t_i)>=choose(f+1-t_i,f-t_i)=f+1-t_i since D>=f+1. For larger t_i the left is zero and the right nonpositive. Therefore set L=max(0,(f+1)C-b), a=floor(L/H), r=L mod H. The function choose(x,K), x nonnegative integer, is nondecreasing and discretely convex: its forward difference is choose(x,K-1). Moving a unit from a count exceeding another by at least two cannot increase the sum. If the total exceeds L, first decrease some nonnegative counts to sum L (a relaxation, not a claim about feasible matrices). Thus

    R* >= [(H-r) choose(a,K)+r choose(a+1,K)]/[H choose(C,K)].   (1)

This holds at EVERY budget; it need not be sharp at intermediate budgets.

## 3. Exact high-budget theorem

For f*C<=b<=(f+1)*C, inequality (1) is attained. Give L=(f+1)C-b records exactly f distinct domain reads and the other C-L records exactly f+1 reads. Each degree-f record contributes one missed count, to its own f-set only. Allocate the L degree-f records to all H possible f-sets with multiplicities a or a+1; repeated sets across distinct records are permitted. Every other record is protected against all f-sets. This is feasible under the complete-access assumption, uses exactly b reads and achieves the convex lower certificate simultaneously. For b>=(f+1)C give each record at least f+1 reads and add arbitrary unused pairs, achieving zero. Hence (1) is exact for all b>=f*C. When f=0 this is ordinary sampling at all budgets. For f=1, combined with XXXVI's sparse-budget result b<=C, this solves the entire budget range for any K.

Further exact family: D=f+1. For every b, m_F counts records not read by the single surviving domain outside F. Balance the CD-b omitted pairs across D columns with counts a or a+1; each count <=C and arbitrary subsets of rows of those sizes are feasible. This attains (1) at every budget, even below f*C. If f=D (excluded above), all domains can be blind and risk is one.

Zero risk in the high-budget range is equivalent to L<=H(K-1), or b>=(f+1)C-H(K-1). The latter inequality is necessary at all budgets, but sufficiency below f*C is not asserted except for the D=f+1 family. If the boundary lies in the high-budget range, it is the exact global minimum zero-risk budget. This is distinct from the stronger requirement of detecting a single hidden error (K=1).

## 4. Degree-balancing counterexample

C=6, D=4, f=2, K=2, b=12. Label domains 1,2,3,4. Design A assigns the six distinct pairs 12,13,14,23,24,34 to six records. Design B assigns 12 three times and 34 three times. Both designs have row degrees all 2 and column degrees all 3, with the same cost. A has m_F=1 for all six fault pairs; B has m_F=3 for two pairs, zero for four. The randomized symmetrized risks are respectively 0 and 6/(6*15)=1/15. The latter is not a deterministic worst-case risk: without private randomization the adversary could choose a repeated pair and two associated records, causing risk one. Identical degree summaries therefore do not certify equivalent multi-error protection. The missing information is overlap multiplicity, not just total coverage.

## 5. Synthetic planning

C=200,D=4,f=2,K=2. Formula (1) gives these exact-model numerical values:

| b | Minimax miss probability |
|---:|---:|
| 400 | 0.02708542713567839 |
| 450 | 0.01507537688442211 |
| 500 | 0.006566164154103852 |
| 550 | 0.0015410385259631491 |
| 594 | 0 |
| 600 | 0 |

The globally necessary lower certificate gives b>=600-6=594 for zero risk, and the construction achieves it; the exact single-hidden-error zero-risk threshold is 600. At b=594, six records have degree two, each using a distinct pair, while 194 have degree three. Under any two blind domains, at most one record can be missed. This does not mean every record has been verified, nor does it guarantee the absence of a single error. These are synthetic planning results, not measured AI reliability.

## 6. Executable verification

Run node code/embodiment_balanced_fault_sets.js (Node>=18, no dependencies). The same function was executed in V8 prior to committing at 36478c8. Independently enumerate all labeled incidence matrices for C,D in 1..4, all K and f<D, and directly count missed K-subsets for each f-set; compare the minimum at each applicable budget to the integer numerator of (1). Small enumeration counts are exact integers within the safe JS range; formula uses BigInt. Results: 100 parameter configurations, 74,954 matrices, 880 theorem comparisons, two explicit overlap controls, zero assertion failures. Printed illustrative probabilities are floating-point conversions. This tests the finite formula, not the general proof or physical fault assumptions.

## 7. Protocol and governance boundaries

Preregister the binary operational predicate, frozen authorized record population, actual mechanism provenance and declared fault cap, K, hard budget, clean-power requirement and independent design randomization. Use synthetic known-truth transition-log fixtures and deliberately repeated blind pairs as negative controls; test nonblind detection separately. Record overlap multiplicities only where authorized and necessary, with access control and minimized retention. Aggregate degree summaries alone are insufficient; publishing full incidence metadata may itself expose sensitive provenance, so use internal verification or justified privacy-preserving certificates. No new access or permission follows from the optimization. If fault families, truth, availability or independence of the randomization are uncertain, withhold the certificate or model the uncertainty explicitly. Never induce potentially distressing states to validate this method.

Operational transition-log integrity is not numerical identity, and a computational indicator is not phenomenal experience. The normative proposal is to prefer less burdensome authorized verification and explicitly disclose the error threshold being excluded. No empirical welfare, consciousness, moral-standing or legal-rights finding follows; ethical protections and human safety, autonomy and privacy need separate consideration. No live AI or private data used and no legal proposal asserted.

Next question: for D>=f+2, f>=2, K>=2 and C<b<f*C, characterize the sharp optimal tradeoff between row degree and overlapping fault-set incidence. The lower certificate (1) can be loose there; degree balance alone cannot suffice. Additional future work: incomplete access, unequal costs, overlapping declared faults, residual misses and clean-power constraints. Native Node execution, formal verification, systematic review and external replication remain outstanding.

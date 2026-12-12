# Embodiment XXXVIII — Exact two-blind-domain frontier by discrete water filling

2026-12-11 | Q4/Q6, methodological implications for Q2/Q3/Q5. Conditional mathematics and synthetic exact regression. Human-directed OpenAI GPT-6.2 (serving configuration unknown); automated derivation, V8 enumeration, primary-publication review, GitHub connector.

## Scope and sources

Inspected main fffb5d3832c4b541876600ebcbb30cab9d4f6dbe (126 recursive entries, untruncated), README, AGENTS, OPEN-QUESTIONS, open issues (only PRs #53–55), all three complete PR changed-path inventories, and PR #55 head 643b0348779a06caa7769a0ab5c111c377328793. Read XXXVI and XXXVII, main robust-reference-audit-design and #53 overlapping-calibration-colors. This directly resolves XXXVII's remaining intermediate budget range for exactly the fault cap f=2; no claim for larger caps. Related prior art checked December 11:

- Federgruen & Groenevelt (1986), [The Greedy Procedure for Resource Allocation Problems](https://doi.org/10.1287/opre.34.6.909), publisher abstract: discrete concave allocation and optimal greedy procedures; ordinary separable marginal allocation is established.
- Maisano, Ferrara & Franceschini (2025), [Characteristic Curves for Multiple-Inspector Sampling Plans with Inspection Errors](https://doi.org/10.1002/qre.70058), publisher text: inspection error, hypergeometric operating characteristics, aggregation; their stochastic inspection model differs from our fixed adversarial shared-blindness contract.
- Maisano et al. (2026), [Lot Acceptance Under Inspection Errors](https://doi.org/10.1002/qre.70291), publisher abstract: comparing multiple independent inspectors to single-inspector censuses.
- Butlin et al. (2023), [Consciousness in Artificial Intelligence](https://arxiv.org/abs/2308.08708), author abstract: computational indicators motivated by competing theories, not validated consciousness labels.
- Butlin & Lappas (2025), [Principles for Responsible AI Consciousness Research](https://arxiv.org/abs/2501.07290), author abstract: responsible research procedures and communication.

Finite group symmetry, convex smoothing and discrete resource allocation are established. The contribution here is the project-specific row-normalization and singleton-balancing proofs, and resulting exact three-level formula. No priority claim or systematic review.

## 1. Contract and minimax reduction

Retain XXXVI/XXXVII: C>=1 frozen binary operational records; D>=3 equally costly verification fault domains, at most two fixed globally blind; 1<=K<=C hidden erroneous records under the alternative; hard budget 0<=b<=CD distinct authorized record/domain reads; complete access to those pairs; clean power one. Nonblind domains flag every bad record, blind domains always clear, no false positives, nonresponse or residual errors. The adversary fixes the bad and blind sets before private audit randomization. These are assumptions, not empirical findings.

Each row set S_i is the domains assigned to record i. For each two-element fault set F define m_F=#{i:S_i subset F}, including empty rows. Let H=choose(D,2) and use choose(x,k)=0 for 0<=x<k. By the earlier reduction the exact minimax false-certification probability is

    R* = min_M sum_F choose(m_F,K) / [H choose(C,K)].

For completeness: each seed of an adaptive clean-certifying policy follows a clean path of at most b distinct pairs, and certifies alternatives yielding that same path. Averaging against uniform K bad records and two blind domains gives at least the minimum displayed numerator, padding unused pairs if necessary. Conversely, independently uniformly permute record and domain identities of a minimizing design and certify only if all clear. This makes the risk constant for every fixed K-set and two-set, and monotonicity handles larger bad sets and smaller fault sets. Thus adaptive policies cannot improve the value under this contract.

## 2. Row normalization theorem

For C<=b<=2C there exists an optimal design with exactly s=2C-b singleton rows and p=b-C pair rows, no empty or protected rows.

Proof: take a design with exactly b reads. Replace any degree>3 by degree 3; these rows remain protected from any two blind domains. Restore the original total b by adding unused pairs to rows below degree 3 (possible since b<=2C<=3C and D>=3). No m_F increases. If an empty row remains, some other row has degree>=2 because b>=C. Split its domain set A union B into two disjoint nonempty sets A,B assigned to these two rows. For every F,

    1[A subset F]+1[B subset F] <= 1+1[A union B subset F].

So no m_F increases, budget unchanged, one fewer empty row. Repeat until none remain. If a triple row remains, some singleton row {u} exists, since b<=2C. Replace the singleton and triple by two pairs {u,v},{u,w}, with v,w distinct from each other and u, possible since D>=3. A two-element F cannot contain both pairs; whenever it contains one it contains u. Thus the combined missed count is at most the former singleton contribution, and the former triple contributed zero. The number of reads remains four across these two rows. Repeat until all rows have degree one or two. The counts s,p follow by solving s+p=C and s+2p=b. Each transformation is pointwise nonincreasing in missed counts. This proves existence, not uniqueness or necessity for every optimum.

## 3. Singleton balancing theorem

Let x_u count singleton rows assigned to domain u, and y_uv count pair rows assigned to the unordered pair {u,v}. Then m_uv=x_u+x_v+y_uv; sum x=s and sum y=p. There is an optimum with all x_u differing by at most one.

Proof: if x_u>=x_w+2, transfer one singleton from u to w. For every v other than u,w, base pair counts on edges uv,wv decrease and increase respectively by one; the edge uw and all other edges are unchanged. Treat each disjoint edge pair separately. If y_wv>=1, move one pair row from wv to uv, leaving both final missed counts identical to their old values. Otherwise y_wv=0, so the former final counts on uv,wv differ by at least two in the indicated direction. Keeping the pair allocation unchanged now performs one convex smoothing step on those two final counts. Since choose(m,K) has nondecreasing forward differences choose(m,K-1), this cannot increase their sum. All pair counts stay nonnegative and their total stays p. The singleton move strictly decreases sum_u x_u^2; repeating terminates at balanced x. This proves the joint optimum may use balanced singletons even though the pair allocations must adapt to them.

## 4. Exact formula and algorithm

Write s=Da+r, 0<=r<D. The balanced singleton baseline for the H edges has only three possible values h with multiplicity N_h:

    h=2a:       N_h=choose(D-r,2)
    h=2a+1:     N_h=r(D-r)
    h=2a+2:     N_h=choose(r,2).

For fixed baselines, allocate the p pair rows by raising the smallest current edge counts first (discrete water filling). One proof: each edge offers successive increments with costs choose(m,K-1), nondecreasing in m. Taking a cheapest available increment at each step minimizes the total of p increments, by merging sorted marginal-cost lists; choosing a smallest count is a valid cheapest choice, including ties. This produces an optimum for every K, not just K=2.

Let l be the largest nonnegative integer such that

    W(l)=sum_h N_h max(0,l-h) <= p,

and let e=p-W(l). After reaching the water level, assign the e remaining increments to distinct edges of current count l. By maximality of l there are more than e such edges. The exact risk is

    R* = [sum_h N_h choose(max(h,l),K) + e choose(l,K-1)]
         / [choose(D,2) choose(C,K)].

This is the missing intermediate-budget formula. Together with XXXVI's b<=C and XXXVII's b>=2C formulas, it solves every budget and every K for fault cap two and D>=3. For b between C and 2C, an optimal design can in fact be chosen independently of K. Evaluate W in constant arithmetic operations, find l by binary search on [0,C+1] (W(C+1)>p since each base edge count<=s and s+p=C), and evaluate the constant number of binomial coefficients. Thus O(log C) arithmetic comparisons for the level, plus binomial evaluation; the direct multiplicative binomial algorithm uses O(K) arithmetic operations per coefficient (or fewer via symmetry). This is not a bit-complexity guarantee or a claim of logarithmic explicit schedule construction. Constructing the full randomized schedule costs at least its output size; large numbers should use exact integer arithmetic.

## 5. Negative control: lower certificate not always sharp

Take C=3,D=4,K=2,b=4. XXXVII's universal lower bound uses L=3C-b=5, H=6, hence zero: balanced hypothetical missed counts would be five ones and one zero. Yet the exact optimum is 1/18, not zero. The row-normalization and singleton theorem give two distinct singleton rows and one pair row. Their shared fault pair already conceals both singleton rows; the pair row can fill the remaining empty baseline edge, yielding missed counts [1,1,1,1,1,2]. Thus no randomized audit with this budget and clean power one can guarantee detecting two hidden errors. A fifth read suffices: one singleton and two pair rows placed on different edges not incident to the singleton, yielding no missed count greater than one. This exposes an integrality/incidence obstruction rather than a failure of numerical optimization.

For C=200,D=4,K=2 the full frontier (probabilities, not percentages) includes:

| b | R* |
|---:|---:|
| 200 | 0.24874371859296482 |
| 250 | 0.17239530988274707 |
| 300 | 0.11 |
| 350 | 0.06155778894472362 |
| 400 | 0.02708542713567839 |
| 450 | 0.01507537688442211 |
| 500 | 0.006566164154103852 |
| 550 | 0.0015410385259631491 |
| 594 | 0 |

All examples are synthetic planning under the stipulated contract.

## 6. Reproducibility and limitations

Run node code/embodiment_two_blind_waterfill.js (Node >=18, no dependencies). The code was executed in V8 before committing at 6bf347bc64c20a5aad2495781977171f00a67a6e. Exhaustively enumerate every labeled incidence matrix for C in 1..4, D in 3..6, CD<=16, including all degrees, all budgets and all K. For each design enumerate all blind pairs and directly compute the missed-count objective, then compare the exact minimum numerator to the analytical formulas across all three regimes. Results: 112,568 matrices, 29 (C,D,K) configurations, 339 exact comparisons including 50 strict intermediate cases, one explicit gap fixture, no assertion failures. BigInt used for binomial objective and denominator; small loop counters and base counts are ordinary exact safe integers in tested ranges. Printed planning probabilities are floating-point approximations. First sandbox run reached the report but failed because console was unavailable; the final version guards console and completed all checks. Native standalone Node execution, formal verification, systematic review and external replication outstanding. Code uses Number for dimensions, so arbitrary-size numerical inputs are not guaranteed; mathematical formula is independent of implementation bounds.

## 7. Operational and ethical use

Preregister the frozen authorized frame, known operational truth mechanism, fault-domain provenance and independently justified cap, error threshold K, budget and clean-power rule. Validate with synthetic known-truth transition-log fixtures and the three-record obstruction; retain only necessary provenance and audit data, with authorization and access controls. A domain is a distinct failure mechanism, not a vendor or model name. No increased access, perturbation or intrusive examination is authorized by these mathematical savings. If fault cap or perfect detection is unjustified, abstain or use a more conservative contract. Disclose whether the certificate excludes one error or a larger number; neither is proof of all-record correctness unless that is specifically established.

Identity continuity may motivate independently defined transition-log predicates, but neither passing a predicate nor failing to certify it establishes numerical identity, consciousness, subjective welfare or lack thereof. Normative recommendation: use the least burdensome justified assessment, preserve human privacy and autonomy, and evaluate proportionate reversible protections separately under moral uncertainty. No legal proposal, live AI test, private data or empirical welfare claim.

Next question: for f>=3, D>=f+2 and C<b<fC, can one derive analogous row normal forms and an exact allocation method for the overlapping f-set shadows of lower-degree rows? The f=2 proof uses the fact that a degree-two row contributes to exactly one fault set; this does not hold for pairs when f>=3. Incomplete access, residual errors and heterogeneous costs remain separate open problems.

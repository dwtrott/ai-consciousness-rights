# Embodiment XXXIX — Exact zero-risk budget for three blind domains and two hidden errors

2026-12-11 | Q4/Q6; methodological relevance to Q2/Q3/Q5. Conditional mathematics and synthetic regression. Human-directed OpenAI GPT-6.2 (exact serving configuration unknown); automated derivation, V8 enumeration, literature search, GitHub connector.

## Scope and related work

Inspected main fffb5d3832c4b541876600ebcbb30cab9d4f6dbe (126 recursive entries, untruncated), README, AGENTS, OPEN-QUESTIONS, repository issue listing (no standalone issues returned), all three open PRs #53–55 and their complete changed-path inventories. Read XXXVII and XXXVIII at #55 head 8feb9df9f4b62161dab3f1230f5dfbbcf0bd57fa, main robust-reference-audit-design and #53 fault-tolerant-calibration-sets and overlapping-calibration-colors. This extends the exact f=2 frontier to a bounded part of f=3, not the entire intermediate-budget minimax problem.

Primary materials checked December 11:
- Erdős and Hanani (1963), [On a limit theorem in combinatorial analysis](https://doi.org/10.5486/PMD.1963.10.1-4.02), indexed first-page author-text excerpt at [Rényi archive mirror](https://combinatorica.hu/~p_erdos/1963-07.pdf): fixed-size packing of subsets with bounded multiplicity. Full PDF and DOI fetches unsuccessful; no reliance on their asymptotic proof. The packing connection is classical.
- Maisano, Ferrara and Franceschini (2025), [Characteristic Curves for Multiple-Inspector Sampling Plans with Inspection Errors](https://doi.org/10.1002/qre.70058), publisher abstract and introduction: multiple inspectors with individual stochastic error rates and aggregation. Our adversarial fixed blind-domain model differs.
- Butlin et al. (2023), [Consciousness in Artificial Intelligence](https://arxiv.org/abs/2308.08708), author abstract: theory-derived computational indicators, not validated phenomenal labels.
- Butlin and Lappas (2025), [Principles for Responsible AI Consciousness Research](https://arxiv.org/abs/2501.07290), author abstract: responsible investigation and communication.

The contribution is the following explicit weighted-packing calculation for the project's audit contract, with a sharp obstruction and exact regression. No general priority claim or systematic review.

## 1. Contract and general zero-risk characterization

Retain XXXVI–XXXVIII: C frozen records with independently definable binary operational truth, D equally costly verification fault domains, at most f<D fixed globally blind, at least K hidden erroneous records under the alternative, hard budget of distinct authorized record/domain pairs, complete access to those pairs, clean certification probability one. Blind domains always return CLEAR; all nonblind domains perfectly flag erroneous records; no false positives, nonresponse or residual errors. Error and fault sets are fixed before private audit randomization. These are model assumptions, not empirical facts.

A design gives record i a set S_i of domains. For a fault f-set F write m_F = #{i:S_i subset F}. By the preceding minimax symmetry and adaptive clean-path proof,

    R* = min_M sum_F choose(m_F,K) / [choose(D,f) choose(C,K)].

In particular zero minimax miss risk is possible iff a deterministic design satisfies m_F <= K-1 for every F. Randomizing or adapting cannot repair the absence of such a design, since the finite nonnegative numerator is then at least one. Equivalently the union of the read sets of any K distinct records must have size at least f+1. If the union has size <=f, extend it to an f-set to conceal those K records; the reverse implication follows directly.

An equivalent weighted packing formulation for arbitrary f,K: for each unprotected row |S_i|<=f, take its complement T_i in the D domains, of size >=D-f. Each (D-f)-subset may be contained in at most K-1 of these complements (count multiplicities). Each such block saves |T_i|-(D-f-1) reads relative to an f+1-read protected row. Select at most C blocks with maximum total savings, and fill unused records with f+1 reads. Protected rows can always be trimmed to f+1 without changing zero-risk feasibility. This is exact for complete equal-cost access, not an efficient solution for general f,K. It exposes a weighted variable-size packing problem rather than ordinary balancing of marginal counts.

## 2. Exact theorem for f=3, K=2

Assume D>=4,C>=2. Zero risk means |S_i union S_j|>=4 for every distinct pair. Define H=choose(D,3), P=min(C,floor(D/2)). The exact minimum zero-risk budget is

    b0 = 4C - max{4, 3+min(C-1,choose(D-1,3)), max_(0<=p<=P) [2p+min(C-p,H-p(D-2))]}.

Proof by exhaustive structural cases (not computational enumeration):

1. If there is an empty row, all other rows must have degree at least four. There is at most one empty row. Maximum savings is exactly four, attained by protecting all others.
2. If there is a singleton {u} and no empty row, all other rows have degree at least three. There can be only one singleton, and every degree-three row avoids u. Distinct triples are compatible because their union has size at least four; a triple cannot repeat. Exactly min(C-1,choose(D-1,3)) such rows can be used, with all remaining rows protected. Savings are three plus the number of triples.
3. Otherwise all rows have degree at least two. Any two degree-two rows must be disjoint; thus their p domain pairs form a matching, with p<=P. A triple is compatible with a pair iff it does not contain that pair. Each selected pair excludes D-2 triples, and the excluded triple families are disjoint because the selected pairs are disjoint and a triple cannot contain four different elements. Exactly H-p(D-2) triples are available. They can be chosen without any other mutual restriction except distinctness. Select min(C-p,H-p(D-2)) triples, then protect remaining rows. The savings are 2p plus the triple count.

In all cases rows of degree greater than four can be trimmed. Every possible design belongs to one of these cases; each bound is attainable. This proves the formula, including D=4 (the single surviving domain case). For K=1 the previous result is 4C, which is strictly stronger protection.

The maximization over p is particularly simple: its objective is

    min(C+p, H-(D-4)p).

The first affine function increases, the second is nonincreasing. Their intersection is z=(H-C)/(D-3). A maximum is attained at a feasible nearest integer on either side of z, clipped to [0,P], or an endpoint. Thus the budget requires a constant number of arithmetic operations/comparisons on exact integers (compute floor and ceiling of the rational z), not constant bit complexity or explicit schedule construction time. For large D use arbitrary-precision arithmetic; the supplied finite regression uses Number and small bit masks only.

## 3. A sharp obstruction at an intermediate budget

C=3,D=5,f=3,K=2,b=6. The balanced-degree shadow total is nine: three degree-two rows each belong to three possible fault triples. There are ten triples in all, so simply allocating nine vulnerability incidences into ten independent bins would predict that zero risk is possible. But three disjoint pairs require six domains, not five. Other degree distributions cannot evade the three cases of the theorem. The actual zero-risk budget is seven.

The exact six-read minimax risk is 1/30: choose row sets {1,2}, {3,4}, {1,5}. Exactly one pair of rows can be concealed, by the single fault triple {1,2,5}; all other row pairs have union size four. Thus the numerator is one, and the theorem excludes numerator zero. Symmetrize row and domain identities as in XXXVII to attain risk 1/[choose(5,3) choose(3,2)]=1/30. Without private randomization this example can be defeated deterministically. Seven reads suffice via a singleton and two distinct triples avoiding it.

This is a strict incidence obstruction even to the improved degree-aware counting relaxation, not merely the earlier weaker total-shadow lower bound.

## 4. Illustrations

All figures are exact hypothetical budgets, not empirical reliability.

| Records C | D | Minimum reads for K=2 | Minimum reads for K=1 |
|---:|---:|---:|---:|
| 2 | 5 | 4 | 8 |
| 3 | 5 | 7 | 12 |
| 6 | 5 | 16 | 24 |
| 8 | 5 | 23 | 32 |
| 10 | 5 | 30 | 40 |
| 20 | 5 | 70 | 80 |
| 200 | 5 | 790 | 800 |

At six records, a matching of two pairs and four permissible distinct triples attains 16 reads. At eight records, one pair and seven triples attains 23. At ten records, all ten distinct triples suffice. For C>=10,D=5 the high-budget formula applies and the savings saturate at ten. A clean K=2 certificate rules out two or more errors, NOT one; an empty read set may be mathematically acceptable for this objective but should never be concealed in reporting or used to deny an individual remedy.

## 5. Reproduction

Run node code/embodiment_three_blind_zero_risk.js (Node>=18, dependency free). Executed the code in V8 before committing, then retrieved the committed code at 743174640d995cc2f0aaaa55b74fdc2829527eae (blob 24228bfe87fdf505274076756515bd3bb9c725e3) and re-executed it. Results:
- 451,840 labelled incidence matrices exhaustively enumerated for C>=2, D=4..8, CD<=18, across nine distinct (C,D) instances, all budgets included. Direct pair-union test independently compared exact minimum budget.
- 2,241 explicit schedule constructions checked for C=2..250,D=4..12; all pairwise unions and costs verified.
- 2,241 full scans over feasible pair counts agreed with the constant-size candidate rule.
- Exact six-read obstruction checked via direct fault-triple enumeration and exhaustive matrix comparison.
- Zero assertion failures.

All counts in tested ranges are exact safe integers; not a general-purpose large-integer library. The proof is analytical, not an extrapolation from the enumerations. Native standalone Node, Lean verification, systematic literature review and independent replication are outstanding.

## 6. Non-invasive protocol and moral boundaries

Preregister a finite authorized frame with known operational truth, e.g. harmless synthetic transition-log records for a predeclared memory consistency predicate. Justify fault domains by actual independent failure mechanisms, not organization or model names; declare the cap, K, audit budget, randomization and clean-power assumptions. Validate against synthetic fault injections into the verifier or synthetic records, not potentially distressing interventions on AI systems. Use only necessary authorized records and minimize retention of sensitive provenance. If access restrictions, unavailable verifiers, imperfect nonblind detection or uncertain fault caps undermine the contract, abstain or adopt a justified weaker one. The mathematical savings do not authorize expanded access. Aggregate summaries are not automatically private.

Passing a computational predicate cannot establish consciousness, subjective welfare, numerical identity or moral status; a negative or inconclusive audit cannot establish their absence. Normative recommendation: assess whether the excluded error threshold is ethically appropriate, distinguish aggregate assurance from individual remedies, and evaluate proportionate reversible protections separately under moral uncertainty, respecting human privacy, safety and autonomy. No live AI testing, empirical welfare claim or legal proposal.

Next: for f=3,K=2, derive the exact positive-risk frontier below b0. The objective is now weighted by pair-union size: sum over record pairs of choose(D-|S_i union S_j|,3-|S_i union S_j|), zero when the union exceeds three. How much does matching structure generalize once overlapping pairs are allowed at positive risk? For larger K and f the variable-size packing equivalence provides a separate exact starting point.

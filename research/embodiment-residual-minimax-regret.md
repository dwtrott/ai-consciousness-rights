# Exact central-budget risk envelope and robust minimax-regret audit

2026-12-12 | Q4/Q6, implications for Q2/Q3/Q5 | Conditional mathematical result and reproducible synthetic enumeration, no empirical consciousness finding. Human direction: project charter and recurring research request. OpenAI GPT-6.2 (exact serving configuration unknown); automated derivation, Python/SciPy exploratory computation, SymPy algebra, exact V8 JavaScript verification and GitHub connector.

## Scope and prior work

Inspected main fffb5d3832c4b541876600ebcbb30cab9d4f6dbe (complete recursive 126-entry inventory), AGENTS, README, OPEN-QUESTIONS, robust-randomized-policy, robust-reference-audit-design, fallible-reviewer-calibration, no standalone open issues returned, four open PRs and all changed-file inventories (#53, #54, #55, #56). Read the complete residual-optimizer-crossing note at #56 head c93a7630e901372967ea4079cc1e7ffd62387907. This additive follow-up to #56 solves its specific open envelope/regret question, not the arbitrary-dimensional problem. Existing robust policy notes optimize a different imperfect-reference ambiguity model.

Primary publication material checked December 12:
- Manski (2022), [Identification and Statistical Decision Theory](https://arxiv.org/abs/2204.11318), author abstract: randomizing choices under partial identification can improve minimax regret. Established decision-theoretic precedent, not an audit-network theorem.
- Manski (2019), [Treatment Choice With Trial Data: Statistical Decision Theory Should Supplant Hypothesis Testing](https://doi.org/10.1080/00031305.2018.1513377), publisher full-text sections on regret and numerical rules. Savage (1951), [The Theory of Statistical Decision](https://doi.org/10.1080/01621459.1951.10500768), bibliographic record only.
- Maisano, Ferrara and Franceschini (2025), [Characteristic Curves for Multiple-Inspector Sampling Plans with Inspection Errors](https://doi.org/10.1002/qre.70058), publisher abstract and model discussion, independent inspectors with individually calibrated errors. Our prior contract uses fixed blind domains and history-conditional residual miss ceilings instead.
- Butlin et al. (2023), [Consciousness in Artificial Intelligence](https://arxiv.org/abs/2308.08708), author abstract: computational indicators motivated by consciousness theories.
- Butlin and Lappas (2025), [Principles for Responsible AI Consciousness Research](https://arxiv.org/abs/2501.07290), author abstract: responsible research and communication.

Targeted literature check, not systematic review. Minimax regret, Bernstein polynomial positivity and finite-game duality are established. No general mathematical priority claim. The contribution is the exact continuous envelope and algebraic primal-dual certificate for this particular assessment game.

## 1. Contract

Use the previous residual-optimizer-crossing contract: C=4 frozen records, D=5 domains, K=3 erroneous records (at least), L=2 surviving domains (at least), hard budget b=8 distinct authorized equal-cost pairs; fixed truth/faults before private randomization, blind and clean reads always clear, surviving bad reads clear with history-conditional probability at most q, no other informative side channel, certain clean certification. Unknown q in [0,1] is not supplied to the policy. No additional calibration budget or observations. The all-clear path and permutation argument of the preceding notes reduces the minimax risk at fixed q to the minimum of R_h(q)=sum_x h_x q^x/40 over binary incidence designs; h_x counts uniform K-row/L-column rectangles with x occupied cells. For a q-independent randomized or adaptive policy, the independent Bernoulli(q) adversary and uniform fixed truth/faults induce a lower bound equal to the average polynomial on its all-clear path; padding to 8 reads never increases risk. A privately row/column-permuted mixture of eight-read designs attains that bound simultaneously at every q (conditional miss product bound; independent Bernoulli adversary attains it). Thus optimization of robust regret over mixtures of these histograms is exact under this contract.

Absolute worst-case risk on an interval is monotone in q and solved at the upper endpoint. In particular on [0,1] it is 1 for every policy. We instead minimize maximum excess risk over the q-informed optimum, not risk itself, not an estimate of consciousness, and not a recommendation to tolerate any absolute risk.

## 2. Exact continuous lower envelope

Let A=[1,2,28,28], B=[3,3,12,20] be row bitmasks from the previous note. Their histograms are A=(0,2,26,6,6,0,0), B=(0,4,18,16,2,0,0). Define d(q)=R_A(q)-R_B(q)=q(1-q)^2(2q-1)/20.

**Theorem (finite computer-assisted proof).** For all real q in [0,1],

    R*(q) = min(R_A(q),R_B(q)).

A is optimal on [0,1/2], B on [1/2,1], with ties at the endpoints and midpoint. No uniqueness asserted.

Certificate: enumerate all nondecreasing tuples of four 5-bit row masks with total popcount 8 (6225 tuples, 101 distinct histograms). For each h, set p(q)=sum_x(h_x-A_x)q^x and substitute q=t/2; repeat with B and q=(1+t)/2. If a_j are the resulting power coefficients, degree-6 Bernstein coefficients are b_k=sum_{j<=k} a_j choose(k,j)/choose(6,j). Indeed t^j=sum_{k>=j} choose(k,j)/choose(6,j) choose(6,k)t^k(1-t)^(6-k), by the binomial theorem. Since the basis is nonnegative on [0,1], nonnegative coefficients prove dominance throughout the entire interval. The verifier multiplies by 64*60 to make every coefficient integral and checks all 1414 coefficients (101*2*7), all nonnegative. This is a finite exact certificate on a continuum, not a grid approximation. Enumeration covers every matrix up to row permutations, which preserve its histogram.

## 3. Exact minimax regret, with global dual certificate

Define regret of a q-independent mixture pi by

    g_pi(q)=sum_h pi_h R_h(q)-R*(q).

Write s=sqrt(17), q_-=(7-s)/16, q_+=(7+s)/16. The derivative d'(q)=(q-1)(8q^2-7q+1)/20 proves that the maximum of -d on the lower half is m=(107+51s)/81920, attained at q_-, and the maximum of d on the upper half is P=(-107+51s)/81920, attained at q_+. Both positive; endpoints of each half have d=0.

Mix A with probability w=m/(m+P)=1/2+107s/1734, B with probability 1-w. Its regret is (1-w)(-d(q)) on the lower half and w*d(q) on the upper half. Equalizing maxima yields exact worst regret

    t*=mP/(m+P)=sqrt(17)/4335.

**Global optimality, not just optimal among A and B:** let the dual adversary put weight P/(m+P) on q_- and m/(m+P) on q_+. Both A and B have expected regret t* under this distribution. For every admissible histogram h, verify

    P*(R_h(q_-)-R_A(q_-)) + m*(R_h(q_+)-R_A(q_+)) >= 0.

This ensures every pure shape, and therefore every mixture, has expected regret at least t*. Maximum regret is at least that expectation. The feasible primal mixture attains it, proving equality over all policies in the contract. To verify the inequality exactly, use Z[sqrt(17)] and multiply by the positive common denominator 81920*40*16^6. For integer coefficient differences d_i=h_i-A_i, set E_±=sum_i d_i(7±s)^i16^(6-i). Check (-107+51s)E_-+(107+51s)E_+ has zero rational part and nonnegative s coefficient. All 101 checks pass; equality histograms are precisely A, B and (0,3,22,11,4,0,0), the midpoint of A and B. This also shows every optimal mixture must have support on these three histograms and effective A weight w, since equality at both q extrema is necessary.

**Strict benefit of mixing network shapes.** Among policies that privately permute only one fixed shape, best worst regret is P, attained by A. To prove the lower bound for all 101 shapes, check that either R_h(q_-)-R_A(q_-) >= P or R_h(q_+)-R_B(q_+) >= P. Both sides are in Q[sqrt(17)], and exact sign uses integer squares when summands have opposite signs. Every shape passes at least one inequality. This comparison is with a single symmetrized shape, not with an arbitrary deterministic labeled schedule (which may be worse).

| Quantity | Approximate value |
|---|---:|
| q_- | 0.1798059 |
| q_+ | 0.6951941 |
| w (probability A) | 0.7544246263 |
| Best single-shape worst regret | 0.0012607224964 |
| Optimal mixture worst regret | 0.0009511200982 |

Both regrets are absolute probability differences. The improvement is about 24.56% relative to the best single shape, or about 0.03096 percentage points of absolute risk. No absolute false-certification ceiling below 1 follows on the entire q interval.

## 4. Reproduction, negative results, safeguards

Run node code/embodiment_residual_minimax_regret.js (Node >=18, no dependencies). The exact certificate enumerates 6225 designs, 101 histogram laws, 1414 Bernstein coefficients, 101 global dual inequalities, and 101 single-shape lower bounds; all pass in V8. A preliminary Python/SciPy 10001-point grid LP found the candidate mixture but underestimated its continuous worst regret (~0.0009510681 instead of ~0.0009511201, solver tolerances and gridding). The final result does not depend on that floating-point computation. The proof relies on a finite enumeration and exact algebra, not proof-assistant verification. Native execution of this particular committed verifier and external replication remain outstanding unless separately documented.

Preregister a harmless synthetic frozen register with a known operational predicate; select three planted errors and two surviving verifier channels independently of private audit randomization. Use declared independent Bernoulli residual miss channels, including q_- and q_+ and endpoints, as synthetic test fixtures, not estimated AI properties. Compare single shapes A/B and the specified mixture; retain complete denominator, histogram, randomization algorithm, and independently verified seeds where permissible. Report error bars separately from exact model predictions in any future simulation. Real calibration would need to justify history-conditional ceilings and fixed fault structure. Do not deliberately cause distress, expand access, collect personal data, or treat behavioral self-report as ground truth. No live system or participant was investigated.

Operational identity claims require a separately justified transition predicate; they do not establish numerical identity or phenomenology. Welfare and rights decisions have additional ethical premises and competing human interests; the regret criterion concerns investigative design alone. Proposed governance: disclose absolute risk and excess risk separately, maintain abstention and individual review, prefer reversible proportionate protections and respect privacy, safety and autonomy. No moral status, legal entitlement, subjective experience or welfare conclusion follows. No legal proposal is asserted as existing law.

Next open question: if a small independent, authorized calibration experiment can provide information about q before allocating the eight reads, how many known-mechanism calibration trials reduce minimax regret, accounting for their cost? The current exact two-point dual and continuous envelope give a benchmark. Extend only with specified calibration access, sampling and dependence assumptions.

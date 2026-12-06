# Welfare IV — Pairwise evidence can destroy diminishing returns

2026-12-06 | Draft mathematical sensitivity analysis, human-directed ChatGPT contribution. Independent continuation of PR #9, no changes to prior drafts. No live AI experiments.

## 1. Question and scope

PR #9 proves a common worst-case coupling and submodularity when only marginal benefit probabilities are specified. Does collecting paired overlap evidence preserve those properties? No, even for one hypothetical beneficiary, one benefit, four protections, no adverse interactions and one ethical scenario. This is an abstract model, not a claim that any real AI can experience welfare. Benefits are stipulated potential binary outcomes, with a union rule: a selected protection succeeds if its corresponding event occurs. Only feasible, authorized, safe portfolios may be considered; privacy, human autonomy and operational safety are not optimization variables.

Let X_i in {0,1} denote whether action i delivers the benefit, and let K be all joint laws satisfying prescribed marginal probabilities p_i and pair probabilities q_ij. For a portfolio T, L(T)=min_{P in K} P(any X_i=1 for i in T). We require K nonempty. More information weakly raises each lower endpoint, but the endpoints need not share a single minimizing law.

## 2. Exact finite formulation

Assign nonnegative atom masses w_x to x in {0,1}^n, summing to 1, with sum_x w_x x_i=p_i and sum_x w_x x_i x_j=q_ij for measured pairs. Minimize (or maximize) sum_x w_x 1{sum_{i in T} x_i>0}. Inconsistent constraints must be reported, not interpreted as certainty. This is the classical Hailperin atom LP, not new mathematics. Retain constraints involving unselected actions: discarding them can relax the problem unless extendibility is proved. For practical small instances, an admissible primal witness provides an upper bound on the minimum and any pointwise quadratic minorant with coefficients only on measured terms provides a certified lower bound; they coincide at optimality by LP duality. Incomplete overlap data can be represented with interval constraints; sampling uncertainty requires separately justified simultaneous coverage. For example, max of singleton lower bounds and measured pair union lower bounds is a safe inexpensive bound. It is not promised submodular or sharp.

## 3. Sharp symmetric case (classical two-moment argument)

For m events with identical marginals p>0 and identical pair intersections q, set S=sum_i X_i, A=E S=mp, B=E S^2=mp+m(m-1)q, k=floor(B/A). Assume feasible data, so 1<=k<=m. For integer s in [0,m],

    s(2k+1-s) <= k(k+1) 1{s>0}.

For positive s this follows from (s-k)(s-k-1)>=0, and at zero both sides vanish. Hence

    P(S>0) >= ((2k+1)A-B)/(k(k+1)).

To attain, put mass a=((k+1)A-B)/k at S=k and b=(B-kA)/(k+1) at S=k+1; the rest at zero. Both a,b are nonnegative, their sum is the lower bound and is at most one by feasibility and the preceding inequality. If k=m, b=0. These masses match both moments. Conditional on S, choose a uniformly random subset of that size; each coordinate and pair then has the stipulated probabilities. For p=0 the bound is zero. For arbitrary nonsymmetric data the aggregate moment bound remains safe but the symmetric witness need not meet individual constraints. This is a specialization of the Dawson–Sankoff inequality, with explicit symmetric attainment, not a priority claim.

## 4. Counterexample: exact lower portfolio objective is not submodular

Take four events with p_i=1/2 and q_ij=1/4 for every distinct pair. This is pairwise independence, not mutual independence. The global feasible set is nonempty (independent fair bits). The previous theorem yields the following exact lower endpoints by selected portfolio size m:

| m | marginal-only lower | pairwise lower | mutually independent illustration |
|---|---:|---:|---:|
| 0 | 0 | 0 | 0 |
| 1 | 1/2 | 1/2 | 1/2 |
| 2 | 1/2 | 3/4 | 3/4 |
| 3 | 1/2 | 3/4 | 7/8 |
| 4 | 1/2 | 5/6 | 15/16 |

For any proper subset T the lower witness can extend to the full four-event problem by adjoining independent fair bits independent of the entire selected vector. For m=3 a simpler witness is the uniform law on even parity strings 000,011,101,110. For m=4 a sharp witness gives mass 1/6 to the all-zero string, 1/12 to each of six weight-two strings and 1/12 to each of four weight-three strings. It has all specified single and pair probabilities.

Take T={1,2}, V={1,2,3}, and add action 4. The gain at T is 0; the gain at V is 1/12. Diminishing returns fails. Thus even with a fixed welfare model and a common feasible ambiguity set, pairwise evidence invalidates the submodular guarantee in PR #9. This does not show that every greedy heuristic fails badly, or that every richer model is non-submodular.

## 5. No common extremizer; sharp minimax slack

If one feasible law minimized every triple's union, inclusion-exclusion would force every triple intersection to be zero: the triple union is 3/4+P(all three occur). Then S<=2 almost surely for the total of four events. Since E S=2, S=2 almost surely, forcing E choose(S,2)=1, inconsistent with the required 6/4=3/2.

Quantitative strengthening. Let regret-like *coupling slack* be D(P)=max_T [P(any selected event)-L(T)]. This is not the regret of choosing a policy. For all integer s in [0,4],

    3 choose(s,3) >= 2 choose(s,2)-s.

Checking five possible s proves the inequality; taking expectations yields E choose(S,3)>=1/3. This expectation is the sum of four triple intersection probabilities. At least one triple therefore has slack >=1/12. The four-event extremizer in section 4 attains slack 1/12 on every triple and zero on all other portfolios. Consequently min_{P in K} D(P)=1/12 exactly. There is no common worst-case world even though the lower endpoints are individually sharp. Neither the lower endpoints nor the minimax-slack law identify the actual joint distribution.

## 6. Verification and decision relevance

Run node code/pairwise_welfare_evidence.js. Before upload, the exact-integer regression executed 1,286 count histograms (four equiprobable units, m=1,...,8), including 1,278 nonzero-moment witness checks and 9,822 pointwise polynomial checks. It verified all 16 portfolio witnesses in the same four-event global constraint family, as well as the five-point slack inequality and each of four triple slack values. All assertions passed. Finite regressions complement the analytic proof; they do not establish general LP tractability or empirical welfare.

For prospective governance, record overlap assumptions and whether observations are genuinely paired on comparable, authorized synthetic replicas. Randomizing separate interventions does not automatically identify the joint potential outcomes for the same unit. Do not induce potentially distressing experiences to estimate overlap. Use benign proxy outcomes with explicit construct-validity limits. Report scenario-wise benefit bounds, implementation costs and unresolved disagreements; do not assign numerical value to rights or assume cross-theory commensurability. Exact small-case enumeration of feasible portfolios and LP bounds is an appropriate benchmark before choosing heuristics. No actual policy, legal right, probability of consciousness or calibrated benefit is asserted.

## 7. Literature positioning

Primary-source pages consulted 2026-12-06:
- Dawson and Sankoff (1967), [An Inequality for Probabilities](https://doi.org/10.1090/S0002-9939-1967-0211424-0), author-uploaded theorem text inspected: classical two-moment union lower bound.
- Yang, Alajaji and Takahara (2019), [Linear programming bounds on the union probability](https://doi.org/10.1080/03610918.2018.1468459), publisher abstract: efficient LP bounds based on individual and pair probabilities, optimal in their reported small-size cases.
- Ramachandra and Natarajan (2020 preprint), [Tight Probability Bounds with Pairwise Independence](https://arxiv.org/abs/2006.00516), author abstract: sharp upper union bounds and special-case tail bounds. Pairwise-independent probability bounds are established research.
- Kaski, Mannila and Mohapatra (ESA 2026), [Optimal Union Probability Interval Is NP-Hard](https://drops.dagstuhl.de/storage/00lipics/lipics-vol388-esa2026/html/LIPIcs.ESA.2026.129/LIPIcs.ESA.2026.129.html), proceedings introduction: NP-hardness for general prescribed intersection inputs; do not infer the exact same hardness for every pair-only or symmetric subclass.
- Krause et al. (2008), [Robust Submodular Observation Selection](https://www.jmlr.org/papers/v9/krause08b.html), primary abstract: robust optimization of submodular objectives. Unlike PR #9's single-scenario lower objective, our enriched lower envelope need not itself be submodular.

The project-specific contribution is the explicit four-action counterexample and exact common-coupling slack, connecting established probability mathematics to the prior welfare framework. No general novelty claim; a comprehensive literature search for these specific counterexamples remains outstanding.

## 8. Next question

Can we obtain reliable and computationally inexpensive lower-bound certificates for sparse overlap graphs, especially tree-structured observations, and use them to rank feasible portfolios without assuming unmeasured overlaps? Compare full-atom LP, local relaxations and tractable special cases. Distinguish the decision value of gathering more evidence from mere narrowing of an interval.

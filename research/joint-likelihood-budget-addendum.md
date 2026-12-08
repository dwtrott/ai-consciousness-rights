# A shared likelihood-loss budget and certified countermodels

2026-12-08 | Q4/Q5 | Third addendum to PR #52, building on #50/#51 and the rational and joint-affine addenda. Mathematical and synthetic results, not consciousness evidence.

## Question

Is the negative joint-affine benchmark attributable solely to optimization? We enclose the minimum of the original joint likelihood problem from both sides. The significant negative finding is that in the selective n=2000, Gamma=4 fixture, a feasible adverse world has an effect below zero even when the full joint likelihood region is enforced. Thus no exact optimizer of this particular region and calibration cap can certify positivity on those counts. This is not a statement about the true generating effect, which is positive, or about all valid statistical procedures.

Primary sources checked December 8: Lindon and Malek (2022), [Anytime-Valid Inference for Multinomial Count Data](https://proceedings.neurips.cc/paper_files/paper/2022/hash/12f3bd5d2b7d93eadc1bf508a0872dc2-Abstract-Conference.html), proceedings abstract; Wasserman, Ramdas and Balakrishnan (2020), [Universal inference](https://doi.org/10.1073/pnas.1922664117), article text including Theorem 1 and the full-likelihood prior-mixture construction; Butlin et al. (2026), [Identifying indicators of consciousness in AI systems](https://doi.org/10.1016/j.tics.2025.10.011), publisher text. The statistical constructions are established. The bounded contribution is a reproducible shared-budget enclosure and adverse-world witness for our project's fixtures. No exhaustive novelty or priority claim.

## Model and region

Retain the previous joint region per fixed-size iid arm: P_p(c) >= .02 Q(c), Q(c)=1/choose(n+K-1,K-1). Its simultaneous coverage with two arms and a .01 calibration event is at least .95 by the same Markov and union-bound argument as the previous addendum. Calibration bounds total unconditional completed-reference disagreement in the two arms by B=2 times a one-sided Chernoff upper confidence bound from balanced iid calibration, under exact transport. No empirical estimate of Gamma or actual consciousness endpoint is implied.

Use oriented outcomes, so effect = sum of two oriented true positive means minus one. For the reused symmetric count fixtures the arms have identical observed counts, but the underlying arm distributions and allocations need not be equal. Three strata are observed, the first with no completed reference counts, the other two with positive completed counts. Keep all nine observational categories in the confidence region. The completely unverified fixture is separately solved exactly. General asymmetric counts are not implemented.

In each active cell write q for cell population mass, t for completion probability, p for positive report fraction among completed cases, m=q*t, and d for adverse completed-reference disagreement mass. For finite Gamma>=1 let f(s)=s/[Gamma-(Gamma-1)s]. If m>0 then true positive mass in the cell is at least

    H(q,m,s) = m*s+(q-m)*f(s),  s=max(0,p-d/m).

This follows from the #50 selection cross-product bound and completed true positive mass >= m*p-d. For fixed s, H is nondecreasing in q and m because 0<=f(s)<=s. For q>=m, H also increases with s. Thus substituting simultaneous lower q,m,p and upper d (with q_L>=m_L) gives a lower score. Zero lower completed mass or an inactive cell can safely receive zero contribution. We use the exact same endpoint and error assumptions as the previous joint study, with a finer outward calibration grid.

## One common likelihood budget

Let z=.02 Q(c)/P_phat(c). Factor the likelihood ratio P_p(c)/P_phat(c) into binomial likelihood ratios: a stick-breaking split of inactive versus active mass, a split of the two active masses, completion within each active cell, and reference positivity conditional on completion. A completion factor for the inactive stratum is omitted (its ratio is <=1); hence the product of the six retained factors is at least z whenever the original full region holds. Each retained factor r_i is in (0,1]. Define integer loss bins

    b_i=floor(-log_4 r_i),    L=floor(-log_4 z).

Then sum_i b_i <= L and r_i > 4^(-b_i-1). The latter implies a lower bound for the corresponding conditional probability by inverting its binomial likelihood ratio at tolerance 4^(-b_i-1); use complementary probabilities to obtain upper bounds. All root proposals are checked by exact integer powers, and lower roots are rounded outward. Thus all six factors spend a single discretized likelihood budget, instead of each receiving the entire arm budget. Rounding relaxes the continuous problem: at most two bits of likelihood loss per retained factor can be lost. This is not an exact enforcement of the continuous budget.

For each pair of mass-split bins, form lower masses for each active stratum by multiplying lower stick-breaking factors (the two complementary split endpoints need not be simultaneously attainable; this is an additional relaxation). For each cell, each remaining budget l, and each integer error allocation e, minimize its conservative H over all completion and report bin splits totaling l. Combine the cell tables by min-plus convolution over both resources and minimize over the mass-split bins. Using all L bins is safe because lower roots are nonincreasing as the budget increases. For actual d_i choose e_i=ceil(D*d_i), D=1024; for the four active cells in both arms sum e_i <= floor(D*B)+4. The latter is conservative even if inactive cells also have errors. Combine the two arm tables over that common rounded error budget. The score grid S=16384 rounds q,m,s,f and final H down. The cell code deliberately subtracts an extra score unit when flooring s. Hence the resulting lower endpoint l is <= V, the infimum of true effect over the original joint regions and shared error budget. Intermediate integer products in the fixed fixtures are far within int64 range; arbitrary large inputs are outside the tested domain.

## Feasible upper witness

To bound V from above, keep cell masses and completion fractions at their empirical values and set zero true positives in the inactive stratum (completion mass zero there; cross-product selection imposes no constraint). For each split of L loss bins between the two active reference-positivity factors, propose a rational probability near the corresponding lower root. Accept only if the exact binomial likelihood ratio is >=4^(-b), otherwise use the empirical fraction. The product is >=4^(-L)>=z; all other ratios are 1. This constructs a point in the full multinomial region, not merely the rounded relaxation. Use the same observable candidate for each arm and choose adverse error allocations totaling at most B/2 per arm (eight equally spaced allocation steps). Completed positive truth is m*p-d, d capped at m*p; missing positives are (q-m)*f(p-d/m), attaining the lower selection boundary. These are feasible latent worlds for the continuous population model. Compute the resulting effect with exact fractions and take the smallest feasible value u. Therefore l<=V<=u. The upper endpoint bounds the MINIMUM, not the true operational effect. If u<=0, even a perfect optimizer cannot obtain a strictly positive lower certificate from this confidence set; it does not prove the actual effect is negative. If l<=0<u, the sign of the minimum remains unresolved.

## Results and reproduction

Run python code/joint_likelihood_budget.py (Python 3.10+, NumPy). Executed locally in native Python on the four previously published deterministic count fixtures. The initial V8 attempt at a finer-grid implementation exceeded its execution limit and was not committed; replaced with a NumPy integer-table implementation and two-bit bins. No new observations.

| Counts per arm | Gamma | Previous joint affine lower | New lower l | Feasible upper u |
|---|---:|---:|---:|---:|
| High coverage 2000 | 1 | +.54561 | +.46710 | +.74886 |
| High coverage 2000 | 4 | +.48750 | +.42969 | +.69475 |
| Selective 2000 | 1 | -.36280 | +.13141 | +.29319 |
| Selective 2000 | 4 | -.64696 | -.27875 | -.16364 |
| Selective 8000 | 1 | -.03217 | +.34595 | +.45735 |
| Selective 8000 | 4 | -.45553 | -.03198 | +.05697 |
| Zero reference 2000 | 1 or 4 | -1 | -1 | -1 |

Values displayed rounded; exact fractions printed by code. The new calibration cap for selective 2000 is B=112/16384; for selective 8000 it is 66/16384. At Gamma=4 and n=2000 the exact feasible upper witness has effect -183248349466687/1119810363392000, strictly negative. At n=8000 the remaining optimization enclosure straddles zero (exact l=-131/4096 and u=8170726769883/143429432115200). The factorized method already certified the n=8000 fixture; these are different confidence regions and conservative relaxations, and results must not be combined post hoc at the same nominal error rate. The new lower is weaker on the high-coverage fixture, so sharing the budget is not by itself a uniformly stronger relaxation. No separate identification of the predictive-law penalty or held-out power experiment is claimed.

Tests: 2,480 exact small latent-cell inequalities and nine independent exhaustive comparisons against the six-bin/two-error dynamic program. All passed, and all eight fixture enclosures satisfy l<=u. Likelihood root proposals and feasible candidate acceptance are checked by arbitrary-precision integer powers; no floating-point value decides the sign. The proof is analytical, not Lean-verified. The bin discretization, incompatible complementary mass bounds, pooled error rounding and restricted feasible-witness search leave a gap. A full exact global continuous optimizer is not implemented.

## Research implications and next step

For these synthetic counts, the difference between a confidence-set design failure (n=2000, Gamma=4) and an algorithmic failure (e.g. the earlier Gamma=1 relaxation) is now demonstrable. Refine the n=8000/Gamma=4 enclosure by splitting only high-impact loss bins and enforcing compatible cell mass splits, then compare predictive laws on preregistered held-out synthetic data with fixed error allocations. Do not infer that the absence of a positive certificate is absence of agency, welfare, or consciousness. Theory-linked indicators and causal endpoint relevance need separate validation. Any governance use is a normative proposal subject to proportionality, privacy, authorized access, human autonomy and safety; no live model experiments or invasive measurements.

Contribution record: human-directed ChatGPT GPT-6.2 (serving details unknown), primary-source search, native Python/NumPy tests, GitHub connector. Inspected main fd32dc538974e71d316056e54544717f510cdfea and its recursive file inventory, charter, instructions, open questions, main research notes, issue search (no standalone issues), all 52 open PR titles and #52 metadata, joint-affine note and two previous implementations. Extended existing draft PR #52 rather than opening a new one; chose two-bit bins, a restricted symmetric observed-count implementation, fixed deterministic fixtures and exact finite-grid rather than global continuous optimization. No prior files modified, no merge, no live AI experiment. 

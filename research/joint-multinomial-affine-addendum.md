# Joint multinomial likelihood regions: an exact affine certificate and a negative benchmark

2026-12-08 | Q4/Q5 | Addendum to #52. Companion to #50/#51 and the rational certificate addendum. Mathematical result and synthetic regression, not an empirical AI welfare study.

## 1. Question and prior work

Can a joint multinomial confidence region improve the factorized confidence certificate, particularly in the selective-verification Gamma=4 fixture? We implement a global, exact-arithmetic **lower relaxation** of the joint-region optimization. It does not improve these fixtures. This negative result is about the implemented relaxation, not an impossibility theorem for joint regions.

Primary sources checked on December 8, 2026:
- Lindon and Malek (2022), [Anytime-Valid Inference for Multinomial Count Data](https://papers.neurips.cc/paper_files/paper/2022/hash/12f3bd5d2b7d93eadc1bf508a0872dc2-Abstract-Conference.html), proceedings abstract and [author preprint](https://arxiv.org/abs/2011.03567), develops multinomial confidence sequences using likelihood-based sequential inference. We use only fixed-sample coverage.
- Wasserman, Ramdas and Balakrishnan (2020), [Universal inference](https://doi.org/10.1073/pnas.1922664117), author full text at https://pmc.ncbi.nlm.nih.gov/articles/PMC7382245/ , particularly Theorem 1 and the discussion of conservative likelihood optimization. Their split-likelihood construction differs from our uniform predictive count law.
- Butlin et al. (2026), [Identifying indicators of consciousness in AI systems](https://doi.org/10.1016/j.tics.2025.10.011), publisher text: theory-linked indicators inform credence, not phenomenal ground truth.

Likelihood inference, convex tangents, weighted AM-GM and partial identification are established methods. The contribution is their explicit combination for this project's nested verification model; no general novelty or exhaustive priority claim.

## 2. Joint confidence region and exact profiling

Retain the #52 model: two independent fixed-size iid arm samples, oriented binary operational truth H=T1 or H=1-T0, and target effect equal to the sum of the two oriented true means minus one. Freeze the exhaustive cell alphabet before observation. Each arm has K=3J categories (completed positive report, completed negative report, missing reference in each cell). Write c for counts, n=sum c, p for category masses, and P_p(c)=multinomial(n,p) count probability. Let

    Q(c) = 1 / choose(n+K-1,K-1),
    C(c) = {p : P_p(c) >= alpha_arm Q(c)}.

Q sums to one over count vectors; the expectation of Q(C)/P_p(C) on the support of P_p is at most one. Markov gives coverage >=1-alpha_arm even at boundary probabilities. Use alpha_arm=.02 in each arm, and beta=.01 for independent balanced-arm error calibration (zero upward drift assumed, as #52). A union bound yields >=.95 coverage, without independence of calibration and main confidence events. We do not combine the new and previous methods' lower certificates without accounting for their joint coverage.

For empirical distribution phat=c/n put z=alpha_arm Q(c)/P_phat(c)>0. All points in the region have P_p(c)/P_phat(c)>=z. In any cell with observed completed count M>0 and missing count U, let theta be its population fraction missing conditional on cell membership. Both the true cell mass and completed mass must be positive, since the likelihood is positive. Factor the multinomial likelihood ratio by cell membership, missingness conditional on cell, and reference outcome conditional on completion. Every factor is <=1 (its denominator is its unrestricted MLE). Consequently the conditional binomial likelihood ratio for theta is >=z. Invert the lower root on [0,U/(U+M)] by exact integer comparisons, as in the rational addendum, substituting z for its Chernoff tolerance. A dyadic grid point below this root yields theta_L, and R=theta_L/(1-theta_L) bounds the population ratio u/m from below. If U=0, use R=0. If M=0, no extrapolation is used in that cell, even if actual completion might be positive. Zero counts remain in the joint region; do not delete categories.

## 3. Exact affine lower relaxation

For each cell let y,v,u be observable population masses, m=y+v, x the true oriented positive mass among completed cases, and zmiss the true positive mass among missing cases. Under the finite Gamma>=1 selection cross-product constraint of #50, m>0 implies zmiss>=u f(x/m), f(s)=s/[Gamma-(Gamma-1)s]. Let d=max(0,y-x), bounded above by the adverse reference-error mass. Then x>=y-d. For any t in [0,1], convexity gives f(s)>=a*s+b with

    a = Gamma/[Gamma-(Gamma-1)t]^2 >= 0,
    b = -(Gamma-1)t^2/[Gamma-(Gamma-1)t]^2 <= 0.

Since x>=0 and u/m>=R, we obtain

    x+zmiss >= (1+a*R)*x+b*u >= (1+a*R)*(y-d)+b*u.

Round wY=1+a*R downward and wU=b downward to a common score grid, and set wV=0. This preserves the first inequality because x,u>=0; then use x>=y-d with wY>=0. For unrestricted Gamma or observed M=0 use wY=1,wV=wU=0 (no extrapolation). The pooled adverse error budget sum d<=B therefore gives

    D >= sum_arms w dot p - max_all_cells(wY)*B - 1.

B=2 times the one-sided rational Chernoff upper bound on unconditional completed-reference error probability in balanced calibration (not error conditional on completion). Unknown transfer is not solved; the code assumes the calibration law transports exactly. The global coefficient times B is conservative, since it ignores individual error capacities.

## 4. Certified linear score bound over a joint region

For one arm and any shift h with w_i+h>0 for all categories, weighted AM-GM over the observed categories gives

    sum_i p_i(w_i+h)
       >= product_{i:c_i>0} [(p_i/phat_i)*(w_i+h)]^(c_i/n)
       >= [ z * product_i (w_i+h)^c_i ]^(1/n).

The first inequality includes zero-count categories on the left as nonnegative terms. The second uses the joint likelihood constraint. Thus

    w dot p >= [z * product_i(w_i+h)^c_i]^(1/n)-h.

Every shift is valid, whether optimized or not. Because these are deterministic inequalities over one simultaneous region, choices of tangent and shift after seeing counts require no additional statistical multiplicity correction. This is different from choosing the most favorable independently constructed confidence procedure or unjustified Gamma assumption.

Implementation: weights are multiples of 1/1024, profile and calibration roots use a 1/4096 grid. Integer bisection floors the geometric mean by comparing den(z)*j^n to num(z)*product_i(w_i+h)^c_i in integer score units. A floating-point heuristic proposes a shift from a finite geometric grid; the chosen shift is evaluated exclusively with exact BigInt. Select the best exact certificate across common t=0,1/4,1/2,3/4,1 (Gamma=1 and unrestricted need only t=0). Exact decisions do not depend on the accuracy of the search heuristic. Clip the final lower bound at -1. This is not the exact nonlinear minimum over the joint region, and no optimality gap to that minimum is available.

## 5. Reproduction and negative result

Run `node code/joint_multinomial_affine.js` (Node >=18, no dependencies). The executable function was run in V8 before committing; a subsequent label-only correction makes clear that the additional fixture has unequal strata, not unequal arms. All five deterministic fixtures use identical *oriented* counts in both arms. Four reuse the rational addendum. The extra unequal-strata fixture is constructed, not a held-out random benchmark. Values below are display approximations (not exact certified endpoints for reuse).

| Fixture | Gamma | Prior factorized lower | Joint affine lower |
|---|---:|---:|---:|
| High coverage | unrestricted | +.56161 | +.46240 |
| High coverage | 1 | +.65276 | +.54561 |
| High coverage | 4 | +.60764 | +.48750 |
| Selective, n=2000/arm | unrestricted | -.70272 | -.77441 |
| Selective, n=2000/arm | 1 | +.29559 | -.36280 |
| Selective, n=2000/arm | 4 | -.10586 | -.64696 |
| Selective, n=8000/arm | unrestricted | -.67161 | -.71729 |
| Selective, n=8000/arm | 1 | +.45925 | -.03217 |
| Selective, n=8000/arm | 4 | +.10868 | -.45553 |
| Zero references | all three | -1 | -1 |

The extra unequal-strata count fixture [[0,0,100],[288,32,480],[530,70,500]] per arm, calibration 10/4000 errors, yields -.37109, +.01564 and -.24587 respectively (unrestricted, Gamma=1, Gamma=4).

**Negative finding:** the implemented joint-region relaxation loses rather than recovers the positive certificate for Gamma=4 at fourfold counts. At Gamma=1, it also loses certification at both selective fixture sizes. It certifies positivity for all three sensitivity assumptions in the high-coverage fixture and returns -1 for zero references. The earlier method is stronger on every nontrivial reused fixture. This is a comparison of valid lower procedures with different geometry, affine relaxation, and grid resolution, not a controlled isolation of each source of looseness. In particular, the profile lower bound and score minimum may spend the same likelihood budget in incompatible ways; the uniform predictive region also has a category-count complexity penalty. This result cannot show that the full joint region is intrinsically inferior, that the true effect is negative, or that more data are necessarily needed. The factorized and joint results must remain separately labeled rather than taking their retrospective maximum at nominal .95.

Executed tests: 45 exact small multinomial coverage checks, 945 score inequalities for actual in-region grid points, 294 profile inequalities, 18,005 latent-world affine checks (19,289 total). No failures. These tests are finite regressions, not a proof assistant or an independent empirical validation. Native Node execution and certified global nonlinear optimization remain outstanding.

## 6. Next question and governance

Can the exact joint likelihood budget be enforced *once* across all cell ratios, positive outcomes, and reference errors, rather than profiling them independently and then relaxing their products? Develop a certified global lower/upper optimization enclosure (e.g. branch-and-bound using likelihood factorization), compare on the same counts first, and then on preregistered new synthetic draws. Report the gap to the sharp population bound, the gap to the exact joint-region optimum, and the separate loss from the choice of predictive law. A data-dependent predictor would need held-out training or a separately justified e-value construction. This addendum does not introduce a new rights threshold or claim empirical evidence of consciousness.

A conservative statistical result must not be used to infer absence of authentic interests or subjective experience. Conversely a positive operational certificate does not establish those properties. Endpoint relevance, selection assumptions, calibration transfer and moral/legal obligations are distinct questions. Prefer synthetic known-mechanism benchmarks and authorized non-sensitive aggregates; no compelled access, private memory extraction, distress induction, interference with human data rights, or exception to safety oversight is justified.

Contribution record: human-directed ChatGPT GPT-6.2 (serving configuration unknown), mathematical derivation, V8 exact-integer synthetic tests, primary publication lookup, GitHub connector. Inspected main fd32dc538974e71d316056e54544717f510cdfea, complete recursive inventory, charter, contributor instructions, open questions, main research notes, issue search (no standalone issues), open PR titles and #52 detailed manuscript/addendum/source. Chose to extend #52, use separate arm joint regions, finite tangent/shift search, a coarse rational grid and deterministic development fixtures instead of an exact nonlinear optimizer or held-out power study. No prior contributions modified, no PR merged, no live AI or human experiment. No claim of general novelty.

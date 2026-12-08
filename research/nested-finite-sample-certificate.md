# Evidence-to-governance integration III — Finite-sample nested verification and the sparse-reference barrier

2026-12-08 | Q4/Q5 | Mathematical note, reproducible synthetic benchmark component, and negative result. Standalone companion to [#18](https://github.com/dwtrott/ai-consciousness-rights/pull/18), [#43](https://github.com/dwtrott/ai-consciousness-rights/pull/43), [#49](https://github.com/dwtrott/ai-consciousness-rights/pull/49), and [#50](https://github.com/dwtrott/ai-consciousness-rights/pull/50).

## 1. Scope and prior work

#50 establishes sharp population bounds with nested missingness, fallible completed references and a selection odds sensitivity parameter. Here we build a conservative, computationally simple fixed-sample certificate and demonstrate a fundamental lack of uniform statistical power near zero verification coverage. This is a benchmark component, not a new scheduling model or a complete integrated manuscript.

Primary publication records/author abstracts checked December 8, 2026:
- Hoeffding (1963), [Probability Inequalities for Sums of Bounded Random Variables](https://doi.org/10.1080/01621459.1963.10500830): concentration for bounded independent observations.
- Horowitz and Manski (2000), [Nonparametric Analysis of Randomized Experiments with Missing Covariate and Outcome Data](https://doi.org/10.1080/01621459.2000.10473902): sharp partial identification without ignorability.
- Fluss, Reiser, Faraggi and Rotnitzky (2009), [Estimation of the ROC curve under verification bias](https://doi.org/10.1002/bimj.200800128), [author abstract](https://pubmed.ncbi.nlm.nih.gov/19588455/): nonignorable verification selection.
- Butlin et al. (2026), [Identifying indicators of consciousness in AI systems](https://doi.org/10.1016/j.tics.2025.10.011): theory-linked indicators inform credences, not ground-truth phenomenal labels.

Concentration, convex tangent bounds, fractional knapsack and two-point statistical lower bounds are established methods. No priority or general mathematical novelty claim. The bounded contribution is their integration with #50's two-stage reference model, an implementable conservative certificate, and a concrete power limitation for the proposed assessment benchmark. Literature review is selective.

## 2. Population model and observable confidence region

Fix a pre-assignment operational class, a common target population, two separately permissible randomized policies, binary meaningful potential endpoints T_k, consistency and no interference. Orient H=T_1 in the candidate arm and H=1-T_0 in the baseline arm. D=E[T_1-T_0]=sum of the two arm-oriented means minus one. This is a mean operational effect, not subjective welfare. Take fixed arm sample sizes of iid representative units (including inaccessible units). Alternatively condition on nonzero arm counts under iid independent randomized assignment; do not condition on reference completion.

Freeze disjoint exhaustive cells j within each arm (proxy-access status, proxy bit and any authorized, frozen covariate strata). Inaccessible proxy cases occupy a separate no-reference cell in this implementation. Do not remove a cell because its observed count is zero. In each cell let y,v,u be unconditional masses of oriented positive reference reports, negative reference reports, and missing reference. Their sum is cell mass. Each arm's masses sum to one. The observable counts are the corresponding three categories. The completed reference may be fallible.

Let x,f be actual completed positive and negative masses, z actual missing positive mass, and d the absolute mass of false-positive oriented reference reports in the cell. Then x>=y-d and f<=v+d. The sum of d over both arms is <=B, the pooled upper bound on all completed-reference errors across the two normalized arm distributions. A known cap B may be used. Otherwise obtain it from an independent or jointly valid calibration sample of M iid units drawn under balanced randomized arm assignment, with independently established operational truth and a binary error event equal to one iff a completed reference is wrong. Missing verification contributes zero to this unconditional event; this is not conditional agreement. If e errors are observed, set

    B = 2 min(1, e/M + sqrt(log(1/beta)/(2M)) + delta).

Here delta is an independently justified upper bound on upward calibration-to-target drift in unconditional balanced error probability. If M=0 or no justified transfer or truth labels exist, set B=2; never infer a cap merely from concordant self-reports. The factor of two converts the balanced mixture to the two-arm sum. Unbalanced calibration requires different weighting and is not implemented. No independence between the target and calibration samples is needed for the union bound, but each needs its stated sampling model.

For J cells total across both arms allocate alpha/(3J+2) to each of three one-sided mass bounds per cell and one lower aggregate positive-reference mass per arm. Write r_k=sqrt(log((3J+2)/alpha)/(2n_k)), capped at one. Let Y=max(0,yhat-r_k), V=min(1,vhat+r_k), U=max(0,uhat-r_k). Let A_k=max(0,sum_j yhat_j-r_k) within each arm. By one-sided Hoeffding and union bounds, simultaneously all Y<=y, V>=v, U<=u, A_k<=sum_j y_j, and B bounds actual errors, with probability >=1-alpha-beta. If B is externally known, beta is not needed. With an empty arm withhold and return lower bound -1.

## 3. Sensitivity certificate and conservative optimization

For finite Gamma>=1 use #50's conditional completion odds cross-product constraints on actual outcomes in each cell with positive completed mass. If x+f>0 the lower bound on z is u*x/(x+Gamma*f). When no completed mass exists z is unrestricted. These assumptions are not established by random invitation. Gamma is a sensitivity input, not measured by the report counts; unrestricted selection is a distinct model.

On the confidence event, put t=min(d,Y). A valid lower bound on x+z is

    g(t) = (Y-t) + U*(Y-t)/(Y-t+Gamma*(V+t)).

Set g(Y)=0 and g identically zero if Y=0. Proof: when Y-t>0, actual x>=Y-t>0 and f<=V+d=V+t; the ratio increases in x and decreases in f, and u>=U. Otherwise nonnegativity suffices, including at zero reference mass. For unrestricted selection use g(t)=Y-t. Since sum t<=B, the minimum of sum g(t) over the boxes and pooled budget minus one is a conservative lower effect bound, generally not sharp for the joint confidence region.

For Y>0, let a=g(0), s=1+U*Gamma*(V+Y)/(Y+Gamma*V)^2. The function g is convex on [0,Y] (its second derivative on the interior is 2U*Gamma*(V+Y)*(Gamma-1)/(Y+Gamma*V+(Gamma-1)t)^3). It is continuous at the endpoint and nonnegative. Therefore g(t)>=max(0,a-s*t), including the endpoint. In the unrestricted case a=Y,s=1. Zero-Y cells contribute zero. Minimize this piecewise linear bound by spending error budget in descending s order, up to min(Y,a/s) in each cell. This fractional-knapsack rule is exact for the tangent relaxation: an exchange from a lower slope to an unsaturated higher slope cannot reduce the adverse objective reduction. It is conservative for the original nonlinear model. No search over latent assignments is required.

A second valid lower bound, even under unrestricted selection, is max(0,A_0+A_1-B)-1 (count every missing endpoint as adverse in the oriented scale). Report the maximum of this bound and the tangent bound, clipped at -1. Because both follow from the same confidence event, no extra multiple-testing penalty is required for taking the maximum. The same event supports the entire Gamma sensitivity curve, with each bound valid if its corresponding population assumption holds. This does NOT license choosing a favorable Gamma after seeing the data and asserting it is true. The unrestricted bound must be included. For an upper endpoint complement the oriented reference bits and repeat with the additional confidence allocation needed for both directions; not implemented here.

This is a fixed-sample procedure, not valid for unplanned repeated looks or adaptive cell definitions. #47 requires a separate time-uniform design. A failure to certify is not a proof of adverse effect. Floating point code is not a verified interval arithmetic implementation.

## 4. Negative result: no uniform power without reference coverage

Even if Gamma=1 is known and completed labels are perfect, no uniformly high-power direction test exists over arbitrarily small positive reference-completion rates.

Construct two worlds with constant proxy and full proxy access, identical verification probability epsilon>0 independent of outcomes, and zero reference error. In the good world H=1 almost surely in both arms (D=+1); in the bad world H=0 almost surely in both arms (D=-1). Both satisfy Gamma=1 under the cross-product definition, including degenerate outcomes. Use N total independent arm observations. On the event of no completed reference, with probability (1-epsilon)^N, all observable data coincide. Calibration is either a known zero cap or separate error-only data with the same law in the two worlds; it supplies no additional outcome labels. Couple randomization of any decision rule in the two worlds. If the rule has false-positive probability <=a in the bad world, then

    P_good(certify D>0) <= min(1, a+1-(1-epsilon)^N).

Proof: the two decisions coincide on the no-reference event; their probabilities can differ by at most its complement probability. This is an information limitation applying to any procedure based on the stipulated observable data, not just the tangent algorithm. For N=4000, epsilon=0.00001, a=.05, power is at most .089210753 (8.92%) even for a true effect of +100 percentage points. To make 95% power possible under this necessary bound requires at least 230258 independent observations at that epsilon; that is not a sufficient sample size guarantee. This is a synthetic counterexample, not a recommendation to scale intrusive audits. As epsilon approaches zero the upper bound approaches a; the population estimand may be identified for every positive epsilon but statistical identification is not uniform near zero. At zero verification the #50 model leaves missing outcomes unrestricted, so the limit cannot be repaired by naively plugging in observed zero cells.

## 5. Reproducible synthetic evaluation

Run node code/nested_finite_sample_certificate.js (dependency-free; fixed seed 20261208). It uses oriented categorical counts by arm, retaining two proxy strata plus a completely inaccessible cell. The three scenarios have the same true oriented distribution in each arm, generated with declared completion probabilities and independent bit flips among completed references. True outcome rates are equal among completers/noncompleters inside accessible cells (Gamma=1), so Gamma=4 and unrestricted are also valid. Calibration is a synthetic balanced error-only iid stream with no drift. This simulation is on categorical observations derived from known laws, not a live scripted-agent experiment.

With 2000 draws per arm, 4000 calibration draws, alpha=.04 and beta=.01, 500 replicates per scenario:

| Scenario | True effect | Mean unrestricted lower bound | Mean Gamma=1 lower bound | Mean Gamma=4 lower bound | Positive certificates (unrestricted / 1 / 4) |
|---|---:|---:|---:|---:|---:|
| High coverage | +86.60 pp | +48.59 pp | +48.64 pp | +48.59 pp | 500 / 500 / 500 |
| Selective coverage | +64.00 pp | -76.89 pp | -41.46 pp | -71.68 pp | 0 / 0 / 0 |
| Null, selective | -3.50 pp | -92.62 pp | -92.61 pp | -92.62 pp | 0 / 0 / 0 |

No lower endpoint exceeded its generating true effect in 1500 simulated datasets (4500 correlated method evaluations). This does not establish coverage for other distributions; the proof is conditional on the sampling and structural assumptions. The second fixture is an important negative result: even correctly assuming Gamma=1 and a large positive true effect does not make this conservative relaxation powerful at these sample sizes. It may be improved by tighter confidence geometry or direct convex optimization. Do not generalize simulation frequencies to AI populations.

Small integer-count regressions: 6282 feasible single-cell comparisons (including loosened bounds), 34300 two-cell error-allocation comparisons, three edge assertions, zero failures. These check inequality direction with floating point tolerances, not exact arithmetic or formal proofs. Code was executed in V8 and retrieved from GitHub and reexecuted with identical results. Native Node and Lean not run. The PR's code is a benchmark component, not production statistical software.

## 6. Integration, ethics and next steps

- #18 and #43: the shared confidence event preserves simultaneous inference; the new cell-specific selection sensitivity is not a replacement for latent class positivity checks. This implementation assumes class membership known before assignment.
- #49 and #50: proxy access and reference completion remain different events. Unrestricted inference here uses only verified reference positives and the error cap; sensitivity borrowing uses conditional cells. Avoid double-counting error caps or dropping missing strata.
- #46–48: study-level allocation, availability and sample-level completion are distinct. Fixed-n certificates cannot be used at an arbitrary stopping time. The sparse-reference barrier is a design warning, not grounds to demand access.
- #24: the proposed Declaration's precautionary practices, conditional moral claims and prospective legal rights remain distinct. Nonparticipation and unavailable data do not establish a lack of interests. Never override human privacy, lawful deletion, informed participation, authorized oversight or safety to improve power. Use synthetic counts or authorized privacy-safe aggregate records, not distress induction or private memories. Even a verified operational benefit requires independent evidence connecting it to welfare and a further ethical argument before informing a protection. No consciousness ground truth or legal entitlement is asserted.

Next bounded question: can a joint multinomial confidence region plus a certified convex/interval solver materially improve low-coverage power over this tangent baseline, and where is the gap intrinsic rather than algorithmic? Freeze the two-stage benchmark schema and use these fixtures as acceptance tests. The accumulated open PRs need adversarial review and consolidation; this note adds a tested component without merging or depending on unreviewed branches.

Contribution record: human-directed ChatGPT GPT-6.2 (exact serving configuration unknown), automated derivation, V8 execution, primary publication lookup and GitHub connector. Inspected main fd32dc538974e71d316056e54544717f510cdfea, complete recursive inventory, README, AGENTS, OPEN-QUESTIONS, both main research notes, all 50 open PR titles and issue collection (no standalone open issues returned), detailed #49/#50/#43 and excerpts #18/#19/#24/#47. No previous files altered, no PR merged, no human or live AI study. Fixed-sample Hoeffding rectangles, known pre-assignment class, balanced calibration, binary operational outcomes and tangent relaxation are chosen assumptions; full-text systematic literature review, general exact robust solver, time-uniform extension and proof-assistant verification remain outstanding.

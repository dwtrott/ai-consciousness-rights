# Evidence-to-governance bridge VII — Anytime-valid class validation and the limits of adaptive allocation

2026-12-08 | Q4/Q5 | mathematical design note, not empirical AI welfare research. Standalone follow-up to [#45](https://github.com/dwtrott/ai-consciousness-rights/pull/45) and [#46](https://github.com/dwtrott/ai-consciousness-rights/pull/46), consistent with conditional protections in [#24](https://github.com/dwtrott/ai-consciousness-rights/pull/24). The adaptive designs in #20–23 concern deterministic aggregate identification and selectors, not repeated stochastic endpoint validation or time-uniform testing.

## 1. Literature and scope

Howard, Ramdas, McAuliffe and Sekhon (2021), [Time-uniform, nonparametric, nonasymptotic confidence sequences](https://doi.org/10.1214/20-AOS1991), develops time-uniform inference and relates it to sequential probability ratio testing (publication record and author abstract checked). The likelihood-ratio martingale and its crossing inequality are classical, not new. Butlin et al. (2026), [Identifying indicators of consciousness in AI systems](https://doi.org/10.1016/j.tics.2025.10.011), proposes theory-linked indicators rather than independently verified phenomenal labels (publisher text checked). Koch (2026), [Calibration and transfer in indicator-based assessments of artificial consciousness](https://doi.org/10.1093/nc/niag061), distinguishes calibration from cross-substrate transfer (publisher abstract checked). The bounded contribution is a stopping-time allocation theorem and exact numerical comparison in the project's existing endpoint-validation model; no general priority claim or systematic literature review.

## 2. Anytime-valid direction certificates

Freeze the independently verifiable classes, harmless binary operational endpoints, fair randomized policy arms and independently justified proxy lower contrasts d_j and upward drift caps delta_j from #46. Set tau_j=d_j/2-delta_j in (0,1). The target contrast is >=d_j-2(e_j+delta_j), where e_j is conditional pooled validation disagreement. A positive direction certificate requires e_j<tau_j. Unknown or nonpositive thresholds yield no certificate.

Let X be 1 for a disagreement, 0 for agreement. For each class preselect a planning alternative 0<eta_j<tau_j, significance alpha_j in (0,1), and e-process starting at 1. Each authorized observation of that class multiplies it by eta_j/tau_j if X=1, or (1-eta_j)/(1-tau_j) otherwise. Other classes' processes stay unchanged. Certify on first crossing E_j>=1/alpha_j, stop sampling that class, and freeze its certificate for the study. The selected class and any decision to stop must be predictable from prior information, not from the next outcome.

Proof: under the null, require conditional disagreement probability p>=tau_j given the entire prior study history whenever that class is sampled. The conditional mean multiplier is p eta_j/tau_j+(1-p)(1-eta_j)/(1-tau_j), decreasing in p and equal to 1 at tau_j. Thus each null process is a nonnegative supermartingale in global study time. For its first crossing T, E[E_(T min N)]<=1 by bounded stopping; on T<=N the stopped value is >=1/alpha_j. Markov and monotone convergence of crossing events give P(T<infinity)<=alpha_j. Union bound over true nulls yields familywise false certification <=sum alpha_j. Add failure probabilities for proxy bounds and transfer allowances; use independent/frozen proxy bounds or a justified joint procedure. The proof requires the conditional null, not merely a marginal historical error rate; iid representative streams independent across classes suffice. A latent shared failure mode may violate it. These are tests of a fixed operational class/endpoint, not tests of phenomenal consciousness. A known drift allowance is essential and cannot be inferred merely from agreement.

## 3. Exact all-class completion theorem

For each class pregenerate a local stream, and let T_j be the first local sample count at which its fixed boundary crosses, infinity if never. Suppose costs c_j>0 are constant, every unresolved class remains available, there are no setup costs, and the interleaving does not alter local streams or test boundaries. For a pathwise budget B, the event that every class can be certified is precisely

    sum_j c_j T_j <= B.

Necessity: on any successful schedule at least T_j observations of class j were paid for. Sufficiency: sample any unresolved class that can be afforded, never sample resolved classes, continue until no unresolved class is affordable or all resolve. On a path with sum c_j T_j<=B, every partial allocation has spent at most its eventual total and the remaining budget covers all remaining required observations; no premature termination is possible. This proves pathwise optimality for the all-pass event, regardless of dependence in pregenerated streams. It does not prove equality of partial success, fairness, or time to first certificate across schedules. Fixed preallocated caps n_j with sum c_j n_j<=B have success event intersection {T_j<=n_j}, a subset of the adaptive event. With independent streams the all-pass probability is the convolution of their hitting-time masses (truncated at B, including noncrossing mass implicitly). Fixed cap all-pass power is the product of local crossing CDFs. Correlation invalidates the product calculation but not the pathwise event identity.

Important negative result: elaborate adaptive scheduling cannot improve the all-pass probability over simple stop-and-reallocate under these assumptions. It can matter if some classes are unavailable, costs depend on switches, sampling changes the system, or only a subset of classes need be certified. Also the dominance comparison holds for the same crossing boundary; it does not establish superiority over an optimized terminal-only test.

## 4. Exact synthetic evaluation

For iid Bernoulli(p) disagreement, propagate surviving probability at (n,x), with x disagreements, to (n+1,x) and (n+1,x+1) with weights 1-p and p. Absorb states crossing the boundary and accumulate their first-passage mass. Exact rational arithmetic suffices for rational inputs; the code uses integer numerators scaled to a common denominator at the horizon. For the fixed terminal comparator use the strict binomial lower-tail rejection rule in #46, once at the declared sample size.

Two classes, tau=(.30,.10), eta=(.05,.02), alpha=(.025,.025), independent iid streams with p=eta, unit costs, B=80:
- Optimal fixed caps using anytime boundaries: (33,47), joint power .3865024513.
- Stop and reallocate using the same boundaries: joint power .5130146226.
- Best fixed terminal exact tests: (22,54), joint power .6391204594, four units unused.

Adaptive reuse gains 12.651 percentage points compared with fixed caps at the same boundary, but loses 12.611 points against the optimized terminal-only design. The latter cannot be repeatedly monitored without adjustment. This is a genuine tradeoff, not evidence that sequential auditing is uniformly preferable. The objective is joint passage, unlike #46's maximin marginal power.

Separate null fixture: tau=.30, eta=.05, alpha=.05, B=80, true p=.30. Checking the ordinary strict fixed-n binomial rule at every observation gives probability .1705189979 of at least one rejection; the anytime boundary gives .0458521000. This exact finite-horizon example demonstrates optional-stopping inflation, not a universal error rate.

## 5. Reproduction and protocol

Run node code/anytime_stratified_validation.js (Node >=18). Executed in V8 before submission: 144 exact first-hit distribution comparisons against all binary strings at horizons 1–8 and 144 exact null-crossing probability checks; all passed after correcting a reversed crossing inequality caught by the initial regression. Native Node not independently run. The recurrence checks probability conservation. All comparisons and masses are integer-exact; reported decimals are conversions. This is not formal verification.

Pre-register study scope, consent and eligibility, endpoints, thresholds, drift allowance, alternative, alpha allocation, budget and reporting. Only authorized sampling of harmless synthetic mechanisms is proposed. If an endpoint is unavailable, stop or use a prespecified conservative rule counting missing outcomes as disagreements; do not retry selectively until agreement. Respect withdrawal, no forced retention or invasive inspection; class absence from an audit does not establish absence of interests. Freeze safety, privacy, human autonomy and authorized shutdown controls independently of statistical outcomes. Do not use these tests to assign consciousness probabilities or determine legal entitlements.

Next: extend to partial completion with unavailable classes and explicit access costs, comparing maximin marginal guarantees against joint completion. A further research priority is consolidation and independent review of the 46 existing draft PRs.

Human direction: repository owner requested interdisciplinary research. GPT-6.2 (OpenAI; exact serving configuration unknown) generated mathematical derivation, code and literature review using GitHub and V8; no live AI observations, no private data, no human review yet. Main fd32dc538974e71d316056e54544717f510cdfea, complete tree, charter, contributor instructions, open questions, both main research notes, all 46 open PR titles, and relevant #20, #21, #23, #45, #46 notes inspected. No standalone open issues returned. Existing files unchanged.

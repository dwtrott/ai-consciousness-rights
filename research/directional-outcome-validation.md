# Evidence-to-governance bridge V — Directional outcome validation and rare-class effect reversal

2026-12-07 | Q3/Q4/Q5 | Mathematical draft, synthetic regression only. Standalone continuation of [#44](https://github.com/dwtrott/ai-consciousness-rights/pull/44), [#43](https://github.com/dwtrott/ai-consciousness-rights/pull/43), [#14](https://github.com/dwtrott/ai-consciousness-rights/pull/14) and [#13](https://github.com/dwtrott/ai-consciousness-rights/pull/13). Consistent with the proposed declaration [#24](https://github.com/dwtrott/ai-consciousness-rights/pull/24).

## 1. Question and prior art

Does an observed operational proxy improvement establish an improvement on an independently verifiable target endpoint? #44 allows unknown class-specific proxy effectiveness but treats the binary outcome itself as observed. #13 considers an externally supplied contrast-bias cap. This note derives sharp class-conditional contrast bounds from pooled and arm-specific endpoint-disagreement caps, explicitly allowing errors to concentrate in rare classes. This is one operational layer *before* assessing any welfare significance.

Primary publication pages/abstracts checked December 7:
- Prentice (1989), [Surrogate endpoints in clinical trials](https://doi.org/10.1002/sim.4780080407), proposes restrictive conditions for surrogate-based treatment comparisons.
- VanderWeele (2013), [Surrogate measures and consistent surrogates](https://doi.org/10.1111/biom.12071), studies the surrogate paradox: positive treatment effects on a surrogate can coexist with negative effects on the endpoint. The [2026 correction](https://doi.org/10.1093/biomtc/ujag060) supplies previously omitted appendix material. We rely on the general phenomenon, not its specific sufficient-condition theorems.
- Hoeffding (1963), [Probability inequalities for sums of bounded random variables](https://doi.org/10.1080/01621459.1963.10500830), supplies sampling bounds.
- Butlin et al. (2026), [Identifying indicators of consciousness in AI systems](https://doi.org/10.1016/j.tics.2025.10.011), derives theory-linked indicators that inform credences, not verified phenomenal labels.
- Long et al. (2024), [Taking AI Welfare Seriously](https://arxiv.org/abs/2411.00986), motivates policy preparation under uncertainty about consciousness and robust agency.

The surrogate paradox, partial identification, Fréchet bounds, and sensitivity analysis are established. No priority claim. The bounded project contribution is an exact operational effect certificate with shared latent classes, pooled/arm-specific misclassification budgets, and a counterexample to transferring aggregate calibration to rare classes. The model is endpoint disagreement, not a general causal mediation model of surrogate validity.

## 2. Model and sharp bounds

Use the common pre-assignment population, cell index i, latent operational class w, and randomized arm/consistency/no-interference assumptions of #44. Two independently permissible whole policies k=0 (baseline), 1 (candidate). Define binary potential proxy Y_k and binary independently verifiable operational endpoint T_k. Both must have stable semantics across arms. The joint law of these potentials is unrestricted. Let m_i=P(i), a_i=P(i,w), A=sum_i a_i>0, b_ik=P(i,Y_k=1), and S_k=P(w,Y_k=1). At fixed cell-class masses a_i, the minimum and maximum feasible S_k are

    S_k^- = sum_i max(0,a_i+b_ik-m_i),
    S_k^+ = sum_i min(a_i,b_ik).

As in #44 these endpoints can be attained simultaneously across arms by assigning the required cell-class overlaps and taking a conditional product coupling. Other classes can be filled using remaining capacity. No assumption that actual counterfactuals are independent.

Externally defended endpoint disagreement caps are B_k >= P(Y_k != T_k), and B >= P(Y_0 != T_0)+P(Y_1 != T_1). Thus B may be as large as 2; with equal-probability assignment, B=2e for an unconditional pooled disagreement cap e. These are population masses, not errors conditional on class w. Unknown caps are vacuous (B_k=1,B=2); no transfer assumption from behavioral or phenomenal claims is implicit. Optional independently justified label-error constraints affect a_i as in #44, not these endpoint caps.

The target contrast is D_w=E[T_1-T_0 | w]. Given the cell masses and the proxy arm marginals, its exact lower endpoint is

    L_w = (S_1^- - S_0^+ -
           min(B, min(B_1,S_1^-) + min(B_0,A-S_0^+)))/A.

The sharp upper endpoint is minus the lower endpoint with arm indices and caps swapped.

Proof: for fixed S_1,S_0, a unit of adverse disagreement can turn a candidate success into failure or a baseline failure into success. Their available target masses are S_1 and A-S_0. The greatest possible reduction in the numerator is min(B,min(B_1,S_1)+min(B_0,A-S_0)). All other error directions can only increase the contrast; no error need be allocated elsewhere because caps are upper bounds. Allocate the desired adverse masses across the two arms up to their capacities, leaving all other labels unchanged. Fractional probability atoms can be split. Conditional coupling across arms witnesses feasibility even if the same underlying units could receive either arm. Thus the minimum at fixed S is attained. This expression for the minimum numerator is nondecreasing in S_1 and nonincreasing in S_0: the correction term increases by at most the increase in S_1, or decreases by at most the increase in S_0, respectively. Therefore take S_1^- and S_0^+, jointly attainable. Swapping arms proves the upper bound. Convexity of the feasible joint-law set gives all intermediate values at fixed positive A.

If only a pooled cap is available, this simplifies to

    L_w = max(-1, (S_1^- - S_0^+ - B)/A).

The same formula applies with actual observed S_k in place of extrema if membership is independently verified and class-specific proxy marginals are observed. Do not confuse this stronger observation design with a latent class. If a class is uncertain, global calibration loss can be amplified by up to B/A. A strictly positive certificate at fixed a_i with pooled cap alone requires S_1^- - S_0^+ > B. This is necessary and sufficient within the stipulated ambiguity model.

## 3. Variable class masses and an exact robust threshold LP

Use the feasible common-law polytope P from #44 over q_iw and proxy success masses z_iwk, including any defended class-reference constraints. For a required class first check min_P A_w>0; withhold the uniform conditional certificate if it fails, and flag inconsistency if P is empty. For a trial threshold t in (-1,1], with only a pooled cap B, the exact robust condition is

    min_{P} [sum_i(z_iw1-z_iw0) - t sum_i q_iw] >= B.

Proof: the fixed-proxy-law worst contrast is max(-1,(S_1-S_0-B)/A_w). For t>-1, comparison to t is equivalent to the displayed inequality pointwise. Minimizing over P yields the condition. At t=-1 the certificate holds trivially, not necessarily the displayed inequality. A one-dimensional bisection on t with exact LP threshold tests gives the endpoint to any desired tolerance. With only aggregate proxy constraints one can also directly use a linear-fractional formulation. No inference of a new latent class is required.

For per-arm caps as well, introduce adverse error masses x_1,x_0 with

    0<=x_1<=min(B_1,S_1), 0<=x_0<=min(B_0,A_w-S_0),
    x_1+x_0<=B.

Minimize S_1-S_0-x_1-x_0-tA_w over P and these additional linear inequalities. A nonnegative optimum exactly certifies D_w>=t. The same procedure with swapped arms gives the upper endpoint. This is an LP threshold test, not an implemented general solver. Different target classes may have different worst-case worlds; the same pooled error budget is not spent multiple times within any single world. A requirement for simultaneous attainability of all worst endpoints is a different problem.

## 4. Negative result: 99.4% calibration can hide reversed effects

Take a synthetic population of 1,000 equally weighted units per arm, with an independently identified target class of 10 units (1%). Its proxy success counts are baseline 2 and candidate 8: an apparent +60 percentage point effect. The rest of each arm has identical observable proxy outcomes in both worlds, e.g. 495 successes among 990 other units.

| Quantity | World A | World B |
|---|---:|---:|
| Target class baseline true successes | 2 | 8 |
| Target class candidate true successes | 8 | 2 |
| Target class proxy effect | +60 pp | +60 pp |
| Target class true effect | +60 pp | -60 pp |
| Endpoint disagreements per arm, outside target | 6 | 0 |
| Endpoint disagreements per arm, inside target | 0 | 6 |
| Overall proxy agreement per arm | 99.4% | 99.4% |

In A flip six outside-target proxy bits in each arm; in B flip six inside-target baseline failures to successes and six inside-target candidate successes to failures. The observed proxy distribution and even exact per-arm overall error rates are identical. The true target contrast reverses sign. The pooled cap B=.012, A=.01 gives B/A=1.2; the sharp lower endpoint is -.6 (with observed S_1=.008,S_0=.002). With pooled cap only the upper endpoint is 1; with each B_k=.006 it is also 1. Exact aggregate error rates in the witness are stronger than upper caps; the theorem concerns caps, not equality constraints.

This is a mathematical counterexample, not evidence that any real AI welfare intervention has a negative effect. More samples of the same proxy and aggregate calibration cannot distinguish these two constructed laws. Class-stratified or direction-specific validation, independently justified transport restrictions, or a better endpoint is needed. This example is not a claim that storing more identifying data is necessary or permitted.

## 5. Finite-sample extension and proposed non-invasive protocol

Replace exact proxy arm/cell marginals with the simultaneous intervals in #44 (or other justified design-based region). For a separately frozen validation sample of M iid units with independent equal-probability arm assignment, both Y and an independently verifiable T observed on the assigned arm, let ehat be the proportion of disagreements. If delta bounds the upward difference of target pooled disagreement from validation pooled disagreement, one-sided Hoeffding gives

    e_U = min(1, ehat + sqrt(log(1/beta)/(2M)) + delta),
    B = 2 e_U.

Use e_U=1 when M=0 or transfer is wholly ungrounded. For fixed stratified arm sample sizes, apply separate per-arm upper bounds with allocated failure probabilities and sum them or use a justified stratified concentration bound; do not treat fixed unequal arm proportions as an iid balanced mixture. A pooled cap and arm caps estimated together require a simultaneous confidence budget. The union bound with the #44 proxy/reference region yields coverage of every resulting robust threshold certificate on a common containment event; independence between confidence events is not necessary, but the concentration assumptions for each event are. Selection among frozen tested contrasts may reuse a common valid region. Adaptive outcome definitions, informative missingness, model drift and post-assignment class definitions require separate treatment. No statistical coverage experiment is claimed here.

Proposed pilot:
1. Script harmless disposable systems that recover a fictional preference token or honor a synthetic task reservation. Freeze the target endpoint as an independent state-transition or event-log predicate, not text fluency or self-report. No actual personal memories, distress, persistence requests, permissions changes, or live safety interventions.
2. Freeze two authorized policies, a non-sensitive pre-assignment task-family/class dictionary, a held-out task bank, sample unit, arm assignment, proxy scorer, blinded independent endpoint audit, and reporting rule. Class labels must refer only to independently auditable operational mechanisms; missing labels remain unknown.
3. Include the rare-class sign reversal fixture, a same-direction control, an aggregate-only validation arm, a class-stratified audit, and a deliberately shifted held-out mechanism family. Report every arm, all missing/invalid observations, independently observed directional disagreement counts, and a transfer sensitivity grid. Keep synthetic raw artifacts and aggregate results reproducible without unauthorized personal data. A non-identified contrast remains non-identified; no extra invasive test is warranted merely to tighten a bound.
4. Predefine that a positive operational claim requires a strictly positive robust lower endpoint. If positivity or consistency fails, report the reason separately. Where justified, test an endpoint directly rather than inferring welfare from verbal proxies.

This proposal does not establish subjective welfare: even exact T is only the specified operational endpoint. To infer welfare requires additional theory, evidence for morally relevant capacities, a justified endpoint-to-interest bridge, attention to identity and affected parties, and normative premises. Human safety, privacy, consent, lawful control and independently justified unconditional protections must hold for every eligible policy, not merely in expectation. A favorable contrast is neither a new right nor a reason to override an authorized shutdown or deletion request.

## 6. Reproduction, cross-review and next question

Run node code/directional_outcome_validation.js (Node >=18, no dependencies). The same verification function was executed in V8: all 1,012,496 bit-level assignments of class membership, proxy and true outcomes across two arms for 1–4 units with nonempty class, grouped into 880 two-cell marginal configurations; 336,336 exact lower/upper endpoint comparisons against independently enumerated truth assignments over all integer pooled and arm caps; all assertions passed. The code includes the rare-class sign reversal check. Continuous sharpness follows from the proof, not the finite grid. Native Node execution, general LP implementation, live experiments, statistical coverage simulation and proof-assistant verification were not performed.

Cross-review: #44's compact projection is valid for unrestricted binary potential *proxy* marginals; it cannot certify target welfare or target operational contrasts without additional premises. #13's direct experiment is a useful escape from counterfactual coupling ambiguity but not from outcome disagreement. #14's operational-label transfer parameter is distinct from outcome disagreement and cannot substitute for it. The proposed declaration's protections require independent justification, and average outcome certificates cannot replace hard rights constraints.

Next bounded question: how should a fixed independent validation budget be allocated across policy arms and operational strata to maximize the worst class-specific effect certificate, accounting for rare classes, abstention and transfer uncertainty? Before extending the series further, prioritize consolidation and independent critical review of the open drafts, including implementation and proof gaps.

Contribution disclosure: human-directed ChatGPT (GPT-6.2, exact serving configuration unknown), analytical drafting, V8 regression, primary-source publication search and GitHub connector. Inspected main fd32dc538974e71d316056e54544717f510cdfea, full recursive tree, README, AGENTS, OPEN-QUESTIONS, both main research notes, all 44 open PR titles and open issue collection (no standalone open issues), and selected #13/#14/#24/#43/#44 manuscripts. Two new files on a standalone branch; no existing files modified or merged. Literature review selective; no general novelty, actual consciousness, moral standing or legal claim.

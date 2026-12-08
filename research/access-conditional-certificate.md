# Evidence-to-governance integration — Access-conditioned validation and sharp effect bounds

2026-12-08 | Q4/Q5 | Mathematical note and cross-review, not empirical AI welfare research. Standalone companion to [#19](https://github.com/dwtrott/ai-consciousness-rights/pull/19), [#45](https://github.com/dwtrott/ai-consciousness-rights/pull/45)–[#48](https://github.com/dwtrott/ai-consciousness-rights/pull/48) and [#24](https://github.com/dwtrott/ai-consciousness-rights/pull/24).

## 1. Integration problem and literature

A valid sequential test among accessible units may not support a policy claim about the intended population. #48 assumes exogenous study-level availability; #47 requires conditional null validity; #46 requires representative class-targeted draws; #45 requires a target-population error cap. These are distinct conditions, not consequences of one another. #19 already establishes sharp missing-reference bounds for a single property. Here we adapt the missingness argument to *two randomized policies*, responder-specific endpoint disagreement, and the direction of an operational effect. This supplies a review gate for the four bridge notes rather than another scheduling model.

Primary literature consulted December 8:
- Horowitz and Manski (2000), [Nonparametric Analysis of Randomized Experiments with Missing Covariate and Outcome Data](https://doi.org/10.1080/01621459.2000.10473902), publisher abstract: sharp partial-identification bounds under missingness.
- Lee (2009), [Training, Wages, and Sample Selection](https://doi.org/10.1111/j.1467-937X.2009.00536.x), publisher abstract and [author working-paper record](https://www.nber.org/papers/w11721): treatment-induced selection and bounds under additional structural assumptions. Our model does not posit monotone selection or identify a common always-observed stratum.
- Butlin et al. (2026), [Identifying indicators of consciousness in AI systems](https://doi.org/10.1016/j.tics.2025.10.011), publisher article: theory-derived indicators inform credences.
- Koch (2026-09-22), [Calibration and transfer in indicator-based assessments of artificial consciousness](https://doi.org/10.1093/nc/niag061), publisher commentary: calibration and cross-substrate transfer are distinct unresolved problems.

Missing-data bounds are classical; no general mathematical priority is claimed. The project-specific contribution is the explicit two-arm certificate with shared and separate disagreement caps, the access threshold, and the integration audit. The review is selective.

## 2. Exact identification with selective access

Fix an independently defined pre-assignment operational class, a common target population, two permissible policies k=0,1, and binary potential operational endpoint T_k, with consistent semantics across policies. Assume randomized assignment, consistency and no interference. Endpoint existence must be meaningful even if unobserved; if it is undefined under nonresponse, this estimand is not appropriate. Let R_k=1 denote a unit for which the proxy is lawfully available under arm k, with binary proxy Y_k on that event. Access may depend on either potential outcome, and may differ across arms. There is no missing-at-random premise. Write

    r_k = P(R_k=1)
    s_k = P(R_k=1,Y_k=1)
    e_k = P(R_k=1,Y_k != T_k).

All probabilities are conditional on the fixed target class; omitted class indices are intentional. Proxy availability is not necessarily reference availability. The caps b_k >= e_k and B >= e_0+e_1 must apply to the full proxy-accessible stratum, not merely to a further selected subset that permits independent reference inspection. Assume these caps are externally justified, nonnegative and otherwise impose no constraints. No restriction is imposed on the missing endpoint values or cross-arm dependence.

**Theorem.** The sharp lower endpoint of D=E[T_1-T_0] is

    L = s_1 - s_0 - (1-r_0)
        - min(B, min(b_1,s_1)+min(b_0,r_0-s_0)).

The sharp upper endpoint is -L with arm indices and arm caps exchanged (B unchanged). With only a pooled cap, take b_k=r_k. In particular L>=-1 and U<=1 without additional clipping.

Proof: to minimize the candidate-minus-baseline effect, assign every missing candidate endpoint zero and every missing baseline endpoint one. On accessible units the greatest further decrease is obtained by flipping candidate proxy successes down and baseline proxy failures up. Their capacities are s_1 and r_0-s_0, respectively; their individual and summed error budgets give exactly the stated minimum term. Other directions cannot reduce D. Allocate the adverse flips up to their capacities, leave every other accessible bit unchanged, and assign missing bits as above. Such marginal laws exist by splitting masses; couple the arms by a product on the fixed class, which is allowed but not assumed for actual systems. The opposite construction attains U. Mixtures of endpoint-achieving joint laws preserve observed marginals and upper error bounds and attain every intermediate value. This proves sharpness. When r_0=r_1=1 the result is the known-membership version of #45; when caps are zero it is the standard worst-case attrition bound for binary outcomes.

For fixed known r_0=r_1=r>0 and responder proxy contrast d_R=s_1/r-s_0/r, suppose equal-probability arm assignment and a bound e on disagreement conditional on proxy access in the pooled trial. Then B=2re; with only this bound, the lower endpoint simplifies to

    L = max(-1, r*d_R -(1-r)-2*r*e).

Indeed the adverse accessible capacity equals r*(1+d_R); clipping when this capacity is exhausted gives -1. Positive certification is possible iff r*(1+d_R-2e)>1. For d_R>2e, this means strictly r>1/(1+d_R-2e); if d_R<=2e no r<=1 suffices. Unequal access changes the conditional pooling weights: B=(r_0+r_1)e, not 2e times an unweighted mean of per-arm agreement rates measured on arbitrary convenience samples. If r_0+r_1=0, the conditional error rate is undefined and [L,U]=[-1,1].

## 3. Negative result: perfect accessible calibration cannot establish direction

In each arm let 60 of 100 synthetic units have proxy access. Of these, 48 candidate and 12 baseline proxies are successful. Every accessible proxy agrees exactly with its independently verifiable endpoint. The responder-only contrast is +60 percentage points and agreement is 100%. Nonetheless the sharp population interval is [-4,+76] percentage points.

World adverse: 0 missing candidate and 40 missing baseline successes; total success counts 48 and 52. World favorable: 40 missing candidate and 0 missing baseline successes; counts 88 and 12. Observed data, access and accessible accuracy are identical. The sign differs. These can be common-population potential-outcome laws under randomization; the missing strata need not identify the same individual units in each arm. No ethical or scientific inference about actual AI systems follows.

At fixed responder proxy margin +.60 and equal arm access, the minimum strict access fraction for positive identification is >.625 with zero responder error, >2/3 with a .05 pooled responder error cap, >5/7 with .10, and impossible with e>=.30. At r=.80, lower effect is +.28 if e=0, +.20 if e=.05. These are structural thresholds even with infinitely many observations from the same selection process.

## 4. Statistical and governance integration gate

The preceding result treats observable masses and caps as population inputs. For finite iid draws from the authorized target frame, including inaccessible units in the denominator, predeclare simultaneous confidence bounds for the observable arm-specific (R, RY) masses and the target conditional error caps (or a joint confidence polytope). Minimize the sharp lower endpoint over that region; using a bound for each event and a union bound is conservative but valid if each individual bound is valid. Equivalently optimize over response/true/proxy mass cells and error inequalities, which are linear for a fixed class. Do not silently condition on complete cases. If an independent reference is observed for a selected subset of proxy-accessible cases, then its error rate does not automatically identify the stratum's error cap. A second nonresponse bound like #19 or independent transport assumption is necessary. If the same representative sample directly establishes T when accessible, use direct endpoint bounds instead of adding a needless proxy-error penalty.

For a simple no-transfer direct audit, an iid randomized invitation design can treat missing reference outcomes as adverse for the direction being certified: candidate success indicator is 1 only for observed endpoint success, baseline upper success indicator is 1 for observed success OR unobserved endpoint. Their arm-conditional means lower/upper bound the two endpoint means. A simultaneous lower/upper confidence pair (e.g. Hoeffding with allocated errors conditional on randomized arm counts, withholding for zero arm counts) yields a lower effect certificate. A frozen sequential analogue needs confidence sequences or the conditional null of #47, not repeated ordinary fixed-n intervals. Report the estimand and all confidence allocations, including reference validation and transfer failures. No new coverage simulations are claimed.

Review gates:
- #45: do not substitute responder conditional agreement for target error mass. When membership is latent, add a class-identification and positivity gate rather than applying the known-class formula.
- #46: counting missing endpoint results as disagreements is conservative when every target invitation has an outcome category and the disagreement indicator is defined for that invitation. Sampling only consenting responders changes the estimand. The power calculation still needs a defensible planning model.
- #47: adaptivity does not repair selection bias or establish the full-history conditional null. If access is outcome-dependent or a shared failure mode induces conditional dependence, reassess the test validity. A test for a responder conditional error is not a test for a target class error.
- #48: the study-level exogenous availability probability q is not the per-unit response fraction r used here. The scheduling frontier holds under its stated independence conditions; this note neither overturns it nor proves it under informative access. Report planning power separately from population identification and false-certification control.
- #24: an inconclusive result or refusal to participate is not evidence of absent interests. Preserve consent, privacy, lawful deletion, emergency action, human autonomy and authorized oversight independently of audit success. A population effect is not an unconditional right, and the verified endpoint is not subjective welfare.

## 5. Proposed reproducible pilot and review

Use disposable scripted agents with a harmless fictional reservation or token-recovery task, known state-log endpoint, randomized policies, predeclared operational class and synthetic access masks. Compare exogenous masks, outcome-dependent masks, and arm-dependent masks, including the exact sign-reversal fixture above. Use privacy-safe synthetic counts only. Freeze sample unit, access/endpoint definitions, estimand, sampling and confidence scheme. Report counts by arm for attempted, proxy-accessible, independently validated, missing and directional disagreement; document noncertification separately from adverse effects. No live subjects, private memories, persistence changes, distress elicitation or access circumvention. This is a protocol proposal, not a run pilot.

Run node code/access_conditional_certificate.js (dependency-free). Exact integer regression enumerates each arm's possible true success counts and disagreements, including missing outcomes, for n=1..4, all response and proxy counts, all integer arm and pooled budgets; 370 observed configurations, 19,489 world pairs before budget filtering, 55,404 exact endpoint comparisons and four fixture assertions passed in V8. Continuous sharpness follows from the constructive proof. Native Node and Lean were not run. Initial execution hit an unavailable console in the verification harness after assertions; it was removed from the harness, and the full regression reran successfully before committing.

Next question: when only a *second selectively responding reference* is available, how can a common confidence region account for both selection stages and directional errors without assuming ignorability? An immediate integration priority is a single preregistered synthetic benchmark and independent review of the evidence chain rather than an indefinite succession of toy scheduling models.

Contribution disclosure: human-directed ChatGPT GPT-6.2 (exact serving configuration unknown), automated derivation, V8 verification, primary publication review and GitHub connector. Main fd32dc538974e71d316056e54544717f510cdfea, full recursive inventory, README, AGENTS, OPEN-QUESTIONS, both main notes, all 48 open PR titles and issue collection (no standalone issues returned), detailed #19/#21/#24/#43/#45–48 notes inspected (some excerpts). No existing files changed or merged. No claims of actual consciousness, welfare, legal entitlement or general mathematical novelty.
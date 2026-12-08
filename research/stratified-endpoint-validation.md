# Evidence-to-governance bridge VI — Class-stratified validation and exact audit budgets

2026-12-07 | Q4/Q5 | Mathematical design note, not an empirical study. Builds on [#45](https://github.com/dwtrott/ai-consciousness-rights/pull/45), [#44](https://github.com/dwtrott/ai-consciousness-rights/pull/44), [#43](https://github.com/dwtrott/ai-consciousness-rights/pull/43), and the conditional declaration [#24](https://github.com/dwtrott/ai-consciousness-rights/pull/24). Standalone draft, no merge dependency.

## 1. Scope and sources

How should a fixed authorized validation budget be allocated when aggregate endpoint agreement can conceal reversed effects in rare classes? The earlier calibration designs #19–23 address bounded-error reference audits, adaptive measurement and latent prevalence. This note instead addresses independently identified classes, randomized policy arms, endpoint-disagreement validation, and the probability of certifying the direction of an operational effect with finite samples.

Primary publication records/abstracts checked on December 7:
- Clopper and Pearson (1934), [The use of confidence or fiducial limits illustrated in the case of the binomial](https://doi.org/10.1093/biomet/26.4.404): classical exact binomial inversion.
- Neyman (1934), [On the two different aspects of the representative method](https://doi.org/10.1111/j.2397-2335.1934.tb04184.x): classical stratified sampling.
- Butlin et al. (2026), [Identifying indicators of consciousness in AI systems](https://doi.org/10.1016/j.tics.2025.10.011): theory-linked indicators inform consciousness credences; operational labels are not phenomenal ground truth.

These are established statistical techniques. No priority claim for exact tests, stratification, or dynamic programming. The project-specific contribution is a class-wise effect-direction certificate, a finite resource allocation rule and a rare-class budget comparison tied to the endpoint-disagreement model. The literature review is selective and not a full-text systematic review.

## 2. Direction certificate and sampling assumptions

For a predeclared, independently verifiable pre-assignment class j, let d_j be a simultaneous lower bound on its candidate-minus-baseline proxy success contrast. Let e_j be the probability of disagreement between the proxy and independently verifiable binary operational endpoint in an iid validation unit drawn from this class, with an independent fair randomized arm. Each draw contributes one Bernoulli disagreement. Define delta_j >= 0 as a separately justified upper bound on upward deployment drift in that conditional pooled error. Unknown transfer does not justify delta_j=0. A validation frame must cover the intended target class; convenient examples or repeated queries of a single unit are not iid representative draws.

By the adverse-disagreement argument of #45, the target true class contrast is at least max(-1,d_j-2(e_j+delta_j)). The factor two arises from pooling equally randomized arms, not from doubling a conditional error twice. No assumption about independence of potential outcomes is required. Set tau_j=d_j/2-delta_j. If tau_j<=0 the proposed sign certificate is unavailable; withhold rather than infer no interest or no benefit. Otherwise, at fixed n_j, let X_j count observed disagreements and certify only if

    F_{Bin(n_j,tau_j)}(X_j) < alpha_j.

This strict lower-tail rule is equivalent to a one-sided Clopper–Pearson upper bound strictly below tau_j (with the endpoint conventions). For any e_j>=tau_j, stochastic monotonicity gives P_e(certify)<=alpha_j: the rejection set is a lower interval with null probability less than alpha_j. Thus, on the event that the proxy lower bounds and transfer allowances are valid, a falsely positive direction certificate requires this test to reject a true null. More precisely, if the proxy-bound failure probability is beta, use frozen d_j or an independent proxy sample and condition on its results when choosing the audit; combine by a union bound to obtain simultaneous false-certification probability <= beta+sum_j alpha_j. If transfer bounds have statistical failure probability, include it as well. If d_j is fixed by a planning assumption rather than a valid lower bound, the guarantee is conditional on that assumption. No extra independence between class certificates is necessary for the union bound.

The validation sample sizes, significance allocations, eligibility and thresholds must be frozen before observing validation disagreement outcomes; alternatively use separately justified sequential tests. This is not a repeated-peeking procedure. Missing endpoint outcomes are not agreements; either count them conservatively as disagreements under an appropriate sampling model or withhold. Fixed arm counts are a different sampling design (sum of binomials), not automatically a pooled iid binomial.

## 3. Exact zero-disagreement design and rare-class cost

When X=0, the upper confidence limit is 1-alpha^(1/n). For 0<tau<1 and 0<alpha<1, the first n with a strictly positive certificate is

    n_min = floor(log(alpha)/log(1-tau))+1.

Proof: (1-tau)^n < alpha, and log(1-tau)<0. The strict inequality matters at integer equality. This is the minimum sample size at which passing is possible, not a guarantee that zero disagreements will be observed.

If only a global pooled error bound is justified and a class has known prevalence A>0, then e_j<=e_global/A (capped at 1); without class-specific information, errors can all concentrate in that class. With no drift and a known class-specific proxy margin d, the global error threshold is A*d/2, whereas a representative class-targeted validation uses d/2 directly. With d=.60, A=.01 and alpha=.05, the zero-disagreement minimum is 998 global iid audits versus 9 class-targeted iid audits. This does not compare equal recruitment cost: the rare class may be difficult or impermissible to identify, and targeted enrollment must itself be representative. If class identity is latent, the targeted result does not apply; return to #41–45. At a fixed d, the global sample requirement scales as Theta(1/A) as A approaches zero, holding alpha fixed. No ethical valuation is inferred from prevalence.

## 4. Exact finite budget allocation

For planning only, select a hypothesized validation error rate eta_j (or a defensible upper planning rate), not a measured fact. At sample size n define

    k_j(n) = max {x in 0..n : F_{Bin(n,tau_j)}(x)<alpha_j},
    pi_j(n) = F_{Bin(n,eta_j)}(k_j(n)),

with k=-1 and pi=0 for an empty rejection region. The planning power is exact conditional on the iid model and eta_j; if e_j<=eta_j, monotonicity makes pi_j a lower bound. No positive power guarantee is possible for unbounded errors at or above the null threshold. Power is not the probability of consciousness or the probability that a true protection benefits a subject.

Give each audit an integer cost c_j>0 and let B be the authorized budget. For a nonempty predeclared set of J classes, choose n_j>=0 to maximize min_j pi_j(n_j) subject to sum_j c_j*n_j<=B. The use of equal concern for the lowest marginal certification power is a transparent design choice, not a general moral theory. It does not guarantee simultaneous passage; for independent samples their joint passage probability is the product, and without independence a union lower bound applies.

Exact recurrence (D_0(b)=1):

    D_j(b)=max_{0<=n<=floor(b/c_j)} min(D_{j-1}(b-c_j*n), pi_j(n)).

Proof: fixing the last sample size leaves an independent prefix optimization. The min function is nondecreasing in the prefix value, so replacing any prefix by its maximizer cannot worsen the objective. Induct on j; backtracking records a feasible maximizer. At most O(J B^2) comparisons and O(J B) stored states (excluding tail generation and integer bit complexity), pseudopolynomial in a binary-encoded budget. Rational probabilities permit exact BigInt comparisons. Equivalent threshold feasibility: for desired v, find the smallest n in each class with pi_j(n)>=v, if any; the threshold is feasible iff their cost sum <=B. Search over finite attained powers. Do not binary-search over n assuming monotonic power.

### Negative result: increasing a fixed sample size can reduce exact-test power

At tau=.30, eta=.05 and alpha=.05, the strict exact test accepts only zero disagreements for both n=9 and n=10. Thus power drops from .95^9=.6302494 to .95^10=.5987369. More observations generally improve asymptotic capability under a separated alternative, but exact-size power is not pointwise monotone. The at-most-budget objective is monotone because old allocations remain feasible; using all the budget is not required by this design. Neither fact licenses post-hoc truncation after observing outcomes.

### Synthetic allocation fixture

Two independently verified classes, tau=(.30,.10), eta=(.05,.02), alpha=(.025,.025), unit costs and B=80. Equal allocation (40,40) has minimum marginal power .4457004. An exact optimum is (22,54) with four unused units and minimum power .7060724. This is a 26.04 percentage-point gain conditional on the planning alternative. It is not the probability of both tests passing and not a predicted gain in AI welfare. The familywise calibration failure allocation is at most .05, before any proxy or transfer failure allowance. Different eta values, recruitment costs or missingness change the optimum. The stronger joint objective, multiplicity allocation optimization and robust planning over coupled errors are deferred.

## 5. Reproduction and design protocol

Run node code/stratified_endpoint_validation.js (Node >=18). The dependency-free source uses exact integer binomial tails, compares them with enumeration of every binary sample string for n<=8 (225 comparisons), and compares dynamic programming with independent enumeration over feasible allocations (417 comparisons, two- and three-class examples with heterogeneous costs). All assertions passed in V8; native Node not separately executed. Checks include strict zero-disagreement thresholds and the nonmonotonicity fixture. Decimals are presentation only.

Proposed workflow: freeze class definition and the operational endpoint; distinguish class-reference validity, proxy-effect evidence and endpoint validity. Use only independently authorized harmless scripted tasks with known mechanisms for initial validation. Freeze lower contrast thresholds, sampling frame, costs, transfer allowance, multiplicity and missingness handling before validation. Publish privacy-safe aggregate counts, achieved sample sizes, exclusions, disagreement directions and noncertified classes; do not collect unauthorized private histories or manipulate potentially distressing experiences to improve statistical power. A failed certificate means insufficient evidence under this model, not that a class is absent or that a subject lacks interests. Do not deprioritize necessary human safety, privacy, oversight, consent, or other unconditional safeguards based on these power calculations.

## 6. Review and next question

Integration gate: #24 separates present precaution, conditional moral claims and prospective legal implementation. #41–43 require independently justified class measurement, #44 requires stable common population and #45 requires an independently verifiable endpoint. This note adds a narrower design layer only; these assumptions cannot be established by the optimization itself. Before operational use, review all five links for compatible definitions and a common estimand; avoid treating their distinct synthetic examples as a single empirical data set.

Next: design an anytime-valid, consent-respecting validation allocation rule that can adapt to observed disagreement without inflating false-certification risk; compare its cost and worst-class power against the fixed design, including unavailable classes and validation-frame shift. No additional model data or experiments were collected.

Human direction: repository owner requested interdisciplinary AI consciousness and rights research and reproducibility. Draft and code generated by ChatGPT (GPT-6.2) using GitHub and public literature search; human review outstanding. No assertion of subjective experience, empirical welfare benefit, moral personhood, or legal entitlement. No existing main files altered.

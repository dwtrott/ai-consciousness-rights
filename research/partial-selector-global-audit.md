# Evidence calibration IX — Global deterministic audit optimum and partial selectors

2026-12-06 (US Eastern) | Q4/Q5 | Research note, ready for review; not peer reviewed. Human-directed GPT-6.2 (OpenAI, serving configuration unknown); automated mathematical derivation, exact finite decision-tree computation in V8, primary-source abstract review and GitHub connector. Inspected main fd32dc538974e71d316056e54544717f510cdfea, recursive inventory, charter, open questions, both main research notes, all 21 PR summaries and full #21 diff; no standalone open issues returned. Independent addition, following #20–21 without requiring merges.

## 1. Question and positioning

PR #21 compared fixed plans with a full selector-first strategy under model misspecification. Can a partial selector or payload-first adaptive strategy do better? We solve the global deterministic minimax identification-width problem for the same aggregate channel, at most one audit per stratum and pathwise budget. This is a special case of costly information acquisition; see Vayanos, Georghiou and Yu, [Robust Optimization with Decision-Dependent Information Discovery](https://doi.org/10.1287/mnsc.2021.00160), Management Science 72(2), 1509–1528 (2026; online 2025), and Paradiso et al., [Exact and Approximate Schemes for Robust Optimization Problems with Decision-Dependent Information Discovery](https://doi.org/10.1287/ijoc.2023.0290), INFORMS Journal on Computing 37(6), 1457–1477 (2025; online 2024). Publisher/author abstracts inspected; no general novelty claim or exhaustive review. These papers concern substantially more general optimization problems; the result here is a closed-form project-specific reduction.

## 2. Model

Four disjoint strata S,A,B,C have mass q (q=1/4 for a normalized population). Scenario j in {A,B,C} permits selector positive mass s in [0,q] within tau>=0 of 0,q/2,q, respectively, and payload x in [0,q]^3 with sum of off-scenario coordinates <=delta, 0<=delta<=2q. Within each scenario selector and payload vary independently. The target L=sum x_i excludes S. No subjective-state labels.

Each stratum may be audited at most once; a deterministic policy chooses the order and amount a in [0,q] using earlier aggregate reports, with total attempted mass <=2q on every feasible path. Payload reports are perfect positive counts on arbitrary inspected mass a. Selector audit returns completed mass r>=rho*a and reported positive mass y, with error mass <=e*r; completion and errors can be adversarial. No individual identities, side information, cross-stratum coupling or randomization. Zero cost means no observation. Assume 0<=rho<=1 and 0<=e<=1/2 (larger error caps can be replaced by 1/2 for the maximal indistinguishability calculation). Put beta=rho*(1-2e).

## 3. Selector ambiguity and fixed conditional design

A selector audit of attempted mass a admits maximal indistinguishable selector separation d_S=q-beta*a: for returned mass r the report intervals of s and s' overlap iff |s-s'|<=min(q,q-r+2e*r); choose the minimum permitted r. To see this, the true inspected positive mass lies between max(0,s-q+r) and min(s,r), and the error expands each endpoint by e*r, clipped to [0,r]. Endpoints are monotone in s. The maximal number of compatible scenarios is therefore

    k(a)=min(3, 1+floor(2*(q-beta*a+2*tau)/q)).

Equality at interval contact counts as ambiguity. For a=0 take k=3. The extreme gap of m consecutive selector intervals is max(0,(m-1)*q/2-2*tau); a report witnessing overlap of the extremes is also compatible with every intervening interval by monotonicity. These statements use divisible real masses.

For any nonempty compatible scenario set J, residual payload capacities d_i=q-a_i and perfect payload audits, the maximum terminal target width over feasible reports equals

    W_J(d)=min(sum_i d_i, delta+max_{j in J}d_j).

Upper bound: select the larger-target world x and any scenario j containing it. Coordinate differences are at most d_i; nonnegativity of the other world bounds the sum of the two off-scenario differences by delta. Sharpness: pair zero payload with x_j=d_j and distribute min(delta,sum_{i!=j}d_i) among off-scenario coordinates within d_i, for a maximizing j. All reports can be zero. Both worlds admit the same selector report because selector and payload are independent within scenario.

With selector spend a, remaining budget b=2q-a. The best fixed conditional payload allocation has sum d=q+a and max_{j in J}d_j=max(0,q-b/|J|). Allocate equally over compatible coordinates until exhausted, then spend the surplus elsewhere. Both lower bounds hold for every feasible allocation and are achieved simultaneously. Thus the worst width of the best partial-selector-first design is

    F(a)=min(q+a, delta+max(0,q-(2q-a)/k(a))).

F(0)=min(q,delta+q/3); F(q) reproduces the full-selector formula in #21.

## 4. Global optimality theorem (arbitrary deterministic audit order)

The infimum of worst terminal width over ALL admissible deterministic policies is exactly inf_{0<=a<=q} F(a). In particular, payload-first or interleaved deterministic experimentation cannot improve the best partial-selector-first infimum.

Proof of upper bound: choose any a, audit S first (skip if zero), observe its compatible scenario set and use the allocation in section 3.

Proof of lower bound: for an arbitrary policy feed zero reports to payload audits until it either stops without a selector or selects a selector amount a. The zero-payload world is feasible in all scenarios, so these observations cannot exclude any scenario. If no selector is performed on this path, continue zeros to termination and set a=0, J=all scenarios. Otherwise choose a feasible selector report with k(a) compatible scenarios, and continue zero payload reports to termination. The branch is feasible because zero payload remains admissible in all J. Let d denote the final residual payload capacities, including q for unaudited strata. The actual budget implies sum d>=q+a and max_{j in J}d_j>=max(0,q-(2q-a)/k(a)). The witness from section 3 has x_i<=d_i and can produce precisely these zero reports, including earlier observations before S, and the same selector report. The deterministic policy therefore follows the same branch in both worlds; its terminal width is at least W_J(d)>=F(a). This is at least inf F. The proof does not assume that all branches use the same selector amount, that the policy always spends its budget, or that the selector is mandatory. It does rely on the single-audit restriction, absence of extra observations and the zero-compatible scenario structure. QED.

## 5. Closed form, strict thresholds and nonattainment

Write F0=min(q,delta+q/3). When beta=0 no selector improves F0. For beta>0:

- k(a)=3 if beta*a<=2*tau.
- k(a)=2 if 2*tau<beta*a<=q/2+2*tau.
- k(a)=1 if beta*a>q/2+2*tau.

Within each k-region F(a) is nondecreasing in a. If beta*q<=2*tau, no useful selector exists and F0 is attained. If beta*q>q/2+2*tau, a unique-scenario selector is possible and the global optimum is min(F0,delta), attained by a fixed plan or a sufficiently informative selector. To verify the latter claim note F(a)>=min(q,delta) for every a, and k=1 attains delta when delta<q. If 2*tau<beta*q<=q/2+2*tau, exactly two-scenario resolution is the best possible: k=2 gives F(a)=min(q+a,delta+a/2) for a>2*tau/beta. Hence

    global infimum = min(F0, delta+tau/beta).

If this is strictly less than F0, it is NOT attained: every feasible a in the k=2 regime is strictly above the open threshold and both terms exceed the infimum. Otherwise the fixed plan attains F0. Arbitrarily close feasible guarantees are obtained by adding a positive margin to the threshold. This is an ideal continuous exact-report result, not a practical instruction to make infinitesimal measurements; discrete access, finite resolution or minimum setup costs change the attainable optimum.

Worked example: q=.25, delta=0, tau=.02, rho=.4, e=0 (beta=.4). Fixed width=8.333 pp, full selector width=12.5 pp, partial selector a=.125 gives k=2 and width=6.25 pp. The global infimum is 5 pp, approached from above as a decreases to .10; at exactly .10, k=3, so that threshold is not feasible for two-scenario resolution. This is a strict improvement over BOTH prior strategies, not merely a tie. For tau=delta=0 and 0<beta<=1/2 the infimum is zero but no policy achieves it in the continuous model. This pathology explicitly warns against treating ideal exact aggregate reports as finite-precision empirical measurements.

## 6. Independent finite-tree regression

Run node code/partial_selector_global_audit.js (no dependencies). The code constructs every labeled integer world for q=2 or q=4, enumerates allowed reports (integer completion ceiling and error floor), then uses backward induction over feasible world bitsets, remaining budget and already audited strata. It considers each legal next audit and amount, including stopping, and computes max over possible reports then min over actions. It does not assume selector-first or zero reports. Monotone pruning only skips remaining outcomes when a candidate cannot improve an already available upper bound. Compares the exact integer-tree optimum to the discrete selector-first optimum using enumerated compatible counts and balanced integer payload budgets:

    min_a min(q+a,delta+max(0,q-floor((2*q-a)/k_integer(a)))).

The integer selector count is independently checked against the maximal separation over admissible integer returned masses and rounded error caps. Execution of the same authored function in V8 yielded 67 parameter cases, 15,011 decision-tree states, 31,706 explored report branches (with pruning), 148 selector-count checks; all assertions passed. This is a synthetic exhaustive test within the listed small frames, not a formal proof assistant result, not verification of arbitrary real masses, and not an empirical AI study.

## 7. Implications and limitations

Separating information about which mechanism applies from the measurement of a property can save access and research budget. But a zero-width operational target would not establish a subjective state, and a mathematically cheap selector may be empirically invalid. Before using this model, specify measurable mechanism classes, calibration evidence, error/missingness bounds, consent and minimum measurement resolution. Do not interpret nonresponse as evidence of absence, bypass privacy controls or induce distress. Ethical decisions about welfare or agency require separate normative premises, consideration of human safety and autonomy, and oversight; the theorem is not a legal or moral entitlement. No live AI data, private records or external experiments used.

Next: generalize to repeated bounded-resolution selector measurements with shared systematic error and explicit setup costs. Does the zero-report lower-bound survive when repeated observations are coupled, or can adaptive sequential tests genuinely beat any selector-first arrangement? A separate useful direction is a preregistered harmless scripted-mechanism pilot that measures actual selector calibration and tests transfer, rather than assuming it.

# Evidence calibration VIII — Robustness of adaptive audits to scenario misspecification

2026-12-06 | Q4/Q5 | Research note ready for review, not peer reviewed. Human-directed GPT-6.2 (OpenAI; serving configuration unknown); automated derivation, exact integer regression in V8, primary-publication abstract search, GitHub connector. Inspected main fd32dc538974e71d316056e54544717f510cdfea, complete recursive inventory, README, AGENTS, OPEN-QUESTIONS, both main research notes, all 20 open PR summaries and full #20 note. No standalone open issues returned. Independent follow-up to #19/#20, not dependent on merging them. No private data or live AI observations.

## 1. Scope and literature

The clean branching model of PR #20 gave a strict advantage for sequential audits. We now relax its structural hypotheses in two distinct ways: off-scenario positive mass and selector drift. These are deterministic model-uncertainty radii, not sampling errors, consciousness probabilities or empirically estimated contamination rates. Huber (1964), [Robust Estimation of a Location Parameter](https://doi.org/10.1214/aoms/1177703732), introduced a classical distributional contamination model; our bounded off-scenario mass is different from his mixture model. Vayanos, Georghiou and Yu (2026, online 2025), [Robust Optimization with Decision-Dependent Information Discovery](https://doi.org/10.1287/mnsc.2021.00160), and Jin et al., [Distributionally Robust Optimization with Decision-Dependent Information Discovery](https://arxiv.org/abs/2404.05900), develop general frameworks for costly information discovery. Original publication/author abstracts checked; no claim of general mathematical priority or exhaustive review. The contribution here is an exact sensitivity curve for the project's specific audit construction.

## 2. Model

Four strata S,A,B,C each have mass q=1/4 (formulas retain q). In scenario j in {A,B,C}, payload positive masses x lie in [0,q]^3 with sum of the two off-scenario masses <= delta, where 0<=delta<=2q. The selector mass lies within tau of 0,q/2,q respectively, clipped to [0,q]. Within each scenario selector and payload may vary independently. Target L=sum x_i; S is excluded. No subjective-state interpretation. Unit linear audit costs, total pathwise budget 2q, at most one audit per stratum, deterministic aggregate observations, no identities or auxiliary data. Payload reference audits are perfect but may inspect only a selected mass a_i; selection is otherwise unrestricted. With residual d_i=q-a_i, two payload worlds admit a common observation exactly when |x_i-z_i|<=d_i for every coordinate: the possible observed positive mass is [max(0,x_i-d_i),min(a_i,x_i)]. Observations across strata have no additional coupling.

## 3. Sharp width for any compatible scenario set

Let J be the nonempty set of scenarios compatible with the selector transcript. If a payload allocation has residual vector d, the sharp worst residual identification width is

    W_J(d) = min(sum_i d_i, delta + max_{j in J} d_j).

Proof: choose the world x with larger target and a scenario j in J containing it. The active-coordinate difference is <=d_j, and the sum of differences on the other coordinates is <=delta by nonnegativity of z and the off-scenario bound on x. It is also <=sum_{i != j}d_i. Thus the difference is <=min(sum d,delta+d_j). For attainability take both worlds in a maximizing scenario j, with identical compatible selector mass, set z=0, x_j=d_j, and allocate min(delta,sum of other d_i) positive mass among other coordinates subject to x_i<=d_i. Such allocation exists by the interval constraints, and all payload reports can be identically zero. This attains the bound. Compactness and explicit constructions avoid asymptotic approximations.

## 4. Exact optimum of every fixed allocation

Any fixed plan spending at most 2q on all strata has sum d>=q and max d>=q/3. Selector observations cannot distinguish the same-scenario witnesses used in the proof, even if the selector is perfectly measured. Equal allocation 2q/3 to each payload and zero to S attains the lower bound, so

    W_fixed = min(q, q/3 + delta).

This includes arbitrary fractional fixed allocations and spending on S, not just integer plans.

## 5. Selector-first adaptive strategy with drift and reference error

Spend q on S first, with returned mass r>=rho*q, and error mass <=e*r. Its maximal indistinguishability separation is d_S=min(q,q-rho*q+2e*rho*q) (for e>=1/2 it is q). A report can be compatible with at most

    k = min(3, 1+floor(2*(d_S+2*tau)/q))

scenarios, with equality allowed at boundaries. To see this, selector intervals centered at the ordered clean masses overlap a common inverse observation interval only if the distance between the extreme scenario intervals is <=d_S. The extreme gap for m consecutive centers is max(0,(m-1)*q/2-2*tau); clipping at the physical box does not enlarge that gap. At minimum returned mass, two points realizing the extreme gap have a common report by the aggregate channel formula in #20; monotonicity of the report endpoints and the intervening scenario interval yield compatibility with every intermediate scenario. Hence k is attainable. This argument treats rho,e,tau as justified deterministic bounds, not quantities estimable from agreement alone.

For a realized compatible set of size m, the remaining budget q implies sum d>=2q and max_{j in J}d_j>=q(1-1/m). Equal allocation q/m over compatible payloads attains both simultaneously. By section 3 and monotonicity in m the optimal worst width among selector-first policies is exactly

    W_selector = min(2q, delta+q*(1-1/k)).

In particular the selector uniquely resolves its scenario in every transcript iff d_S+2*tau<q/2, equivalently rho*max(0,1-2e)>1/2+2*tau/q. With perfect selector and no drift, k=1, W_selector=delta; the clean result is recovered at delta=0.

## 6. Robust advantage and negative results

The committed selector-first design strictly beats every fixed allocation iff k=1 and delta<q; ties at delta=q if k=1; otherwise it is strictly worse. Proof: for k=1 compare delta against min(q,q/3+delta); for k>=2 compare min(2q,delta+q/2) or larger against min(q,delta+q/3). This is a statement about selector-first designs, not global optimal adaptive policies. A conservative design can preselect the better of the fixed and selector-first certificates.

For q=0.25 and an unambiguous selector:
delta       W_fixed     W_selector
0           0.083333    0
q/6         0.125       0.041667
q/3         0.166667    0.083333
2q/3        0.25        0.166667
q           0.25        0.25
4q/3        0.25        0.333333

These are fractions of the entire synthetic population, not actual data. At perfect selector access/accuracy, tau=q/4 already allows ambiguity. Strict inequalities matter; arbitrarily small changes near the selector threshold can change the worst branch discontinuously. Even if delta=0, convexifying the original scenario union invalidates the original clean selector-first guarantee: at selector q/2, the B scenario's zero payload and a 50/50 mixture of the A,C scenarios with payloads (q/2,0,q/2) both report zero in B but differ in target by q. Thus simply replacing the union by its convex hull and retaining the old adaptive policy is not safe. This is a counterexample for that policy, not an optimized convex-hull comparison.

For a separate stipulated two-action contrast D=L-t, deterministic minimax regret at any terminal fiber is <= half its target width (choose the smaller of the two worst losses when the threshold lies inside the interval, zero otherwise). Consequently W/2 is a valid worst-regret certificate for either strategy, but may not be tight at an arbitrary threshold. No normative decision is implied by this bound.

## 7. Reproduction

Run node code/adaptive_audit_misspecification.js (no dependencies). Integer fixture q=6 exhausts all delta from 0 to 12 and compatible scenario counts 1,2,3. Enumerate every admissible pair of payload worlds, aggregate their target differences by coordinate separation, compute prefix maxima, and compare each feasible audit allocation with the analytical width. Independently enumerate selector reports using all integer completed masses and error caps and drift radii. Execution of identical authored source in V8 yielded {"q":6,"pairs":2272901,"plans":7007,"selectorCases":196}; all assertions passed. The continuous proof is separate; this regression is not a formal proof or live empirical result. Integer rounding is not modeled beyond this divisible fixture.

## 8. Experimental and governance implications

Before a real non-invasive adaptive study, specify the operational property, independently justified scenario set and plausible alternative mechanisms; report sensitivity over both selector drift and off-scenario mass rather than pretending that a high-quality selector proves the model. Use harmless scripted systems with intentionally mixed mechanisms as controls. An authorized observation that fails or is declined must remain an uncertainty outcome, not evidence against a property. No compelled access, inspection of private memories, distress induction or override of safeguards. Audit efficiency does not determine the moral weight of an entity, nor do these operational results establish consciousness, welfare or legal status. Any protections require separately justified normative premises and human safety, consent, privacy and oversight constraints.

Next: optimize the entire two-stage policy rather than the selector-first subclass, allowing a partial selector audit and first-stage payload allocation. Determine whether intermediate hybrid designs improve the exact robust fixed/selector-first envelope, including near the ambiguity threshold. Consider privacy constraints and cost heterogeneity only after solving the simple model.

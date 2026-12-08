# Evidence calibration VI — Budgeted reference audits with nonresponse and fallible labels

2026-12-06 | Q4/Q5 | Draft. Human-directed GPT-6.2 (OpenAI; exact serving configuration unknown), automated mathematical reasoning, V8 exact integer enumeration, primary publication search and GitHub connector. Inspected main fd32dc538974e71d316056e54544717f510cdfea, complete recursive inventory, README, AGENTS, OPEN-QUESTIONS, both main research notes, 18 open PR summaries, full #15 and #18 notes. No open standalone issues returned. Independent follow-up to #18; #12 supplies the earlier two-world regret idea. No live AI, participants, private data or consciousness labels.

## 1. Question and literature

Where should a limited audit budget go when access is incomplete and the reference mechanism itself is fallible? #15 optimized a sampling-error radius with representative accurate references, #18 implemented inference after observations. Here we derive a design-stage worst-case certificate for arbitrary outcome-dependent nonresponse and bounded reference error; these are not sampling confidence intervals.

Primary publication pages or abstracts consulted December 6, 2026:
- Horowitz and Manski (2000), [Nonparametric Analysis of Randomized Experiments with Missing Covariate and Outcome Data](https://doi.org/10.1080/01621459.2000.10473902), sharp bounds without untestable missing-data assumptions.
- Obradović (2024), [Measuring Diagnostic Test Performance Using Imperfect Reference Tests](https://filipobradovic.com/publication/imperfect_ref_2022/), partial identification when references are imperfect.
- Donoho (1994), [Statistical Estimation and Optimal Recovery](https://doi.org/10.1214/aos/1176325367), modulus-of-continuity perspective on minimax estimation; the Gaussian estimation setting differs from our deterministic aggregate audit channel.
- Hudak et al. (2026), [Quantifying and adjusting for verification bias in diagnostic test accuracy studies with conditional reference standards](https://doi.org/10.1186/s12874-026-03030-9), published October 15, 2026, studies selective verification and model-based correction sensitive to dependence and priors.

The ingredients of missingness bounds, imperfect-reference inference, worst-case information radii and minimax regret are established. Project-specific contribution: the exact audit-channel indistinguishability radius, its design-stage reduction, a closed-form box-model allocation rule, and executable finite-frame checks. No priority claim or systematic review.

## 2. Exact audit channel

Partition a declared target population into disjoint observable strata i with masses q_i >= 0, sum q_i=1. H is an independently defined binary computational property, NOT consciousness. Let x_i=P(H=1,stratum i), with x in a nonempty compact polytope K contained in the box [0,q]. K can encode the explicit calibration constraints in #15 or projections of #18 when q is known. Assume the audit channel below adds no other restrictions to K. A study attempts aggregate mass a_i in [0,q_i], with linear costs c_i>0 and budget B; successful reference labels have mass r_i in [rho_i*a_i,a_i] where rho_i in [0,1] is a justified minimum completion fraction, not an expectation. Observe r_i and positive reference mass y_i, not individual linked labels. At most e_i*r_i of the returned labels are wrong (e_i in [0,1]); this is a target stratum-specific absolute error-mass cap conditional on response, not sensitivity or specificity. Selection, missingness and errors can depend arbitrarily on H. No extra knowledge of which individuals responded, and no cross-stratum constraints on channel errors/selection. Aggregate attempts can be selected arbitrarily in this model; there is no random-sampling guarantee.

Write m=e*r for one stratum, suppress subscripts. The unobserved true positive mass h among responders satisfies max(0,x-(q-r)) <= h <= min(r,x). Reference reports can range from max(0,h-m) to min(r,h+m), using only false negatives or only false positives to move h. The union over h is the full interval

    Y(x;r)=[max(0,x-(q-r)-m), min(r,x+m)].

Conversely, an observed (r,y) gives the sharp x interval

    [max(0,y-m), min(r,y+m)+q-r].

These expressions include r=0 and e=0. Every point in the intervals is achieved by splitting masses into response/truth/report cells; no missing-at-random premise. Intersect with K for the joint sharp set; no automatic extrapolation to unobserved labels. The model is continuous probability/mass, not a finite population with integer rounding.

**Indistinguishability theorem.** Two values x,x' can produce the same aggregate (r,y) at fixed r if and only if

    |x-x'| <= d(r) = min(q, q-r+2*e*r)
                     = q-r*max(0,1-2*e).

Proof: take x>=x'. Both endpoints of Y are monotone in x. Overlap requires max(0,x-(q-r)-m) <= min(r,x'+m). The 0 and r truncations impose no additional restriction because x<=q and x'>=0. The remaining inequality is x-x'<=q-r+2m; differences cannot exceed q. The overlap constructs a common y, and the response/truth/report construction gives separate valid worlds.

With an observed but variable r in [rho*a,a], d(r) is nonincreasing in r. The worst indistinguishability radius is therefore attained at the allowed minimum r=rho*a, not merely bounded by it. Define beta_i=rho_i*max(0,1-2e_i). For a fixed plan a, two entire worlds admit a common observation if and only if

    |x_i-x'_i| <= q_i-beta_i*a_i for every i.

Sufficiency uses r_i=rho_i*a_i and independently constructed cell masses, which can be pasted across the disjoint strata. Necessity holds for any common admissible r. Correlated channel restrictions, shared aggregate error budgets, known audit identities, randomized selection guarantees or informative response mechanisms require a different model.

## 3. Exact worst-case design objectives

Let L(x)=w.x be a frozen linear operational estimand (prevalence when all w_i=1). For any nonempty observation fiber, its width is max L-min L. The maximum width over possible observations is exactly the LP

    W(a)=max w.(x-x')
    x,x' in K;  -d_i(a)<=x_i-x'_i<=d_i(a).

Proof: every within-fiber pair satisfies the slabs; every slab-feasible pair admits a common observation. Compactness attains the maximum. For absolute estimation error the fiber midpoint has minimax worst-case error W(a)/2; no estimator can be closer to both extremal worlds. This is an information radius, not a confidence interval. For finite frames the same common-output argument holds with integral q,r,m,x and explicit integer constraints, but continuous LP may relax integrality.

For two stipulated permissible policies with net value difference D(x)=w.x-tau, worst residual deterministic minimax regret is max(0,t*) for the LP

    maximize t
    x+,x- in K; |x+_i-x-_i|<=d_i(a)
    t<=D(x+); t<=-D(x-).

The proof is #12's two-world argument: within a fiber choose the policy minimizing max(0,-min D) and max(0,max D); worst residual regret equals the largest common-observation opposing margins, clipped at zero. Policy D must be normatively and empirically justified separately; it is not established by operational prevalence. A width objective can value measurements even if all worlds already favor the same action.

W and the unclipped optimal t are concave functions of continuous a on the feasible design polytope: mixing optimal world pairs for two plans produces a feasible pair for the mixed plan, since d is affine, and preserves the mixed objective (including the t variable). Thus minimizing W over a compact polytope admits a vertex optimum, but this does NOT establish efficient global optimization. The clipped regret need not be concave in general; if K contains a world with D=0, t*>=0 for all plans, and the clipping is redundant. Otherwise convexity of K implies D has constant strict sign and regret is zero. In this convex K setting regret is therefore also concave. Finite provenance unions require separate pairwise scenario optimization and need not have these concavity properties.

## 4. Closed-form design for the box model

If K is exactly the box [0,q], choose x_i,x'_i separated by d_i in the sign of w_i. Hence

    W(a)=sum_i |w_i|*(q_i-beta_i*a_i).

The guaranteed reduction is linear in a. Under sum c_i*a_i<=B and 0<=a_i<=q_i, allocate continuous attempted mass in descending |w_i|*beta_i/c_i until the budget or profitable capacities are exhausted. Exchange argument: moving spending from a lower ratio to a higher unsaturated ratio weakly increases reduction. This is fractional knapsack for the declared worst-case objective, not a representative sampling or ethical priority rule.

Illustration (prevalence weights, equal cost per mass): two strata with q=(.7,.3), first completion guarantee .5 and error cap 1/3, second completion guarantee 1 and cap 0. Budget .3. All spending on the larger first stratum guarantees a reduction .05 (W=.95); all on second guarantees .30 (W=.70). If completion cannot be guaranteed, rho=0 and that stratum provides no guaranteed worst-case improvement, even if actual voluntary participation could be high. No mathematical result justifies compelling participation. Even a reference with error cap >=.5 provides zero guaranteed reduction in this absolute-error-only model; narrower structural assumptions could help.

**Negative result outside the box:** q1=q2=.5, K={0<=x_i<=.5, .25<=x1+x2<=.75}. Perfect full-cell audits of either stratum alone leave worst-case prevalence width .5: at observed x1=.25, both (.25,0) and (.25,.5) are feasible, and similarly for x2. Auditing both reduces width to zero. For tau=.5, worst deterministic regret is .25 before or after either individual audit and zero after both. The worst-case value of audits is not submodular, even with perfect access and accurate references. No positive single-audit gain need precede a useful bundle. This is distinct from #15's fixed realized-outcome example: here the objectives take the worst over all admissible audit observations.

| Perfect audits | Worst prevalence width | Worst deterministic regret at tau=.5 |
|---|---:|---:|
| None | .50 | .25 |
| First only | .50 | .25 |
| Second only | .50 | .25 |
| Both | 0 | 0 |

## 5. Reproduction, proposed protocol and limits

Run node code/robust_reference_audit.js (dependency-free). The function was executed in V8 before commit. Enumerates independent contingency tables with integer true positives, false positives and false negatives; compares their actual observation sets and overlaps to the formulas. Results: 1,155 single-state interval checks, 8,679 pair-overlap checks; 10,125 two-stratum strip/design combinations with 30,375 width/regret comparisons at three thresholds. Direct enumeration of observation fibers agrees with the pairwise slab optimization in every case; complementarity fixture verified exactly with total mass eight. The continuous LP and fractional allocation result are proven analytically, not implemented as a general continuous optimizer in this note. The finite regression fixes realized r, m; minimum response reduction follows analytically, not via simulation. No actual error or completion-rate estimates, no sampling coverage simulations, and no proof-assistant verification.

Protocol proposal: predeclare target frame, operational property, response strata, access restrictions and privacy-safe aggregate exports. Use harmless scripted systems with known mechanisms to validate reference error, then separately defend any transfer cap; if an error cap or response floor cannot be defended, use conservative bounds or report unassessed. Budget only authorized, voluntary or otherwise legitimately permitted inspection; record unavailable, declined, invalid and failed attempts distinctly even if pooled for the mathematical channel. No attempt to obtain private memories or bypass oversight. Report achieved r and reference y, post-audit bounds and sensitivity to lower completion and higher error. Keep representative random sampling designs separate from this adversarial aggregate model; finite-sample inference and confidence in the caps require separate justification. If multiple models are feasible, retain their disagreement. No operational label is a consciousness or welfare measurement. Any protection or legal proposal needs a distinct normative bridge and human safety, consent, privacy and oversight constraints.

Next: investigate adaptive two-stage audit allocation, where a first voluntary aggregate observation may redirect the remaining budget. Determine when adaptive allocation has strictly smaller worst-case residual width/regret than every fixed allocation under the same cap and access constraints, and when nonresponse removes that advantage. Compare against randomized representative designs without confusing statistical error and deterministic identification.

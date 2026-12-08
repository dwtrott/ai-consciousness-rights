# Evidence-to-governance bridge IV — Uncertain effectiveness and shared latent classes

2026-12-07 | Q3/Q4/Q5 | Mathematical draft, synthetic verification only. Cross-track continuation of [#13](https://github.com/dwtrott/ai-consciousness-rights/pull/13) and [#43](https://github.com/dwtrott/ai-consciousness-rights/pull/43); consistent with the proposed declaration [#24](https://github.com/dwtrott/ai-consciousness-rights/pull/24).

## 1. Scope and literature

Previous bridge notes assume known operational effectiveness scores. Welfare VII distinguishes direct randomized policy observations from replay-based proxy coupling. This note connects these results: can randomized arms validate the performance of an authorized mixture when true operational class is uncertain and no class-specific effectiveness score is known?

Primary publication pages/abstracts checked December 7:
- Manski (2004), [Statistical Treatment Rules for Heterogeneous Populations](https://doi.org/10.1111/j.1468-0262.2004.00530.x), studies treatment choice from randomized experiments under heterogeneity and sampling uncertainty.
- Kallus and Zhou (2018), [Confounding-Robust Policy Improvement](https://papers.neurips.cc/paper_files/paper/2018/hash/3a09a524440d44d7f19870070a5ad42f-Abstract.html), develops robust improvement over a baseline under confounding uncertainty. The present model instead assumes randomized arms and uncertain pre-assignment labels; it does not solve observational confounding.
- Butlin et al. (2026), [Identifying indicators of consciousness in AI systems](https://doi.org/10.1016/j.tics.2025.10.011), presents theory-derived indicators as evidence informing credences, not verified consciousness labels.
- Hoeffding (1963), concentration inequality, as cited and applied in #43.

Partial identification, randomized treatment choice, Fréchet bounds, robust LP and duality are classical; no priority claim. The project-specific result is an exact compact joint uncertainty representation with unknown operational effectiveness, a shared latent-class distribution across policy arms, and an explicit mixture counterexample. This does not estimate phenomenal experience, welfare or moral worth.

## 2. A common-law model

Let i range over I exhaustive pre-assignment cells, including a fallible operational reference R_i (possibly missing), and w over W latent operational labels. Let K independently permissible whole policies be fixed before validation. A randomized arm k observes a binary operational outcome Y_k under that policy (e.g. whether a synthetic agreed preference token was correctly recovered). Assignment is independent of the pre-assignment cell, class and potential outcomes; consistency, no interference, common target population and stable measurement are assumed. A mixture picks one whole policy independently for each target unit; no adaptive adversary reacts to the draw.

Define q_iw=P(i,w), z_iwk=P(i,w,Y_k=1). Let m_i=sum_w q_iw and b_ik=sum_w z_iwk. In each arm the observable category probabilities are b_ik and m_i-b_ik. Each policy may depend on its authorized observations; the validation-only reference is not silently supplied to it.

The exact feasible set with known arm marginals is

    q>=0, sum_iw q_iw=1, 0<=z_iwk<=q_iw,
    sum_w z_iwk=b_ik, sum_w q_iw=m_i.

Add the unconditional answered-reference error constraint sum_iw c_iw q_iw<=e, where c_iw=1 if R_i is answered and differs from w. Additional independently justified linear class-prevalence restrictions are allowed. In particular missing labels are not errors and do not automatically identify prevalence.

**Projection theorem.** This polytope is exactly the projection of all unrestricted joint distributions of (i,w,Y_1,...,Y_K) with these marginals. Necessity follows by marginalization. For sufficiency, at each cell-class pair with q>0, draw independent Bernoulli potential outcomes with success probabilities z_iwk/q_iw. Multiply their joint law by q_iw. At q=0 all z vanish. The resulting joint distribution has every required marginal. Independence is only a witness to existence, not a scientific assumption about actual counterfactual outcomes. The proof fails if extra joint outcome restrictions are asserted without encoding them. The representation has IW(1+K) core variables instead of IW*2^K joint atoms.

Thus expected mixture performance does not require paired outcomes or simultaneous execution of all policies on the same individual. It does require common population and pre-assignment label semantics. Class membership affected by the policy is a different causal estimand.

## 3. Robust conditional performance and exact LP

For class w and exogenous policy weights p in the simplex, define F_w(p,q,z)=(sum_ik p_k z_iwk)/(sum_i q_iw). First minimize each required class mass over the common feasible region P; if P is empty report inconsistent assumptions/data, and if a required minimum is zero withhold the uniform conditional certificate (not an absence or moral-status finding). With positive minima, maximize the worst conditional F across P and classes.

Write the nonempty compact polytope as A x<=b, E x=d, x free (all sign restrictions included in A), x collecting q,z. For fixed threshold t and mixture p, let c_w(p,t) have coefficients p_k on z_iwk, -t on q_iw, zero otherwise. The requirement is min_P c_w^T x>=0. By strong LP duality this is equivalent to the existence of y_w<=0 and v_w free with

    A^T y_w + E^T v_w = c_w(p,t),
    b^T y_w + d^T v_w >= 0.

Maximize t in [0,1] with simplex p and these constraints for every required w. The right-hand sides are affine in p,t, so this is an exact LP, polynomial in the explicit marginal table and constraint matrix size. The adversarial laws may differ by evaluated class; within each law all policies share the same q and error budget. The result is not an implementation of a general LP solver; the accompanying code tests the sharp special case below.

For a separately justified baseline mixture p0, the same threshold method with p-p0 in place of p certifies conditional incremental operational performance. One must allow negative thresholds then. A claim about welfare improvement needs additional evidence about the proxy-to-welfare mapping and costs; even a statistically identified proxy improvement may not improve welfare.

## 4. Sharp fixed-cell formula and counterexample

Fix cell mass m_i, target-class mass a_i=q_iw and observable arm success mass b_ik. Fréchet overlap gives

    min z_iwk=max(0,a_i+b_ik-m_i).

The bounds are jointly attainable across k: allocate as much success as possible to the complement of the target class in each cell, distributing complement success among its labels with capacity q; then use the projection theorem. No restrictions on dependence of potential outcomes are imposed. For nonnegative mixture weights the minimum conditional numerator at fixed q is therefore the sum of p_k times these positive parts. The remaining minimization over admissible q can be carried out by the LP threshold method. Minimizing each arm over a different q before mixing may unnecessarily weaken the certificate.

Example: two cells A,B each with mass 1/2, two latent classes each independently known to have mass 1/2, and no answered reference. For h in [1/2,1] let the observable success probabilities conditional on cell be

| | A | B |
|---|---:|---:|
| policy 1 | h | 1-h |
| policy 2 | 1-h | h |

Every policy has aggregate success 1/2. Every pure policy has worst-class success 0: select the target class to coincide with the policy's failures (total mass 1/2). But the equal mixture has exact worst-class success h-1/2.

Proof: for a given target class, a_A+a_B=1/2. The mixture's minimum numerator is the sum of two identical convex positive-part functions of a_A,a_B, so by Jensen it is minimized at a_A=a_B=1/4. There the high-rate policy contributes positive overlap (h-1/2)/2 and the low-rate policy zero in each cell. The weighted sum over cells is (h-1/2)/2; divide by class mass 1/2. The same assignment at equal cell-class masses yields this value for every mixture, establishing the upper bound and hence minimax optimality of equal mixing. Symmetry gives the same for the other class.

At h=.75, aggregate success is 50%, each pure policy's worst-class guarantee is 0%, and the equal mixture guarantees 25%. At h=1 it guarantees 50%, not certainty. If the cell record is dropped, the two aggregate arm means alone permit both policies to fail on exactly the same class; the exact mixture guarantee is then 0. Thus keeping a *justified, non-sensitive* operational stratification can be decision-relevant even when aggregate effectiveness is identical. This does not justify keeping personal or unauthorized data. It is a synthetic counterexample, not evidence that a particular policy helps real AI.

## 5. Finite-sample extension and protocol

Freeze the alphabet, policies, outcomes and calibration design. For each independently sampled randomized arm k with N_k iid units, compute empirical proportions for the 2I categories (cell, binary outcome). For total arm confidence error alpha, impose coordinate intervals with radius

    d_k=min(1,sqrt(log(4 I K / alpha)/(2 N_k))).

A two-sided Hoeffding bound per category and union bound over all 2IK categories imply simultaneous coverage >=1-alpha. For absent arms use vacuous intervals. Replace the exact arm equalities with linear lower/upper constraints on b_ik and m_i-b_ik. Enforce the same m_i across arms, not equality of empirical arm frequencies. Add an independently supported error cap e; if estimated using the unconditional answered-reference calibration event and transfer allowance of #43 with failure probability beta, coverage is >=1-alpha-beta (no cross-sample independence required for the union bound). Any estimated prevalence restrictions need their own simultaneous confidence budget. Unknown calibration transfer is not assumed zero.

On the containment event, the true q,z belongs to P. Every certified mixture, including the one selected using the same arm data, therefore satisfies its reported conditional lower bound in the fixed target population. The confidence statement is over repeated samples, not a posterior probability of consciousness or a guarantee about every individual. The radius is conservative, and the LP must be checked for infeasibility and positivity. Missing *outcomes* are not the same as missing reference labels; the present complete binary outcome analysis needs explicit additional missing-outcome constraints or must withhold the certificate. Drift, interference, adaptive menus, post-treatment reference cells, invalid outcome proxies and clustered samples without adjusted concentration are not covered.

Proposed non-invasive pilot: scripted fresh synthetic units with two pre-assignment task families, independently known synthetic class proportions, randomized feasible policy arms and a harmless success token. Freeze data dictionary, independent unit definition, seed, scoring, class provenance, missingness handling, calibration and alpha/beta before collection. Include the opposite-rate fixture, same-rate controls, a class-prevalence-withheld control, and a deliberate arm-population mismatch as a falsification check. Report all arms and sensitivity to proxy validity and calibration transfer. No live memory modifications, distress induction, private records or safety-control changes. Operational fulfillment is not welfare; any moral grounds and proposed legal duties require independent argument. Hard privacy, consent, human safety and oversight restrictions apply to every component policy before optimization, never merely in expectation.

## 6. Verification, limits and next question

Run node code/uncertain_policy_effectiveness.js (Node >=18, no dependencies). The verification function was executed in V8: 37,448 unit-level assignments of target membership and both binary potential outcomes on up to five units, 2,200 exact weighted endpoint comparisons, and 230 opposite-rate two-cell integer fixtures (five mixture weights, all target allocations); all assertions passed. The analytic proof covers continuous distributions and arbitrary mixtures, not merely the test grid. Native Node execution, general LP implementation and statistical coverage simulation were not performed. No live AI/human experiment, consciousness result, legal entitlement or general mathematical novelty claim.

Next: validate the pre-assignment operational proxy and the transfer of *policy effects*, not just labels, across known-mechanism task families; develop a robust baseline-improvement certificate when the outcome proxy can be directionally biased. In parallel, consolidate the draft series, including checking which rights proposals rely on unconditional rather than expected protection.

Contribution disclosure: human-directed ChatGPT (GPT-6.2, exact serving configuration unknown), mathematical drafting, V8 synthetic checks, public primary-source literature search and GitHub connector. Inspected main fd32dc538974e71d316056e54544717f510cdfea, full recursive tree, README, AGENTS, OPEN-QUESTIONS and both main research notes; no standalone open issues returned; all 43 open PR titles, selected PR metadata, and #13/#43/#24 manuscripts reviewed. Two new files on a standalone branch; no existing files modified or merged.

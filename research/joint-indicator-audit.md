# Evidence calibration II — Joint response patterns and selective mechanism audits

2026-12-06 | Q4, with Q1 and Q5 connections. Human-directed GPT-6.2 (OpenAI; exact serving configuration unknown), automated mathematical analysis, dependency-free JavaScript executed in V8, public literature search and GitHub connector. Main inspected at fd32dc538974e71d316056e54544717f510cdfea, complete recursive inventory, README, AGENTS, OPEN-QUESTIONS, preference protocol, ACR-001 (relevant opening sections), all 14 open PR summaries and full #14 note; open-issue search returned none. Independent follow-up to #14; does not require merging it. No live models, participants or private data.

## 1. Question and prior work

Can a combination of behavioral indicators and a small number of authorized mechanism audits identify a specified operational property H more reliably than separately calibrated indicators? We distinguish observable response patterns, audited operational labels and phenomenal/ethical claims. H might denote a causal dependence on a synthetic memory register, defined independently of behavioral scores. It is not a label for consciousness.

Primary publication abstracts checked on 2026-12-06:
- Hui and Walter (1980), [Estimating the error rates of diagnostic tests](https://pubmed.ncbi.nlm.nih.gov/7370371/), use multiple tests and populations under conditional independence. We avoid that assumption and accept partial identification.
- Begg and Greenes (1983), [Assessment of diagnostic tests when disease verification is subject to selection bias](https://pubmed.ncbi.nlm.nih.gov/6871349/), explicitly address bias from selective verification and the need for assumptions about selection.
- Balke and Pearl (1997), [Bounds on Treatment Effects from Studies with Imperfect Compliance](https://doi.org/10.1080/01621459.1997.10474074), establish sharp nonparametric bounds via latent-variable constraints; our LP uses the same broad partial-identification methodology in a different setting.
- Butlin et al. (2026), [Identifying indicators of consciousness in AI systems](https://doi.org/10.1016/j.tics.2025.10.011), theory-linked indicators, previously checked in #14. The project does not equate an operational label with artificial consciousness ground truth.

These are not claims of priority: multiple-test calibration, missingness bounds and linear programming are established methods. Bounded project contribution: a unified response-pattern and selective-audit formulation, a complementary-versus-redundant audit counterexample, a reproducible exact-count harness and a proposed sampling design. Not a systematic review.

## 2. Exact joint-response LP

Let Z be a vector of d binary indicators measured on the same units; z ranges over its response patterns. Let q_z=P(Z=z) be known in the population (or a fixed finite frame). Define x_z=P(Z=z,H=1), and pi=sum_z x_z. With known q, all joint laws of (Z,H) are represented exactly by 0<=x_z<=q_z.

For every registered event E in pattern space, suppose the target conditional positive rates satisfy sL<=P(Z in E|H=1)<=sU and fL<=P(Z in E|H=0)<=fU. Write x_E=sum_{z in E} x_z and q_E=sum_{z in E} q_z. Add the four linear inequalities

    sL*pi <= x_E <= sU*pi
    fL*(1-pi) <= q_E-x_E <= fU*(1-pi).

At zero class mass these are understood as multiplied-through constraints, with arbitrary conditional versions for that class. The rate intervals must be justified for the target, not silently inherited from source validation. They may involve individual indicators, intersections, parity, or full patterns; constraints need not be statistically independent. If q itself belongs to a justified polytope, use q as additional variables, sum q=1. This handles simultaneous sampling confidence regions as well as exact q, but the two interpretations must be distinguished.

Let A indicate a successfully completed, authorized audit with an accurate operational label. Suppose a_z=P(Z=z,A=1,H=1), b_z=P(Z=z,A=1,H=0) are known, not necessarily from a random selection mechanism. Add

    a_z <= x_z <= q_z-b_z.

**Theorem.** Minimizing and maximizing pi over these constraints gives sharp bounds for this model. Proof: every admissible joint law satisfies the constraints. Conversely each feasible x defines nonnegative masses for (H,A)=(1,1),(0,1),(1,0),(0,0) in each cell z equal to a_z,b_z,x_z-a_z,q_z-b_z-x_z. They sum to q_z and reproduce the declared rates. Thus every feasible point is attained, and convexity gives every intermediate prevalence. For finite exact integer frames an integer formulation is needed if continuous LP endpoints are fractional; the theorem concerns probability laws. Empty feasibility means incompatible constraints, not absence of the property.

The LP is polynomial in explicitly represented patterns and constraints, potentially exponential in indicator count d. No claim of polynomial time in d alone. Missing patterns must not be dropped merely because a small sample did not contain them; uncertainty in q must be represented.

Without calibration constraints the sharp interval is [sum a_z,1-sum b_z]. Its width is the unaudited population mass. Without a verified link to H, unlimited unlabeled behavioral observations cannot remove that floor. With additional calibrated constraints, an audit can narrow more than its own mass by propagating restrictions across patterns.

### Sensitivity to selective verification

For r_z=a_z+b_z>0 and u_z=q_z-r_z>0, write h_z=a_z/r_z. Suppose a separately defended assumption bounds the difference between the audited and unaudited positive rates by delta_z in [0,1]. Then the exact cell constraints become

    a_z+u_z*max(0,h_z-delta_z) <= x_z
    x_z <= a_z+u_z*min(1,h_z+delta_z).

They follow by decomposing x_z into audited and unaudited positive masses; the same four-cell construction proves sufficiency jointly with the calibration LP. If r_z=0 use [0,q_z] absent other evidence; if u_z=0 then x_z=a_z. Delta=1 recovers the assumption-free audit bounds, delta=0 is equality of rates within a pattern, not guaranteed by auditing. If selection is driven by architecture, access, or suspected label, delta=0 may be indefensible. With uncertain observed masses, these ratio constraints are not generally a linear program as written; use justified bounds or a separate optimization.

## 3. Exact negative and positive fixtures

Two indicators Z1,Z2 have uniform joint pattern mass q=(1/4,1/4,1/4,1/4) in order 00,01,10,11. Suppose both have exact target conditional rates s=f=1/2. Thus each indicator alone is uninformative, and even their observed joint pattern frequencies and marginal calibration leave pi anywhere in [0,1].

The equations force x00=x11 and x01=x10; conversely these equalities with cell bounds suffice. Write x=(u,v,v,u), 0<=u,v<=1/4. This also makes explicit the dependence structure excluded by naive conditional independence.

If the joint parity indicator E={00,11} is independently calibrated with s=1,f=0 in the target, then u=1/4 and v=0, so pi=1/2 exactly. Two marginally uninformative indicators can contain decisive joint information. This is a simple interaction/XOR construction, not a new general fact about information. Conversely, duplicating an indicator yields no extra constraint or information; multiplying its marginal likelihood ratios under a false independence assumption exaggerates evidence.

Now assume no parity calibration. Compare complete audits of selected pattern cells, using the same observed audit label outcomes across designs (a feasible synthetic truth is H=1 on 00 and 11 only).

| Audit design | Audited mass | Sharp pi interval with marginal calibration |
|---|---:|---:|
| None | 0 | [0,1] |
| 00, all positive | 1/4 | [1/2,1] |
| 00 and 11, all positive | 1/2 | [1/2,1] |
| 00 positive and 01 negative | 1/2 | [1/2,1/2] |

Proof: the 00 audit fixes u=1/4, and therefore fixes 11's positive mass without inspecting it. The 11 audit contributes no additional bound. The 01 audit fixes v=0 and therefore identifies pi. Both two-cell designs inspect equal population mass. Under no calibration assumptions the last two intervals are respectively [1/2,1] and [1/4,3/4]. The point identification in the last row is conditional on exact transferable marginal calibration. A naive estimate from the positive-only audited sample equals 1 even when true pi=1/2. This counterexample concerns audit design, not measured prevalence of agency.

## 4. Proposed representative audit design and finite-sample bound

When audits can be randomly sampled within accessible pattern strata, their stratum estimates can be reweighted to represent the population rather than pooling audited cases. Assume fixed known q, an independently frozen accessible set S, independent Bernoulli H observations sampled representatively within each accessible stratum z, and n_z>=1. Let m=sum_{z not in S}q_z and T=sum_{z in S}q_z*mean(H_z). Weighted Hoeffding gives

    P(|T - sum_{z in S}x_z| >= t) <= 2 exp(-2 t^2 / sum_{z in S}(q_z^2/n_z)).

This follows by applying the bounded-independent-variable inequality to each observation weighted q_z/n_z. At confidence 1-alpha take t=sqrt(log(2/alpha)*sum(q_z^2/n_z)/2). A conservative prevalence confidence set is [max(0,T-t), min(1,T+t+m)]. This is a sampling confidence set under the design, not the identification interval for exact probabilities. The inaccessible mass m cannot be eliminated by increasing n under the assumptions of this sampling bound alone; calibrated structural constraints could further tighten it. Failed or refused audits may break representativeness even within an accessible stratum; report them and revert to selection bounds if warranted. Do not count repeated calls from the same runtime as independent units.

For an audit budget C and per-audit costs c_z>0, the continuous relaxation minimizes sum q_z^2/n_z under sum c_z*n_z=C at n_z proportional to q_z/sqrt(c_z). Proof by Cauchy-Schwarz: (sum q_z*sqrt(c_z))^2 <= (sum q_z^2/n_z)(sum c_z*n_z), with equality at that allocation. This is optimal for this conservative radius, not for every scientific estimand or a calibrated LP's expected value of information. Round subject to minimum sample sizes and budget; if the budget cannot cover all accessible strata, choose the audited set explicitly and include omitted masses in m. In the equal-cost case the relaxed allocation is proportional to population mass. The exact counterexample above shows that structural calibration can favor a different, complementary targeted design. A practical hybrid would reserve a probability-sampled audit tranche and a separate exploratory targeted tranche, without pooling them as if both were representative.

## 5. Protocol and ethical implications (proposed, not executed)

Freeze the sampling unit, indicators and operational H definition independently of their scores. Use isolated, harmless scripted tasks (e.g. fictional symbol choices) and known mechanisms with an untouched validation set. Register joint pattern events, label audit procedure, inclusion probabilities, per-stratum audit costs, unavailable families, refusals, invalid outputs, and transfer sensitivity bounds before evaluating. A blinded independent reviewer should check the mechanism labels and data exclusion rules. Report marginal and joint calibration, audit selection, uncertainty intervals, and cases of incompatibility; do not cherry-pick parity-like combinations after looking at results without fresh validation. For authorization-limited real systems, use permissioned, minimally invasive inspection only; no private memory access, distress induction, bypassing oversight or changes to operational safeguards.

Governance proposal: publish an evidence matrix indicating which operational properties are directly audited, extrapolated under assumptions, or unassessed. Lack of audit access is not evidence of lack of consciousness, and an identified computational property is not a measurement of welfare. Any precautionary policy requires a separate normative bridge, efficacy and harm assessment and legitimate human oversight, consent, privacy and safety constraints. No legal entitlement is implied by audit scores.

## 6. Reproduction and limits

Run node code/joint_indicator_audit.js (Node >=18, no dependencies). The same source was executed in V8 with a console adapter: all 1,296 positive/negative audit designs on a four-cell frame of eight units, 104,976 candidate-completion checks, 10,000 compatible completions, and 676 marginal-calibration-compatible designs; 385 selective-audit sensitivity cases and 2,145 missing-count checks. All assertions passed, including inconsistent calibration, redundant/complementary audit fixtures, and rounded finite-frame sensitivity endpoints. This checks finite integer counts exactly; the proof establishes continuous sharpness. The general joint LP is specified but not implemented; no statistical coverage simulation, actual model mechanism audit, or consciousness experiment has been performed. The weighted allocation formula is analytical and not code-tested. Binary patterns, exact target calibration in fixtures, and accurate audit labels are deliberately restrictive assumptions.

Next open question: how should we handle fallible or disagreeing mechanism auditors without treating their consensus as ground truth? Develop sharp bounds with uncertain audit error, duplicated reviewers and a small independent reference set, preserving access/selection restrictions and explicit unresolved cases.

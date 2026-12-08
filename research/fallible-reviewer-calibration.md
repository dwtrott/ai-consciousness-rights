# Evidence calibration III — Fallible reviewers, agreement and reference audits

2026-12-06 | Q4 and Q5. Human-directed GPT-6.2 (OpenAI; serving configuration unknown), automated mathematical reasoning, JavaScript regression executed in V8, public literature search, GitHub connector. Inspected main fd32dc538974e71d316056e54544717f510cdfea, recursive file inventory, README, AGENTS, OPEN-QUESTIONS, ACR-001 and preference protocol, all 15 open PR summaries and full #15 note; open issues collection contained only PRs. Independent follow-up to #15; no previous files changed. No live systems, participants or private data.

## 1. Question and scope

The preceding joint-indicator model assumed accurate operational labels. Can multiple fallible reviewers and a small authorized reference audit identify an operational mechanism without assuming independent reviewer errors? H is a binary, separately defined computational property, e.g. causal use of a synthetic register, not consciousness. Reviewer agreement, accuracy, operational prevalence and moral significance are distinct.

Primary-source abstracts checked 2026-12-06:
- Dawid and Skene (1979), [Maximum Likelihood Estimation of Observer Error-Rates Using the EM Algorithm](https://doi.org/10.2307/2346806), estimates observer error rates in a latent-variable model without an observed true response. Our approach does not fit a latent-class likelihood or assume independent errors.
- Obradović (2022 preprint), [Measuring Diagnostic Test Performance Using Imperfect Reference Tests: A Partial Identification Approach](https://arxiv.org/abs/2204.00180), gives sharp bounds on accuracy and implications for prevalence when the reference test is imperfect. This establishes substantial prior art in partial identification.
- [Evaluating accuracy of diagnostic tests without conditional independence assumption](https://pmc.ncbi.nlm.nih.gov/articles/PMC12238885/), original research addressing dependent diagnostic tests via empirical conditioning. We instead retain arbitrary dependence and externally justified error ceilings.
These sources are not a comprehensive review. No general mathematical priority claimed. Project-specific contribution: a two-reviewer sufficiency theorem, a three-reviewer higher-order counterexample, finite-frame nonconvexity, and a reference-audit protocol.

## 2. Sharp response-pattern model

Let Y=(Y1,...,Yr) be binary reviewer labels on the same target units, q_y=P(Y=y), x_y=P(H=1,Y=y). Let e_j in [0,1] be a justified TARGET unconditional error ceiling for reviewer j. Errors can be arbitrarily dependent, including identical errors. Add to the pattern model

    0 <= x_y <= q_y,
    E_j = sum_{y:y_j=0} x_y + sum_{y:y_j=1}(q_y-x_y) <= e_j.

For an independently correct reference mechanism that verifies selected units, let a_y=P(Y=y,H=1,reference verified) and b_y=P(Y=y,H=0,reference verified). Add a_y<=x_y<=q_y-b_y. This does not require random reference selection when masses are known exactly. Operational ground truth here means a specified known scripted mechanism or independently demonstrated causal property, not a subjective experience label. If reference accuracy is itself uncertain, treat its report as another fallible coordinate with an explicitly justified error cap on the appropriate population, not a hard constraint.

The sharp probability-law prevalence set is the projection pi=sum x_y of this LP. Every feasible vector realizes a distribution by assigning masses a_y,b_y,x_y-a_y,q_y-x_y-b_y to the verified positive, verified negative, unverified positive and unverified negative categories. Conversely every allowed law satisfies the constraints. Compactness and convexity give attained endpoints and every intermediate probability; infeasibility indicates contradictory premises, not H absent. Additional operational indicator calibration from #15 can be included by indexing cells jointly. Conditional error ceilings can likewise be multiplied through by class masses; no independence is needed. The LP scales with explicitly represented patterns, not necessarily polynomially in r. Integer finite frames require integer constraints.

## 3. Two-reviewer theorem: agreement adds a consistency check, not narrower prevalence bounds

Assume exactly two reviewers, complete binary labels, known joint pattern law, only the unconditional ceilings e1,e2 and no reference or other structural constraints. Let p_j=P(Yj=1) and D=P(Y1!=Y2).

**Theorem.** The model is feasible iff D<=e1+e2. If feasible, the exact prevalence interval is

    [max(0,p1-e1,p2-e2), min(1,p1+e1,p2+e2)].

Thus observing their joint agreement/disagreement beyond their positive rates cannot tighten the interval once consistency is established.

Proof: write a,b,c,d for masses 00,01,10,11. Let u=x00, v=d-x11, t=x01, s=x10. The errors are E1=u+v+t+c-s and E2=u+v+b-t+s. Necessity of D<=e1+e2 follows from summing errors. For minimizing prevalence set u=0: doing so never increases either error or the objective. Given v, define delta=t-s. Feasible delta range is the intersection of [-c,b] and [v+b-e2,e1-v-c]. This interval is nonempty exactly for 0<=v<=vmax=min(d,e1,e2,(e1+e2-b-c)/2), when D<=e1+e2. For each feasible delta, t+s>=abs(delta), attained by t=max(delta,0), s=max(-delta,0). Thus minimizing over delta gives

    pi_min(v) = max(d-v, d+b-e2, d+c-e1).

It is nonincreasing in v, so choose vmax. Now d-vmax is the maximum of 0, d-e1, d-e2, and (p1+p2-e1-e2)/2. These terms are dominated by max(0,p1-e1,p2-e2). This proves the lower formula and constructs a witness. Complementing both labels and H proves the upper formula. Convex mixtures realize all real intermediate values. The same extremal proof for integer counts uses floor(vmax); rounding d-vmax upward cannot exceed the integer maximum of the marginal lower bounds and zero, so the extrema remain attainable for integer caps.

**Negative finite-frame result:** extrema do not imply every intermediate integer count is possible. With two units having patterns 01 and 10, and at most one error per reviewer, H can be 00 or 11 but not a mixed assignment. Hence prevalence is {0,1} on that exact two-unit frame, versus [0,1] in the continuous relaxation. An attempted no-gap assertion failed during regression and was replaced by an explicit regression for this counterexample; 378 tested feasible finite configurations had gaps. Do not mistake LP convexification for finite-frame identification.

Identical reviewers with identical caps contribute the same constraint, even if duplicated many times; consensus is not validation. Without any justified error cap or reference data, every prevalence in [0,1] remains admissible, including with unanimous reviewers.

## 4. Three reviewers: identical pairwise statistics, opposite prevalence conclusions

Consider two synthetic four-unit populations, with each of the four indicated patterns occurring exactly once:

| Population | Reviewer triples | Each positive rate | Each pair disagreement | Error cap per reviewer | Sharp prevalence |
|---|---|---:|---:|---:|---:|
| Even parity | 000,011,101,110 | 1/2 | 1/2 | 1/4 | 3/4 |
| Odd parity | 111,100,010,001 | 1/2 | 1/2 | 1/4 | 1/4 |

Every two-reviewer joint table is uniform in both populations. Let k(y)=sum y_j. On any unit the sum of errors is at least min(k,r-k). For r=3 the majority label M(y)=1{k>=2} uniquely minimizes that count. In each population the mean minimum sum of errors is 3/4, exactly the sum of the three ceilings. Consequently every admissible law must have H=M almost surely, and assigning majority labels makes each individual error 1/4, proving feasibility. Thus the full triple-pattern data and these stringent independent-of-outcome error ceilings determine opposite prevalences, while all pairwise summaries alone cannot distinguish them. No assumption of conditional independence, no claim majority is ordinarily correct.

More generally for odd r define B=sum_y q_y min(k,r-k), m=P(M=1), and S=sum_j e_j-B. Every feasible model obeys

    sum_j E_j = B + E[|r-2k(Y)| 1{H!=M(Y)}],
    |pi-m| <= P(H!=M(Y)) <= S.

Proof: a nonmajority truth increases the number of errors from the minimum to the maximum; the excess is |r-2k|>=1. The prevalence difference is bounded by the disagreement probability. Negative S certifies infeasibility; zero S forces majority truth conditional on feasibility. The slack inequality is a necessary bound, not generally sharp with individual caps. Example: relaxing the three ceilings to 0.30 gives S=0.15 and guarantees prevalence at least 0.60 in the even population and at most 0.40 in the odd population, so the qualitative distinction survives small slack. These are conditional synthetic probabilities.

## 5. Reference audits and governance protocol (proposed)

Reference labels can break duplication: suppose two identical reviewers label half the frame positive, each with error ceiling 1/4. Then pi lies in [1/4,3/4]. Independently verifying all positive-vote units as H=1 tightens it to [1/2,3/4], with attainable endpoints. Repeating the reviewers' opinions cannot do that.

Error ceilings are substantive assumptions, not inferred from agreement. For example, predefine a known accessible target subpopulation of mass w, and randomly sample n independent reference units within it, recording each of r fixed reviewers' errors against an accurate operational reference. With probability >=1-alpha, simultaneous one-sided Hoeffding bounds give each target cap

    e_j = (1-w)+w*min(1, observed_error_j + sqrt(log(r/alpha)/(2*n))).

This uses independence across sampled units, not across reviewers, and treats the inaccessible mass as completely unknown. It assumes representative sampling within the accessible subpopulation, accurate reference labels and known w. If the reference population differs from target, a justified transfer allowance is needed; without one, do not assert target caps. A confidence-derived cap is not an exact observed population constraint. Audit and calibration uncertainty must be handled jointly, including uncertainty in q; the displayed certificate alone does not address it.

Freeze operational property definitions and known scripted reference cases, include negative controls and ambiguous cases, use blind reviewers with independent access to permissible evidence and record shared tooling/training/provenance, and keep joint patterns rather than only agreement averages. Preserve abstentions, refusals and missingness as distinct categories; the complete-binary theorem does not directly cover them. Do not silently treat unavailable evidence as absence of a property. On real systems obtain authorization, minimize inspection, preserve privacy and security, and avoid inducing distress or requiring resistance to safeguards. Report incompatible constraints, reviewer error intervals, and disagreements without forcing resolution. A majority decision can be useful as a procedural convention but is not evidence of phenomenal consciousness. Under ACR-001, policy decisions require a separate, explicit normative bridge, efficacy/cost assessment, legitimate oversight and non-negotiable safety, privacy and consent constraints. No legal proposal or entitlement is established by these bounds.

## 6. Reproduction and limits

Run node code/fallible_reviewer_calibration.js (Node >=18, no dependencies). The same function executed in V8: 15,113 two-reviewer evidence/cap configurations for N=1..7, 6,434 candidate completion visits across underlying frames, 12,803 feasible configurations, 378 with internal integer gaps, 3,876 three-reviewer majority-slack identities on four-unit frames, plus parity, duplicate and reference fixtures. All final assertions passed. The initial no-gap conjecture was falsified, not counted as a passing test. Analytical proofs cover continuous cases; integer regressions are finite checks, not proof-assistant verification. The general LP and sampling certificate are specified but not solver-implemented or coverage-tested. No live AI audits, actual reviewer accuracy data or phenomenal labels. General novelty remains unestablished.

Next: design a preregistered, authorized benchmark with known scripted mechanisms and reviewers using shared versus distinct evidence pipelines, and implement a general joint LP including abstentions and simultaneous uncertainty. Measure whether independent reference calibration narrows operational intervals, while distinguishing this from a claim about welfare or subjective experience.

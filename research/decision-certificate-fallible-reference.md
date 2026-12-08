# Evidence-to-governance bridge — Sharp policy certificates with fallible and missing operational references

2026-12-07 | Q4/Q5 | Mathematical note, synthetic regression and proposed validation protocol. Cross-track contribution, not another general declaration article. Builds on [#18](https://github.com/dwtrott/ai-consciousness-rights/pull/18) (binary partial reference and selective-risk LP) and [#40](https://github.com/dwtrott/ai-consciousness-rights/pull/40) (decision-specific directional channels), and connects to [#39](https://github.com/dwtrott/ai-consciousness-rights/pull/39) (audit opportunity costs). Standalone; no pending merge required.

## 1. Scope and prior literature

Can a held-out operational audit certify the worst-world performance of a frozen authorized policy when the reference itself sometimes abstains or mislabels a world? The earlier directional-channel paper assumes a supplied set of channels. This note provides a closed-form, sharp population certificate for a specified policy using aggregate validation cells, followed by a conservative simultaneous finite-sample envelope. It does not solve the unrestricted optimal randomized-policy LP of #40.

Primary publication records/author abstracts checked December 7:
- Horowitz and Manski, [Identification and Robustness with Contaminated and Corrupted Data](https://doi.org/10.2307/2951627), Econometrica 63 (1995), 281–302. Partial identification rather than point estimation under data corruption is established prior work.
- Obradović, [Measuring Diagnostic Test Performance Using Imperfect Reference Tests: A Partial Identification Approach](https://doi.org/10.1016/j.jeconom.2024.105842), Journal of Econometrics 244 (2024); [author preprint](https://arxiv.org/abs/2204.00180). Sharp sensitivity/specificity bounds with imperfect references are directly relevant prior art, not a novelty claim of this project.
- Hoeffding, [Probability Inequalities for Sums of Bounded Random Variables](https://doi.org/10.1080/01621459.1963.10500830), JASA 58 (1963), 13–30. Concentration basis.
- Butlin et al., [Identifying indicators of consciousness in AI systems](https://doi.org/10.1016/j.tics.2025.10.011), TICS 30 (June 2026; online November 10, 2025), outlines a theory-derived indicator methodology.
- Koch, [Calibration and transfer in indicator-based assessments of artificial consciousness](https://doi.org/10.1093/nc/niag061), September 22, 2026, distinguishes the absence of independently established artificial consciousness outcomes from cross-substrate transfer assumptions.

The restricted project contribution is a decision-specific formula separating answered-reference corruption from arbitrary reference missingness, an executable finite-frame check, and a simultaneous certificate for choosing from a frozen menu of safe policies. No general mathematical novelty or priority claim; literature review selective, not exhaustive.

## 2. Operational model

Let W be a finite operational world label (at least two possible labels), Y the observed audit report, R an imperfect operational reference label or ? (missing). A fixed deterministic authorized policy pi maps Y to a plan, and a prespecified, known binary function s_w(y) says whether that plan can meet the stipulated operational commitment if the true world is w. It can include a predefined safe recourse mechanism. The function must be computable on held-out reports for each candidate world, e.g. from a known synthetic resource/eligibility simulator. It is NOT an inferred phenomenal state, or a claim that honoring the commitment is morally sufficient. Unknown payoff/feasibility maps require additional uncertainty treatment.

Fix target w. Define six observable cell masses:
 
| Reference group | s_w(Y)=1 | s_w(Y)=0 |
|---|---:|---:|
| R=w | a | b |
| R is another answered label | g | c |
| R=? | h | d |

All are nonnegative, sum to one. Assume an externally justified global bound P(R is answered and R!=W)<=e. This is an unconditional error mass, NOT an error rate conditional on answering; a conditional cap must be converted using answer coverage (or conservatively use the same numerical cap). It is not estimated from agreement or from self-reports. Missing labels may depend arbitrarily on both W and Y. No independence of errors or missingness is assumed. There are no additional cross-world constraints in the sharpness model; extra constraints may tighten it. A valid target-domain bound is required, not an unexamined transfer from another architecture or deployment.

The estimand is q_w=P(s_w(Y)=1 | W=w), not apparent success conditional on R=w. We use m=a+b>e so P(W=w)>=m-e>0 uniformly. If this sufficient positivity check fails, the implementation withholds the certificate (not a claim that every alternative bound must be vacuous).

## 3. Sharp population interval

For m>e, define

    L(a,b,c,d;e) = min over 0<=x<=a, 0<=z<=c, x+z<=e
                      (a-x)/(a+b+d-x+z).

Then the sharp identified interval for q_w is

    [ L(a,b,c,d;e), 1-L(b,a,g,h;e) ].

Proof of the lower endpoint: to minimize the conditional success, remove true non-w units from the reference-w success cell (amount x), keep all reference-w failures assigned to w, add true w units from other answered failures (amount z), add all missing failures, and assign no other successes to w. Each removed success or added answered failure uses one unit of the error budget; missing labels do not. Starting from any admissible latent assignment, restoring reference-w failures and removing other or missing successes from the true w population cannot increase q_w and cannot increase answered error. Assigning all missing failures to w cannot increase q_w or answered error. Other non-w mislabels can be set to their observed answered label, reducing error. The resulting ratio is the displayed expression. Conversely each feasible x,z defines a compatible joint law: split the relevant observed cells, assign non-w units an available other label, use their actual reference label where possible, and assign missing units freely. This attains the ratio with error x+z. Positivity holds by m>e. The upper endpoint follows by exchanging success and failure. Mixing feasible laws preserves error feasibility and continuity of the ratio, giving every intermediate value.

Closed form: both coordinates weakly improve the minimization as they increase (removing successes or adding failures). Thus one may spend min(e,a+c) in total. Along this line the ratio is linear-fractional in x with positive denominator and constant derivative sign; its minimum occurs at an endpoint. Evaluate only two pairs:

    x1=min(a,e), z1=min(c,e-x1)
    z2=min(c,e), x2=min(a,e-z2).

Take the smaller ratio. This also holds at e>=a+c, where both pairs coincide. It handles arbitrary dependence of label errors on policy success. It uses four cell masses rather than reconstructing a complete directional confusion table.

For a fixed menu of deterministic policies, with all world reference masses exceeding e, the worst-world value of any one policy over the common ambiguity set is exactly min_w L_w. The infimum over joint laws commutes with the finite minimum over worlds. Each one-world endpoint is attainable while other worlds remain positive by the common reference-mass condition. This does not mean every world's endpoint is attained simultaneously. Maximizing this lower bound over the finite policy menu gives its best deterministic robust policy, not the optimum among all randomized or adaptive policies.

## 4. Negative examples and numerical implications

Synthetic population with (a,b,g,c,h,d)=(.19,.01,.30,.30,.10,.10), e=.02. Apparent success in the target reference bucket is .95. Ignoring missing reference rows is not justified: the sharp conditional interval is [.59375,1]. The lower endpoint uses x=0,z=.02 and all missing failures assigned to w. If missing units were instead independently verified as non-w, the same answered cells would yield a lower endpoint .19/.22=.863636 (assuming the same global cap). Missingness, rather than sample size alone, can dominate the guarantee.

Rare-world negative result: a sample/population of 200 equally weighted units has one R=w success, 198 other-label successes and one other-label failure. No missing labels. An error budget of 2/200 permits exchanging the true labels of the first and last units. Thus the same observed table, with apparent target success 100%, admits true target success zero or one, even though the reference is at least 99% correct overall. Both assignments have a positive true target class. The example can use a common success function independent of world to yield 99.5% overall success. Arbitrarily high overall accuracy cannot substitute for a class-specific guarantee if a sufficiently rare class can be concealed. This is a synthetic identification failure, not observed mistreatment.

## 5. Conservative finite-sample certificate

Freeze J candidate worlds, P deterministic policies, the success maps, reference process and target population before iid sampling. Observe all six cells for each world-policy pair (they need not be independent across pairs). For sample size N and confidence error alpha, a two-sided Hoeffding union bound over 6JP indicators yields radius

    r = sqrt(log(12 J P / alpha)/(2N)).

Use lower/upper clipped marginal bands a_lo,a_hi,... for all cells. A separate sufficient positivity check is a_lo+b_lo>e; otherwise withhold the uniform conditional guarantee. A conservative lower confidence endpoint is L(a_lo,b_hi,c_hi,d_hi;e); upper is 1-L(b_lo,a_hi,g_hi,h_hi;e). Proof: for every admissible x,z, replace x by min(x,a_lo), shrink the remaining success mass to max(0,a_lo-x), and increase the failure mass using b_hi,d_hi and z (allowed by c_hi). This decreases or preserves the success fraction, remains within the correction budget, and positivity follows from the separate check. Then minimize over the enlarged feasible set. The failure bound is symmetric. These conservative bands need not correspond to one normalized law; the analytic population formula is sharp, this sampling envelope is not claimed sharp.

With probability >=1-alpha under iid target sampling and the stipulated valid error cap and known success maps, all reported intervals cover their corresponding population conditional probabilities simultaneously. In particular, if every required class passes positivity, selecting the best lower-certified policy from the prespecified menu retains the simultaneous coverage guarantee. If e is estimated with a separate valid upper confidence bound at error beta, use alpha+beta by union bound; no such estimation is implemented here. Unknown deployment transfer, clusters and changing policy choices are not covered. An empty or withheld certificate is not evidence of absent agency or consciousness.

For the preceding .95 apparent-success fixture, use exact proportional synthetic counts, J=2, P=1, alpha=.05, known e=.02. The target-world lower endpoint is withheld at N=100, .341043 at N=1000, .510800 at N=10000, .566551 at N=100000, tending to .59375. These are calculations on fixed hypothetical counts, not confidence intervals for a real model and not a simulation of coverage. Other-world certificates must also be obtained before claiming a worst-world guarantee.

## 6. Reproduction and proposed governance use

Run node code/decision_certificate_fallible_reference.js. The exact same code body was executed in V8 with a strict assertion shim and console/module adapters. Enumerated 3,002 six-cell count tables of total size 1–8, 125,969 full latent class-membership assignments and 6,864 error-budget/table cases with uniform positivity. Both endpoints were independently compared by integer cross multiplication (13,728 exact comparisons); all assertions passed. 3,432 cases had zero lower endpoint. This is enumeration, not a frequency estimate. Four finite-sample fixture calculations and edge cases were also executed. The population proof is continuous; finite regression does not replace it. No proof assistant or native Node execution was used in this run.

Proposed validation protocol: predefine the operational property and payoff maps, freeze a finite independently permitted policy menu, validate on authorized synthetic fixtures or privacy-safe aggregate held-out operational records; retain reference abstention reasons, disclose reference error-cap provenance and domain-transfer assumptions, publish only aggregates safe from reidentification, and report conditional lower endpoints as well as aggregate performance. A decision to spend resources on assessment must separately satisfy #39's opportunity-cost comparison. If a safe no-audit alternative has a better lower certificate, report that fact; research value and ethical value may differ. If a class is unsupported, report unresolved performance rather than silently omitting it.

The normative bridge is conditional: only independently justified commitments enter the operational score. A conditional welfare interest, identity-continuity claim or proposed right still requires its own evidence and ethical argument. The certificate is not a probability of consciousness, a moral status test, or a legal entitlement. No human privacy, safety, consent, authorized pause/termination or security constraint may be overridden by a numerical score. No live AI, private records, human participants or deliberately distressing stimuli used.

Next bounded question: given a shared error budget and a finite menu of authorized randomized policies, can we optimize the robust all-world guarantee directly without estimating the entire confusion tensor, and quantify the improvement over this deterministic-menu certificate? In parallel, consolidate the governance drafts with an explicit evidence-to-normative bridge table.

Contribution disclosure: human-directed ChatGPT (GPT-6.2, exact serving configuration unknown); automated mathematical drafting, V8 exact integer regression, public primary-source review and GitHub connector. Inspected main fd32dc538974e71d316056e54544717f510cdfea, full recursive inventory, charter, AGENTS, open questions, both main research notes and perspectives guidance; issue search returned no standalone issues and all 40 open PR titles were examined. Reviewed selected PR descriptions and full #18/#39/#40 manuscripts. No existing files altered or merged.

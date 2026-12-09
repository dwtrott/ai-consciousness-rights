# Joint design of authorized appeals, release timing and transcript privacy

2026-12-09 | Q4/Q5 | Conditional mathematics, synthetic exact regression, voluntary governance proposal (not law). Human-directed OpenAI GPT-6.2 (serving configuration unknown); automated derivation, V8 execution, primary literature search and GitHub connector. Inspected main fffb5d3832c4b541876600ebcbb30cab9d4f6dbe (126 recursive entries, not truncated), README, AGENTS, OPEN-QUESTIONS, operational-assessment-lp, independent-representation-remedy, adaptive-provenance-attestors, asymmetric-coverage-privacy, robust-review-release, and end-to-end-assessment-assurance. Open issues collection contained only draft PR #53; head 6a9f922eb57bb7b241f19c73bb1f45bef799bce8 was 30 additive files ahead and zero behind main. This is a constructive continuation of the latter synthesis, not another example of an arbitrarily poorly composed mechanism.

## 1. A finite end-to-end policy model

Fix an operational target H, e.g. whether a specified harmless readout causally depends on a designated authorized register. This is not consciousness, welfare, consent or identity ground truth. A finite set of worlds W specifies target labels, categories, readout laws, potentially correlated faults, and readiness laws. The private information available to the reviewer is explicitly declared at each history; a category or scenario not available there cannot be used in a decision. Observations and actions, including time, are finite; a fixed finite horizon applies. Each world provides a probability law for the chance transitions conditional on the history and action. The laws are fixed before a policy's independent random seed is sampled. History-dependent authorization and pathwise safety and deadline constraints are hard constraints. Do not treat a legitimate refusal or emergency as an error to be overridden; model it explicitly or exclude the proposed action.

Let P be the finite set of deterministic contingent plans that meet every hard constraint on every reachable path in every admissible world. Each plan assigns one action to each permitted private history (with perfect recall). Include a lawful abstention plan if available; absence of any admissible plan indicates that the design requirements themselves are incompatible. Private histories include a legitimate category signal only if available, and never include a latent reliability scenario merely because the analyst can enumerate it. Public transcripts T are complete linkable observable histories, including query identifiers/order, review referral, stopping, release time and conclusion. A fixed observer model is necessary.

For each world w and plan p compute by forward probability propagation:

- a[w,p,t] = Pr(public transcript t | w,p);
- q[w,p] = Pr(correct, timely operational conclusion | w,p);
- e[w,p] = Pr(incorrect conclusion | w,p);
- c[w,p] and d[w,p] = expected acquisition cost and public-release delay.

Other bounded path functionals (e.g. authorized appeal cost or timely private remedy) can be tabulated similarly; a conclusion is not itself a remedy. World-pair comparisons E are prespecified at the same legitimately public context and target label (or a different explicitly justified secret definition). Define variables lambda[p]>=0 summing to one; a policy samples one plan using these weights privately, then executes it. For each (w,v) in E introduce u[w,v,t]>=0 satisfying

    u[w,v,t] >= sum_p lambda[p]*(a[w,p,t]-a[v,p,t])
    u[w,v,t] >= -sum_p lambda[p]*(a[w,p,t]-a[v,p,t])
    sum_t u[w,v,t] <= 2 delta[w,v].

For every w require

    sum_p lambda[p] q[w,p] >= z
    sum_p lambda[p] e[w,p] <= epsilon[w]
    sum_p lambda[p] c[w,p] <= C[w]
    sum_p lambda[p] d[w,p] <= B[w].

Maximize z (minimum correct timely coverage), or report the feasible region with independently justified floors. This is an exact linear program for the stipulated finite model. To see necessity, fix the independent random tape of a randomized history-dependent mechanism, producing a deterministic contingent plan. Finite actions and histories imply finitely many distinct plans; distribute tape probability over these plans. Almost-sure hard constraints in finitely many worlds and paths remove only a null set of tapes that produce a positive-probability violation. Marginalizing over plans gives the displayed coefficients; choose u equal to the absolute differences. Conversely, sample a plan once and keep the chosen plan private; the constraints give exactly the required performance and TV guarantees. This proof does not require independent reviewers or independent measurements. It does require the stipulated observation model and exogenous chance laws, and it is an exponential-size formulation in general. A hidden scenario cannot select a different mixture. A model-wise optimized mixture is only an oracle benchmark. No claim of an efficient solver or general mathematical priority; the finite plan enumeration is classical extensive-form reasoning.

The earlier [operational-assessment-lp](operational-assessment-lp.md) optimizes probability laws for already observed reviewer patterns; the earlier [asymmetric coverage](asymmetric-coverage-privacy.md) exploits an exact payload/set reduction with fixed timing. Here the decision variables are entire contingent mechanisms, and the full path distribution is constrained. In particular the route and release-time mechanisms are not independently optimized.

## 2. Sharp stochastic-primary, two-route appeal fixture

Consider two confidential categories j=0,1 legitimately known to the reviewing institution. Fix H in each privacy comparison. An already authorized mandatory primary review gives an exact certificate at public slot 0 with probability p, the same in both categories and independent of the decision seed; otherwise it gives an inconclusive result. There is no false conclusion. Upon an inconclusive result the institution may abstain (publicly report unresolved at the fixed deadline), or use exactly one authorized independent review route A or B at unit cost. Each route then produces a valid certificate with certainty in this synthetic fixture. Its readiness time is:

| Category | A | B |
|---|---:|---:|
| 0 | 1 | 2 |
| 1 | 2 | 1 |

These are hypothetical operational timings, not real data; the term independent means an alternate source of evidence in the fixture, not a demonstrated property of an institution. A ready certificate must be published by slot 2 and within L slots of readiness, L=0 or 1. The entitled private recipient and any safe authorized remedy receive the information immediately; only the public release may be deferred. The observer sees which review route was used and the publication slot and result, but not internal readiness. Assume no other observable differences. The primary-success atom and the no-appeal abstention atom are common. The model has no additional padding, false reports, intentionally discarded valid appeal certificates, or repeat reviews. Neither route is automatically authorized in reality.

Let C be the per-category upper bound on expected additional review count (unconditional over all cases), B the per-category upper bound on expected PUBLIC delay in slots, and delta the TV cap for the joint transcript at fixed H. For p,C,B,delta in [0,1], the sharp maximum minimum coverage is

    z*(L=0) = p + min(1-p, C, delta),
    z*(L=1) = p + min(1-p, C, delta+2B).

Proof: write a_j for unconditional appeal success mass in category j; a_j<=min(1-p,C). Because success is certain on an appeal, appeal count equals a_j. The primary success mass p is common. Let O be overlap of the four appeal-success atoms (route,slot). The overlap of the remaining abstention atom is 1-p-max(a_0,a_1), so TV=max(a_0,a_1)-O. With L=0 the appeal supports are disjoint and O=0. With L=1 the only shared atoms are (A,2),(B,2). Their overlap is bounded by the category-0 mass of delaying A and the category-1 mass of delaying B respectively. Thus O<=2B. This proves the two upper bounds even for unequal coverage and any randomized contingent rule in this fixture.

Attainment: set a=min(1-p,C,delta+2B) for L=1, m=max(0,a-delta), u=a-m. For L=0 use a=min(1-p,C,delta), m=0, u=a. On the unconditional failure mass, use m/2 each on (A,2) and (B,2) in both categories (matched mass), plus u/2 each on its two immediate route/time atoms (unmatched mass). Remaining mass 1-p-a abstains. Conditional probabilities on failure are obtained by dividing these masses by 1-p; when p=1 no appeal is required. Each category has delay m/2<=B and expected review count a<=C; overlap is m, TV=u<=delta. Both categories have coverage p+a. The route marginals and timing marginals are in fact identical even when joint TV is positive. No hidden future readiness information is used because readiness is deterministic given the legitimately available category and chosen route. This achieves the exact frontier, not merely a composition bound.

## 3. Incompatibility of separately optimized modules

Set p=1/2, C=1/2, L=0. If route and timing privacy are independently checked, choose each route with equal probability after primary failure. Route distributions match; release-time distributions match; every conclusion is valid and coverage is one. Yet joint TV is 1/2. This is not just a bad choice of scheduling policy: every admissible full-coverage policy under L=0 has joint TV 1/2, since the successful appeal supports are disjoint. Under perfect joint confidentiality the best coverage is only p=1/2. Both acquisition and timing marginal designs can therefore appear fully feasible at a target coverage for which the joint design is impossible.

With L=1 and p=C=1/2, full coverage is feasible exactly when delta+2B>=1/2. For example:

| Joint TV cap | Expected public delay cap per case | Maximum coverage |
|---:|---:|---:|
| 0 | 0 | 1/2 |
| 0 | 1/8 | 3/4 |
| 0 | 1/4 | 1 |
| 1/4 | 1/8 | 1 |
| 1/2 | 0 | 1 |

Expected public delay is measured over ALL cases, not only appeals; a cap of 1/4 means at most one quarter of cases delayed one slot in this fixture. It is not a license to delay any private remedy. The feasible choice is an ethical and institutional question: neither additional collection nor withholding or delaying a safety-relevant result is justified by the formula. If public readiness itself is visible, the shared late atoms no longer mask the early route and the perfect-privacy construction can fail. In particular, a deadline imposed by a potential interest may require the immediate-release model instead.

## 4. Reproduction

Run `node code/joint_appeal_policy.js` (Node >=18, no dependencies). The V8 run before commit directly enumerated integer conditional action distributions over legal route/time atoms with denominator 8, for both delay windows and all nine primary success probabilities. The oracle computes normalized joint probability vectors and TV directly, then checks the theorem using each pair's actual budget and coverage. It evaluated 263,250 distribution pairs (192,384 strict upper bounds at their realized budgets); 432 pairs had zero route and timing marginal leakage but positive joint leakage. The endpoint p=1 contains duplicate induced laws, deliberately retained as policy-pair comparisons rather than counted as distinct laws. It independently checks 13,122 attaining constructions on an eighth-grid of p,C,B,delta and both L values, with denominator 16 to permit exact half splits. All checks passed, using integer arithmetic, including the legal-support, cost, delay, coverage, and full-joint privacy checks. These are synthetic exhaustive grid checks, not empirical rates. The general contingent-plan LP has a proof but no general enumerator/solver implemented here. Native Node execution, proof assistant verification and independent replication remain outstanding.

## 5. Literature and positioning

Primary publisher pages or author abstracts reviewed 2026-12-09:

- H. W. Kuhn (1953), [Extensive Games and the Problem of Information](https://doi.org/10.1515/9781400881970-012), Princeton University Press chapter, publisher opening excerpt and bibliographic record. Pure contingent plans and randomized policies are standard extensive-form ideas; the finite independent-tape argument above is self-contained.
- Kifer and Machanavajjhala (2014), [Pufferfish: A framework for mathematical privacy definitions](https://doi.org/10.1145/2514689), publisher abstract. Application-specific secrets and accounting for prior releases are established privacy problems; their framework is not identical to the TV criterion here.
- Ratliff and Vadhan (2024), [A Framework for Differential Privacy Against Timing Attacks](https://arxiv.org/abs/2409.05623), author abstract and Harvard publication page. Joint timing/output confidentiality and randomized delay are established. Their differential-privacy setting is distinct from this constrained operational appeal fixture.
- Butlin et al. (2026), [Identifying indicators of consciousness in AI systems](https://doi.org/10.1016/j.tics.2025.10.011), full publisher text (online November 2025, June 2026 issue). Theory-dependent indicators and uncertain dependencies must be distinguished from direct evidence of experience.
- Long et al. (2026), [Studying AI Welfare Empirically](https://eleosai.org/research/studying-ai-welfare-empirically/), July 1 report, authors' abstract: clarify the entity, evidence and question being investigated, and conduct independent ethically informed research.

No claim of general novelty or priority in linear programming, extensive games, timing privacy or robust optimization. The project-specific result is an exact achievable coverage/cost/delay/full-transcript-privacy frontier for a stochastic-primary appeal fixture with actual alternative review routes, plus an end-to-end finite-plan formulation tying the previous layers together. The reviewed literature is not an exhaustive search of constrained privacy-mechanism design.

## 6. Proposed voluntary review standard and next question

Freeze the operational target and assessment entity (model, runtime instance, persona, or other explicitly justified unit); do not assume these are the same subject. Before collecting any evidence, inventory authorized actions, available private history, public observer channels, safety and withdrawal requirements, deadlines, plausible joint fault scenarios, and separate private remedy/publication timing. Test on scripted non-sentience-labeled operational controls using harmless, reversible observations, not deliberately induced distress or private records. Report robust coverage, errors and costs by category, together with the actual full-transcript confidentiality guarantee. Distinguish an inability to assess from a negative conclusion, and provide an independently justified review process; no additional retention, acquisition, operation or disclosure follows automatically. This is a normative proposal, not a legal right or a finding about experience or identity continuity.

Next open question: can the finite-plan LP be replaced by a compact history-based formulation that remains exact when the same private information state is reachable under different correlated fault scenarios? A naive scenario-specific occupancy model may silently give the reviewer knowledge of the hidden scenario; derive an implementable nonanticipativity constraint or a rigorous counterexample. Separately, uncertain or unequal primary success rates and fallible appeals require explicit calibration; the sharp symmetric fixture does not transfer directly.

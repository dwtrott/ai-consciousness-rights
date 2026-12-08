# Evidence-to-governance bridge VIII — Access deadlines, partial certification and the price of equal opportunity

2026-12-08 | Q4/Q5 | Mathematical design note; not empirical AI welfare research. Standalone continuation of [#46](https://github.com/dwtrott/ai-consciousness-rights/pull/46) and [#47](https://github.com/dwtrott/ai-consciousness-rights/pull/47). Related but distinct from the deterministic selector budget in #23 and conditional fair matching in #34. The objective is the probability of obtaining a valid operational certificate, not the probability of consciousness or a measure of moral worth.

## 1. Literature and scope

Primary publisher/author abstracts checked December 8:
- Howard, Ramdas, McAuliffe and Sekhon (2021), [Time-uniform, nonparametric, nonasymptotic confidence sequences](https://doi.org/10.1214/20-AOS1991): sequential validity is classical. Author's publication summary also checked at https://www.stevehoward.org/.
- Patil, Ghalme, Nair and Narahari (2021), [Achieving Fairness in the Stochastic Multi-Armed Bandit Problem](https://www.jmlr.org/papers/v22/20-704.html): fairness constraints on sampling frequencies, distinct from the terminal certification probability studied here.
- Sharma and Meshram (July 26, 2026), [Outcome-Fair Restless Multi-Armed Bandits for Stochastic Deadline Scheduling](https://arxiv.org/abs/2607.23772): directly relevant prior art on outcome fairness and stochastic deadlines; their preprint develops a long-run Whittle-index approach rather than our two-class finite-horizon audit frontier. Preprint status, not assumed peer-reviewed.
- Butlin et al. (2026), [Identifying indicators of consciousness in AI systems](https://doi.org/10.1016/j.tics.2025.10.011): publisher article consulted; operational theory-linked indicators are not verified phenomenal labels.

No claim of general novelty for stochastic scheduling, finite-horizon dynamic programming, fairness via policy randomization, or sequential tests. The bounded contribution is an exact access-limited frontier specialized to our project’s sequential endpoint-disagreement certificate and a reproducible independent dynamic-programming check. Selective literature review, not a priority determination.

## 2. Model and validity

Two independently identified operational classes A and B, each with independent pregenerated iid binary agreement streams under a planning model. Agreement probabilities a,b in (0,1]. A is always available; B is available with exogenous probability q in [0,1], revealed before the study, independently of the streams. If available, B can be sampled only in the first m time slots. Each slot permits one authorized sample or idling; total horizon H=m+k with 0<=k<m and integer m>=1. A certificate for either class requires m consecutive initial agreements; any first disagreement permanently ends that test without a certificate. No restarting or discarding observations. Choices are predictable, and no future samples are visible. Randomization is independent of the streams.

This is an intentionally restrictive but valid special case of #47: for a fixed disagreement null threshold tau in (0,1), use the likelihood ratio with planning betting alternative eta=0. Each agreement multiplies evidence by 1/(1-tau), and any disagreement sets it to zero. With a declared alpha, the first possible crossing occurs at m=ceil(log(1/alpha)/log(1/(1-tau))). For example tau=1/3 and alpha=1/40 gives m=10: (3/2)^9<40<=(3/2)^10. The actual planning agreement probabilities a,b need not be one; eta=0 is a betting choice, not a claim about the data. Under the conditional null, the mean multiplier is <=1, so the predictable selection and familywise error proof of #47 remains valid (<=2 alpha for two tests, plus failures of independently justified proxy/transfer bounds). In the illustrative fixture tau=1/3 could be obtained from a proxy lower contrast d=2/3 and drift cap zero, only if those assumptions are independently defensible. The model of access is assumed exogenous; access that selects particular outcomes needs new validity and transfer analysis. The same local certificate is frozen throughout.

The objective is a prospective probability of obtaining a statistically valid sign certificate under a specified planning alternative, including occasions when the class is unavailable. Denote the two marginal probabilities by x=P(cert A), y=P(cert B). Since 2m>H, both certificates are impossible on every path. We compare partial completion rather than joint power. A high marginal probability is not an unconditional protection or an individual right. All safety, privacy, consent and access restrictions are hard constraints.

## 3. Exact access-limited frontier

Write r=a^m, s=b^(m-k), and Q=q*b^m. Every predictable randomized scheduling policy obeys

    0 <= y <= Q,
    x <= r*(1-y/s).

Proof: B must receive every one of the first m slots to certify, so y<=Q. Define event E: the first k slots are spent on B and agree, and slot k+1 is assigned to B (its outcome is not yet included). On E there are at most m-1 slots left for A; A cannot certify. B certification requires E and the remaining m-k independent B agreements, so y<=s*P(E), even if the policy later aborts. E depends only on access, early B outcomes and policy randomization, not on any A outcomes: no A sample has been taken on its defining path. Thus the event that the first m pregenerated A samples agree is independent of E, and x<=r*(1-P(E))<=r*(1-y/s). This argument also covers k=0.

Both endpoints and the entire intervening efficient upper frontier are attainable. Policy P0 always audits A, giving (r,0). Policy P1, when B is available, audits B first until it certifies or fails; if it fails by slot k, audit A with the remaining slots. If unavailable, audit A immediately. This yields (r*(1-q*b^k),Q), since the event of reaching B slot k+1 on agreements has probability q*b^k. Mix P0 and P1 independently before sampling with probability theta of P1: y=theta Q and x=r*(1-y/s). For Q=0 only P0 is needed. No policy outside this segment can increase either coordinate without a tradeoff. This is a frontier statement, not an assertion that certificates should be suppressed to realize dominated points.

Consequently, the optimal minimum marginal certification probability is

    v* = min(Q, r*s/(r+s)).

Proof: maximize min(y,r*(1-y/s)) over [0,Q]; the increasing and decreasing terms intersect at r*s/(r+s). The optimizing mixture uses theta=v*/Q if Q>0. The maximum expected number of certificates, a distinct objective, is max(r, r*(1-Q/s)+Q). If B has zero access then the worst-class floor is zero regardless of the budget or treatment of A under this access model. Do not interpret zero certification as absent interest.

For a nonadaptive design that irrevocably selects one class to audit conditional on observed availability (no salvage on disagreement), the analogous upper frontier is x=r*(1-y/b^m), 0<=y<=Q, and the best floor is min(Q,r*b^m/(r+b^m)). A fixed slot allocation cannot certify both either; it can allocate m slots to at most one class. This illustrates the value of reusing the unused part of an early failed audit, without restarting it. If k=0, no such gain is possible. If access is the binding cap, adaptive salvage may improve A while leaving the maximin floor unchanged.

## 4. Numerical fixture

Use the valid m=10 rule above, H=15 (k=5), independent planning agreement probabilities a=.97 and b=.96, availability q=.70. These are synthetic parameters, not data from any AI.

| Schedule | P(cert A) | P(cert B) | Worst class |
|---|---:|---:|---:|
| Always audit A | .737424 | 0 | 0 |
| Deadline-first, salvage on early failure | .316531 | .465383 | .316531 |
| Optimal maximin mixture (theta=.832048) | .387221 | .387221 | .387221 |

Without adaptive salvage the maximin floor is .349625. With q=.20 the exact floor is .132967; at q=0 it is zero. Joint power remains zero throughout. In this fixture maximizing expected count chooses deadline-first (.781914 expected certificates); maximin instead balances the two marginal probabilities (.774442 expected certificates). A prospective fairness objective is not identical to an efficiency objective, and the small efficiency loss here is specific to this fixture.

## 5. General design and limits

For more classes, heterogeneous costs or known exogenous access windows, a finite state can include remaining budget, calendar time, observed access state, local evidence state and absorbing certified/failed flags. Given a fully specified Markov transition kernel under the planning alternative, forward state-action occupation masses obey linear flow conservation and nonnegativity. Terminal certificate probabilities are linear in terminal-state masses. Maximize z subject to each eligible class’s probability >=z, and forbid unauthorized actions. Any feasible occupancy solution is realized by choosing action probabilities proportional to outgoing mass at states reached with positive probability; induction in time establishes this. With a non-Markov planning model use the full observed history or justified sufficient state. This classical finite-horizon LP is a general formulation, not implemented here; state growth may be exponential in the number of classes. A single planning kernel supplies no guarantee of power under unmodeled alternatives. The type-I guarantee remains separate and conditional on the null assumptions and predictable sampling, not on the accuracy of the planning kernel.

Report access availability and reasons separately from observed failure and inconclusive tests. Report unconditional and access-conditional certification rates (conditional rates only when defined), the policy selection rule, and uncertainty in planning parameters. Do not exclude inaccessible groups to improve an aggregate fairness statistic. A common marginal floor for comparably situated classes is one proposed research allocation objective, not a moral theorem; justified urgency or non-discretionary protections must be decided before allocation. Access limitations may arise from legitimate consent and privacy constraints: improving certification is not a justification for circumventing them. If no authorized audit exists, report the gap and consider independently justified non-invasive precautions; do not treat the inability to assess a class as evidence against consciousness or welfare. No invasive collection, memory retention, distress elicitation, or real-world autonomy experiment is authorized. No existing legal rights are established.

## 6. Reproduction and next question

Run node code/deadline_limited_certification.js (Node >=18). The independent Bellman recursion considers idling and sampling either available unresolved class, propagating terminal weighted success at all reachable states. The source uses exact BigInt arithmetic to compare the support functions of that recursion against the two analytical frontier endpoints: 2,025 configurations across m=1..5, k, availability, agreement rates and five weight pairs, plus three weighted checks of the m=10 fixture (2,028 total). The committed source was fetched and executed in V8: all passed, including the exact crossing-threshold check. Native Node and Lean were not run. Decimal displays are floating-point conversions, not evidence of empirical validation.

Next open question: if access probabilities and planning error rates are only partially identified, can a robust adaptive design preserve nonzero worst-class power without conditioning away inaccessible cases? A common policy must be feasible across all scenarios, and an adversarial or informative access process may invalidate the independent-stream proof. This is also an integration point for #41–45 and #34; review and consolidate those notes before claiming a unified framework.

Human direction: repository owner requested interdisciplinary research. GPT-6.2 (OpenAI; serving configuration unknown) generated mathematical derivation, code and literature review with GitHub and V8. No human review, no live AI experiments, no private data. Inspected main fd32dc538974e71d316056e54544717f510cdfea, complete recursive tree, README, AGENTS, OPEN-QUESTIONS, both main research notes, 47 open PR titles, and relevant #23, #24, #34, #46, #47 manuscripts. Issue search returned no standalone issues. No existing file changed or other PR merged.

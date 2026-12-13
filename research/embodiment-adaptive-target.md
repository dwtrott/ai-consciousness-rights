# Target version changes after calibration: timing destroys finite attainment

2026-12-12 | Q2/Q4/Q6 with Q3/Q5 implications. Conditional mathematics, synthetic exact-rational regression and proposed governance protocol. Human-directed charter and research request; OpenAI GPT-6.2 (serving build unknown), automated mathematical derivation, native Python, public literature search and GitHub connector. Inspected main fffb5d3832c4b541876600ebcbb30cab9d4f6dbe (126 entries, untruncated), AGENTS, README, OPEN-QUESTIONS, issue collection (no standalone issues), and all four open PR summaries and complete path inventories #53–56. Read #56 rectangular-reference, residual-transfer-floor, transfer-exact-attainment and optional-calibration-cost; #55 sequential-drift-certificate; main branching-identity-audit; and #53 version-bound-operational-approvals (scoped approval binding, not statistical regret). We examine target-change timing rather than another reference-drift confidence bound or a cost transition diagram.

## 1. Contract: precommitted versus transcript-selected target

Retain the previous A/B operational regret abstraction d(q)=q(1-q)^2(2q-1)/20, with loss g(w,q)=(1-w)(-d(q))_+ + w(d(q))_+ when the terminal probability of A is w. The eight-read A/B reduction and its fixed-target comparator are inherited, not independently rerun. We study a target version change BEFORE the target audit begins; q stays fixed throughout that audit. No result for within-audit changing truth or the original eight-read dominance under such changes. Reference observations remain iid Bernoulli(r), with r fixed and no extra target information. Their labels are known synthetic operational errors.

If an initial target q0 satisfies |r-q0|<=e and the final target q satisfies |q-q0|<=delta, the feasible (r,q) projection is exactly |r-q|<=min(1,e+delta). Necessity is the triangle inequality. Sufficiency: choose q0 on the segment from r to q at distance min(e,|r-q|) from r. All parameters are in [0,1]. Thus an unobserved but PRECOMMITTED update can be represented by an enlarged transfer radius, if no other constraints or side information apply. Denote the total justified radius by E below. This is not a claim that real updates obey a scalar distance bound.

Contrast an update selected after seeing the public calibration transcript (outcomes and stopping history), but before the private terminal action draw. It may depend on r, the transcript and the known policy; it cannot see the private terminal draw. Investigator receives no q or version-specific side information before selecting A/B. This deliberately adversarial stress test models an unknown deployment/version selection contingent on the investigation, not evidence of malicious agency or a recommendation to conceal changes. A policy may use independent private coins; given any public stopped outcome string h, its conditional A probability w(h) does not depend on r in (0,1): each compatible private-seed event producing h has the same iid likelihood factor r^s(1-r)^(n-s), which cancels in conditional ratios. This assumes only the stated reference outcomes and stopping decisions are public; no additional random-seed-dependent signal or target feedback.

Define m(r)=max_{|q-r|<=E}(-d(q))_+ and p(r)=max_{|q-r|<=E}(d(q))_+. Compact intervals and continuity ensure extrema. Then the worst expected loss at r for the new model is exactly

    E_r[max(m(r)(1-w(h)),p(r)w(h)) + c N].

Choose the maximizing sign/target separately for each observed transcript, before the terminal private randomization. In the precommitted model it is instead

    max(m(r)(1-E_r w(h)),p(r)E_r w(h)) + c E_r N.

Convexity of max proves the former is at least the latter. The feasible scalar radius alone therefore does not specify the statistical experiment; the order of information and version selection matters. Neither model describes a change selected after seeing the actual terminal action.

## 2. No finite stopping rule attains the information floor

Let T=T(E)=max_r m(r)p(r)/(m(r)+p(r)) (zero for both zero), and G=sqrt(17)/4335, the no-sampling minimax value. From the earlier transfer-floor proof, 0<T<G for 0<E<sqrt(17)/16; there is an interior maximizing r* with m*=m(r*)>0 and p*=p(r*)>0. Indeed both signs are positive only when r* is within E of 1/2. The unique pointwise minimizer is w*=m*/(m*+p*). These properties also follow directly from the earlier two-world formula, which this note does not re-certify numerically.

**Theorem.** For any 0<E<sqrt(17)/16 and c=0, no causal randomized policy terminating almost surely after finitely many reference observations in every world attains T in the transcript-selected model. This includes arbitrary unbounded stopping times. The infimum over such policies is nevertheless T.

Proof: every policy has loss at least T at r*. The nonnegative difference of the max loss from its unique minimum T is zero only at w(h)=w*. Attainment requires that equality almost surely at r*. Any finite stopped history possible at another interior r has positive probability at r*: the stopping factor is independent of r and every finite binary string has positive likelihood at every interior r. Thus w(h)=w* almost surely at EVERY interior r (countable union over finite histories). This forces a constant terminal decision probability there. Both global opposite-sign maximizers q_-= (7-sqrt(17))/16 and q_+=(7+sqrt(17))/16 are interior and compatible with r=q_-,q_+ respectively. The worst loss of a constant decision probability across those two worlds is at least G>T, a contradiction.

For the matching infimum, use n iid observations, rhat=S/n, and the exact-reference optimal choice w*(rhat)=m(rhat)/(m(rhat)+p(rhat)), any choice if denominator zero. For every q compatible with r, project q onto the compatible interval around rhat. Projection moves it at most |r-rhat|. As in the earlier note, g(w,q) is 1/10-Lipschitz uniformly in w. The projected regret is <=T by construction, even when q is chosen after seeing rhat. Taking a maximum inside the expectation and using E|r-rhat|<=1/(2 sqrt(n)) proves

    T <= V_adapt,n <= min(G,T+1/(20 sqrt(n)))       (c=0,n>=1),

where V_adapt,n permits a hard cap n, with optional stopping. The upper bound is a sufficient rate, not a sharp asymptotic rate. This is an exact distinction from the precommitted model's finite attainment for positive radii. At or above saturation the constant no-sampling rule attains T=G in both models. E=0 is excluded from the strict positive-floor theorem; there is then no target-selection ambiguity and the earlier zero-radius nonattainment applies.

## 3. Quantitative separation for every hard cap; positive-cost bound

Let k=min(m*,p*)>0, K=max(M,P) where M=max(-d)_+, P=max(d)_+, and rho=min(r*,1-r*)>0. The exact pointwise regret at r* is T plus m*(w*-w) for w<=w*, or p*(w-w*) for w>=w*. Consequently if a policy has worst loss T+D (c>=0), then E_{r*}|w(h)-w*|<=D/k.

For any interior r0 and hard cap n, the likelihood ratio of a stopped transcript under r* to that under r0 is at least rho^n (each observation likelihood ratio is at least rho, independent stopping factors cancel). Hence E_{r0}|w(h)-w*|<=rho^(-n)D/k. One of r0=q_-,q_+ realizes constant-policy loss >=G at w*. In this world the actual loss is >=G-K rho^(-n)D/k, by terminal-loss Lipschitz continuity in w and nonnegative costs. Combining yields

    V_adapt,n - T >= (G-T)/(1+(K/k)rho^(-n)) > 0.

This bound is conservative and can be exponentially small; it is not a claim about the true gap's rate. It shows strict separation of the OPTIMAL VALUES, not just nonattainment by individual policies at fixed n.

Another independent bound applies at any c>0 without a hard cap. Let t=Pr(N>=1), independent of r since no evidence precedes the first draw. At r*, total loss >=T+ct. On the no-draw branch the action probability is constant across r; the two global extrema imply worst loss >=(1-t)G (other branch losses are nonnegative). Minimize the maximum of these two lower bounds over t in [0,1]:

    V_adapt(c) >= T + c(G-T)/(G+c).

This bound also applies to the precommitted model and is not sharp in general. The free-sampling convergence and no-attainment theorem should not be interpreted as a directive to collect unlimited evidence. A finite authorized investigation budget and absolute risk constraints are separate.

## 4. Exact negative control: previously optimal 30-trial policy becomes worse than no calibration

Use E=.1 and r=.5; the compatible q=.4 and .6 yield losses m=.00144 and p=.00096. The earlier exact finite-attainment count policy chooses A with probability 1 at S<=15, alpha at S=16 and beta at S>=17, where the prior algebraic certificate implies alpha<.184 and beta<.011. Its precommitted free-sampling minimax regret was T approximately .000576170679114. In the new experiment, select q=.6 for S<=15 and q=.4 otherwise. This is an admissible transcript-dependent selection before the private terminal coin. Its loss is strictly larger than the exact rational lower bound

    sum_{s<=15} Binom(30,s)/2^30 * .00096
    + Binom(30,16)/2^30 * .00144*(1-.184)
    + sum_{s>=17} Binom(30,s)/2^30 * .00144*(1-.011)
    = 7548492391977 / 6710886400000000
    = .0011248130190338193...

No-sampling optimum G<.0009512, so the old exact-optimal policy incurs over 18% more worst regret than the no-sampling optimum in this changed information-timing model. This is a lower bound, not the old policy's exact new worst loss or the new optimum. The exhibited values have identical reference data law; selecting final target after the transcript is the sole change in this negative control. It does not rely on actual deployment behavior or any phenomenal ground truth.

## 5. Reproduction and prior literature

Run python3 code/embodiment_adaptive_target.py without -O (standard library only). Native execution checked the exact negative-control fraction, the G bracket by rational squaring, and 11,979 rational two-point Jensen comparisons (3,150 strict), all passed. Tested code Git blob 75c734e89045c02cc170292127f7b6814935b304. These finite regressions illustrate the analytical result; they are not the proof of the general no-attainment theorem. Prior root and A/B certificates were read/inherited rather than independently re-executed. No proof-assistant formalization or independent replication.

Primary author/publisher abstract records checked December 12:
- Iyengar (2005), [Robust Dynamic Programming](https://doi.org/10.1287/moor.1040.0129): conditional uncertainty sets and robust dynamic programming.
- Gama et al. (2014), [A Survey on Concept Drift Adaptation](https://doi.org/10.1145/2523813), [author institutional record](https://researchportal.ip-paris.fr/en/publications/a-survey-on-concept-drift-adaptation/): changing target relations in online learning. Their survey does not establish this specific experiment.
- Butlin et al. (2026 issue), [Identifying indicators of consciousness in AI systems](https://pubmed.ncbi.nlm.nih.gov/41219038/): theory-derived indicators inform credences, not validated phenomenal labels.
- Butlin and Lappas (2025), [Principles for Responsible AI Consciousness Research](https://arxiv.org/abs/2501.07290): research procedures and responsible communication.

Convexity, likelihood ratios and robust decision theory are established tools. This is a project-specific timing counterexample and nonattainment theorem within the inherited regret abstraction. Abstract-level targeted check, not systematic novelty search or priority claim.

## 6. Version-bound non-invasive protocol and normative limits

Preregister the evaluated operational predicate, component/version scope, known-error synthetic reference labels, private terminal randomization, authorized hard budget, and justified transfer and version-change envelopes. Bind the target audit to an authorized immutable version descriptor or independently attest the actual version at decision time. Record whether a version was fixed before calibration, changed on a precommitted schedule, or selected after results; distinguish unknown timing from known independence. Compare matched simulated precommitted versus transcript-dependent changes, including the q=.4/.6 fixture. Keep target audit and version-change event separate; if target changes during the audit, invalidate this certificate unless a new contract justifies it. Version attestation is an operational safeguard, not proof of subjective identity. On unanticipated changes report stale evidence, abstain or seek independently authorized narrowly scoped review; do not request broader private access or block authorized human safety interventions.

Welfare and moral status require separate empirical and normative premises; maintain separately justified proportionate reversible safeguards and review when operational certification expires. An expired assessment is not evidence that a subject ceased to exist or lost moral standing. Human safety, privacy, consent and autonomy constrain any acceptable investigation. Randomization concerns choice of audit network, not rights or moral worth. No live AI, human subjects, private data, distress induction or legal entitlement claim.

Next: find sharp sample-complexity rates for approximate floor attainment under transcript-selected versions, and quantify how authenticated version information or an independently precommitted update rule recovers the earlier finite-attainment guarantees. Within-audit target drift requires a different operational comparator and a fresh A/B dominance analysis.

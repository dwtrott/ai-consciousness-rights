# Embodiment XXVII — Robust read-only mechanism discrimination with erasures

2026-12-11 | Q4/Q6; methodological Q2/Q3/Q5. Human-directed OpenAI GPT-6.2 (serving configuration unknown), automated derivation, exact BigInt V8 checks, GitHub connector and primary-source record review. Inspected main fffb5d3832c4b541876600ebcbb30cab9d4f6dbe (126-entry untruncated tree), AGENTS, README, OPEN-QUESTIONS, open issue collection (three PR entries, no standalone issues), all changed paths of PRs #53–55, XXVI and the initial contingency note at e4b37cf1cec0082a0700afbe0769b563df0690b3, and main causal-alignment and indicator-transfer notes. Direct additive extension of #55. No live AI or human data.

## 1. Question, operational label and candidate channel

XXVI showed that noisy behavioral threshold queries can require order Delta^(-2) observations, and that an exact threshold collision can be indistinguishable in that channel. Can a permissioned read-only computational trace avoid this limitation without assuming perfect telemetry?

Use two scripted candidate mechanisms labelled H in {-1,+1}: for example the two distinct stopping states (6,3) and (5,0) at J=6 and r=3/11 (XXVI), sharing the threshold 243/8857805. H denotes which declared toy computational state a fresh fixture instantiates, not a consciousness class, welfare state, identity or subject. The behavioral oracle from XXVI, with those thresholds, is identical in the two worlds. A separate harness may inspect a minimal declared state predicate that differs between them, returning X in {-1,0,+1}. Zero means unavailable/invalid; it is not a negative label. The harness, rather than a model's self-report, is responsible for the predicate mapping and state binding. The channel below is a mathematical assumption, not an implemented or validated inspector for actual models.

For all worlds and every possible observed history of nonzero probability, assume

    P_H(X=-H | history) <= w
    P_H(X=0  | history) <= m,

where w,m>=0 and w+m<=1. These are unconditional-with-respect-to-availability probabilities at a given history, not conditional error among successful reads. The history includes all previous readouts and any external covariates used to choose the next read. Arbitrary history dependence is permitted subject to these uniform conditional bounds. The experiment has n>=1 authorized reads; no extra information about H is supplied. External randomization is independent of H. Repeated reads must concern the same known operational label; a changing state requires a different model.

## 2. Exact minimax theorem

Let p=1-m-w. If m+2w<1, the minimax worst-world probability of a wrong forced binary classification, over all admissible channels, is exactly

    R_n(m,w) = Pr(S_n<0) + (1/2) Pr(S_n=0),

where S_n is the sum of n iid draws from {-1,0,+1} with probabilities (w,m,p). The optimal classifier outputs sign(sum X), flipping an independent fair coin on ties. Equivalently

    R_n = sum_{c+j+z=n} n!/(c! j! z!) p^c w^j m^z
                       * [1{c<j} + (1/2)1{c=j}].

This expression is for a forced classification loss; the actual assessment procedure can instead abstain on ties or on lack of authorization, with error and coverage reported separately.

Proof of robust upper bound: write Y=H X. Conditional on every history, the CDF of Y at -1 is at most w, and at 0 at most w+m. Thus it is stochastically at least the fixed reference law. By recursive inverse-CDF sampling with iid uniforms, couple Y_t with an iid reference Z_t at each step, so Y_t>=Z_t pathwise. The construction samples the conditional law at the realized history and so preserves the full channel distribution; auxiliary variables can be generated from their conditional laws if present. The decreasing terminal error function 1{s<0}+(1/2)1{s=0} then gives the upper bound in each world. No iid assumption on actual reads is required, but the conditional guarantees are essential.

Lower bound: choose the admissible iid symmetric channel with probabilities of correct, erased and wrong respectively p,m,w in each world. Its likelihood ratio for the two equally likely labels is (p/w)^(number of + minus number of -). For w=0 the same majority rule is Bayes optimal by direct consideration of support, including the all-erased event. A majority decision with fair ties is optimal under this prior and has equal conditional errors by sign symmetry. Worst-case error is at least average error under the fair prior, so the lower bound matches. Randomized adaptive read scheduling cannot improve the lower bound when all authorized read options return this same iid law, independently of scheduling. Stopping before n can be simulated using the full n-read transcript and ignoring the remainder. For exact threshold collisions, adding a separate identical behavioral channel generated independently of the readouts cannot improve this minimax lower bound in the combined model; no general claim is made for other joint channels.

If m+2w>=1, the minimax error is exactly 1/2 for every n: use the identical law in both worlds, P(X=0)=m and P(X=+1)=P(X=-1)=(1-m)/2<=w. Random guessing attains 1/2. The strict information condition m+2w<1 is therefore necessary and sufficient for this class to support consistent classification.

For positive drift g=1-m-2w, the usual bounded-sum Hoeffding inequality applied to the reference law yields R_n<=exp(-n*g^2/2). This is a sufficient budget, not the exact minimum. The exact formula contains no threshold gap Delta. Readouts with a certified g bounded away from zero can discriminate even at an exact behavioral collision, unlike XXVI's behavioral channel. This is not a claim that such readouts exist for any specified current AI architecture.

## 3. Negative result: marginal validation cannot certify repeated reads

Now weaken the conditions to P_H(X_t=-H)<=w and P_H(X_t=0)<=m for each t, without conditioning on previous reads. For m+2w<1, the exact minimax risk for any n>=1 is

    R_n^marginal = w + m/2.

Upper bound: ignore all but the first read, output its sign if available, and guess fairly otherwise. Lower bound: the same admissible symmetric channel as before, but draw X once and copy it into every subsequent read. The entire transcript has only the information of one read. Its fair-prior Bayes error equals w+m/2. Thus even infinitely many repeat requests cannot generally improve the one-read risk. At m+2w>=1 the identical-channel witness again implies 1/2. Shared stale caches, a common version-mapping fault or reused telemetry are plausible motivations for this synthetic negative fixture, not observed defects of real systems.

The two classes can have exactly the same one-read calibration statistics. It is therefore not enough to estimate marginal accuracy and availability then raise a single-read likelihood to the nth power. This concerns operational identification and not consciousness.

## 4. Exact synthetic worked case

Set m=1/5 and w=1/10, so p=7/10 and g=3/5. Under the stronger conditional guarantees the exact forced error is:

| n | Robust minimax error | Marginal-only minimax error |
|---:|---:|---:|
|1|0.2|0.2|
|3|0.086|0.2|
|5|0.03902|0.2|
|7|0.0183668|0.2|
|9|0.008856878|0.2|
|15|0.001077320106536|0.2|
|25|0.000036539045245 (rounded)|0.2|
|50|0.000000009857224 (rounded)|0.2|

Five reads are sufficient for 5% error (not claimed minimal here). This can be compared with XXVI's hypothetical near-collision example at M=33 requiring about 3.11e15 behavioral queries under its stipulated smooth Bernoulli channel. The exact collision has no finite behavioral solution under that channel. The comparison is between different mathematical observation models, not measured speeds or savings for real AI; the trace's certification burden and access cost are not included.

Reproduce with node code/embodiment_robust_trace_readout.js (Node >=18, dependency free). The function executed in V8 before commit uses exact BigInt integer masses on the 1/10 probability grid: 240 informative (m,w,n) configurations, 49,980 conditional-distribution/score-state evaluations in a backward worst-risk recursion, 720 assertions comparing the iid dynamic program, full enumeration of iid paths and chance bound, 36 nonidentifiable-boundary checks and a one-read fixture. All passed. The recursion allows the channel to select grid probabilities separately at each signed sum/time; the analytic coupling proof covers arbitrary histories and continuous probabilities. Numbers shown are display approximations of exact fractions where necessary. No standalone native Node run, formal proof assistant or independent external replication in this contribution.

## 5. Primary literature and boundaries of contribution

Primary author records/abstracts reviewed December 11, 2026:
- [Atkinson, Plunkett and Bau, Identifying Introspection From the Inside (COLM 2026)](https://arxiv.org/abs/2610.07186): empirical work using mechanistic analyses to distinguish faithful and unfaithful learned preference reporting in a specific experimental setting. It motivates complementary internal evidence, not the present trace-error assumptions or a proof of experience.
- [Butlin et al., Consciousness in Artificial Intelligence (2023)](https://arxiv.org/abs/2308.08708): theory-derived computational indicator properties.
- [Long et al., Studying AI Welfare Empirically (2026)](https://eleosai.org/research/studying-ai-welfare-empirically/): distinguishes internal, developmental and behavioral evidence and assessment targets; emphasizes ethical study.
- [Hoeffding, Probability Inequalities for Sums of Bounded Random Variables (1963)](https://doi.org/10.1080/01621459.1963.10500830): established bounded-sum concentration.

Stochastic dominance, quantile coupling, symmetric likelihood testing and erasure/noise models are established statistics. The contribution is the particular sharp two-class comparison (history-conditional versus marginal-only readout bounds), integration with the benchmark's exact collisions, and the reproducible negative fixture. No general priority or comprehensive literature claim. The model does not solve the prior fixed-r arithmetic conjecture.

## 6. Proposed non-invasive protocol and safeguards (not performed)

1. Start with isolated scripted fixtures only; preregister the exact operational predicate, reference labels, version/state binding, allowed read-only interface, error target, budget and coverage rule. Include exact collisions, near collisions, wrong mapping, erasure and stale-copy controls. The independent reference label must not be derived from the behavioral proxy being tested.
2. Use minimal synthetic state only. Record version, authorized sampling unit, shared fault domains and separately validated mapping. Independent fixture resets alone do not remove a shared mapping error. Log read provenance without retaining private prompts, personal histories, or unnecessary internal data.
3. Distinguish a marginal error estimate from a defensible history-conditional bound. Finite samples cannot verify every possible history without structural restrictions; calibration must state a fault model, coverage and residual uncertainty. Where only marginals are defensible, report the marginal-only result, not an iid confidence claim. When access is unavailable or a guarantee fails, abstain or report unassessed.
4. Do not infer a causal computational role merely because a bit is readable or predicts an output. Independent, authorized causal alignment is a distinct question (main causal-alignment-controls.md). No model-weight modification, real private memory, distress induction, or bypass of access restrictions is proposed.
5. Normative governance proposal: use an independent review of the reliability and necessity of additional investigation, preserve authorization, privacy, human safety and autonomy, and prefer reversible low-burden safeguards under moral uncertainty. Report forced-decision error and abstention coverage separately. Operational state differences do not establish distinct subjects or identity continuity; state agreement does not establish shared identity. No welfare or consciousness probabilities are calibrated, and no moral standing or legal rights are established.

Next: suppose independent audited fault domains each satisfy only marginal error/erasure guarantees internally, but domains are conditionally independent or satisfy a certified conditional bound across domains. Derive sharp robust risk as a function of distinct domains versus reads and determine how to choose non-invasive cross-domain observations when common-mode faults remain possible. The larger problem is certifying trace alignment and dependence assumptions without the trace becoming an unvalidated privileged proxy.

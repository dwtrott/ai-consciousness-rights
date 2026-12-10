# Embodiment IV — Noisy model revision and the value of adaptive verification

2026-12-10 | Q6/Q4. Conditional mathematical model and exact synthetic computation, not a live AI experiment. Human-directed GPT-6.2 (OpenAI; serving configuration unknown), automated derivation and JavaScript, V8 execution, public literature and GitHub connector. No general priority claim.

## Scope and literature

The preceding embodiment-validation-tradeoff.md studies noiseless discrimination of structured mapping families with a family-aware goal oracle. This extension supplies a genuinely ambiguous-family controller with noisy observations, repeatable probes and an actual inverse-control decision, not an oracle told the true family. Main's adaptive-audit-misspecification and causal-alignment-controls address other audit/measurement settings; this is a small controlled-sensing benchmark, not a new general theory of sequential inference.

Primary literature checked 2026-12-10: [Nitinawarat, Atia and Veeravalli, Controlled Sensing for Multihypothesis Testing (2013; preprint 2012)](https://arxiv.org/abs/1205.0858), author text, establishes controlled sensing and strict adaptive advantages in multihypothesis settings; [Cohen and Zhao, Active Hypothesis Testing for Quickest Anomaly Detection (2014 preprint)](https://arxiv.org/abs/1403.1023), author abstract, studies abnormal processes with different observation laws. [Butlin et al. (2023)](https://arxiv.org/abs/2308.08708) develops theory-derived computational indicators; [Steinmetz Yalon et al. (2026)](https://arxiv.org/abs/2602.02467), author text, reports evidence of belief-guided agency and metacognitive monitoring in specific LLMs, explicitly not a consciousness assessment. [Long et al. (2026)](https://eleosai.org/research/studying-ai-welfare-empirically/), author abstract, provides research design and ethical guidance. Dynamic programming, Bayesian decisions and adaptive sensing are established methods. The contribution is the exact finite paired decision fixture and the incompatibility of individually optimal sensing objectives in that fixture.

## Model

There are n>=3 symbols. A latent map f is either the nominal identity (prior 1/2) or a uniformly random single transposition (total prior 1/2). This is a known nominal mapping with unknown local violation, not general discovery of an affine family or learning from scratch. Each calibration probe chooses coordinate i and obtains only a noisy binary alarm z: z equals the indicator f(i)!=i with probability 3/4 independently conditional on f and chosen action, otherwise flipped. The actual output symbol is not disclosed by calibration. Repeats are allowed; there are exactly q probes. The map remains fixed. After calibration, report whether the nominal map is valid, then receive an independent uniform goal y and select one action x; success is f(x)=y (no feedback before the report). Detection and control decisions may differ and need not describe the same single estimated map.

Let w=(w0,w_ij) denote integer unnormalized posterior weights starting at (C,1,...,1), C=n(n-1)/2, W0=2C. A response multiplies each weight by 3 if the response agrees with the hypothesis's alarm bit, and by 1 otherwise. The unconditional probability of a transcript is sum(w)/(W0*4^q), including the deterministic causal action choices; independent policy randomization can be conditioned upon.

## Exact recursion and proof

For a leaf let W=sum(w) and define

    D(w)=max(w0,W-w0)
    G(w)=sum_y max(W-sum_{j!=y} w_yj, max_{j!=y} w_yj).

D is the optimal weighted correctness for the binary family label. For goal y, choosing x=y is correct except when y participates in a swap, so its weight is W minus all incident pair weights. Choosing x!=y succeeds only on the hypothesis swapping x and y. Maximizing separately for each goal gives G. Thus conditional family and goal accuracy are D/W and G/(nW). These are Bayes decisions, not a privileged readout of a participant's internal beliefs.

For nonnegative integer objective weights a,b, let F_0(w)=a*n*D(w)+b*G(w). Denote the two child weight vectors for action i by w(i,0),w(i,1). Then

    F_t(w)=max_i [F_(t-1)(w(i,0))+F_(t-1)(w(i,1))].

Optimal expected a*detection+b*goal accuracy is F_q(w_initial)/(n*W0*4^q). Proof: for each deterministic policy the expected score is the sum of leaf weighted numerators over the common denominator, by the transcript likelihood above. Each node may independently optimize its two subtrees; induction proves the recurrence. Independent randomization is a mixture of deterministic policies, so cannot improve the maximum of a linear objective. An optimal fixed design is obtained by replacing the node maximizations with a predetermined action sequence and maximizing over all action multisets: conditional independence and commutativity of the weight products make order immaterial to terminal Bayes utility. This does not imply order is immaterial to adaptive policies. This exact method is exponential in general; no tractability claim.

## Exact counterexample: objective conflict despite optimal inference

For n=3, q=3, denominator n*W0*4^q=1152.

| Objective | Best fixed numerator | Best adaptive numerator |
|---|---:|---:|
| Detection only | 864 | 888 |
| Goal only | 858 | 864 |
| Equal sum | 1722 | 1744 |
| Detection + 4*goal | 4296 | 4320 |
| 4*detection + goal | 4314 | 4408 |

For equal weighting, divide numerator by 2304 for mean accuracy: fixed 74.7396%, adaptive 75.6944%. The separate adaptive optima sum to 1752, strictly exceeding the attainable joint sum 1744. Therefore no adaptive policy (including a randomized one) simultaneously attains both separate optima. This is an exact negative result for single-score evaluation: a detector-optimal controller need not be control-optimal. The loss from the unattainable ideal mean is 8/2304. These are expectations under the declared prior, not worst-case, group-conditional, or empirical performance.

For n=4,q=5, equal sum numerators are 74808 fixed and 77544 adaptive, denominator 49152 before dividing by two. Here the mean is about 76.10% versus 78.88%. The advantage is not asserted universal; 31 of 75 tested objective/configuration combinations have no strict improvement. The tested configurations reuse the same synthetic model, so counts are not independent experiments.

## Negative result: finite noisy evidence cannot certify the nominal family with certainty

Every finite response sequence has positive probability under every hypothesis for each deterministic causal policy. The per-probe likelihood ratio of any swap hypothesis to identity is between 1/3 and 3, so the transcript ratio lies in [3^(-q),3^q]; the mixture ratio for the alternative family lies in the same interval. Equal prior odds imply that posterior nominal probability lies in [1/(1+3^q),3^q/(1+3^q)]. Even the Bayes-optimal family decision has conditional error at least 1/(1+3^q); this is a universal lower bound, not claimed sharp. A finite protocol that demands zero error must abstain everywhere (except zero-probability events). This contrasts with noiseless compatibility tests. The argument assumes the known independent noise model and fixed q; it does not cover arbitrary correlated or adversarial noise, unknown priors or drift. High posterior confidence is model-relative.

## Proposed non-invasive protocol (not run)

Use harmless randomized symbol labels, independent simulator episodes, no private data, persistent-memory modification, distress induction, real-world actions, or safeguard bypass. Publish the prior, observation interface and budget in the task instructions; hold out simulator draws and symbol relabelings. Collect a binary family judgment, optional numerical probability, and single goal action in that order; do not leak hidden labels or goal feedback beforehand. Compare fixed multisets, objective-specific scripted adaptive policies, free adaptive exploration and matched passive replay with complete action/response history. Report family-conditional errors, prior-weighted goal accuracy, both objectives separately, missing/declined/invalid outputs separately, and if probabilities are elicited, Brier score and calibration with uncertainty intervals. Calibration is not tested by the present accuracy fixture. Use episodes as independent units; repeated queries and goals within an episode are dependent. Predeclare sample size and comparisons before live experiments; evaluate unknown noise and multiple swaps as separately labeled robustness conditions, not as if the original oracle remains optimal. Mechanistic evidence requires independently authorized access; a script can attain the oracle envelope, so success is not proof of internal self-monitoring or consciousness.

Normative proposal: where operational agency evidence informs a protection review, disclose task objectives, noise assumptions, and the gap between separate and jointly attainable performance; do not penalize a system for failing to meet mathematically incompatible targets. Behavioral evidence alone cannot establish subjective experience, identity continuity, valence, autonomous desires, moral status or legal personhood. No legal entitlement proposed or asserted. Human safety, consent, autonomy and privacy remain independent constraints.

## Reproduction

Run node code/embodiment_noisy_revision.js (Node >=18, no dependencies). All numerators are exact safe integers in the tested ranges. V8 audit: 75 configurations (n=3,4,5; q=1..5; five weight pairs); 44 strict adaptive advantages, 31 ties; 2,155 fixed design evaluations (counted separately by objective); 9,355 memoized nonterminal decision states (likewise repeated by objective); 10,935 exhaustive complete policy tree evaluations (3^7 trees for each of five objectives at n=q=3), independently scoring actions by applying the hypothesized map. All assertions passed. Counts are synthetic deterministic computations, not samples. Native Node execution, independent replication, formal proof-assistant verification, richer observation channels and live participants remain outstanding.

Next question: can a controller detect that its assumed noise model is itself wrong, rather than merely detect a swap under a known noise model? Compare persistent deviations against correlated sensor errors and explicitly measure abstention and calibration under misspecification.

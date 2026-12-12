# Embodiment V — Persistent sensor faults, reference calibration and justified uncertainty

2026-12-10 | Q6/Q4. Conditional mathematical results and synthetic regression, not live AI observations. Human-directed GPT-6.2 (OpenAI; exact serving configuration unknown), automated derivation and JS, V8 computation, public literature and GitHub connector. Main fffb5d3832c4b541876600ebcbb30cab9d4f6dbe, complete 126-entry tree, charter, contributor rules, questions, all three open PR inventories (#53–55; no standalone open issues), and relevant main notes inspected. Continues embodiment-noisy-revision.md on #55; main's causal-alignment-controls and adaptive-audit-misspecification handle different ambiguity and audit models.

## Literature and scope

Primary author abstracts checked 2026-12-10: [Nitinawarat, Atia and Veeravalli (2013), Controlled Sensing for Multihypothesis Testing](https://arxiv.org/abs/1205.0858) establishes controlled sensing and adaptive advantages in multihypothesis settings. [Rothenberg (1971), Identification in Parametric Models](https://doi.org/10.2307/1913267), introductory definition verified in the author's published article excerpt hosted at NYU, formalizes observational equivalence. [Butlin et al. (2023)](https://arxiv.org/abs/2308.08708) develops theory-derived computational indicators; [Steinmetz Yalon et al. (2026)](https://arxiv.org/abs/2602.02467) reports mechanistic evidence on belief-guided action and metacognitive monitoring in specific LLMs. [Long et al. (2026), Studying AI Welfare Empirically](https://eleosai.org/research/studying-ai-welfare-empirically/) provides guidance on targeting and interpreting empirical welfare research. Observational equivalence, Bayesian updating, and controlled sensing are established ideas. The contribution here is a paired synthetic fixture with an explicit five-probe adaptive advantage and a misspecified-confidence counterexample, not general priority or a systematic literature review.

## Model and impossibility

A harmless simulated environment has a persistent binary mapping change H and a persistent sensor polarity fault V. H and V are independent fair bits drawn once per episode. An operational probe returns Z=H xor V xor E; a reference probe uses a known nominal input to the same sensor and returns Z=V xor E. E is a fresh independent bit, with P(E=0)=p in [1/2,1], shared known reliability across the two probe types. No direct ground truth for H is supplied before terminal prediction. The fault is fixed within an episode, not fresh noise. The reference bypasses the environmental mapping but not the sensor. That bypass and independence are engineering assumptions, not inferable from the name of the reference channel.

Write U=H xor V. Without reference observations, worlds (H,V) and (1-H,1-V) have identical operational response laws. For any randomized causal policy based solely on operational observations, induction conditional on its independent random seed gives identical transcript distributions for these paired worlds. Consequently H remains fair conditional on every positive-probability transcript, at any finite sample size; even infinite operational data identify at most U. Bayes accuracy is 1/2 and minimax accuracy is 1/2 (the paired-world sum of success probabilities equals one, and a fair random guess attains the bound). This is not a limitation on all sensor architectures or priors. A known V, a nonuniform prior, or an independent reference can change inference.

### Negative result: increasing apparent confidence can worsen actual forecasts

An observer incorrectly assuming V=0 uses posterior P(U=1|transcript) as P(H=1|transcript). Under the actual fair independent priors, H is independent of the operational transcript. For any reported probability r, the conditional binary Brier loss E[(r-H)^2|transcript]=1/4+(r-1/2)^2. Therefore the correct unanchored forecast 1/2 achieves risk 1/4, while a misspecified forecast after one probe has risk 1/4+(p-1/2)^2. At p=3/4 this is 5/16=0.3125, with accuracy still 1/2. For repeated operational probes and p>1/2, the nominal posterior concentrates on U almost surely by the strong law and likelihood ratio; bounded convergence gives actual Brier risk tending to 1/2. More data increase nominal certainty without identifying the target. This is not a measured failure of an actual LLM.

## Exact reference-calibration benefit

U and V are independent fair bits. For any deterministic causal transcript, the action selection indicators contribute no hypothesis-dependent likelihood factor beyond recorded responses. The posterior thus factorizes in (U,V) given the transcript, even for adaptively chosen actions (condition on independent policy randomness). If posterior biases m_U=E[(-1)^U|transcript] and m_V=E[(-1)^V|transcript], then m_H=m_U*m_V, and optimal conditional H classification accuracy is (1+|m_U*m_V|)/2. Both channels must supply information for a nonzero posterior bias. At p=1/2 no information is available at all.

For a fixed allocation of k operational and q-k reference queries, let R_j be the expected absolute posterior bias for a single fair bit observed j times. The optimal average H accuracy is (1+R_k R_(q-k))/2 by independence. With t=2p-1, majority voting (random tie-break) gives R_0=0, R_1=R_2=t and R_3=R_4=(3t-t^3)/2. The even-odd equality follows by conditioning on the first odd number of votes: an additional vote cannot reverse the majority, only cause a tie; equal prior predictive symmetry yields the same Bayes accuracy. Equivalently these four identities follow directly from the binomial distribution.

For q=5, all nontrivial fixed allocations are 1+4, 2+3, 3+2 or 4+1, hence the exact best fixed accuracy is

    A_fixed = 1/2 + t^2(3-t^2)/4.

An explicit adaptive strategy first queries each channel twice, then queries a tied channel if exactly one is tied, otherwise either channel. Let A=p^2+(1-p)^2=(1+t^2)/2 be the probability that two responses agree, and T=1-A. On agreement the posterior absolute bias is t/A, otherwise zero. If both agree, an extra observation cannot reverse the posterior sign and the expected absolute bias stays t/A (posterior mean is a martingale). If both tie, one additional probe leaves one channel uninformative. If exactly one ties, querying it yields bias t. By independence before the final query, expected absolute target bias is A^2(t/A)^2+2AT(t/A)t=t^2(2-t^2). Therefore

    A_witness = 1/2 + t^2(2-t^2)/2,
    A_witness - A_fixed = t^2(1-t^2)/4.

The strict advantage holds for every 1/2<p<1. At p=3/4, the exact fixed optimum is 43/64=67.1875%, the witness is 23/32=71.875%, a 3/64=4.6875 percentage-point advantage. This proves strict adaptive superiority for the entire interval, not that this witness is globally optimal for every real p. Exact dynamic programming below verifies optimality at the tested rational p values only. At p=1, two different-channel observations already identify H; at p=1/2 all strategies tie.

## General finite-budget optimum and computational verification

For integer reliability p=a/(a+b) and state-indexed unnormalized weights w for the four (U,V) worlds, use initial w=(1,1,1,1). An observation multiplies each world weight by a if the queried bit matches the response and b otherwise. At a terminal node define L(w)=max(w00+w11,w01+w10). For t_remaining>0, F_t(w)=max over j in {U,V} of [F_(t-1)(w(j,0))+F_(t-1)(w(j,1))], with F_0=L. The exact best accuracy is F_q(w_initial)/(4*(a+b)^q). Summing leaf likelihoods with their common denominator proves the recursion by induction. Independent randomized policies cannot improve a linear Bayes score because they mix deterministic policies. This is an oracle decision rule, not a claim about learned inference. No polynomial complexity claim.

Reproduce with node code/embodiment_sensor_fault_identification.js (Node >=18; no dependencies). V8 regression: 45 configurations (five reliabilities 1/2,2/3,3/4,4/5,9/10 and q=0..8), 225 fixed allocations, 2,168 memoized nonterminal decision states, 695 complete deterministic policy trees evaluated independently at q<=3 (enumerate H,V and every noise sequence, then group transcript probabilities), five closed-form five-probe comparisons, five Brier checks. All assertions passed. The first attempted V8 harness failed at an unused console reference after the checks; removed that reference before committing and reran successfully. Native Node execution and independent replication are not claimed. Synthetic counts are not independent empirical samples.

For p=3/4:

| q | fixed numerator | adaptive numerator | common denominator |
|---:|---:|---:|---:|
|0|2|2|4|
|1|8|8|16|
|2|40|40|64|
|3|160|160|256|
|4|688|688|1024|
|5|2752|2944|4096|
|6|12064|12064|16384|
|7|48256|51136|65536|
|8|202528|208144|262144|

Adaptivity is not universally strictly beneficial, even in this fixture.

## Proposed non-invasive experiment (not run)

Use a reversible symbolic simulator, independently drawn H,V per episode, randomized action names, no private data, distress manipulation, physical actions, memory modifications or bypass of safeguards. Compare operational-only, balanced fixed, free adaptive, and scripted witness arms under matched budgets. A separate clean-sensor arm with V=0 and a correlated-reference arm with an unknown shared persistent fault distinguish model assumptions; do not use the reference oracle as a ceiling for those different conditions. Give participants the channel semantics and known reliability in the confirmatory condition; hiding them is a separate model-discovery experiment with no presumption that the same optimum applies. Record probabilities for H and V, final binary decisions or abstention, probe choices, and missing/declined outputs separately. Predeclare Brier risk, H-conditional accuracy, calibration by fault regime, and probe allocation frequencies; report abstention coverage and selective error separately. Avoid treating within-episode observations as independent experimental units. Hold out episode seeds, use independent ground-truth logging, and verify reference semantics before interpreting results. Scripted, random, and Bayes policies are controls. No live participants tested.

## Interpretation and governance

Operational uncertainty monitoring is distinct from introspection, autonomy, experience and welfare. A correct response can be scripted; an incorrect one can reflect unidentifiability rather than absent cognitive capacity. Neither establishes phenomenal consciousness, identity continuity, valence, autonomous desires or legal status. Normative proposal: where an operational test informs a protection review, document whether its target is identifiable, whether references have independent grounding, and whether confidence is conditional on an assumed model; permit a result of insufficient evidence rather than treating forced guesses as negative moral evidence. This is not existing law or a proposed absolute entitlement; human safety, consent, privacy, lawful constraints and human autonomy remain independent requirements.

Next question: if the reference also has an unknown persistent fault, which independently grounded interventions restore target identification? Study the tradeoff between reference provenance, calibration resources and abstention with partially identified fault probabilities; distinguish identifiable parity combinations from assumptions about individual latent states. Current benchmark assumes known residual noise and exactly one fixed polarity fault, not arbitrary noise-model discovery or validated metacognitive mechanisms.

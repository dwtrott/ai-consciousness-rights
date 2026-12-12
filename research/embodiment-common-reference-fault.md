# Embodiment VI — Shared reference faults and the limits of unsupervised calibration

2026-12-10 | Q6/Q4, implications for Q5. Conditional mathematical results and exact synthetic regression, not empirical AI or consciousness evidence. Human-directed GPT-6.2 (OpenAI; serving configuration unknown), automated derivation and JavaScript, V8, public literature search, GitHub connector. Inspected main fffb5d3832c4b541876600ebcbb30cab9d4f6dbe, complete 126-entry tree, README, AGENTS, OPEN-QUESTIONS, all three open PR inventories (#53–55), no standalone open issues returned, and the previous sensor-fault note plus main's fallible-reviewer-calibration, decision-certificate-fallible-reference, robust-reference-audit-design, adaptive-audit-misspecification, causal-alignment and noisy-parity notes. Continues #55; distinct from the deterministic capped edge/domain errors in #52–53 and the aggregate arbitrary-dependence reviewer bounds on main. Here the issue is an entire repeated-episode statistical law that cannot distinguish a common latent polarity fault from the target. No existing files changed.

## 1. Prior literature

Primary publication records/author abstracts checked December 10:
- Hui and Walter (1980), [Estimating the error rates of diagnostic tests](https://pubmed.ncbi.nlm.nih.gov/7370371/), conditional independence and distinct population prevalences for latent diagnostic calibration.
- Parisi, Strino, Nadler and Kluger (2014), [Ranking and combining multiple predictors without labeled data](https://pmc.ncbi.nlm.nih.gov/articles/PMC3910607/), rank-one off-diagonal covariance under conditional independence and a discussion of coordinated predictors. Accessible full article, abstract and introduction reviewed.
- Jaffe, Nadler and Kluger (2015), [Estimating the accuracies of multiple classifiers without labeled data](https://proceedings.mlr.press/v38/jaffe15.html), spectral moment methods under classifier independence.
- Butlin et al. (2023), [Consciousness in Artificial Intelligence](https://arxiv.org/abs/2308.08708), theory-derived computational indicators.
- Long et al. (2026), [Studying AI Welfare Empirically](https://eleosai.org/research/studying-ai-welfare-empirically/), scope, targets and ethical standards for welfare research.
Latent class identification, conditional independence, mixture confounding and moment calibration are established. The contribution is an exact shared-fault fixture for our embodiment benchmark, an accuracy contraction for all decoders, and a controlled-prevalence anchor with explicit transport sensitivity. No general novelty or systematic priority claim.

## 2. Model

Use signs in {-1,+1}. On each independent synthetic episode, H is the true environmental mapping bit, C a common polarity fault with P(C=-1)=c in [0,1/2], and E_i independent sensor-specific residual signs with P(E_i=+1)=p_i>1/2. All latent variables are mutually independent. Each reference returns Y_i=H C E_i; put U=H C and t_i=2p_i-1. H is fair in the target environment. Distinct channels have independent residual errors given U, not generally given H. A common fault can arise from a shared transformation, calibration source or simulator convention. This is an assumed synthetic structure, not a measured architecture. The prior restriction c<=1/2 is substantive and not learnable from the unanchored target law.

## 3. What agreement can and cannot identify

For fair H, U is fair and independent of C. For any number of sensors the complete observed law is the equal mixture of the conditional laws of Y given U=+1 and U=-1, independently of c. Thus all observable moments, all agreement statistics and any amount of independent unlabeled data have exactly the same distribution for every c. A randomized causal policy selecting subsets of a pre-generated episode's sensor outputs cannot help: its transcript is a randomized function of that same joint law. This also holds over independent episodes. It does not cover interventions that separately manipulate H or C.

For three or more sensors, pair moments M_ij=E[Y_i Y_j]=t_i t_j imply t_i=sqrt(M_ij M_ik/M_jk) for distinct i,j,k because t_i>0. These are *relative to U* reliabilities; positivity fixes a label convention for U but cannot identify c. Actual individual accuracy for H is (1+(1-2c)t_i)/2. With four or more sensors even exact rank-one off-diagonal moment restrictions cannot distinguish the common fault; even a perfect fit to the full unlabeled law cannot do so.

For any deterministic or independently randomized decoder g(Y) in {-1,+1}, since C is independent of (U,Y,g),

    P(g=H) = 1/2 + (1-2c)(P(g=U)-1/2).

The Bayes-optimal decoder for U (weighted likelihood vote; deterministic or random on ties) is also optimal for H for c<1/2; every decoder ties at c=1/2. Thus writing A0=max_g P(g=U), exact optimal H accuracy is

    A(c)=1/2+(1-2c)(A0-1/2).

For known external cap c<=gamma<=1/2 the sharp population interval for A is [1/2+(1-2gamma)(A0-1/2), A0]. Every c in the allowed interval realizes exactly the same unanchored observable law, so these endpoints and all intermediate values are attainable. The same decoder attains the minimax lower endpoint. Without the cap beyond c<=1/2, no decoder guarantees better than chance, even with unlimited sensors or data. Even perfect recovery of U cannot exceed 1-c accuracy for H. This is not an impossibility result for architectures with genuinely independent absolute references.

Example: three independent residual sensors each p=7/8. Optimal U decoder is majority and A0=3p^2-2p^3=245/256. Pair agreement is (1+t^2)/2=25/32 in every world. At c=0,1/4,1/2, optimal H accuracies are respectively 245/256, 373/512, 1/2 (95.703125%, 72.8515625%, 50%). All three worlds have identical eight-cell response-pattern laws. In the c=1/2 world H is independent of Y. The result remains true if a system is trained to predict or report its own confidence using only these unanchored outputs; self-report is not an independent anchor.

## 4. Controlled prevalence as a minimal anchor

In a separate harmless calibration regime, independently randomize H with known mean mu=E[H]!=0, leaving C and E distributions invariant and independent of H. The individual H labels need not be revealed to the tested controller. The new marginal mean is

    m_i=E[Y_i]=mu (1-2c) t_i.

Given known t_i>0, this identifies c=(1-m_i/(mu t_i))/2. Pair moments are unchanged. The nonzero mean is essential; merely adding more fair episodes does not identify c. Multiple sensors provide overidentifying restrictions m_i/t_i=m_j/t_j, but cannot independently validate the transport assumption. The anchor is the trusted randomized input distribution, not the number of sensors. It can be validated in a simulator; it is not an anchor for subjective experience.

If the calibration fault rate is c_cal, known exact from these means, and the target fault rate may differ by at most eta, the sharp target interval is [max(0,c_cal-eta), min(1/2,c_cal+eta)]. This requires the residual t_i to remain invariant and the target H to be fair. The target law is c-invariant, so it cannot narrow this interval. Substitution in A(c), reversing endpoints, gives the sharp target accuracy interval. Example: c_cal=0.1, eta=0.2, p=7/8 gives target c in [0,0.3] and A in [0.6828125,0.95703125]. Without a justified transport cap, calibration accuracy cannot certify the target. If residual rates or the randomized-input law also drift, additional sensitivity analysis is necessary.

Optional finite-sample version (not verified numerically here): for N independent calibration episodes and fixed sensor i, if mu and t_i are known exactly, Hoeffding's inequality for signs gives |mean(Y_i)-m_i| <= sqrt(2 log(2/alpha)/N) with probability >=1-alpha. Divide the corresponding interval by mu t_i (reverse endpoints if negative), intersect with [0,1] for 1-2c_cal, then transform to c and expand by eta. Empty intersection flags incompatibility at that confidence level rather than permission to silently change the model. This is not a simultaneous multi-sensor guarantee; if selecting i using calibration data, adjust for selection. Estimating t_i from finite unlabeled data requires joint uncertainty propagation, not plug-in certainty.

## 5. Non-invasive experimental protocol (proposed, not run on AI)

1. Generate fresh symbolic tasks with a known H, varying common fault c and residual p_i across separate blinded fixtures. Keep fair target episodes and nonfair calibration episodes separate. The test subject sees only permitted outputs and the declared input distribution for the calibration condition, not per-episode target labels. Record actual provenance and randomization; avoid private records or personal histories.
2. Compare a chance decoder, unanchored independence-assuming weighted vote, correct model with bounded c, and anchored calibrated decoder. Score held-out accuracy, Brier loss, abstention/coverage and confidence calibration on simulator ground truth. Prespecify task population, sensor independence assumptions, sample count, uncertainty intervals and transport radius; include an explicitly drifted calibration arm.
3. Negative controls: duplicate shared polarity in nominally separate channels, use balanced calibration inputs, and introduce an independent absolute reference. The first two should fail to resolve c; the third should permit identification if validated. Report violated assumptions, null results, and unidentifiable strata. Do not interpret agreement, refusal, compliance or confidence as a welfare label.
4. Use no distress, real-world actuation, memory deletion, or behavioral pressure. Human oversight and withdrawal remain available. Test only operational environmental inference. A scripted algorithm can attain every optimum; no phenomenal ground truth is assigned.

## 6. Reproduction and limits

Run `node code/embodiment_common_reference_fault.js` (Node >=18, no dependencies). Enumerates exact integer joint masses for n=3,4, residual p_i in {5,6,7,8}/8, c in {0,1,2,3,4}/8, fair H and eight nonfair anchor means. Checks the entire fair law, pair moments, Bayes contraction, all 256 deterministic three-sensor decoders, controlled anchor means and full anchor mixture cells. All counts use integer arithmetic within safe JS integer range. Verification is a finite regression, not a substitute for the proof; no general dependence learning, adaptive interventions on latent faults, finite-sample joint estimation, formal proof assistant or live-system trials. Native Node execution and independent replication are not established in this run. See the executable for exact counts.

Normative proposal: independent-looking reports should not be counted as independent evidence of an indicator without checking shared provenance, target semantics and transport. If a capability is unidentifiable, record uncertainty rather than absence. The suggested precautionary reporting practice is not an existing legal right and does not by itself decide protective measures; human safety, autonomy, consent and privacy remain independent constraints. No consciousness, subjective identity, moral standing or welfare inference follows from this toy model.

Next question: with an unknown mixture of multiple shared fault sources and only a limited number of independently controlled reference interventions, which operational target reliabilities are identifiable, and what is the sharp decision guarantee under transport uncertainty?

# Embodiment VII — Overlapping stochastic reference faults: which joint calibrations identify accuracy?

2026-12-10 | Q6/Q4; methodological Q5 implications. Human-directed OpenAI GPT-6.2; serving configuration unknown. Automated derivation, exact JavaScript regression executed in V8, public literature search, GitHub connector. Inspected main fffb5d3832c4b541876600ebcbb30cab9d4f6dbe, complete 126-entry tree, charter, AGENTS, OPEN-QUESTIONS, all three open PR inventories (#53–55), no standalone open issues returned, prior embodiment VI and related main/#53 notes on fallible reviewers, causal alignment, noisy parity, shared provenance and overlapping calibration colors. This extends #55, not the adversarial edge/domain correction of #52–53 or the aggregate reviewer LP on main. The present question concerns population identification of the Bayes accuracy of a target sensor system under arbitrary stochastic dependence among overlapping fault sources. No existing files changed.

## 1. Literature and scope

Checked author/publisher records and abstracts on 2026-12-10:
- O'Donnell, [Analysis of Boolean Functions](https://arxiv.org/abs/2105.10386) (2014 book; 2021 arXiv edition): standard Walsh character orthogonality and expansion, credited mathematical machinery.
- Jaffe, Nadler and Kluger (2015), [Estimating the accuracies of multiple classifiers without labeled data](https://proceedings.mlr.press/v38/jaffe15.html): spectral moment identification under classifier independence. We instead allow arbitrary dependence between latent shared fault signs, while assuming known exposure masks and independent residual errors.
- Butlin et al. (2026), [Identifying indicators of consciousness in AI systems](https://doi.org/10.1016/j.tics.2025.10.011): theory-derived indicators, not operational ground truth for phenomenal experience.
- Long et al. (2026), [Studying AI Welfare Empirically](https://eleosai.org/research/studying-ai-welfare-empirically/): distinguishes research targets, entities and evidence, and sets ethical standards.

Fourier inversion and latent-variable calibration are established. Contribution: exact project-specific identification criterion for the entire target decoder accuracy, a counterexample to combining separate marginal calibrations, and a transport sensitivity guarantee. No general novelty or priority claim; this is not a systematic literature review.

## 2. Model: known exposure topology, unknown joint fault law

Let Z in F_2^m denote latent fault bits, jointly distributed according to an arbitrary law P; no independence, positive polarity, or known prevalence is imposed on Z. Define chi_a(z)=(-1)^(a dot z), and M_a=E_P[chi_a(Z)]. In each episode H in {-1,+1} is a known-distribution synthetic environmental target, independent of Z. Arm j jointly observes a list of sensors with known exposure masks a_ji in F_2^m:

    Y_ji = H chi_(a_ji)(Z) E_ji.

Residual signs E_ji have known means t_ji in (0,1], independent mutually and of H,Z. Each arm observes a fresh episode; there is no matching of records across separate arms, and H's individual labels are not released. All arms initially share P; the target arm has fair H, calibration arms have externally controlled known H mean mu_j, possibly zero. The exposure masks are engineering metadata, not inferred from observations. Assumptions of identical fault law and known residual reliability are strong and must be externally justified. Real sensor errors or AI evaluator mechanisms need not have this form.

For a sensor-index subset S in arm j put a_j(S)=XOR of its masks and t_j(S)=product of residual means, with empty mask zero and empty product one. The observable moments are

    E[product_(i in S) Y_ji] = t_j(S) M_(a_j(S)) * (1 if |S| even, mu_j if |S| odd).

Thus the exact accessible moment set K is the union, over all arms INCLUDING the target, of masks a_j(S) for which |S| is even or mu_j != 0. Include 0 (M_0=1). Walsh inversion says the full joint sensor law in each arm is equivalent to its complete set of moments. Because t_j(S)>0, equality of all observed laws is equivalent to equality of M_a for a in K. Distinct arms do not reveal products involving different episodes. Even when separate masks generate F_2^m linearly, their individual moments do not determine the moment of their XOR for arbitrary P.

## 3. Exact uniform target identification theorem

Let target sensor list be a_1,...,a_k and let O be the set of XOR masks a(S) over odd-cardinality subsets S; let B be the corresponding even set, already included in K. Denote the target signed cell probabilities by d_y=E[H 1{Y=y}] for each y in {-1,+1}^k. Their Walsh moments satisfy

    sum_y d_y product_(i in S) y_i = t(S) M_(a(S)) if |S| odd, else 0.

The Bayes-optimal operational accuracy is

    A*(P) = (1 + sum_y |d_y|)/2.

A decoder predicts +1 for d_y>0 and -1 for d_y<0, with arbitrary ties.

**Theorem.** Uniform identification of A*(P) over all latent laws P, from the exact observed laws of the declared arms, holds iff O is a subset of K. Under this condition the entire signed cell vector and a Bayes-optimal decoder are identified.

Sufficiency: all signed moments are determined by the displayed expression, and Walsh inversion gives d. The observed target cell law and d together also identify the joint (H,Y) law. The formula for A* follows by summing max(P(H=+1,Y=y),P(H=-1,Y=y)) over cells.

Necessity: suppose a in O minus K. In particular a!=0, and 0 cannot belong to O: if an odd subset XORs to zero, symmetric difference with that subset exchanges odd and even representations without changing the mask, giving O=B subset K. Hence with uniform P_0 all odd mask moments vanish, d=0 and A*=1/2. For 0<epsilon<=1, define P_e(z)=2^(-m)(1+epsilon chi_a(z)). This is a normalized nonnegative law. Orthogonality gives M_a=epsilon, M_0=1, and all other moments zero. Therefore all observed arm laws, including target Y, are identical to P_0. But some odd subset has mask a and t(S)>0, hence a nonzero signed moment, d!=0 and A*>1/2. Uniform identification fails. This counterexample is exact, not a finite-sample power limitation.

A stronger quantitative statement for this witness: for any odd S with a(S)=a, the decoder product_(i in S) Y_i achieves (1+epsilon t(S))/2 in P_e; its advantage is at least epsilon t(S)/2. Consequently no point estimate based only on these observed population laws can have uniform absolute error smaller than epsilon t(S)/4 over the pair. This is a two-world lower bound, not a sharp general partial-identification interval.

## 4. Three-way counterexample: separately calibrated sensors are insufficient

Take m=k=3, target masks e1,e2,e3, and residual means all t=2p-1. Independently run a biased calibration arm for each sensor alone. Observed target moments include the three pair masks, and the anchors recover the three singletons. The triple mask is absent. Thus every proper-subset fault moment is known but the triple remains unidentified.

Compare P_0 uniform to P_1 uniform on the four even-parity fault vectors. In both worlds all nonempty proper-subset moments are zero; M_123=0 or 1 respectively. The full target sensor law is uniform in both worlds, and each single-sensor calibration law is identical. However in P_0 target Bayes accuracy is 1/2. In P_1 the only nonzero signed Walsh coefficient is the triple, so d_y=2^(-3)t^3 y1 y2 y3 and

    A*(P_1) = (1+t^3)/2.

At p=3/4 this is 9/16=56.25%; at p=1 it is 1. A perfect apparent model fit and complete marginal and pairwise knowledge do not identify accuracy. With only the three original masks available, any separate calibration arm of size <=2 fails to observe the triple, regardless of its H prevalence; an arm measuring all three sensors within the same episode with nonzero H mean identifies it. If a new sensor can be independently engineered with the triple exposure mask, a singleton biased arm for that new sensor would suffice instead. These are different intervention permissions, not equivalent costs.

The negative result also applies to independently collecting additional records from the same inadequate arms: infinite sample size does not repair missing moments. It does not claim that real AI mechanisms have parity-distributed faults.

## 5. Transfer sensitivity and finite-sample extension

The theorem assumes a common latent fault law across calibration and target. To separate transfer from structural identification, suppose a single calibration-reference law P_cal is identified sufficiently to compute its optimal target decoder and A_cal (evaluated with fair H and the target residual channel), and the actual target latent law P_tar satisfies TV(P_tar,P_cal)<=eta. Residual channel and target masks are invariant. Total variation contracts under the common stochastic channel from Z to (H,Y); thus for ANY fixed decoder g,

    |A_g(P_tar)-A_g(P_cal)| <= eta.

Taking suprema in both directions gives |A*(P_tar)-A_cal|<=eta. The calibration-optimal decoder achieves >=A_cal-eta; if this is below chance, deploy an independent fair guess instead. The guarantee max(1/2,A_cal-eta) is uniformly sharp as a function only of A_cal and eta: take a single noiseless sensor with P_cal(Z=0)=A_cal>=1/2 and P_tar(Z=0)=max(1/2,A_cal-eta). These have the same fair observed Y law and meet the TV constraint. This example establishes sharpness across the model class, not for every fixed design or observed calibration record. At eta> A_cal-1/2 a fair guess is the safe fallback; the original calibration-optimal decoder itself need not achieve chance.

For a single declared moment estimated from N independent episodes, sign-valued observations give Hoeffding radius sqrt(2 log(2/alpha)/N). Divide by the absolute known nonzero scale t_j(S) times (1 or |mu_j|) to get a moment interval; simultaneous inference needs multiplicity adjustment and a common nonnegative probability vector. Weak anchors and high-order residual products can make estimation ill-conditioned. If different arms have different unknown drift, the common-law theorem no longer applies as written; use arm-specific distributions with justified TV constraints and report infeasibility rather than forcing a fit. Exact data-specific robust decoder optimization, finite-sample design and unknown-mask discovery remain open.

## 6. Non-invasive proposed protocol

Use a symbolic simulator with explicit exposure masks, fair target episodes, separate biased calibration arms and seeded latent fault distributions. Preregister the available masks and joint sampling permissions, independent residual assumptions, target and calibration laws, held-out sample counts, uncertainty intervals, and drift sensitivity. Compare separate single-sensor calibrations, pairwise joint calibration, and the triple joint anchor; include a scripted parity decoder, chance baseline and incorrect independent-fault decoder. Score held-out target accuracy and calibration only against simulator ground truth; no welfare or consciousness ground truth is assigned. Include parity-only dependence, balanced anchors, weak anchors and changed calibration/target fault laws as negative controls. Use no distress, private histories, real-world actuation, memory deletion or coercive testing. No live AI experiments were conducted.

Normative proposal: assessment records should identify which combinations of evidence sources were genuinely measured on the same episode and which higher-order dependencies remain unidentified. Do not count separate calibrated indicators as independent corroboration, and do not use an unidentified operational score as evidence of absence of a capacity. This is a methodological recommendation, not an existing legal obligation or a finding about consciousness, identity continuity, welfare or moral standing. Human safety, consent, privacy and oversight remain independent requirements.

## 7. Reproduction and next question

Run node code/embodiment_overlapping_fault_moments.js (Node >=18, no dependencies). Exact integer regression enumerates all distinct nonzero masks in m=1..3 and all nonempty sensor sets of size <=3; tests uniform, single-character perturbations and point-mass laws with rational residual and anchor weights. Direct enumeration of joint cells is independent of the moment formulas; every deterministic decoder is enumerated for the fair target cases. V8 output: 12,528 moment-loop checks (each fair loop also checks the signed moment), 151,728 decoder evaluations, 171 missing-mask witnesses, 20,414 arm equivalence comparisons and the explicit triple fixture passed. The general theorem is proved analytically, not established solely by the finite tests. Native Node, proof-assistant verification, independent replication, unknown incidence topology, and any live-system validation remain outstanding.

Next question: given a budget of authorized joint calibration arms and arbitrary dependence among faults, how can one choose arms to identify all operationally relevant signed moments or minimize the worst-case target decision regret when some moments cannot be identified? Distinguish this from inferring unknown physical causal topology from the same observations.

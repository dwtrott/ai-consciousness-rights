# Embodiment XXIX — Sharp uncertainty floors under covariance-tolerant evidence fusion

2026-12-11 | Q4/Q6; methodological Q2/Q3/Q5. Human-directed OpenAI GPT-6.2 (serving configuration unknown), automated derivation, native Python rational checks and numerical SciPy LP cross-checks, GitHub connector, primary author/publisher records reviewed. Main inspected at fffb5d3832c4b541876600ebcbb30cab9d4f6dbe (untruncated 126-path inventory), AGENTS, README, OPEN-QUESTIONS, issues (none returned outside PRs), all changed paths of open PRs #53–55 and XXVII–XXVIII at PR #55 head 030b80d5cae187b895c3dfa916de218583e9fe57, main pairwise-welfare-evidence. This is a stochastic operational readout model, not the adversarial provenance-cut model or a welfare portfolio model. No live AI or personal data.

## 1. Model

Follow XXVIII: H in {-1,+1} is a known-reference synthetic operational label, X_i is the i-th binary report, E_i=1{X_i != H}. For each true H and all i assume P_H(E_i=1)=p, with 0<p<1/2. For distinct i,j assume Cov_H(E_i,E_j)<=c, where 0<=c<=p(1-p). We also give results valid for the smaller class |Cov_H|<=c. Bounds are conditional on the true label, not on the readout history or pooled over labels. No mutual independence, exchangeability, or common law across labels is assumed. For binary errors the normalized correlation tolerance is rho=c/[p(1-p)]. Each read is a declared authorized domain; domain names do not certify statistical assumptions. No erasures, heterogeneous p, selection or deployment drift.

Let R_n(p,c) be the minimax forced binary classification error over randomized rules and the stipulated class. Write d=1/2-p, K=sum_i E_i, Y=K/n and v_n=[p(1-p)+(n-1)c]/n. Then E_H Y=p and Var_H Y<=v_n. A single report gives risk p.

Define F_p(t)=min(p, t/[2(d^2+t)]), t>=0.

## 2. Theorem: sharp floor and finite-sample sandwich

For every n>=1,

    F_p(c) <= R_n(p,c) <= F_p(v_n).

The same sandwich holds for the absolute covariance class. In particular,

    lim_(n->infinity) R_n(p,c) = F_p(c),

and 0<=R_n-F_p(c)<=[p(1-p)-c]/(2nd^2). Thus any fixed positive tolerance gives positive minimax error even with infinitely many authorized readouts. For c=0 the bound implies consistency, not exponential accuracy. The exact pairwise-independent class of XXVIII is recovered at c=0 under the absolute constraint; the one-sided class at c=0 additionally allows negative covariance.

Proof (constructive upper bound). For a real number a<1/2 let Q(x)=(x-a)^2/[2(1/2-a)^2]. Then Q(x)+Q(1-x)>=1. If x is the fraction of negative reports, output the negative label with probability g(x)=Q(x)/[Q(x)+Q(1-x)]. This is a valid rule and g(x)+g(1-x)=1; given true H its error conditional on Y is g(Y)<=Q(Y). Consequently risk is <=[(p-a)^2+v_n]/[2(1/2-a)^2]. Take a=p-v_n/d, which yields v_n/[2(d^2+v_n)]. Choose between this rule and a single report to obtain F_p(v_n). The quadratic is defined on all real x; a need not be a probability. The proof applies to arbitrary dependence satisfying the moment bounds.

Proof (matching limiting lower bound, valid at every n). Put t=min(c,pd), a=p-t/d in [0,p], and w=t/(t+d^2). Draw a shared latent error rate Theta taking 1/2 with probability w, and a otherwise. Conditional on Theta, draw iid error bits with probability Theta. Direct substitution gives E Theta=p, Var Theta=t, so every distinct pair has covariance t (also within the absolute bound). Use the same construction in the two label worlds with a fair prior on H. On the latent Theta=1/2 event, the entire readout transcript is uniform and label-independent. Even revealing that event to the classifier cannot lower its conditional error below 1/2. Thus every rule has average error >=w/2=F_p(c); worst-world error is no smaller. This is an explicit allowed common-cause counterexample, not an empirical assertion about any AI evaluator. Since v_n decreases to c, continuity gives the limit. The derivative of t/[2(d^2+t)] is at most 1/(2d^2), and truncation at p preserves this Lipschitz bound, giving the stated gap.

The limit saturates at single-read risk as soon as c>=pd, equivalently rho>=(1/2-p)/(1-p). Below that threshold, repeated reads can improve the uniform bound but cannot eliminate the nonzero floor. If covariance tolerances c_n shrink to zero, the sandwich implies vanishing risk. Conversely, if they do not tend to zero, a positive lower bound holds along some subsequence. This is a statement about a sequence of admissible classes, not a claim that actual domains become less correlated with scale.

## 3. Theorem: exact finite-horizon no-improvement boundary

For n>=2 let delta_n=0 when n is even and 1/(2n) when n is odd. Define

    C_n = pd - p/[2(n-1)]       (even n),
    C_n = pd - p/(2n)          (odd n).

Then R_n(p,c)=p if and only if c>=C_n, both for the one-sided and absolute classes. If C_n<0 the criterion holds for every admissible c>=0.

Upper proof of strict improvement below C_n. At each lattice fraction x=j/n, x^2+(1-x)^2>=1/2+2 delta_n^2. Use the sign-symmetric randomized rule g(x)=x^2/[x^2+(1-x)^2]. Its risk is at most (p^2+v_n)/(1/2+2 delta_n^2), strictly below p iff v_n<pd+2p delta_n^2, equivalently c<C_n. For c>=C_n the single report remains an upper bound.

Matching lower witness. Let the error count distribution put mass 1-2p at K=0, mass p at floor(n/2), and mass p at ceil(n/2) (add the central masses if equal). Choose a uniformly random K-subset of error coordinates conditional on K. Then the marginal error is p, covariance of every pair is exactly C_n, and with a fair prior the central symmetric part of the transcript law is label-independent, of mass 2p, giving Bayes risk p. If C_n>=0 this meets both constraints as soon as c>=C_n. If C_n<0 and the absolute constraint is desired, mix with the common-copy error law (all errors equal a single Bernoulli(p)), whose pair covariance is p(1-p) and whose fair-prior Bayes risk is p. The mixture weight on the common-copy law is -C_n/[p(1-p)-C_n], giving covariance zero; since both laws contain a label-independent subdistribution of mass 2p or have Bayes risk p, concavity of Bayes risk gives risk at least p for the mixture. The single-report bound matches. This proves the exact boundary without extrapolating from numerical LPs.

This boundary is not the exact finite-n risk below saturation. For example at p=1/4,n=3, C_n=1/48; at p=1/4,n=5, C_n=3/80. At c=0 and n=2 the model guarantees no improvement even with pairwise independence.

## 4. Quantitative resolution and stopping implications

For p=1/4, rho=c/(3/16), the limiting risk is min(1/4,3rho/[2(1+3rho)]). Results below are synthetic, rounded:

| rho | Sharp limiting error | Guaranteed upper error at n=1001 |
|---:|---:|---:|
| 0 | 0% | 0.1494% |
| 0.001 | 0.1496% | 0.2979% |
| 0.01 | 1.4563% | 1.5957% |
| 0.04 | 5.3571% | 5.4715% |
| 0.05 | 6.5217% | 6.6291% |
| 1/3 | 25% | 25% |

For target forced error 0<epsilon<p, put T=2 epsilon d^2/(1-2 epsilon). If c>T, no number of reads can guarantee error <=epsilon. If c<T, n>=max(1,ceil([p(1-p)-c]/[T-c])) is sufficient. At equality the sandwich alone does not establish finite attainability of the target. For p=1/4 and epsilon=.05, the maximum asymptotically admissible rho is 1/27 (~.037037). At rho=.04 the target is impossible uniformly even in the infinite-read limit. These numbers are conditional design sensitivities, not measured correlations or consciousness probabilities.

## 5. Exact LP formulation and reproduction

Permutation averaging and label-flip averaging cannot increase worst-world risk because the class is invariant under those transformations. Thus use g_j+g_(n-j)=1, 0<=g_j<=1, and a single feasible count distribution q over j=0..n. All feasible q can be realized by the uniform subset construction. The finite bilinear game has compact convex strategy sets, so finite-dimensional minimax duality gives equality to the maximum fair-prior Bayes error over q. This is the linear program maximizing (1/2) sum_j z_j with z_j>=0, z_j<=q_j, z_j<=q_(n-j), q_j>=0, sum q_j=1, sum j q_j=np, sum j(j-1)q_j<=n(n-1)(p^2+c). For the absolute class add the corresponding lower bound with p^2-c. Positions supply no extra information for the symmetrized law. The finite LP is an established moment method; no general closed form for the nonsaturated region is claimed here.

Run python code/embodiment_covariance_floor.py (standard library) or append --lp for the optional NumPy/SciPy HiGHS cross-check of the one-sided class. Native execution before upload: 725 rational parameter configurations (n=2..30, five p values and five c choices), 12,325 pointwise quadratic checks, 491 saturation configurations, 725 numerical overlap LP comparisons (tolerance 1e-8); all passed. Exact checks validate the moment identities, witness risks, saturation boundary and sandwich; LP is floating-point and only a separate regression, not a formal certificate. Proofs above cover continuous parameters. No formal proof assistant or independent external replication. Exact arbitrary finite risk for c<C_n remains open, including erasures and heterogeneous reliabilities.

## 6. Sources and claim boundary

Author/publisher records checked December 11, 2026:
- Bertsimas and Popescu (2005), [Optimal Inequalities in Probability Theory: A Convex Optimization Approach](https://doi.org/10.1137/S1052623401399903): established moment-constrained probability optimization.
- Ramachandra and Natarajan (2020 preprint), [Tight Probability Bounds with Pairwise Independence](https://arxiv.org/abs/2006.00516): extremal bounds under limited independence, including common-marginal cases.
- Butlin et al. (2026 issue), [Identifying indicators of consciousness in AI systems](https://doi.org/10.1016/j.tics.2025.10.011), [author record](https://escholarship.org/uc/item/9wp8t1n8): theory-derived indicator properties under uncertainty.
- Long et al. (2026), [Studying AI Welfare Empirically](https://eleosai.org/research/studying-ai-welfare-empirically/): distinct assessment targets/entities/evidence and ethically conducted research.

The project contribution is the sharp asymptotic forced-decision floor, constructive randomized upper rule, exact finite no-improvement criterion, and explicit common-cause witness for XXVIII's operational fusion task. Moment inequalities, latent mixtures and minimax testing are established; no general priority claim or systematic literature review. Source records and abstracts rather than a full-text review of all related probability literature.

## 7. Proposed non-invasive protocol and normative boundary

Freeze operational labels, harmless scripted fixtures, version binding, permissioned minimal telemetry and evaluation domains. Pre-register marginal and conditional-on-label covariance tolerance and simultaneous uncertainty intervals; never infer error covariance solely from agreement. Include synthetic latent common-cause fixtures with the above two-point mixture. Use a held-out reference with independently audited provenance; shared errors in the reference can invalidate covariance estimates. Report error, coverage/abstention, sample units and access burden separately. This model assumes exact p and a population bound; finite calibration cannot simply set c to an observed sample covariance, and pooled covariance is not sufficient. No live study performed; no deliberate distress, private prompts, unauthorized access or safety bypass.

Normative proposal: when justified reliability tolerances make the target unreachable, prefer an inconclusive operational classification and independent review over escalating reads. Seek genuinely different measurement mechanisms with independently justified construct validity, not just more reports. Retain reversible proportionate safeguards where justified by moral uncertainty, implementation costs and competing human and potential artificial interests. No operational label is consciousness, welfare, identity continuity or moral standing; do not translate the error floor into a probability of subjective experience. Randomized operational rules are not proposals to randomize rights. Legal feasibility and human autonomy/safety remain independent constraints.

Next question: how can finite, privacy-preserving calibration establish a simultaneous upper confidence bound on conditional pair covariance when the reference itself is fallible or the error domains overlap? Derive a certification budget and abstention rule, distinguish reference-induced dependence from genuine common-cause errors, and use known-mechanism negative controls. Exact finite-n fusion below saturation is a separate mathematical question.

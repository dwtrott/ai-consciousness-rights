# Embodiment XIX — Probability versus expected count of joint evidence: exact sequential frontiers

2026-12-11 | Q6/Q4; methodological Q5. Human-directed OpenAI GPT-6.2 (exact serving configuration unknown); automated mathematical derivation, exact rational V8 regression, primary-source review and GitHub connector. Inspected main fffb5d3832c4b541876600ebcbb30cab9d4f6dbe, its complete nontruncated 126-entry inventory, AGENTS, README, OPEN-QUESTIONS, open issue/PR listings (three PRs, no standalone open issues), all three open PR file inventories (#53–55), and XVI–XVIII at head 253d5866f36434dcf64b700249acdad44c4f07e3. Additive continuation; no live participants or private data.

## 1. Claims and scope

Continue XVIII's exact continuous three-sensor model. Write D=27/64, L=D/2=27/128, and let N be the number of joint calibration draws in an episode. A joint draw costs c>=1; singleton draws cost 1. The world is fixed before randomization; all calibration observations are independent conditional on it. There is no extra side information. Assume a finite pathwise budget, with unused budget permitted, and arbitrary randomized outcome-adaptive strategies and terminal decisions.

**Expected-count frontier.** If E_u N <= b in every world u, for 0<=b<=1/50 and pathwise budget B>=max(5,c), the exact constrained minimax regret is

    V_count(b) = L - (D^2/2)b = 27/128 - (729/8192)b.

There is no separate at-most-one joint draw restriction on competitors. Repeating joint draws cannot improve this small-count frontier. In fact the lower bound below penalizes the probability of a second joint draw.

**Probability frontier with multiplicity.** Let M>=1 be an integer maximum joint count per episode and P_u(N>=1)<=q in every world. Define m=M if M is odd, m=M-1 if M is even, and K_m=m*binom(m-1,(m-1)/2)/2^(m-1). Write H_M(d)=E sign(Z_1+...+Z_M) for independent signs with mean d, sign(0)=0 (fair tie). For B>=max(5,M*c) and 0<=q<=1/(50*K_m), the exact constrained minimax regret is

    V_prob,M(q)=L-q*D*H_M(D)/2.

The interval is sufficient, not claimed maximal. This includes arbitrary adaptive competitors, not merely fixed schedules. For M=1,2 it recovers XVIII's slope and range. For M=3,4 the slope is 8426511/67108864, strictly greater than 729/8192, and the proven range is 0<=q<=1/75. The exact frontiers are conditional mathematical results, not empirical measures of consciousness.

## 2. Model and inherited certificate

As in XVIII, X has mass (1+f(x))/8 on three signs, f odd with |f|<=1, H an independent fair sign, and Y_i=H X_i E_i with independent residual sign means t=3/4. Let u in [-1,1]^4 represent f at first-coordinate-positive inputs and C(y)=(y1,y2,y3,y1*y2*y3). The four moments (a,b_s,c_s,d) are weighted Hadamard coefficients: b_j=(w_j/4)sum_i C_j(x_i)u_i with w=(t,t,t,D). The fourth coefficient d satisfies |d|<=D, the singleton coefficients have magnitude <=t. The fresh target Y is uniform, its conditional target mean is m_u(y)=sum_j b_j C_j(y), and oracle excess accuracy O=sum_{four reps}|m_u(y)|/8. Each calibration arm returns just one independent fresh sign of mean b_j. To avoid collision with the expected-count cap b, write A(u) for the expected excess accuracy of XVIII's five-singleton randomized policy (uniformly permuted (2,2,1), terminal decoder based on uniform vertex prior).

XVIII proves, over the entire continuous cube, that A's regret O-A<=L, with equality at the two pure parity worlds, and that the mixture of A with one joint-only draw, at probability q0=1/50, satisfies

    O-A + q0*(A+G_1(D)-G_1(d)) <= L,

where G_1(d)=d^2/2; this is the rearranged exact parity-maximality inequality from XVIII. At parity A=0. This paper uses that certified result as a lemma; it does not rerun the previous full-cube subdivision. XVIII also derives

    A=5(a^2+b_s^2+c_s^2)/16
      -(a^2*b_s^2+a^2*c_s^2+b_s^2*c_s^2)/8
      +3*a^2*b_s^2*c_s^2/16-a*b_s*c_s*d/4.

In particular A>=0: if S=a^2+b_s^2+c_s^2, the pair sum is <=t^2 S (bound each pair by t^2 times half the sum of its two squares), and |a*b_s*c_s*d|<=tD S/2. Hence A>=(5/16-t^2/8-tD/8)S=(415/2048)S>=0. This nonnegativity matters for transferring the prior certificate.

## 3. Lower bound with adaptive stopping and an expected-count cap

Consider the equal prior on pure parity worlds, indexed by sign W in {-1,+1}, with d=W D and all singleton moments zero. Singleton draws are independent fair noise even after conditioning on history, and reveal no W. All policy randomization is independent of W at initiation. Given the transcript, let z=E[W|history]. Joint observations have means W D. On receiving J=s in {-1,+1}, the posterior is

    z'=(z+sD)/(1+sDz),  P(J=s|history)=(1+sDz)/2.

Consequently E[|z'| | history, joint draw]=(|z+D|+|z-D|)/2=max(|z|,D). The conditional increase of posterior absolute mean is at most D. The first draw increases it by exactly D. Immediately before the second joint draw it is still D, so that draw has zero expected increase, irrespective of outcome-adaptive selection or intervening singleton draws. The posterior absolute mean is a submartingale, and for a finite horizon summation of these conditional increments yields

    E|z_final| <= D*(E N - P(N>=2)) <= D E N.

All expectations in this display average the two parity worlds. The conditional decision-optimal target excess is D|z_final|/2 (fresh Y is uniform and independent of W, and its target conditional mean is W D C4(Y)). Thus

    max_u R(u) >= L - (D^2/2)(E N - P(N>=2)).

In particular if E_u N<=b in every world then worst regret is >=L-D^2 b/2. If the averaged probability of a second joint draw is positive the lower bound is strictly larger than this frontier. This necessary condition for equality is on the parity worlds; no general equality characterization in other worlds is asserted. The proof is finite-horizon and covers randomized stopping, action choice and terminal decisions. No exchange of unbounded stopping times is needed.

The disjoint A/one-joint policy of XVIII, with probability b of the joint branch, has E_u N=b in every world, meets B>=max(5,c), and attains the lower bound for b<=1/50 by XVIII's continuous certificate. This proves the first exact theorem without a one-joint cap on competitors.

## 4. Lower bound with a probability cap and maximum M

On the two parity worlds the event of taking the first joint draw has identical probability p in both worlds, since before that draw the complete history law is world-independent. Conditional on this event the prior on W remains uniform. The transcript thereafter is obtainable from a vector of M independent signs with mean W D and auxiliary randomness independent of W: reveal joint signs successively when requested and simulate every singleton draw and policy choice. Thus the full M-vector is at least as informative for W as any stopped adaptive transcript. This is a direct simulation/data-processing argument, or follows from conditional Jensen for the absolute posterior mean. On the no-joint event the posterior is zero. The Bayes-optimal prediction of W from the full M-vector is its majority sign with fair ties, since log likelihood ratio is proportional to the signed sum. Its expected correlation with W is H_M(D). The maximal conditional expected target excess is D H_M(D)/2, so worst regret >=L-p D H_M(D)/2>=L-q D H_M(D)/2. This holds for any finite number of additional singleton draws; the cap and the world-before-randomization assumption are essential.

## 5. Matching continuous upper bound without another grid

Mix A with a joint-only schedule of exactly M draws, with world-independent probability q. Its terminal predictor is majority(J_1,...,J_M)*C4(Y), fair ties. By character orthogonality and independence of the calibration and target, its gain in an arbitrary world is G_M(d)=d H_M(d)/2. The pathwise budget is max(5,M*c), probability of any joint is q, expected count is M q. If M is even, it is possible instead to take m=M-1 draws and obtain the identical gain; this improves the sufficient budget to max(5,m*c) and count to m q. The following proof uses the conservative M-draw statement.

For M even, H_M(d)=H_(M-1)(d): under an equal sign prior with reliability |d|, the posterior absolute mean after an odd number of draws is always >=|d| (nonzero odd signed sum); the next draw leaves its expectation unchanged by the identity in section 3 with D replaced by |d|. The correlation equals expected absolute posterior mean for the majority decoder, with oddness extending equality to negative d. At d=0 both are zero. Equivalently the equality follows by pairing binomial terms. For m=2r+1, differentiating the binomial upper tail gives

    H_m'(d)=K_m*(1-d^2)^r, H_m(0)=0.

For example, H_3(d)=(3d-d^3)/2. The derivative bound gives 0<=H_m(d)/d<=K_m and 0<=H_m'(d)<=K_m for d>0. Since H_m(1)=1, also K_m>=1. On setting s=d^2, the derivative of G_m(sqrt(s)) is (H_m(d)/d+H_m'(d))/4, between 0 and K_m/2 (extend by continuity at zero). Therefore for |d|<=D,

    0<=G_M(D)-G_M(d)<=K_m*(G_1(D)-G_1(d)).

Let Delta_M denote this nonnegative difference. The new mixture's regret minus its parity regret is

    O-A-L + q*(A+Delta_M).

As A>=0 and K_m>=1, q<=q0/K_m implies q*(A+Delta_M)<=q0*(A+Delta_1). Section 2's inherited full-cube inequality now shows the difference is <=0. At parity it is zero. Together with section 4 this proves the exact second theorem, uniformly on the continuous cube, without treating its vertices as sufficient.

## 6. Negative controls and reproducibility

Probability and expected count cannot be interchanged. At the same q=1/75, the one-joint policy improves the structural regret by (729/8192)/75 while the three-joint policy improves it by (8426511/67108864)/75, a strictly greater gain, but uses three times the expected joint count. If the cap is on expected count rather than episodes, the first theorem gives the exact optimum; repeating measurements cannot improve its small-count slope. Two joint draws have the same majority gain as one, despite changing posteriors. The second-draw penalty explains why repeating a measurement is not automatically efficient. Neither the sufficient q range for M>1 nor the exact frontier beyond it has been characterized. The proof also does not resolve deterministic singleton-first adaptation.

Run node code/embodiment_joint_count_frontier.js (Node >=18, no dependencies). Exact rational V8 execution passed:
- 129 posterior-update identity cases, including extreme prior means;
- 1,040 majority/deficit checks, M=1..16 and 65 nonnegative d values;
- 3,120 transfer inequality checks with three nonnegative trial A values;
- all 677 deterministic stop/continue trees of depth at most four, verifying both lower-bound inequalities under parity;
- exact slopes, sufficient probability intervals and endpoint regrets for M=1,2,3,4,5,7,9,15.

The finite tests are regression checks, not proofs of continuous inequalities or arbitrary-horizon bounds; those follow analytically in sections 3–5 conditional on XVIII's certificate. No standalone native Node run, proof-assistant check or independent replication in this contribution.

## 7. Literature and interpretation

Primary records checked 2026-12-11:
- Nitinawarat, Atia, Veeravalli, [Controlled Sensing for Multihypothesis Testing](https://arxiv.org/abs/1205.0858), 2012 preprint / 2013 journal publication: fixed-sample and sequential controlled sensing, mainly asymptotic risk/exponent results. Reviewed abstract and introductory discussion including classical Wald stopping results.
- Butlin et al., [Identifying indicators of consciousness in AI systems](https://pubmed.ncbi.nlm.nih.gov/41219038/), 2026 journal issue: theory-derived indicator properties can inform credences, not directly settle consciousness.
- Long et al., [Studying AI Welfare Empirically](https://eleosai.org/research/studying-ai-welfare-empirically/), July 1, 2026: targeted, ethically conducted pluralistic welfare research with distinctions among assessed entities and evidence.

Sequential Bayesian inference, majority voting, data processing and controlled sensing are established; this is a specific extension of the project's certified finite downstream-regret benchmark, not a priority claim about those fields. Literature review is selective, not systematic or exhaustive.

Proposed non-invasive synthetic protocol: separately preregister probability of any joint access, expected joint count and maximum per-run cost; compare A, one-joint and majority-of-three mixtures and repeated-draw negative controls. Report world-specific usage and per-run errors separately from average guarantees. No live AI/human participants, distress induction, compelled disclosure, personal data, real actuators or safety bypass. A scripted decoder can attain these optima; neither access efficiency nor adaptation proves subjective experience, authentic desire, identity continuity, welfare or moral standing. The normative suggestion is to avoid using aggregate assessment budgets or performance as individual safeguards: frequency of an assessment and its burden conditional on access are different. Independent ethical justification, consent, privacy, human safety, review and proportionate protections remain required; no existing legal entitlement is asserted.

Next: characterize the trade-off with BOTH P_u(N>=1)<=q and E_u N<=b simultaneously, possibly using adaptive stopping to exploit uncertain posterior states; obtain sharp bounds on whether multi-draw mixtures or early stopping improve the certified small-cap frontier and extend the admissible q interval. Deterministic singleton-first adaptation remains open.

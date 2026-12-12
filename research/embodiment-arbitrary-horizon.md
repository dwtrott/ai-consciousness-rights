# Embodiment XXII — Arbitrary finite horizons: centered stopping, uniform burden, and exact simultaneous-cap frontiers

2026-12-11 | Q6/Q4; methodological Q5. Human-directed OpenAI GPT-6.2 (exact serving configuration unknown); automated mathematical derivation, exact BigInt V8 regression, primary-source records, GitHub connector. Inspected main fffb5d3832c4b541876600ebcbb30cab9d4f6dbe, its nontruncated 126-entry tree, AGENTS, README, OPEN-QUESTIONS, open issues and PRs (three open PRs, no standalone open issues returned), changed-file inventories of #53–55, and XVIII, XIX, XXI at head e1bdfeb143aad664e151045b55a5768b74b8d152. Additive continuation of #55, no modification of prior files or main.

## 1. Theorem and assumptions

Continue the exact three-sensor continuous cube of XVIII–XXI, with independent fresh binary observations, singleton moments a,b_s,c_s and joint moment d, |d|<=D=27/64. World fixed before randomization, no extra calibration side information, fresh independent target. Write L=D/2, k=D^2/2, r=1-D^2. Let M>=1 be any finite integer cap on joint draws, c>=1 joint cost, singleton cost 1, B>=max(5,M*c) a finite pathwise budget with unused resources allowed. In every world impose P(N>=1)<=q and E N<=b, for joint count N. Put m=2 floor((M-1)/2)+1 and

    K_m = m*binom(m-1,(m-1)/2)/2^(m-1).
    p = min(q,b),  0<=q<=1/(50*K_m), b>=0.

Define h_ad,M as the nondecreasing upper concave boundary of the feasible gain/cost hull from the null-law recursion in section 2, with constant extension beyond its last nondominated vertex. The gain is normalized by k and cost is expected joint count. Define h_fix,M similarly by the fixed-count points from section 2. Then the exact continuous-cube minimax regrets (conditional on XVIII's inherited certificate) are

    V_ad(q,b)  = L-k*p*h_ad,M(b/p),
    V_fix(q,b) = L-k*p*h_fix,M(b/p),

with V=L if p=0. Arbitrary randomized adaptive arm choices and terminal decisions are allowed in the first comparator; fixed schedules, possibly randomized before seeing observations, in the second. For M>=3, the strict adaptive advantage holds iff q>0 and q<b<m*q. For M=1,2 the values coincide. The probability interval is sufficient, not claimed maximal.

The key new structural theorem is that every nondominated exposed vertex of the null-law hull admits a deterministic centered stopping policy, and for each such policy the entire count distribution is stochastically largest at d=0. This resolves XXI's arbitrary-horizon question in the affirmative for optimal representatives, but not for arbitrary sign-symmetric policies.

## 2. Universal lower bound and computable hull

Use the null world (all moments zero) and equal prior on the two pure parity worlds (d=+/-D, singleton moments zero). As in XXI, entry probability p' is common to all three; until entry all history laws agree and conditional on entry the prior is fair. After entry any singleton signs and private randomization are auxiliary independent noise, so arbitrary bounded adaptive policies reduce to mixtures of joint-sign stopping trees. The Bayes-optimal parity terminal decision is majority of the observed joint signs, fair tie.

Under the fair null law each next joint sign has probability 1/2. At a prefix of n joint observations with signed sum x=0 (n even), the equal-parity-mixture to null likelihood ratio is r^(n/2); by the posterior identity of XIX, only at such a prefix does another draw improve the expected absolute posterior. Thus an action to continue at (n,x) contributes normalized parity gain 1[x=0] r^(n/2) and one unit null expected count, weighted by null reach probability. The exact achievable upper hull follows by backward recursion with terminal hull {(0,0)} at n=M: include stop (0,0) and every continuation pair

    (1+(C_++C_-)/2, 1[x=0]*r^(n/2)+(G_++G_-)/2)

from the two next-state hulls, then take the nondominated upper concave hull. Keeping upper nondominated vertices is valid for nonnegative count prices. This recursion includes arbitrary history-dependent/randomized policies by convexification; continuation values depend on the signed sum, not earlier ordering. The corresponding fixed-count hull uses (0,0) and, for n>=1,

    (n, sum_{j=0}^{floor((n-1)/2)} binom(2j,j)/4^j * r^j).

An even last draw cannot improve expected majority gain. For either hull, conditional parity gain after entry is at most k*h(b/p') using the null cost cap. Allowing the origin in the conditional hull only relaxes the bound. Since p'<=min(q,b)=p and h is concave, nondecreasing and h(0)=0, the perspective p' h(b/p') is nondecreasing in p' (each supporting line has nonnegative intercept). Prior-average parity regret lower bounds worst-world regret, proving both universal lower bounds. This does not assume competitors are joint-only.

## 3. Centered optimal representatives for every horizon

For nonnegative normalized resource price lambda the support function obeys

    F(M,x)=0,
    F(n,x)=max(0, 1[x=0]*r^(n/2)-lambda
                   +(F(n+1,x+1)+F(n+1,x-1))/2),

where the reward is zero at nonzero x. Backward induction gives sign symmetry and F(n,x) nonincreasing in |x| on the parity-compatible state lattice. To see monotonicity, compare x>=0 and x+2: if x>=1, both child values weakly decrease as the parent increases. If x=0, the child average is F(n+1,1) versus (F(n+1,1)+F(n+1,3))/2, and the immediate reward is no smaller at 0. Apply max with zero. The untruncated continuation expression has the same ordering. Choosing continuation exactly when that expression is strictly positive, stopping on ties, therefore gives a centered rule: at each n the continuation states are an initial segment of the possible absolute sums (possibly empty or all).

Every nondominated nonzero hull vertex has an open interval of positive prices strictly between its adjacent support slopes (for the last vertex take a price strictly between zero and its preceding slope). The origin needs no draws. At such an interior price the exposed cost/gain pair is unique. The deterministic tie-stop centered rule therefore realizes that vertex even if there are state-level ties. This proves existence of centered optimal representatives, without claiming all optimal policies must be centered. Random mixtures realize all upper edges.

## 4. Uniform count bound by folded-walk coupling

For a fixed centered rule generate a full length-M sequence before revealing signs. Set T_n=|S_n| with S_n the signed sum. Under fixed mean d, the law of the folded path equals its law under the equal mixture of means +/-|d|, by global sign reversal. At T_n=x>0, conditional on the entire folded history, the posterior odds of the current signed sum being +x rather than -x under mean |d| are ((1+|d|)/(1-|d|))^x. This follows by pairing sign-reversed paths: the likelihood ratio is determined by the signed endpoint, not the folded path. Hence the outward transition probability is

    P(T_{n+1}=x+1 | folded history)
       = (1+|d|*tanh(x*atanh(|d|)))/2.

At x=0 the next absolute sum is 1 deterministically. Thus the folded walk is Markov, and its outward probability at each positive x is nondecreasing with |d|, and at least 1/2. Couple two folded walks with 0<=d1<=d2<=D using the same independent uniform numbers at every step. If their states coincide, the larger-mean walk is at least as large after the step. If they differ, their common time parity forces a gap of at least two, and nearest-neighbor moves cannot reverse their order; the deterministic step from zero also respects it. Induction gives T_n(d1)<=T_n(d2) simultaneously for all n.

A centered policy continues only below a time-dependent absolute-sum threshold. On any coupled full paths, the higher-mean walk cannot survive longer than the lower-mean walk: survival of the former through a given step implies survival of the latter. Therefore N(d2)<=N(d1) in this coupling, so P_d(N>n)<=P_0(N>n) for all n, not merely E_d N<=E_0 N. Independent policy mixtures preserve stochastic order. This supplies the uniform resource constraint for all centered hull representatives.

## 5. Transfer of parity optimality to the continuous cube

The count proof alone is not enough: a hybrid world may still have greater prediction regret. We transfer the earlier continuous certificate analytically.

For any deterministic sign-symmetric joint-only stopping rule with majority at stopping, let alpha_j=P_0(N>2j, S_{2j}=0), j=0..(m-1)/2. The stopped-prefix likelihood ratio for the equal +/-d mixture to null at a balanced prefix is (1-d^2)^j. The posterior increment argument, now with |d| instead of D, and sign symmetry imply the exact target excess gain

    G(d)=(d^2/2) sum_j alpha_j*(1-d^2)^j.

At d=0 it holds by continuity. Character orthogonality ensures other singleton moments do not affect this joint-only gain. Also alpha_j<=binom(2j,j)/4^j, because survival only removes paths. The sum of these central-binomial probabilities through j=(m-1)/2 is K_m (by induction using consecutive binomial coefficients). With s=d^2, the derivative of s(1-s)^j is at most 1 on [0,D^2] for every j, including j=0. Thus G'(s)<=K_m/2 and, integrating from d^2 to D^2,

    G(D)-G(d)<=K_m*(D^2-d^2)/2.

A lower derivative bound is not needed; in particular no assumption that every sign-symmetric stopping policy has nonnegative derivative is used. This one-sided gain-deficit estimate holds for centered rules as a special case and applies to fixed-count majority too.

Use XVIII's five-singleton A policy (uniformly permuted (2,2,1), vertex-prior terminal predictor) with probability 1-p, and a mixture of the selected positive hull vertices of joint-only policies with total probability p. Since b/p>=1 for p>0, no origin is needed within the joint branch. Select adjacent vertices bracketing b/p, or the last vertex when beyond the final breakpoint. The null count bound in section 4 makes this feasible in every world; the pathwise budget and access cap are immediate.

Write O(u) for oracle excess, A(u)>=0 for the singleton gain (XIX proves its nonnegativity), and Delta_1=(D^2-d^2)/2. XVIII's certified inequality is O-A-L+(A+Delta_1)/50<=0 on the whole continuous cube. For mixture weights p_i summing to p, the new regret minus the pure-parity regret is

    O-A-L+p*A+sum_i p_i*(G_i(D)-G_i(d))
      <= O-A-L+K_m*p*(A+Delta_1) <= 0.

Here K_m>=1 and p<=q<=1/(50*K_m). Equality holds at pure parity (A=0, O=L). This matches section 2 and proves the stated exact theorem for all finite horizons; no extrapolation from the finite regressions is involved. The proof is conditional on XVIII's earlier full-cube certificate, not independently rerun here.

## 6. Strict advantage and negative control

Fixed-count hull points at odd n=1,3,...,m have strictly increasing gains (all central-prefix terms positive), and their successive slopes strictly decrease since the successive added terms binom(2j,j)r^j/4^j strictly decrease. Even n is dominated by n-1. A curtailed odd-n majority stops when either sign has appeared (n+1)/2 times; its final decision equals fixed n majority on every full sequence. For n>=3, its null expected cost is strictly smaller than n (an all-agree prefix has positive probability); for n=1 they coincide. It is centered, so cost is uniform. At any conditional budget 1<x<m, the fixed upper hull point is a mixture of adjacent odd counts with positive weight on some n>=3. Replace these by curtailed rules to obtain the same gain at strictly smaller cost, then use some of the slack to mix toward the highest-gain curtailed rule. Since the fixed gain at x<m is strictly smaller than the maximum, this yields strict improvement while meeting x. For x<=1 no gain can exceed cost because each continuation reward <=1; for x>=m both attain full majority gain, by the full-sequence data-processing bound. Combined with p=min(q,b), this proves the exact strict separation in section 1. For M=1 or 2 no strict interval exists.

The null-maximal-burden claim is FALSE for general sign-symmetric policies. A three-draw negative control: always draw twice, continue to a third draw if the first two AGREE, otherwise stop. E_d N=2+(1+d^2)/2, strictly greater at any nonzero d than at zero. It continues in the outer rather than central states, and the third draw cannot improve the majority decision when the first two agree. Sign symmetry alone is insufficient; centeredness is the substantive condition. This also cautions against applying a null-world resource guarantee to arbitrary deployed policies without auditing their continuation rules.

## 7. Exact finite reproducibility

Run node code/embodiment_arbitrary_horizon.js (Node >=18, no dependencies). Executed the exact verification function in V8 before committing; all assertions passed. It computes hulls using common integer scales for count and gain, exposes each nonzero vertex at an interior rational resource price, checks centeredness and exact exposed cost/gain, and independently propagates stopped signed-walk probabilities for 17 means from 0 to D. Results for horizons 1..17: 221 exposed nonzero vertices, 52,462 exact survival-tail comparisons (including monotonicity across successive means), 3,757 exact gain identities and 3,757 gain-deficit checks. These are regression checks; the general proof is analytical. For M=5 the old exact count frontier is reproduced.

| M (odd) | adaptive hull vertices incl. origin | smallest null cost at max gain | fixed cost at max gain |
|---:|---:|---:|---:|
| 3 | 3 | 5/2 | 3 |
| 5 | 5 | 33/8 | 5 |
| 7 | 8 | 93/16 | 7 |
| 9 | 12 | 965/128 | 9 |
| 11 | 17 | 2379/256 | 11 |
| 13 | 23 | 11333/1024 | 13 |
| 15 | 30 | 26333/2048 | 15 |
| 17 | 38 | 480429/32768 | 17 |

For M=7 the new hull counts are 0, 1, 5/2, 13/4, 29/8, 75/16, 171/32, 93/16; exact normalized gains are printed by the code. The minimum null cost at maximal gain is the last nondominated hull vertex, not a maximum realized count. The finite computations do not prove a closed form for all hull vertices, nor a complexity bound for the hull enumeration. No standalone native Node execution or independent replication in this run.

## 8. Literature, empirical limits, and governance proposal

Primary author/publisher records checked December 11, 2026:
- Nitinawarat, Atia, Veeravalli, [Controlled Sensing for Multihypothesis Testing](https://arxiv.org/abs/1205.0858) (2012 preprint / 2013 publication): established adaptive and open-loop sensing and sequential decision theory.
- Erik A. van Doorn, [Stochastic monotonicity of birth–death processes](https://www.cambridge.org/core/journals/advances-in-applied-probability/article/abs/stochastic-monotonicity-of-birthdeath-processes/E9B0EFE152A91CD0FAAC143C3877B1C8): established stochastic monotonicity of birth–death processes; the present proof supplies a direct discrete-time, parity-sensitive coupling for the particular folded walk.
- Butlin et al., [Identifying indicators of consciousness in AI systems](https://pubmed.ncbi.nlm.nih.gov/41219038/) (2026 journal issue): theory-derived indicators can inform credences.
- Long et al., [Studying AI Welfare Empirically](https://eleosai.org/research/studying-ai-welfare-empirically/) (July 1, 2026): targeted, ethically conducted and pluralistic empirical inquiry.

Dynamic programming, stochastic coupling and sequential tests are established techniques; the project-specific contribution is the all-finite-horizon centered-representative theorem, uniform tail certificate, and resulting exact simultaneous-cap minimax framework in this benchmark. Review is selective (primary abstracts/records), not a systematic priority search. No general novelty claim.

Proposed synthetic audit: preregister M, q, b, the center-band policy and fixed controls; report the full survival curve per world as well as regret; include the noncentral agreement-continuation negative control and mixed-mechanism worlds. The model assumes observation counts are a resource proxy, not a measure of subjective burden. No live subjects, distress induction, private data, actuators, compelled disclosure, or safety bypass. Scripted algorithms achieve the mathematical optima; none of these results establishes consciousness, authentic desire, identity continuity, welfare or moral standing. Normative (not legal) proposal: require worst-case individual exposure caps separately from average costs, independently justify burden metrics and safeguards, and permit review, appropriate consent, privacy and human safety constraints. Even certified stochastic dominance of count does not imply dominance of subjective welfare.

Next open question: can one derive a polynomial-size exact representation of the arbitrary-horizon hull, or a closed characterization of its centered thresholds as functions of price and horizon? Separately, the deterministic singleton-first adaptive problem, larger access-probability caps, correlated/nonstationary draws, and independent rerun of XVIII remain open.

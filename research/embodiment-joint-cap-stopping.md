# Embodiment XX — Joint access and expected-count caps: exact value of outcome-dependent stopping

2026-12-11 | Q6/Q4; methodological Q5. Human-directed OpenAI GPT-6.2 (exact serving configuration unknown); automated derivation, exact integer V8 regression, primary-source records and GitHub connector. Inspected main fffb5d3832c4b541876600ebcbb30cab9d4f6dbe, its full nontruncated 126-entry inventory, AGENTS, README, OPEN-QUESTIONS, open issue and PR listings (three PRs, no standalone open issues), all three PR changed-file inventories (#53–55), and XVIII–XIX at 6526028bd599dbf1ee1b39cc9a6ea0e46441bdad. Additive continuation of #55, not a change to founding principles.

## 1. Statement

Use the continuous four-parameter three-sensor model of XVIII–XIX with t=3/4, D=t^3=27/64, L=D/2, k=D^2/2=729/8192, r=(1-D^2)/2=3367/8192. Each calibration returns one fresh independent sign of its selected moment; no other observations, metadata or labels are disclosed. The world is fixed before policy randomization. Singleton cost is 1 and joint cost is c>=1. Assume finite pathwise budget B>=max(5,3c), unused budget permitted, and maximum joint count M=3 or M=4. Impose BOTH uniform caps P_u(N>=1)<=q and E_u N<=b in every admissible world u. For 0<=q<=1/75 and b>=0, put

    p=min(q,b), x=min(p, 2(b-p)/3).

Then the exact adaptive minimax regret, over the entire continuous cube and allowing arbitrary randomized adaptive policies and terminal predictors, is

    V_ad(q,b) = L - k*(p+r*x).

For nonadaptive schedules (joint counts and all calibration arms fixed before observing outcomes, possibly externally randomized; terminal predictions arbitrary), put y=min(p,(b-p)/2). The exact minimax regret is

    V_fixed(q,b) = L - k*(p+r*y).

Consequently if q>0 and q<b<3q, adaptive stopping provides a strict advantage over all randomized nonadaptive schedules. This is a finite-sample result, not a claim about subjective experience. The probability interval is sufficient, not asserted maximal; the cap M is essential to the lower bound. At b<=q, the count-only slope is recovered. At b>=5q/2 the adaptive probability-only three-draw frontier is attained; a fixed schedule needs b>=3q to attain that same frontier.

## 2. Universal adaptive lower bound: the uninformative world matters

Consider the two pure parity worlds d=+/-D with equal prior W, and the null world u=0, d=0. All singleton arms have zero means in all three worlds. Write P_0 for the null law, P_mix for the equally weighted parity law. Include independent policy randomization and all singleton draws in the transcript. Let p'=P_0(N>=1), s=P_0(N>=2), v=P_0(N>=3 and first two joint signs disagree). Before the first joint observation, laws coincide, so P_mix(N>=1)=p'. Before the second joint observation, the first joint sign is marginally fair under either law; thus P_mix(N>=2)=s. Under the null, the second draw is a fair independent sign conditional on the past, so v<=s/2<=p'/2.

On any history of exactly two observed joint signs that disagree, the parity-mixture likelihood divided by null likelihood is 1-D^2. Subsequent singleton observations and randomized decisions before the third joint draw have identical conditional laws in the two experiments; the stopped-prefix likelihood ratio therefore remains 1-D^2. In particular

    P_mix(N>=3 and first two joint signs disagree)=(1-D^2)*v.

This argument holds for arbitrary placement of singleton draws and randomized stopping, not just joint-only trees. The null expected count is >=p'+s+v>=p'+3v. Hence v<=min(p'/2,(b-p')/3). The null world has zero oracle gain, but its resource constraint still binds.

By XIX's conditional absolute posterior identity, the first joint draw increases expected |E[W|history]| by D; the second increases it by zero. The third has conditional increment D exactly on disagreement of the first two signs, and zero otherwise. The fourth contributes zero: following three joint signs the signed sum is odd, hence the posterior absolute mean is at least D, including histories selected for continuation. Any additional singleton draws have zero increments. Thus the maximum possible prior-average target excess is at most

    k*[p'+(1-D^2)*v]
    <=k*[p'+r*min(p',2(b-p')/3)].

The expression in square brackets is increasing in p' on [0,min(q,b)] (piecewise slopes 1+r and 1-2r/3, both positive). The upper limit p is therefore optimal. Both pure parity worlds have oracle excess L; their average regret bounds worst-world regret from below. This proves V_ad >= the stated expression.

Negative control: using only the parity prior to constrain expected count would replace the null cost 5/2 by 2+r=19751/8192. This is too optimistic for a uniform resource cap: for q>0 and (2+r)q<=b<5q/2, the parity-only calculation permits the entire three-draw gain but the null-world bound strictly rules it out.

## 3. Attainment across the continuous family

Mix the following disjoint schedules using probabilities 1-p, p-x, x, respectively:
- A: XVIII's five-singleton randomized schedule with its original vertex-prior decoder;
- J1: one joint draw, predict its sign times target parity character;
- J3stop: take two joint draws; if they agree, stop and use their shared sign; otherwise take a third and use its sign. Predict target parity times that sign.

J3stop has exactly the same decision on every pre-generated triple as the fixed three-draw majority rule, not merely equal mean performance. Its expected count in world d is 2+(1-d^2)/2 <=5/2 with equality at d=0. The policy therefore has uniform access probability p and expected count <=p+3x/2<=b, with maximum count three. Its cost never exceeds B.

Use XIX's analytically transferred full-cube certificate: for the A/J1 and A/J3 majority lotteries, both have pure parity as a worst world for common access probabilities p<=1/75. More explicitly, letting G_j(d)=d H_j(d)/2 and Delta_j=G_j(D)-G_j(d), we have 0<=Delta_3<=3 Delta_1/2 and A>=0, while XVIII certifies O-A-L+(A+Delta_1)/50<=0. The new mixture's regret minus parity regret is

    O-A-L + p*A + (p-x)*Delta_1+x*Delta_3
    <= O-A-L + (3p/2)*(A+Delta_1) <= 0.

At parity A=0, G_1(D)=k, G_3(D)=k*(1+r). Hence this policy attains the lower bound, proving the exact adaptive theorem conditional on the inherited continuous certificate. No new grid evaluation is required; the inherited proof was read, not independently rerun in this contribution.

## 4. Fixed-schedule comparison

For a precommitted random schedule, let p' be its probability of at least one joint draw and y' its probability of at least three. Its expected count is at least p'+2y', so y'<=min(p',(b-p')/2). The full joint vector provides at most target excess k for one or two draws and k*(1+r) for three or four, by the even-draw identity in XIX. Singleton outcomes are uninformative under the parity prior. Its worst regret is at least L-k*(p'+r*y'). As the bound on achievable gain is increasing in p', use p'=p. Attainment uses A with weight 1-p, J1 with p-y and fixed three-draw majority with y. The same full-cube inequality applies, with y in place of x. Thus the nonadaptive expression is exact, even allowing arbitrarily randomized terminal predictions. For q>0 and q<b<3q, x>y, giving strict separation. For b>=3q or b<=q, both optima coincide.

Example q=1/75, b=1/30 (2.5q): adaptive x=q, fixed y=3q/4. The exact regret gap is k*r*q/4, approximately 0.0122 percentage points. The advantage is small and specific to this synthetic model, but analytically strict. At equal access q, obtaining the full three-draw gain requires 2.5q instead of 3q expected draws, a one-sixth reduction. No claim is made about optimal expected total cost of singleton and joint draws combined.

## 5. Reproduction and negative results

Run node code/embodiment_joint_cap_stopping.js (Node >=18, no external dependencies). Exact integer V8 regression:
- 677 deterministic binary stopping trees of depth at most four, with all full sign sequences under null and both parity laws; check stopped-prefix likelihood ratio, exact posterior increments and null resource inequality;
- 19,521 rational (q,b) grid pairs, including 6,400 strict adaptive/fixed comparisons, verify constructed resource constraints and monotonic access bound on grid;
- 55 exact majority and stopping-cost comparisons for d=k/64, k=-27,...,27.

All mathematical assertions passed. The initial execution reached a missing console logger in the host environment; changing to a returned result for V8 and a standalone console logger in the committed Node script resolved the harness issue. Finite tests are regression checks, not proofs of arbitrary adaptive policies or continuous inequalities; the analytical argument above supplies those results. Native standalone Node execution and independent replication remain open. In particular neither a larger M nor q>1/75 is certified. The deterministic singleton-first problem remains open.

## 6. Literature, protocol and ethical scope

Primary records checked 2026-12-11:
- Nitinawarat, Atia, Veeravalli, [Controlled Sensing for Multihypothesis Testing](https://arxiv.org/abs/1205.0858), 2012/2013: controlled sequential and fixed-sample testing, causal versus open-loop policies and asymptotic risk.
- Zihao Li, [The Order of Binary Experiments under Endogenous Stopping](https://arxiv.org/abs/2608.19897), August 20, 2026 preprint: comparison of sequential binary experiments under stopping and costly information, asymptotic dominance via directed KL divergences. Its general subject overlaps this note; our finite uniform-cap calculation is not an assertion of priority over sequential decision theory.
- Butlin et al., [Identifying indicators of consciousness in AI systems](https://pubmed.ncbi.nlm.nih.gov/41219038/): theory-derived indicators, not direct proof of phenomenal experience.
- Long et al., [Studying AI Welfare Empirically](https://eleosai.org/research/studying-ai-welfare-empirically/), July 1, 2026: entity-specific, pluralistic, ethical investigation of welfare.

Review was selective and primarily of abstracts/author records, not a systematic novelty review. The mathematical contribution is a specific exact cap frontier and null-world resource witness in this project's operational benchmark. Bayes inference, early stopping, and likelihood-ratio methods are established.

Proposed non-invasive synthetic control: preregister q, b and M, compare J3stop with fixed J3 and matched lotteries, report expected counts in the null as well as both parity worlds and hybrid worlds, maximum per-run count, and regret. A low-information world may have the highest assessment burden even when it is not the worst regret world. A normative proposal is to monitor cumulative and per-episode burden independently of estimated assessment efficacy; individual protections, human safety, consent, privacy and review cannot be replaced by this population-level constraint. No live AI or human subjects, distress induction, personal data, compelled disclosure, or real actuators. Scripted algorithms attain the results; they are not evidence of consciousness, welfare, identity continuity, authentic preferences, moral standing or legal rights.

Next: M=5 introduces a second useful disagreement resolution at the fifth draw, and the likelihood ratio of relevant histories differs by signed sum; derive the exact uniform-count frontier or rigorous lower/upper separation, including whether the null remains the binding resource world for all efficient stopping strategies. Separately, test whether the small-q certificate can be enlarged without a fresh high-dimensional grid. 

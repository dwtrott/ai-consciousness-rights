# Finite transfer-aware calibration: a near-floor certificate with 30 trials

2026-12-12 | Q4/Q6, implications for Q2/Q3/Q5. Human-directed project charter and research request; OpenAI GPT-6.2 (serving build unknown), automated derivation, native Python/SciPy exploratory LP and exact Python rational certificate, public primary-literature retrieval, GitHub connector.

## Scope and prior work

Inspected main fffb5d3832c4b541876600ebcbb30cab9d4f6dbe (126 recursive entries, untruncated), README, AGENTS, OPEN-QUESTIONS, issue collection (only PR entries; no standalone issues), four open PR summaries and changed-file inventories (#53–56). Read main indicator-transfer-audit, finite-sample-policy and adaptive-audit-misspecification excerpts, plus the #56 transfer-floor and calibration/minimax-regret notes at 62617d11ec8e3eb22da06cf8d517e1e9cba640c5. This follows the finite calibration question of the transfer-floor note; unlike the existing indicator-transfer models, the loss here is excess audit-shape risk.

Primary publication material consulted December 12:
- Montiel Olea, Qiu and Stoye (2026), [Decision Theory for Treatment Choice Problems with Partial Identification](https://doi.org/10.1093/restud/rdag015), publisher abstract: randomization and partial identification in Gaussian decision problems.
- Same authors (2026), [Local Asymptotics for Treatment Choice with Partial Identification](https://arxiv.org/abs/2608.09027), author abstract: joint sampling and identification uncertainty in a limiting decision framework.
- Butlin et al. (2023), [Consciousness in Artificial Intelligence](https://arxiv.org/abs/2308.08708), author abstract: computational indicators motivated by consciousness theories, not established artificial phenomenal ground truth.
- Butlin and Lappas (2025), [Principles for Responsible AI Consciousness Research](https://arxiv.org/abs/2501.07290), author abstract: responsible procedures and communication.

This is targeted abstract-level research, not a systematic priority review. Randomization, partial identification, Bernstein polynomials and binomial experiments are established; no general novelty claim. The contribution is an explicit, exact finite-sample near-floor certificate and a much smaller finite counterexample to the single-boundary threshold class for this project's audit game.

## 1. Contract and optimization

Retain the earlier eight-read benchmark C=4, D=5, K=3, L=2, fixed error/fault sets, private permutations, history-conditional target residual miss ceiling q, clean reads always clear, mandatory clean certification, independent Bernoulli(q) least-favorable channel. Reference trials are separately funded, iid Bernoulli(r), with exact known operational error labels and independent of target truth and faults conditional on the parameters. Assume |r-q|<=e=.1. No extra access or side information. The earlier exact complete-class certificate (101 histograms) allows replacement of every admissible audit shape by a mixture of A and B for every q; this note depends on that certificate rather than re-enumerating it.

Let d(q)=R_A(q)-R_B(q)=q(1-q)^2(2q-1)/20. At n reference trials, S~Binomial(n,r), choose A with probability w_s in [0,1] after S=s. Define W(r)=sum_s w_s binom(n,s) r^s(1-r)^(n-s). The exact robust objective is

    T_n(e) = min_w max_{r in [0,1]} max{m(r)(1-W(r)), p(r)W(r)},

where m(r), p(r) are the maxima of (-d)_+ and d_+ on [max(0,r-e), min(1,r+e)]. This is a semi-infinite linear program in the n+1 count weights and an epigraph variable. It is attained by compactness and continuity. No monotonicity restriction is needed for this formulation. The lower bound below covers all policies in the contract, not merely monotone or threshold policies.

A general numerical certification route: on a uniform reference mesh with spacing h, the finite LP supplies a lower bound. For any feasible w, |W'|<=n, because its derivative is n times a convex combination of adjacent weight differences. Both m,p are 1/10-Lipschitz as proved in the transfer-floor note; both <=.004 by the polynomial maxima certificate here. The loss is therefore (.1+.004n)-Lipschitz, uniformly over w. An exactly feasible grid policy with grid cap t has continuous cap t+(.1+.004n)h/2. Thus rational finite LP certificates can in principle approximate the optimum arbitrarily closely. This generic bound is conservative; the implemented benchmark uses sharper Bernstein interval certificates instead. No general monotone complete class or exact finite-n optimizer is claimed.

## 2. Explicit 30-trial rule

    w_s = 1       for 0<=s<=15
          177/1000 for s=16
          13/1000  for 17<=s<=30.

This is a nonincreasing count policy, not a single-boundary threshold. The native verifier proves

    .00057617 < T_n(.1) <= .00057625  for every n>=30.

The lower bound is from the indistinguishable worlds sharing r=.49825 with q=r-.1 and q=r+.1. Writing a=-d(r-.1), b=d(r+.1), their minimax loss is ab/(a+b)=.00057617063993638... (exact rational comparison in code). Even unlimited reference trials cannot distinguish these worlds. The upper bound holds at n=30 and at larger n by ignoring extra trials. The total interval width is 8e-8 probability units, or .000008 percentage points. Thus the rule's worst-case regret differs from the exact infinite-information floor by at most that amount (relative gap below .014%). This does not prove equality to the floor or exact optimality.

### Continuous upper certificate

Monotonic weights imply W is nonincreasing by the derivative identity. The derivative d'(q)=(q-1)(8q^2-7q+1)/20 gives unique positive sign-part maxima at q_-=(7-sqrt(17))/16 and q_+=(7+sqrt(17))/16. They satisfy q_-<.18 and q_+>.695 (rational square checks). The verifier certifies -d<=.004 and d<=.001261 on [0,1].

For r<=.28 use m(r)(1-W(r))<=.004(1-W(.28)); for .28<=r<=.6 the exact m=-d(r-.1); above .6 it vanishes. For r>=.595 use p(r)W(r)<=.001261 W(.595); for .4<=r<=.595 the exact p=d(r+.1); below .4 it vanishes. Both constant upper bounds are below U=.00057625. On the two remaining intervals the verifier multiplies the degree-four loss polynomial by the degree-30 count-policy polynomial, forms U minus that product, substitutes the interval into [0,1], and converts power coefficients a_j to Bernstein coefficients b_k=sum_{j<=k} a_j binom(k,j)/binom(N,j). All arithmetic uses fractions. Recursive dyadic de Casteljau subdivision produces 5 and 3 certified leaves respectively (maximum depths 4 and 2). Nonnegative Bernstein coefficients prove nonnegativity throughout each leaf, including between every sampled point. The global sign-part bounds similarly use 4 and 8 certified leaves. Native execution passed.

## 3. Strict single-threshold failure at 40 trials

The prior transfer-floor note gave a sufficient example with a million trials. Here only 40 trials suffice. For every single-boundary count rule w_s=1 for s<j, w_j=theta, w_s=0 for s>j, consider two feasible worlds:

    r=.506, q=.406  (A is oracle);
    r=.493, q=.593  (B is oracle).

Let F_j(r)=Pr_r(S<j), B_j(r)=Pr_r(S=j), a=-d(.406)>0, b=d(.593)>0. If the worst regret were <=t=.0005785, theta would have to satisfy

    theta >= (1-t/a-F_j(.506))/B_j(.506),
    theta <= (t/b-F_j(.493))/B_j(.493).

Intersect these bounds with [0,1]. For every j=0,...,40 the intersection is empty by exact rational comparisons (41 checks). Therefore every such threshold has worst regret strictly above .0005785, whereas the 30-trial rule, used on a uniformly selected 30-subset of the 40 trials, has worst regret at most .00057625. Conditional on the full count s, the subset count has the hypergeometric law, giving an equivalent monotone randomized count policy

    v_s = sum_k w_k binom(s,k) binom(40-s,30-k)/binom(40,30).

The verifier checks monotonicity of v and exact agreement of expected choice at five reference values. The identity for all r follows from unconditional iid sampling of the chosen subset. This is a strict separation within the full-40-count policy class; it does not exclude using a threshold on a smaller random subset, which itself is a multi-boundary randomized rule when conditioned on the full count. No claim of smallest failing n. This establishes finite usefulness of multiple randomization levels, not that monotone policies are always sufficient.

## 4. Reproduction, negative results and limits

Run python3 code/embodiment_transfer_finite_certificate.py (stdlib only, Python >=3.10, no -O). Native execution: four Bernstein certificates (20 total leaves), exact common-reference lower bound, all 41 threshold intervals empty, 40 monotonicity comparisons, five exact count-policy identity spot checks; all assertions passed. The analytical proofs justify the continuous coverage and the subset identity; the tests alone are not universal proofs.

An exploratory floating-point SciPy LP on 4,001 r values suggested the floor could be attained at around 30 trials and found nonmonotone as well as monotone candidate policies. Grid values and solver tolerances cannot distinguish exact attainment from small positive gaps. Rounded monotone coefficients were selected for readability and certified independently, not treated as exact optimizers. Exact finite attainment, minimum sample size, the general monotone complete-class question, formal proof-assistant verification and external replication remain open.

## 5. Scientific and governance implications

Preregister a synthetic known-error register, independently generated reference and target channels, fixed declared transfer radius, version and authorized access. Use the two opposite-oracle worlds at the same r as an identification negative control, and the two threshold-failure worlds as policy stress tests. Report the reference denominator, missed-error count, decision randomization, absolute risk and regret separately. Compare a separately funded 30-trial policy to the fixed-shape baseline; do not interpret the number as a recommended real-world sample size. Verify dependence and transport assumptions separately; neither an iid marginal error estimate nor a sample from a different substrate establishes a target history-conditional ceiling. No personal data, human participants, live AI experiments or potentially distressing stimuli used.

Consciousness indicators require a separate scientific argument for their relevance to experience. Identity continuity needs a specified operational predicate; welfare and moral standing require additional justified empirical and normative premises. Proposed governance: treat inconclusive evidence as legitimate, disclose transfer assumptions and limits, preserve human safety, privacy, autonomy and review, and evaluate proportionate reversible protections separately. The randomization here allocates audit methods, not rights or moral worth. No legal entitlement or consciousness finding follows.

Next: characterize exact finite attainment of the transfer floor, including whether a polynomial count policy can satisfy the two active loss constraints tangentially at the maximizing reference value, and whether monotone weights always suffice. Before further sampling, separately justify the transfer radius and calibration cost; a tighter regret interval cannot substitute for those scientific and ethical judgments.

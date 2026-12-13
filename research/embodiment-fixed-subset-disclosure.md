# Fixed-size random disclosure: sharp binomial quantile penalty

2026-12-12 | Q2/Q4/Q6 with Q3/Q5 implications. Conditional mathematical theorem, synthetic exact-integer regression and proposed non-invasive governance protocol. Human-directed charter and research request; OpenAI GPT-6.2 (serving build unknown), automated derivation, V8 BigInt checks, public literature retrieval and GitHub connector. Inspected main fffb5d3832c4b541876600ebcbb30cab9d4f6dbe (126 entries, untruncated), AGENTS, README, OPEN-QUESTIONS, no standalone open issues returned, four open PR summaries and complete path inventories #53–56. Read #56 single-bit-disclosure, adaptive-target and transfer-exact-attainment at 4e0b5e401f9c97e14629ae8a04740b84d4094b5e. The eight-read A/B dominance and precommitted contact theorem are inherited, not independently re-certified. This addresses a fixed number of randomly selected disclosed observations, not general channels or a new attestation mechanism.

## 1. Contract and result

Retain the earlier operational regret abstraction d(q)=q(1-q)^2(2q-1)/20, reference miss probability r, final target miss probability q within e of r, and opposing maxima m(r)=max(-d(q))_+, p(r)=max(d(q))_+ over that clipped interval. Write phi_r(w)=max(m(r)(1-w),p(r)w), H(r)=mp/(m+p) (zero if denominator zero), T=max H, a(r)=m/(m+p) near contact, and psi_r(u)=max(-m(r)u,p(r)u). Then phi_r(a+u)=H+psi_r(u). Assume the previous nonsaturated positive-radius contract: 0<e<sqrt(17)/16, unique interior smooth contact r*, m*,p*>0, H'(r*)=0, g*=a'(r*)<0, and a fixed finite-degree admissible precommitted polynomial W^0 with risk strictly below T away from r*. It has W^0(r*)=a(r*) and derivative g*. Free iid Bernoulli reference trials; target remains fixed during the target audit; no extra target information.

New experiment: from n observations choose a uniform k-subset independently, 1<=k<=n, after collection. The selector sees the count J of misses in that subset, before choosing q and before the private terminal A/B draw. Investigator sees the n observations but not the subset or J before deciding. Selector knows r and policy, not private coins. J~Bin(k,r). Let W_j(r) be the conditional probability of A given J=j, W(r) its unconditional probability. The exact risk is R_n,k(r)=sum_j Pr_r(J=j) phi_r(W_j(r)). Define V_n,k=min over all randomized rules of max_r R_n,k(r). The finite policy cube is compact; unnormalized branch probabilities make the objective continuous at r=0,1 as well.

**Theorem.** For each fixed positive integer k, V_n,k>T for all finite n>=k, and

    lim_{n->infinity} n(V_n,k-T) = C_k
    C_k = min_b E psi_*( b + g*(J-kr*) ), J~Bin(k,r*).        (1)

This is a sharp constant, not a finite-n estimate. The minimum is computable by evaluating k+1 choices b=|g*|(j-kr*) because the convex objective is piecewise linear, coercive and kinked at those points. Equivalently choose any binomial quantile at level m*/(m*+p*) and evaluate asymmetric absolute loss. C_k>0 because J is nondegenerate, g* nonzero and psi* vanishes only at zero. All limits here take n to infinity with k FIXED.

## 2. Exact conditional expansion

Averaging a rule over all permutations preserves W_j exactly since the uniformly selected subset is independent. Thus it suffices to consider symmetric count rules, without assuming monotonicity. If the selector additionally sees the subset indices and ordered outcomes, Jensen gives a weakly higher optimum, but for symmetric policies the conditional action probability depends only on j; hence the optimum is identical. The investigator must not know which coordinates are selected before acting.

Let F(t_1,...,t_n) be the multi-affine extension of the rule, obtained by independent Bernoulli draws with individual means t_i. Symmetry makes every mixed partial derivative on l distinct coordinates equal at the diagonal. Since W(r)=F(r,...,r), each such partial equals W^(l)(r)/(n)_l, where (n)_l=n(n-1)...(n-l+1), (n)_0=1. Conditioning on the k bits sets their means to x_i in {0,1}; expand the multi-affine polynomial around the diagonal. This gives exactly

    W_j(r)=W(r)+sum_{l=1}^k [W^(l)(r)/(n)_l] E_l(j,r),
    E_l(j,r)=sum_{i=0}^l binom(j,i)binom(k-j,l-i)(1-r)^i(-r)^(l-i).

E_l is the elementary symmetric polynomial of the k centered bits, and E_1=j-kr. With J~Bin(k,r), independent centered factors give

    E[E_l E_h]=1_{l=h} binom(k,l)[r(1-r)]^l.

Indeed, only products with identical coordinate sets survive the expectation; otherwise some centered coordinate occurs exactly once. In particular all nonconstant E_l have mean zero. This is the classical product-measure orthogonal expansion, here used for disclosure-conditioned decision probabilities.

If risk <=T everywhere, Jensen forces the precommitted contact value and slope W(r*)=a(r*), W'(r*)=g*. At r*, each conditional action must equal a(r*) because all binomial probabilities are positive and phi has its unique minimum T there. Orthogonality with E_1 then forces W'(r*)=0, contradiction. Compactness makes separation strict even for optimal finite rules. A known-in-advance public subset instead allows ignoring the public coordinates; the previous result gives exact attainment with 30+k total observations at e=.1. This is a timing contrast, not a privacy guarantee.

## 3. Sharp upper bound

Choose b minimizing (1). Put a0=1 if b>=0, else 0, and theta=b/(a0-a(r*))>=0. Use U_n=(1-theta/n)W^0+(theta/n)a0 for n large enough (implement W^0 with a fixed number of observations, privately average over permutations). At r*, n(U_n-W^0)=b. The conditional expansion implies uniformly on [0,1] for fixed k that n(U_{n,j}-W^0) is bounded, and converges uniformly near r* to a continuous function taking value b+g*(j-kr*) at r*. Indeed W^0 is fixed-degree and higher derivatives are bounded, while n/(n)_l ->0 for l>=2. The risk differs uniformly from phi_r(W^0) by O(1/n), since slopes of phi are bounded. Thus every maximizing reference converges to r* by strict feasibility away from contact and R(r*)>=T. For any r, phi_r(W^0+v)<=phi_r(W^0)+psi_r(v)<=T+psi_r(v), by max subadditivity. Apply this at a maximizing reference to each conditional branch, scale by n and take limsup, obtaining <=C_k. In particular V_n,k-T=O(1/n).

## 4. Sharp lower bound: average the higher derivatives away

The difficulty is that an optimal degree-n polynomial may have rapidly growing higher derivatives, so a fixed-polynomial Taylor approximation alone cannot prove the lower bound. Let W_n be an optimal symmetrized policy, and h_n=n^(-3/4), I_n=[r*,r*+h_n]. All k+1 binomial probabilities are bounded below on a fixed interior neighborhood (k fixed). Since V_n,k-T=O(1/n) and T-H(r)=O(h_n^2) on I_n, nonnegativity of every conditional excess and the strictly positive slopes of the kink give

    max_j sup_{r in I_n} |W_{n,j}(r)-a(r)| = O(1/n).

All constants can depend on k and e. Define B_n(r)=n(W_n-a), A_{n,l}=n W_n^(l)/(n)_l, l>=1. The previous display bounds B_n; orthogonality of E_l bounds every A_{n,l} uniformly on I_n (divide by the nonvanishing variance, using the expansion). In particular W_n'=A_{n,1} is bounded there.

Write an overbar for normalized integration over I_n. By the fundamental theorem of calculus and |W_n-a|=O(1/n) at both endpoints,

    overline A_{n,1} = [W_n(r*+h_n)-W_n(r*)]/h_n -> g*.

For l>=2, integrate the derivative exactly and use the bound on A_{n,l-1} at both endpoints:

    |overline A_{n,l}| <= O(1)/[(n-l+1)h_n] -> 0.

This is the crucial step: individual higher derivatives need not vanish at contact. It suffices that their normalized averages vanish over a shrinking interval, which still contains enough width compared with 1/n. Since n h_n^2 ->0, n(T-H) is uniformly o(1). For each r in I_n, the scaled risk excess above H is

    sum_j Pr_r(J=j) psi_r(B_n + sum_l A_{n,l} E_l(j,r)).

All arguments are uniformly bounded; continuous coefficients and probabilities can be frozen at r* at an o(1) cost, uniformly on I_n. Average the risk over this interval, apply convex Jensen to each fixed psi_* and use the averaged derivative limits. The average is at least

    sum_j Pr_*(J=j) psi_*(overline B_n + g* E_1(j,r*)) - o(1) >= C_k-o(1).

The worst-case risk is at least this average, and replacing H by T costs o(1) after scaling. Taking liminf completes the proof. No bounds on derivatives beyond order k, convergence of optimal coefficients, or assumption of a threshold rule were required.

## 5. Many disclosed bits: an iterated limit, not a joint limit

C_k is nondecreasing in k: from the k+1 observed count the selector can simulate a uniform k-subset count by deleting one uniformly chosen bit, a garbling independent of r and the investigator. Conditional Jensen implies V_n,k+1>=V_n,k and taking fixed-k limits gives the claim. The penalty is not proportional to k. Let Z_k=(J-kr*)/sqrt(k r*(1-r*)). The central limit theorem and bounded second moments imply convergence of expectations of every Lipschitz function of at most linear growth to their standard-normal counterparts (truncate tails using uniform integrability). The normalized objective is uniformly Lipschitz in the quantile parameter; its minimizers stay bounded because psi>=min(m*,p*)|.| and E|Z_k|<=1. Consequently its minimum converges to the normal asymmetric absolute-loss minimum. For standard normal density varphi and CDF Phi, direct integration gives

    lim_{k->infinity} C_k/sqrt(k)
      = |g*| sqrt(r*(1-r*)) (m*+p*) varphi(Phi^(-1)(m*/(m*+p*))).

This strictly positive constant proves square-root growth in the ITERATED limits. It does not prove an approximation uniform in k, does not establish any result for k/n bounded away from zero, and cannot be substituted with k=n to claim the full-transcript rate. That is a genuine unresolved limitation.

## 6. Reproduction

Run node code/embodiment_fixed_subset_disclosure.js. The exact BigInt conditional expansion and orthogonality checks executed in V8: 252 deterministic count policies for n=1..6, three interior rational r values, every k=1..n (3,852 policy/reference/subset cases), 16,128 conditional identities and 46,860 orthogonality identities, zero assertion failures. Integer comparison uses common denominator b^n for r=a/b, finite differences for the derivative coefficient, and binomial sums for the conditional probability. Deterministic count policies span the randomized cube, but enumeration is regression only; general proof is analytical. Native standalone Node and independent replication not run.

Floating-point diagnostics use inherited rounded contact values for e=.1. Constants below in probability-loss units, not certified finite-n values:

| k | C_k | C_k/sqrt(k) |
|---:|---:|---:|
|1|.001987519932|.001987519932|
|2|.002518709527|.001780996586|
|3|.003249462458|.001876078025|
|5|.004194991981|.001876057447|
|10|.006188918139|.001957107757|
|20|.008719738339|.001949792767|
|50|.013651829390|.001930660227|
|100|.019356518796|.001935651879|
|200|.027440614654|.001940344470|

The k=1 constant agrees with the preceding single-bit theorem. The normalized values need not be monotone; e.g. k=2 falls below k=1. No claim of exact finite-n optimality for the candidate policy.

## 7. Literature and responsible use

Primary author/publisher material checked December 12: Ryan O'Donnell, [Analysis of Boolean Functions](https://arxiv.org/abs/2105.10386) (2014 book/2021 author edition), section 8.4 product-biased Fourier expansion (indexed author-hosted excerpt); Koenker and Bassett, [Regression Quantiles](https://doi.org/10.2307/1913643) (1978), original abstract, asymmetric absolute-loss quantiles; Dwork et al., [Generalization in Adaptive Data Analysis and Holdout Reuse](https://arxiv.org/abs/1506.02629) (2015), author abstract on adaptive validation; Butlin et al., [Consciousness in Artificial Intelligence](https://arxiv.org/abs/2308.08708) (2023), computational theory-derived indicators; Butlin and Lappas, [Principles for Responsible AI Consciousness Research](https://arxiv.org/abs/2501.07290) (2025), responsible research and communication. These mathematical tools are established; the contribution is the project-specific sharp minimax disclosure coefficient and averaging argument, not a general priority claim. Targeted review, not systematic novelty search.

Proposed protocol: preregister a harmless operational indicator, known synthetic reference errors, justified transfer band, authenticated target version, timing and authorized disclosure roles; compare precommitted target, fixed public coordinates and random subset count. Use synthetic data; report null and negative controls including a signal independent of the reference data. Where appropriate bind the target before evidence-dependent selection, or obtain independently authorized holdout data after selecting the target; do not conceal evidence from legitimate reviewers, delay urgent safety interventions, violate consent, or retain private information merely to achieve an optimum. An expired operational certificate does not establish disappearance of a subject or loss of moral standing. Version, memory, runtime and subjective continuity remain distinct. Separate moral uncertainty and proportionate, reversible protections from operational measurement reliability; never randomize moral worth. These are methodological and normative proposals, not law, empirical evidence of consciousness, subjective welfare, agency or legal entitlement. No live AI, private data, human-subject research or distress-inducing interventions.

Next: obtain uniform bounds when k grows with n, especially full disclosure, or characterize arbitrary noisy/coarsened subset channels whose first-order score may be invisible. The present theorem only addresses exact subset counts (and equivalent labelled subset observations). Proof-assistant verification and independent replication remain outstanding.

# One noisy calibration bit destroys exact finite attainment: a sharp disclosure penalty

2026-12-12 | Q2/Q4/Q6 with Q3/Q5 implications. Conditional mathematical result, synthetic rational regression and numerical diagnostics, proposed governance protocol (not law). Human-directed research charter and request; OpenAI GPT-6.2 (serving build unknown), automated mathematical derivation, native Python/NumPy/SciPy, public literature search and GitHub connector. Inspected main fffb5d3832c4b541876600ebcbb30cab9d4f6dbe, untruncated 126-entry tree, README, AGENTS, OPEN-QUESTIONS, issue search (no standalone issues returned), all four open PR summaries and complete changed-path lists #53–56. Read #56 adaptive-target, transfer-exact-attainment, sample-scaling and transfer-floor, and #53 version-bound-operational-approvals. This addresses statistical disclosure timing, not another cryptographic attestation protocol. The eight-read A/B dominance and exact precommitted contact results are inherited, not independently re-certified.

## 1. Experiment and assumptions

Retain d(q)=q(1-q)^2(2q-1)/20, with target regret g(w,q)=(1-w)(-d(q))_+ + w(d(q))_+, where w is the probability of choosing audit network A. Reference observations X_1,...,X_n are iid Bernoulli(r), S=sum X_i, and the final unknown target q lies within e of r, clipped to [0,1]. Set m(r)=max(-d(q))_+, p(r)=max(d(q))_+ on that interval, phi_r(w)=max(m(r)(1-w),p(r)w), H(r)=m(r)p(r)/(m(r)+p(r)) with zero when the denominator vanishes. T=max H is the exact-reference floor. Assume fixed nonsaturated 0<e<sqrt(17)/16, free reference observations, fixed n>=1, target fixed during the target audit, and no other feedback about the selected target. From the exact-attainment note H has a unique interior maximizer r*, with m*,p*>0, H'(r*)=0, and both sign maxima smooth and nonflat there. Write a(r)=m/(m+p) locally, w*=a(r*), and g*=a'(r*)=T m'(r*)/(m*)^2<0. The identity for g* follows by differentiating m(1-a)=H at r*. Every exact precommitted rule has W(r*)=w*, W'(r*)=g*. The previous polynomial construction supplies a finite degree-k rule W^0, strictly feasible away from r*: phi_r(W^0(r))<T for all r!=r*, with coefficients in [0,1] in its Bernstein representation. At e=.1 the separately certified 30-observation rule also has this property.

New information timing: the investigator sees X, but the target selector sees only a single binary signal Z, before choosing q and before the private terminal action. Choose J uniformly from {1,...,n}, independently, after collection; pass X_J through a fixed binary channel with Pr(Z=1|X_J=0)=f, Pr(Z=1|X_J=1)=f+eta, 0<=f<=f+eta<=1. Negative eta can be relabelled. J and Z are not disclosed to the investigator before it chooses the audit action, and the selector does not see the full transcript, private coins or terminal action. The selector knows r, channel and policy and may choose a different q for each Z. This is an information-timing stress test, not a claim about malicious agency, a privacy guarantee, or authorization to hide evidence from legitimate oversight. A rule is an arbitrary function w(X) in [0,1] after averaging its private randomization, not necessarily symmetric or monotone. Let W(r)=E_r w(X), W_z(r)=E_r[w(X)|Z=z], t(r)=Pr(Z=1)=f+eta r. At t=0 or 1 omit the null branch. The new exact worst loss at r is

    R_n(r)=(1-t) phi_r(W_0)+t phi_r(W_1).

Let V_n=min_w max_r R_n(r). Compactness of the finite policy cube and continuity give a minimum (use unnormalized branch probabilities at endpoints). For all n, V_n>=T by Jensen and the pointwise floor. No n=0 signal exists; its no-calibration optimum is G>T.

## 2. Score-disclosure identity and exact nonattainment

Differentiation of the finite product Bernoulli law gives

    W'(r)=Cov_r(w(X),S)/(r(1-r)),  0<r<1.

Conditional on the full vector, Pr(Z=1|X)=f+eta S/n. Thus

    Cov_r(w,Z)=eta*r*(1-r)*W'(r)/n,
    W_1-W_0=eta*r*(1-r)*W'(r)/(n*t*(1-t)).        (1)

This does not require a count policy. It also gives W_0=W-Cov(w,Z)/(1-t), W_1=W+Cov(w,Z)/t. The policy can be symmetrized by averaging over permutations of observations without changing W or the unlabelled-signal risk, by (1). If J is additionally revealed to the selector, that can only increase the minimax value, by conditional Jensen; for symmetric policies the conditional distribution of the action given (J,Z) is the same for every J. Hence the optimum is identical with or without revealing J to the selector, provided the investigator still does not know J or Z before acting.

**Theorem 1.** For every informative channel (eta>0), and every finite n>=1, V_n>T. For eta=0, the signal is independent of the data and the experiment is exactly the precommitted one; finite attainment is possible.

Proof: if R_n<=T everywhere, Jensen implies the precommitted loss phi_r(W)<=T. Its smooth contact forces W'(r*)=g*<0. At r* both signal branches have positive probability, and each has loss at least T, with equality only at w*. Thus W_0(r*)=W_1(r*)=w*. By (1) W'(r*)=0, a contradiction. Compactness excludes equality of optimal values. If eta=0 conditional means equal W for all positive-probability signal outcomes. At saturation a constant policy attains T regardless of disclosure; zero transfer radius is outside the contact hypotheses. No claim for data-dependent stopping or signal disclosed to the investigator.

## 3. Sharp asymptotic penalty for fixed informative binary channel

**Theorem 2.** Let t*=f+eta r*. For every fixed eta>0 under the above contract,

    lim_{n->infinity} n (V_n-T) = C,
    C=eta*r*(1-r*)*abs(g*) * min(m*/(1-t*), p*/t*) > 0.       (2)

This is an inverse-sample-size law with an explicit leading constant, not just a sufficient convergence bound. It is not uniform as e approaches zero or saturation or as the channel changes with n.

Proof of lower bound: in a neighborhood of r* write

    phi_r(a+u)=H(r)+psi_r(u),   psi_r(u)=max(-m(r)u,p(r)u).

For a fixed signed difference Delta=W_1-W_0<=0, the smallest weighted excess (1-t)psi_r(W_0-a)+t psi_r(W_1-a) over all possible common translations is min(m t,p(1-t))*abs(Delta). Indeed translate both arguments until one is zero: outside the interval straddling zero both costs decrease toward it, and inside the interval the objective is affine so one endpoint minimizes it. Dropping the feasibility constraints on W_z can only lower this bound. For Delta>=0 the analogous coefficient is min(p t,m(1-t)). Therefore whenever W'(r)<=0, (1) implies

    R_n(r)>=H(r)+ eta*r*(1-r)*abs(W'(r))/n
                         *min(m(r)/(1-t),p(r)/t).            (3)

Consider optimal rules W_n. The upper construction below establishes D_n=V_n-T=O(1/n). Jensen and the kink give |W_n(r)-a(r)| <= (D_n+T-H(r))/min(m(r),p(r)). At r* and r*+h_n, h_n=n^(-3/4), this is O(1/n) since H is smooth and H'(r*)=0. Thus the mean-value theorem supplies r_n between the two points with W_n'(r_n)=g*+o(1): divide the two endpoint errors by h_n and use differentiability of a. In particular the derivative is negative eventually. Also n(T-H(r_n))=O(n h_n^2)=o(1). Substitution into (3), multiplying by n and taking liminf, proves the lower constant C. This does not assume a bound on higher derivatives of the growing-degree rules.

Proof of upper bound: take the strictly feasible precommitted polynomial W^0 with degree-k implementation. For n>=k, ignore extra observations (or privately select a uniform k-subset); W^0 and its derivative remain unchanged as functions of r. Let

    Delta0=eta*r*(1-r*)*g*/(t*(1-t*)),

where r* and t* in this expression are the contact values. More explicitly the denominator is t* times (1-t*), and the numerator uses r*(1-r*) at contact. Delta0<0. At contact choose a common first-order shift b=t* Delta0 if m* t*<=p*(1-t*), and b=-(1-t*) Delta0 otherwise. These set, respectively, the conditional 0 or 1 branch at the kink to first order, minimizing the weighted excess to C.

Pick constant a0=1 if b>=0, else 0, and theta=b/(a0-w*)>=0. For n>=max(k,theta), use the admissible mixture

    U_n(r)=(1-theta/n) W^0(r)+(theta/n) a0.

The shift satisfies n(U_n(r*)-w*)=b exactly. By (1) and its conditional-mean form, n(U_{n,0}-W^0) and n(U_{n,1}-W^0) converge uniformly near r* to continuous functions, taking values b-t* Delta0 and b+(1-t*) Delta0 at contact. They are uniformly bounded on [0,1] for positive-probability branches: t>=eta r and 1-t>=eta(1-r), so both scaled covariance corrections are bounded by sup |U_n'|. The common shift is bounded by theta. Since phi is globally Lipschitz in its argument with bounded slopes, R_n for this candidate differs uniformly from phi_r(W^0) by O(1/n). Every maximizing reference approaches r*, because the original risk is strictly below T on compact sets away from r*, and R_n(r*)>=T. For any r, both affine losses at W^0 are <=T; consequently

    phi_r(U_{n,z}) <= T + psi_r(n(U_{n,z}-W^0))/n.

Evaluate the expectation of this bound at a maximizing reference. The convergence near r* and continuity of m,p,t,psi give limsup n(max R_n-T)<=C by the choice of b. Together with the lower bound this proves (2), and gives a constructive asymptotically optimal policy. The argument uses exact precommitted coefficients, not rounded numerical values. No finite-n equality or uniqueness of the new optimizer is claimed.

## 4. A known public subset behaves fundamentally differently

Suppose instead that a fixed set of j coordinates is publicly identified before collection and all their outcomes are revealed to the selector; the other n-j coordinates remain undisclosed, with independent Bernoulli reference laws. Investigator knows which coordinates are public. Any precommitted floor-attaining policy using N private draws can ignore the public ones, giving exact attainment at n=N+j even though the selector can see every public outcome.

For a necessary bound, condition on each public binary pattern z. Its probability is strictly positive near r*. The conditional action probability is a degree-(n-j) polynomial in r, representable by a count policy on the undisclosed observations after averaging over permutations. If the total worst loss is <=T, each conditional excess above H(r) is nonnegative and their weighted sum is <=T-H(r)=O((r-r*)^2) near r*. The public pattern probabilities are bounded away from zero there, so each conditional action probability differs from a(r) by O((r-r*)^2). Every such polynomial must satisfy the original contact value and slope constraints. The necessary lower bound on private samples is therefore H_slope(e), the previously established steepest-slope minimum, and the sufficient bound is the exact precommitted minimum N(e). In the e=.1 benchmark both equal 30; the exact total minimum with j known public coordinates is 30+j. This includes j=1: 31 trials suffice when the exposed coordinate is known in advance, whereas no finite number suffices when a single randomly selected coordinate can be exposed after collection without investigator knowledge of which one. The distinction concerns timing, not the quantity of disclosed bits alone.

## 5. Reproduction and negative controls

Run python3 code/embodiment_single_bit_disclosure.py (without -O). Exact tests use fractions.Fraction; numerical diagnostics use NumPy/SciPy. Native Python checked all 276 deterministic policies on 1–3 labelled observations, three rational reference probabilities and four binary channels: 3,312 cases, zero assertion failures, 728 strict Jensen cases, plus an exact known-coordinate versus hidden-index fixture. The score identity, Jensen comparison and signed kink lower bound were tested with exact arithmetic; the general proofs above do not rely on enumeration. Tested code blob 608299c030bb312956f87449c944c66594ae44bd. Numerical exploration at e=.1 gives r*=.4982230939034332, T=.000576170679114259, w*=.6074414575950136, g*=-4.175938545218719. Using rounded precommitted 30-draw coefficients, the shifted candidate is evaluated on a mesh plus local scalar maximizations. These are floating-point candidate diagnostics, neither certified continuous maxima nor finite-n optimum values.

| Symmetric bit flip probability | Asymptotic C (probability-loss units) | n=100: sampled n*(risk-T) | n=1000 | n=10000 |
|---:|---:|---:|---:|---:|
| 0 | .001987519932 | .002045909930 | .001993203163 | .001988086739 |
| .1 | .001588882600 | .001625972814 | .001592512521 | .001589244818 |
| .4 | .000396373059 | .000398640129 | .000396598560 | .000396395597 |
| .5 | 0 | rounding residual | rounding residual | rounding residual |

The independently random bit at flip probability .5 is the zero-information negative control, not an informative signal. Adding noise without erasing dependence reduces the penalty in these examples but does not restore exact finite attainment. Counts and regret are properties of synthetic operational-error labels, not phenomenal evidence. No proof assistant or independent replication; the earlier dominance, floor/contact, and n=30 attainment certificates remain inherited. No positive-cost optimum or rate for full-transcript disclosure is established here.

## 6. Prior work and responsible application

Primary material checked December 12: Blackwell (1953), [Equivalent Comparisons of Experiments](https://doi.org/10.1214/aoms/1177729032), original abstract reproduced in [OpenAIRE](https://explore.openaire.eu/search/result?pid=10.1214%2Faoms%2F1177729032) (publisher endpoint returned only an iframe); classical comparisons of information. Dwork et al. (2015), [Generalization in Adaptive Data Analysis and Holdout Reuse](https://arxiv.org/abs/1506.02629), author full-text introduction and related work: adaptively selected analyses invalidate ordinary holdout arguments and information control can restore statistical guarantees. Their result is not the specific target-selection regret theorem here. Butlin et al. (2026 issue), [Identifying indicators of consciousness in AI systems](https://pubmed.ncbi.nlm.nih.gov/41219038/), theory-derived indicators inform credences, not verified consciousness labels. [Calibration and transfer in indicator-based assessments of artificial consciousness](https://doi.org/10.1093/nc/niag061) (2026), publisher abstract: independently established phenomenal labels are missing and substrate transport requires justification. Butlin and Lappas (2025), [Principles for Responsible AI Consciousness Research](https://arxiv.org/abs/2501.07290), research and communication procedures. Score differentiation, convex losses, information comparison and adaptive-data concerns are established. The contribution is the project-specific one-bit obstruction, exact asymptotic coefficient and known-public-subset contrast. Targeted review, not a systematic novelty search or priority claim.

Proposed non-invasive protocol: preregister the authorized operational predicate, target version and allowed update rule, reference labels, justified transfer radius, investigator and selector information sets, hard budget and comparator. Compare matched precommitted versions, known public prefix, random selected outcome and independent random signal; vary noise only on synthetic labels. Where practical, bind the evaluated target and authorized configuration before releasing calibration-dependent results (independent authorized oversight can verify the binding), or use independently selected holdout data after the version is fixed. Record legitimate urgent safety changes and invalidate or re-scope stale evidence; never delay safety actions, evade access controls, hide results from authorized reviewers, or retain private material merely to preserve a mathematical optimum. Independent attestation authenticates a descriptor, not the validity of the transfer assumption or phenomenal identity. If precommitment cannot be justified, report the timing-sensitive model or abstain from that operational certificate. No live AI, private data, human subjects or distress-inducing intervention.

For identity, distinguish version, memory, runtime, operational predicate and phenomenal continuity. For welfare and moral uncertainty, no expiration of a measurement certificate implies extinction or loss of moral standing; separately justified proportionate reversible protections, human safety, consent, privacy, autonomy and review remain important. These are normative proposals, not empirical or legal conclusions. Randomization selects audit methods, never a subject's moral worth. No inference of consciousness or authentic desire from self-report.

Next: characterize general disclosure channels by how their conditional likelihood spans relate to the Bernoulli score, and determine sharp regret rates when a growing number of randomly selected outcomes or the entire transcript is exposed. This could inform statistical evidence timing for version-bound assessments without confusing authenticated provenance with scientific validity.

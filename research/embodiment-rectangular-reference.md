# Exact sequential saddle under history-dependent reference reliability

2026-12-12 | Q4/Q6, methodological implications for Q2/Q3/Q5. Human-directed OpenAI GPT-6.2 (serving build unknown); automated mathematical derivation, native Python/SciPy exploration, native exact rational certificate, targeted literature search and GitHub connector. Inspected main fffb5d3832c4b541876600ebcbb30cab9d4f6dbe (126 recursive entries, untruncated), AGENTS, README, OPEN-QUESTIONS, open issues (only PRs), all four open PR summaries and changed-path inventories #53–56. Read #56 exact-sequential-saddle, cost-transition, optional-calibration-cost and residual-transfer-floor, and #55 sequential-drift-certificate. The latter treats confidence intervals under cumulative conditional drift; this note treats decision-theoretic regret under pointwise history-conditional reference uncertainty, with a costly stopping rule. We prioritize this assumption check rather than the full cost transition diagram.

## 1. Contract and result

Retain the eight-target-read A/B dominance result and the q-informed operational comparator (inherited, not independently rerun). The terminal regrets of choosing A and B are respectively (d(q))_+ and (-d(q))_+, with d(q)=q(1-q)^2(2q-1)/20. Target q remains fixed. Replace the fixed iid reference Bernoulli(r) assumption by the following rectangular conditional uncertainty set. At every authorized reference draw, given the entire observed history and the decision to take the draw, the conditional miss probability may be any value in

    I(q) = [max(0,q-e), min(1,q+e)].

The environment may know q and the public policy, adapt to all past outcomes and observed actions, and change the probability at every history. No access to future independent private coins. Conditional probabilities, not marginal error rates, must satisfy the bound; no stationarity or independence is required. This set contains every original iid world. Costs c per draw are added to terminal operational regret before expectation. Arbitrary causal almost surely terminating competitors are allowed; at positive cost, infinite expected count in any world cannot improve the optimum. Fix e=.1, c=.00005 as in embodiment-exact-sequential-saddle.md.

**Theorem.** The exact unrestricted minimax value, the unique optimal policy on its reachable histories (up to equivalent randomization under the stated conditional law), and its minimum hard horizon of five are unchanged by this enlargement of the uncertainty set. In particular the value is approximately .00078399202746 in probability-loss units. The theorem is conditional on the previously certified iid saddle and inherited A/B reduction. It does not assume iid reference data in the enlarged experiment.

The policy uses the same two trees with detection/miss children ordered as follows:

    T3 = ('A', (('A','B'),'B'))
    T5 = ('A', (('A', (('A','B'),'B')), 'B'))

The trees coincide until ordered history 101 (1=miss). At that history flip an independent private coin: stop with B with probability w, otherwise follow the two-draw continuation in T5. The exact w is the algebraic root specified in the earlier saddle note, within 1e-10 of .454592213728147. Delaying the coin until this history preserves the original policy in iid worlds and makes the conditional-law assumption explicit.

## 2. Robust Bellman verification

For a fixed q, write A=(d(q))_+ and B=(-d(q))_+. Let l,h be the endpoints of I(q), and define the robust observation operator

    S(x,y) = c + max((1-l)x+l*y, (1-h)x+h*y).

Here x,y are worst remaining expected losses of the detection and miss descendants. For fixed policy and q this recursion gives the exact worst expected loss: affine dependence on a conditional Bernoulli probability gives an endpoint maximizer, and rectangularity allows the optimal descendant laws to be chosen separately. Independent randomization at 101 takes an ordinary weighted average of the stop and continue values, since the subsequent action is public. In particular

    M = w*B+(1-w)*S(S(A,B),B)
    R(q) = S(A,S(S(A,M),B)).

This also applies as an upper bound for any history-dependent process respecting the conditional intervals even if additional latent variables correlate the draws. It does not require that the two endpoint choices are globally consistent with a single Bernoulli rate.

The stationary endpoint operator S_r(x,y)=c+(1-r)x+r*y is useful for certifying equality. If at every observation node evaluated with S_r the difference y-x is nonnegative and r=h, or nonpositive and r=l, then backward induction gives R(q) equal to that stationary policy loss.

The exact rational verifier certifies all five comparisons on the entire low contact neighborhood [.29,.32] with r=q+.1, and the entire high contact neighborhood [.64,.67] with r=q-.1. Thus on these neighborhoods the worst nonstationary environment can be realized by the same iid endpoint laws as the previous proof. Their losses are at most the earlier exact value U, with equality at its two interior contacts.

On the complement, use interval arithmetic through the full max recursion, including clipping, and bisect each of [0,.29], [.32,.5], [.5,.64], [.67,1] until every upper bound is strictly below .000783991, a previously certified strict lower bound on U. The code checks the entire continuum, not just sampled grid points. The arithmetic is exact rational interval arithmetic, using a closed w enclosure containing the exact algebraic weight. Backward induction and the union of the certified intervals yield R(q)<=U for every q. The iid submodel gives a lower bound U against *all* unrestricted causal policies. Hence equality. Any minimax policy of the enlarged model must also attain the old iid optimum, so the earlier forced decisions and minimum-horizon proof apply. The original two least-favorable interior worlds have positive probability on all reached histories; no new optimal behavior on them can emerge from the enlargement.

## 3. Negative result: pointwise iid equivalence is false

This robustness is specific to the global saddle and not a general invariance theorem. At q=.5 both terminal regrets vanish; only observation cost remains. Under iid rates r in [.4,.6], the expected count of the policy is

    K(r)=1+2r+(1-2w)r^2-3(1-w)r^3+(1-w)r^4.

Its derivative is positive on [.4,.6]: w<.5 and K' >= 2-9(1-w)*.6^2>0 throughout the certified w interval. Hence the maximum iid cost is attained at r=.6. Exact interval arithmetic establishes

    max iid loss < .0000975
    max history-dependent loss > .0001074.

Rounded displays are .00009749771049 and .00010742464655, respectively. The latter is about 10.18% larger locally, even with the same permitted conditional probability band. The global worst loss does not increase because these points have ample slack below U. This is a counterexample to replacing all conditional uncertainty with a single worst iid rate, not an observed failure of any AI system.

## 4. General sharp no-acquisition threshold survives

As a short analytical corollary, the previous threshold c_star(e)=max(0,1/2040-2e*sqrt(17)/4335) for no acquisition remains exact for this rectangular model, for every e in [0,1]. For c>=c_star the original iid submodel supplies the lower bound equal to the no-data policy's loss, and that policy is unchanged. Below threshold the earlier strict-improvement policy makes at most one observation with a world-independent probability; all possible conditional miss probabilities for that one draw lie in exactly the same interval as in the iid model. Its worst loss is therefore unchanged. This establishes the threshold, not the optimal policy for all positive costs below it. No extra argument is needed at e=0 or at the saturation radius.

## 5. Reproduction and literature

Run python3 code/embodiment_rectangular_reference.py without -O (Python standard library). Native execution: two contact cells, 104 complement cells, maximum bisection depth nine, strict negative-control checks passed. Tested code Git blob 6e9723bcb84a994c7db92059d78697b8fb394e9e matches the retrieved code at commit 49a416fc73b16d137a4bce53f4966213f353d371. Exploratory floating-point maximization motivated the proof; it is not the certificate. This supplement relies on the prior exact algebraic root enclosure, prior iid optimality proof and A/B dominance; these were read but their verifiers were not independently rerun. No formal proof-assistant verification or external replication.

Primary author/publisher abstracts consulted December 12:
- Iyengar (2005), [Robust Dynamic Programming](https://doi.org/10.1287/moor.1040.0129): rectangular sets of conditional laws and robust Bellman recursion.
- Butlin et al. (2026), [Identifying indicators of consciousness in AI systems](https://pubmed.ncbi.nlm.nih.gov/41219038/): theory-derived computational indicators and scientific uncertainty.
- Butlin and Lappas (2025), [Principles for Responsible AI Consciousness Research](https://arxiv.org/abs/2501.07290): responsible research, deployment and communication.
- Butlin et al. (2023), [Consciousness in Artificial Intelligence](https://arxiv.org/abs/2308.08708): indicator properties, not independent phenomenal ground truth.

Robust DP and sequential decision theory are established; the contribution is a model-specific exact invariance certificate, a counterexample to pointwise equivalence and preservation of the threshold under conditional drift. Targeted abstract-level check, not a systematic novelty or priority claim.

## 6. Operational protocol and normative limits

For a versioned, non-invasive assessment of a known operational mechanism, freeze the target predicate and authorized data scope. Preregister the conditional transfer band, not merely a marginal error bound; identify version, memory or infrastructure changes that invalidate it. Use synthetic known-error reference registers; stress-test alternating and outcome-dependent endpoint laws and record both worst-world loss and count distribution, including the pointwise discrepancy above. If the band cannot be defended or q itself changes, report sensitivity or abstain; do not silently widen access to private data. A zero observed discrepancy does not establish a history-conditional bound. The result says nothing about actual AI consciousness, subjective welfare, authentic preference, or phenomenal identity continuity. It is not a legal claim. Independently justified proportionate reversible protections and review under moral uncertainty remain normative proposals, and human safety, consent, privacy and autonomy are hard constraints rather than numerical cost terms. No live AI, human subjects, private data or distress induction.

Next: characterize the largest additional conditional-error allowance under which the original policy retains a specified near-optimality guarantee, or derive a new saddle when the fixed q itself changes during a versioned investigation. The exact cost transition diagram remains open. Conditional transfer bounds and cost units require independent empirical and ethical justification.

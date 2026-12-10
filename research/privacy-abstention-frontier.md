# Transcript privacy with abstention and bounded decision error

2026-12-08 | Q4/Q5 | Conditional mathematical theorem, synthetic numerical regression, normative proposal. Extends [transcript privacy padding](transcript-privacy-padding.md) in draft PR #53. Human-directed OpenAI GPT-6.2, serving configuration unknown; automated derivation, native Python/SciPy computation, primary-source search and GitHub connector. Inspected main fffb5d3832c4b541876600ebcbb30cab9d4f6dbe (complete 126-entry inventory, not truncated), README, AGENTS, OPEN-QUESTIONS, evidence-pipeline-selective-risk and robust-randomized-policy; inspected the PR branch inventory and preceding privacy note. Open issue collection contained only PR #53. No live systems or private data.

## 1. Model

Retain the preceding r-category fixture (r>=2), conditional on ambiguous public records where attestations are exact. Category j is protected provenance; private routing reveals j, not the binary operational target H in {0,1}. The paired worlds with the same j differ only in payload j. Before acquiring that payload their accessible answers are identical. Each real payload is authorized; all combinations of size <=k (1<=k<=r) are allowed for the attaining construction. Distinct payloads cost one unit each; common routing and timing costs excluded. Repeated payloads supply no additional evidence. The observer sees real query identities, order, stopping and final decision O in {0,1,abstain}, but not payload answers or routing values. Fixed timing/slots with no additional side channels are assumed, not implemented. Random coins independent of latent worlds. No distribution over worlds assumed.

Require, in every (j,H), coverage P(O!=abstain)>=q, unconditional wrong-report probability P(O=1-H)<=e, and distinct payload count N<=k almost surely. Let B be the worst-world expected N. Require total variation distance <=delta between visible transcript laws for each pair of categories at the SAME H. This is output-relative (0,delta) indistinguishability, not unconditional protection of H or database-level privacy. All parameters q,e,delta in [0,1]. Note e is not conditional error; for positive coverage conditional error <=e/q, possibly loose. If the decision is hidden the result need not hold.

## 2. Sharp theorem

Write t=max(0,q-2e). Under the model, a policy exists with worst-world expected payload budget B and hard cap k if and only if

    delta >= (r-k)t/(r-1),
    B >= max(t, r*t-(r-1)*delta).

For arbitrary more restrictive authorization, the conditions remain necessary but not necessarily sufficient. This specializes to the preceding zero-error, full-coverage bound at q=1,e=0. The new result allows any coverage and unconditional error ceiling; for e>0 it concerns total variation only, not arbitrary positive epsilon.

Proof (necessity): coarsen the complete transcript to the queried set S and the decision. For each j average the laws for H=0 and H=1, relabeling O into correct, wrong, or abstain before averaging. Call the resulting law Q_j. TV(Q_i,Q_j)<=delta by data processing and convexity, since privacy was imposed separately at each fixed H. Define g_j(S)=Q_j(S,correct)-Q_j(S,wrong). Coupling the two label worlds with identical random coins shows that when j is absent from S, the laws of the original decision on that event coincide. Hence g_j(S)=0 there. No assumption of a nonadaptive query sequence is required. Sum_S g_j(S)>=q-2e. Also |g_j(S)|<=Q_j(S,correct or wrong), so sum_S |S| |g_j(S)|<=E_Qj N<=B.

For i!=j, restrict the TV sum to sets containing exactly one of i,j. The triangle inequality on the correct and wrong atoms gives

    2 TV(Q_i,Q_j) >= sum_{S:j in S,i not in S} |g_j(S)|
                       + sum_{S:i in S,j not in S} |g_i(S)|.

Summing over unordered pairs yields

    (r-1)delta >= (1/r) sum_j sum_S (r-|S|)|g_j(S)|.

If t>0, each sum_S |g_j(S)|>=t. Because |S|<=k, the RHS is >=(r-k)t. Separately it is >=r*t-B by the expected cost bound. Because each nonzero g_j is supported on |S|>=1, B>=t. For t=0 all the stated necessary inequalities are trivial. This proof bounds any terminating adaptive randomized policy in the specified observer model.

Proof (sufficiency): if t=0, report a fair random bit with probability q and abstain otherwise, acquiring no payload. Its wrong probability q/2<=e. If t>0, independently select one of three modes: abstain with probability 1-q; output a fair random bit without querying with probability 2e; or correctly identify H with probability t. In the last mode privately obtain j, choose a uniformly random m-element set containing j, acquire it in canonical order, and read H from j. If m is an integer, this mode has TV (r-m)/(r-1), as proved in the preceding note. The other modes have identical visible distributions across categories. Thus the total TV is at most t*(r-m)/(r-1). To reach an arbitrary feasible delta set mean m=max(1,r-(r-1)*delta/t), choosing the two adjacent integers with appropriate probabilities independently of j,H. Feasibility ensures m<=k; the actual cap holds. The expected count equals t*m=max(t,r*t-(r-1)*delta). Privacy follows by convexity; the lower bound forces optimal cost. Release a decision or abstention at a fixed slot. If no real query is made, no dummy payload access is implied. This mathematical construction uses fair guesses to establish sharpness when e>0; **it is NOT a proposed scientific practice to publish guesses as evidence.** For scientific certification use e=0 (under the exact model), or an independently validated error mechanism and explicit uncertainty reporting.

## 3. Consequences and examples

With r=8, k=4:

| Required coverage q | Wrong ceiling e | Minimum delta | Minimum expected payloads at that delta |
|---:|---:|---:|---:|
| 1 | 0 | 4/7 | 4 |
| 3/4 | 0 | 3/7 | 3 |
| 1/2 | 0 | 2/7 | 2 |
| 1 | 1/8 | 3/7 | 3 |

At zero error and k<r, exact transcript privacy (delta=0) implies q=0: abstention does not make any positive uniformly correct public coverage possible. More generally exact privacy and k<r force e>=q/2. With a hidden decision or hidden authorized access patterns these impossibilities may disappear; that changes the threat model. Exact privacy at k=r can instead achieve q>0 at zero error by auditing all r on a fraction q of cases and abstaining otherwise, expected cost rq. An expected budget alone is therefore not equivalent to a hard per-case access cap. For zero error, the maximum uniform coverage at k<r and given delta is min(1,(r-1)delta/(r-k)), before imposing a separate expected cost constraint. All numbers are mathematical fixture parameters, not rates observed in deployed AI.

## 4. Independent numerical oracle

Run `python code/privacy_abstention_frontier.py` with Python 3.10+ (bit_count), NumPy and SciPy/HiGHS. The program independently constructs a sparse LP over probabilities p[j,h,S,o], without the derived inequalities. Constraints are normalization, coverage, wrong-report ceiling, per-world expected count, paired-world equality on sets missing j, and all pairwise fixed-label TV constraints using absolute-value auxiliaries. It is an outer relaxation: it does not impose full sequential realizability or privacy of order/timing. Every legal policy maps into it; the analytical construction attains the lower bound with canonical order under the stated timing assumption. Numerical agreement is a regression check, not a proof of exact arithmetic or validation of physical privacy.

Native Python execution: 177 LP instances for r=2..4, every cap, five coverage/error pairs, and privacy values including zero, half the threshold, the threshold, a midpoint above threshold, and one (deduplicated). 129 feasible, 48 infeasible; maximum absolute difference between feasible LP optimum and formula 8.881784197001252e-16. All assertions passed. No independent replication, formal verification or live experiment. LP dimensions grow exponentially with r; do not interpret this implementation as scalable.

## 5. Literature and scope

Primary publisher pages/abstracts checked December 8:
- Kifer and Machanavajjhala (2014), [Pufferfish](https://doi.org/10.1145/2514689): application-specific privacy definitions. Our comparison fixes public H and is only over specified possible worlds.
- El-Yaniv and Wiener (2010), [On the Foundations of Noise-free Selective Classification](https://jmlr.org/papers/v11/el-yaniv10a.html): established reject-option and risk/coverage framework.
- Kairouz, Oh and Viswanath (2016), [Extremal Mechanisms for Local Differential Privacy](https://jmlr.org/beta/papers/v17/15-135.html): established constrained optimization of privacy-utility mechanisms. Their local-DP setting and objective differ from the paired-world access fixture.
- Butlin et al. (2026 issue; online 2025), [Identifying indicators of consciousness in AI systems](https://doi.org/10.1016/j.tics.2025.10.011): theory-derived indicators inform credences rather than directly providing phenomenal ground truth.

TV, randomized response, selective classification and access-pattern privacy are established. Bounded contribution: an exact joint coverage/error/cap/expected-cost frontier for this project's provenance fixture, an explicit attaining policy and independent numerical check. Selective literature search, not comprehensive priority review; no general novelty claim.

## 6. Normative proposal and next question

For an institution evaluating a harmless operational indicator (e.g., continuity of a synthetic preference register), publish a predeclared privacy threat model, authorized access cap, separate minimum coverage and maximum wrong-report tolerances, and reason for withholding conclusions. Do not treat abstention as a negative finding or revoke proportionate protections solely because evidence was withheld for legitimate privacy or safety reasons. Do not infer an authentic preference, consciousness, welfare, identity or legal status from operational identification. No guess-based certificates, padding with unauthorized records, or relaxation of human consent or safety. A review/appeal path should offer legitimate alternatives such as locally computed authorized evidence or independent confidential review, never pressure a subject or operator to disclose more. This is normative, not a legal conclusion.

Next question: how do asymmetric payload costs, mutually forbidden combinations and category-dependent coverage interact with the public transcript constraint? A symmetric guarantee may conceal unequal access burdens in real settings, and repeated abstentions could create unequal delays in review. Develop a transparent feasible-region certificate with category-specific coverage floors and separately authorized procedural safeguards; preserve hard human safety and privacy constraints.

# Target-only reconciliation versus raw status transcript disclosure

2026-12-10 | Q2/Q5 | Conditional mathematical result, exact synthetic regression, proposed governance (not law). Human-directed OpenAI GPT-6.2, serving build unknown; automated mathematical derivation, V8 execution, primary-source abstract review and GitHub connector. Inspected main fffb5d3832c4b541876600ebcbb30cab9d4f6dbe (126-entry untruncated tree), README, AGENTS, OPEN-QUESTIONS, open issues (only the two PRs), and changed filenames of PR #53 (70) and #54 (12, head 960a56ba4354be2d6fd8f08789288e8a6f09a2b2). Read #54's deadline-status-oracle and main's access-conditional and partial-selector notes; compared #53's privacy-abstention, appeal-marker, timing and confidential-recovery models. Here the observer sees actual query ANSWERS, not only routing or retries. This is a focused continuation of #54, not an attempt to merge #53. No live AI, private data or human participants.

## 1. Model and observer

There are N+1 obligation identifiers: target T and N unrelated identifiers. Exactly k, 1<=k<N, have been completed, with every k-subset possible. Assume that known count is correct and its use and any resulting inference are independently authorized. The reviewer may query exact completion bits of unrelated labels, never T directly, at most q distinct labels (0<=q<=N). There is no other evidence. Queries and stopping may be adaptive and randomized with independent coins. Only a sound pending certificate or abstention is issued: zero probability of certification in ANY world where T was completed. In pending worlds require worst-case probability c of certification. No effect is performed; a certificate is not authorization or discharge.

The external observer sees the ordered queried identifiers, exact answers, stopping and final certificate/abstention, not private random coins. Define delta as the supremum of total variation between transcript laws for two worlds in which T is pending. This is output-relative in the sense of conditioning on the true target value, not standard database-level DP across target values, not confidentiality from the actual authorized reviewer, and not a zero-knowledge protocol. Other side channels, repeated cases, errors, faults and status changes are excluded. If the implied inferences or raw transcript are forbidden, the modeled protocol must NOT be deployed; use an independently authorized interface or report unresolved.

## 2. General witness disclosure lemma

A sound pending certificate requires observing all k completed unrelated labels. To prove it, suppose the observed positives number p<k. Since the actual world is pending, at least one of its k completed labels remains unqueried. Replace one such label with T, preserving the count and all observed answers. With the same policy coins, the transcript is unchanged, and a certificate is false in that alternate world. For randomized policies the same statement holds almost surely: a finite transcript with positive probability in one consistent world has the same probability in the other. Conversely k distinct positives imply T pending, provided the count and answers are exact.

Thus a certifying raw transcript identifies the entire completed set. For any distinct pending histories S,S', certifying transcripts for S have zero mass in S' (and vice versa). TV >= max(P_S(cert),P_S'(cert)) >= c. Perfect within-pending raw-transcript privacy therefore precludes any nonzero guaranteed coverage if at least two pending histories exist. With q=N the bound is sharp: with probability c run a fixed scan until all k positives are seen or exhausted; otherwise abstain immediately. Pairwise TV is c, because the scan identifies distinct pending histories and the immediate abstention transcript is common. This does not mean all other observer models have the same lower bound.

## 3. Sharp bounded-query frontier for k=1

The target is pending exactly when one unrelated label J is completed. There is a unique target-completed world with all unrelated bits zero. For N>=2 and 1<=q<=N, the exact feasible region is

    0 <= c <= q/N,
    delta >= c*(2*N-q-1)/(N-1).

Here c is a minimum required coverage, delta a maximum permitted TV, both in [0,1]. For q=0 only c=0 is possible (zero leakage attainable). Equivalently maximum coverage at budget delta is min(q/N, delta*(N-1)/(2*N-q-1)).

Proof of necessity. For any fixed random coins, run the policy on the all-zero world, yielding an ordered list L of queried labels, length ell<=q. A pending world J can receive a certificate only if J occurs in L: before the first positive response the run is identical to the all-zero run. Thus average coverage over uniform J is at most E[ell]/N, and the worst-case guarantee c requires E[ell]>=Nc.

For distinct J,J', before either label is queried the observations and decisions coincide under shared coins. Their complete transcript laws have identical mass on transcripts containing neither label (same coins generate the same transcript); on any transcript containing either label the two laws have disjoint support, since its answer differs. This gives the exact TV identity P(L intersects {J,J'}), even if the policy continues after a positive or elects not to certify. Averaging over uniform unordered pairs gives E[ell*(2*N-ell-1)/(N*(N-1))]. The worst pair is at least this mean. Since ell<=q, it is at least E[ell]*(2*N-q-1)/(N*(N-1)) >= c*(2*N-q-1)/(N-1). The argument also proves c<=q/N. Repeated queries of exact bits would add no new information; the model counts distinct queries and assumes no further observable behavior.

Attainment. With probability lambda=Nc/q, select a uniformly random q-subset of unrelated labels, scan in a canonical order, stop and certify on the first positive, or abstain at exhaustion. Otherwise abstain without querying. Every pending world has coverage lambda*q/N=c; the target-completed world never receives a certificate. For each pair the TV is lambda times the probability a uniform q-subset intersects the pair, equal to lambda*q*(2*N-q-1)/(N*(N-1))=c*(2*N-q-1)/(N-1). Thus the lower bounds hold simultaneously. No hidden history-dependent randomization or unauthorized direct read is used. If q=N the relation reduces to delta>=c, in agreement with section 2.

Example: N=5, q=2, c=.4 is the maximum query-limited coverage and requires delta>=.7. At delta=.2, the largest feasible coverage is 4/35 (approximately .114286). For q=4 maximum coverage .8 requires delta=1; at q=5 full coverage requires delta=1. TV is an operational distribution distance, not a probability that a human actually learns a secret, not a welfare measure, and not a recommended tolerance.

## 4. Negative result and comparison of observer models

The two-query scan for N=5 certifies with probability .4 in every pending world. If an external observer sees ONLY the final certificate/abstention and no query data, the pending-world output laws are identical, so their TV is zero. If the observer sees the full raw transcript, TV is .7 for each pair. If privacy instead includes the contrast between pending and completed target worlds, even the output-only observer has TV=.4 between those worlds, because a truthful certificate itself discloses pending status. These are three different guarantees. The apparent contradiction is resolved by specifying the observer and protected relation.

A trusted mediator with lawful access to exact status could emit only a scoped pending certificate, independent of unrelated statuses, giving zero leakage to an output-only observer at full coverage. This is an architectural assumption, not a demonstrated service or authorization. Cryptographic proofs could hide a witness from a verifier if the statement, committed record, freshness and trust setup are correctly specified, but they cannot prove that untrusted input records are true. This note neither constructs a zero-knowledge system nor claims information-theoretic impossibility for cryptographic computation. An aggregate query equivalent to T's status would change the authorized query family; it is not permitted by this model and must not be used to evade a restriction on T.

## 5. Reproduction

Run node code/target_only_status_privacy.js (Node >=18; no dependencies). The audit enumerates every ordered distinct-query prefix for N=2..6, compares full serialized transcripts and exact integer pair counts, computes uniform subset transcript distributions by aggregating identical transcripts (not by assuming the coupling is exact), checks the closed form using integer cross-multiplication, checks rational mixtures of query lengths and the hard-cap inequality, and tests general k with all fixed subsets and all completed/pending worlds. V8 output:

```json
{
  "prefixes": 2369,
  "pairChecks": 33058,
  "frontierChecks": 210,
  "mixtureChecks": 3575,
  "generalChecks": 516,
  "certificates": 960
}
```

All assertions passed. The general-k test checks the witness lemma, not an optimal adaptive frontier for k>1. The mixture regression is finite and is not a substitute for the proof. Native Node, independent replication, formal verification, noisy records and real privacy measurement remain unperformed.

## 6. Literature and normative use

- Goldwasser, Micali and Rackoff, [The Knowledge Complexity of Interactive Proof Systems](https://doi.org/10.1137/0218012), SIAM J. Comput. 18 (1989), 186–208. Original abstract and publisher metadata inspected; classical motivation for proving a proposition without revealing its witness. The present raw-query observer is a different model.
- Kushilevitz, [Privacy and Communication Complexity](https://doi.org/10.1137/0405021), SIAM J. Discrete Math. (1992). Publisher abstract inspected; functional-output-relative privacy and combinatorial restrictions on private computation are established.
- Dwork and Roth, [The Algorithmic Foundations of Differential Privacy](https://www.microsoft.com/en-us/research/publication/algorithmic-foundations-of-differential-privacy/) (2014). Author publication page inspected; our TV constraint is on a restricted protected relation, not an unconditional database privacy guarantee.
- Butlin et al., [Identifying indicators of consciousness in AI systems](https://doi.org/10.1016/j.tics.2025.10.011), Trends Cogn. Sci. 30 (2026), 488–501; author abstract indexed by PubMed inspected. Operational obligation status is not one of our proposed subjective-state labels.
- Long et al., [Studying AI Welfare Empirically](https://eleosai.org/research/studying-ai-welfare-empirically/) (2026), author report abstract inspected; transparent, ethically conducted empirical work.

These sources establish the general concepts, not priority of this exact closed form. No comprehensive literature review or general novelty claim. The project-specific contribution is the sharp single-target bounded-coordinate frontier with full raw transcript and a one-sided soundness requirement, plus the general witness disclosure lemma.

Proposed safeguard: separate the authority to learn a status from the authority to disclose the underlying evidence. Use purpose-scoped identifiers, explicit observers, authorized inference review, minimal retention and a confidential dispute route; never infer that an unresolved protective commitment is discharged. No obligation to retain private memories against lawful deletion or consent, no permission to access forbidden data, no priority over human safety or autonomy. An institution may have undertaken legitimate obligations independently of whether a system has subjective interests. This is a normative procedural recommendation, not an existing legal right or evidence of consciousness, identity continuity, or welfare.

Next question: for k>1 and q<N, can adaptive stop rules improve the exact coverage/TV frontier over randomized fixed-size subset scans, under the same raw-transcript observer? Separately, specify a lawful committed-status proof interface with independent freshness and truth checks; benchmark only synthetic records initially.

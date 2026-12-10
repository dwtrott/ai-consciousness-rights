# Transcript privacy for adaptive provenance assessment

2026-12-08 | Q4/Q5 | Conditional theorem, finite synthetic regression, normative governance proposal. Follow-up to [adaptive provenance attestations](adaptive-provenance-attestors.md) in draft PR #53. Human-directed OpenAI GPT-6.2, serving configuration unknown; automated derivation, exact integer V8 checks, primary-literature search, GitHub connector. Main fffb5d3832c4b541876600ebcbb30cab9d4f6dbe; inspected complete recursive inventory (126 entries, not truncated), README, AGENTS, OPEN-QUESTIONS, adaptive-audit-misspecification and the two preceding design notes. Sole open PR #53 had ten files; standalone issue search returned none. No live systems, private data or extra access.

## 1. Model and threat boundary

Use the preceding r-category routing fixture conditioned on ambiguous public record transcript y=1100. In category j in {1,...,r}, worlds A_j and B_j have the same routing bits and opposite operational label H=0 or 1. Their payload words are all zero and one-hot j respectively. The previous shared-one-fault construction guarantees that, conditional on this y, attestations are exact. The truthful-attestation model also works. The category is protected provenance, not an inferred consciousness state. An auditor can privately read authorized routing bits and payload answers; the external observer sees the public initial y, identities and order of payload queries, stopping, and the final H. Assume fixed-length, fixed-time routing and response slots, with no other side channel; timing must actually be controlled for the result to apply. No fictitious or unauthorized payload calls. In the model every real call is visible to the observer. Cost is c>0 per distinct payload, with optional common routing cost. Hard cap k on the number of distinct payloads, 1<=k<=r; all sets of at most k are assumed authorized. More restrictive authorization cannot improve the lower bound.

A randomized audit is zero error in every latent world (probability one), terminates, and uses coins independent of the latent world. For a fixed y and H, write P_j for the distribution of the full visible transcript under category j. Require for all ordered pairs i,j and events E:

    P_j(E) <= exp(epsilon) P_i(E) + delta.

This is a pointwise, output-relative indistinguishability condition with declared public information, not a claim of database-level differential privacy, unconditional secrecy, or protection against the auditor. The comparison is between worlds with the same H, not conditioning on a random success event. If y or H itself reveals provenance this definition does not protect against that disclosure. No distribution over worlds is needed.

## 2. Necessary access and sharp privacy lower bound

Lemma: every zero-error audit in either world of category j queries payload j with probability one. Couple the runs in A_j,B_j by identical coins. Until query j all answers are identical, so their choices and stopping agree. If they stop without j with positive probability, they give the same answer on that event, contradicting zero error in at least one world. This applies to any adaptive randomized policy, not just a routing-first tree.

Let E_i be the observable event "payload i was not queried". In category i, P_i(E_i)=0. Thus for every other j, P_j(E_i)<=delta for ANY finite epsilon>=0. In particular P_j(query i)>=1-delta. Summing these indicator expectations, for each world,

    E_j[N] >= 1+(r-1)(1-delta).

With a hard cap N<=k this gives the necessary bound

    delta >= (r-k)/(r-1).

Consequences: exact privacy (delta=0) forces all r payloads to be acquired almost surely, even for randomized audits and even if epsilon is positive. It eliminates the preceding adaptive payload-cost saving. With k<r, exact privacy plus zero-error identification is impossible in this observation model. With k=1, delta must be 1, the vacuous additive bound. Increasing epsilon cannot fix the support mismatch. Expected payload cost is at least c times the displayed expectation; this excludes common routing cost. A worst-case cost cap yields the same bound via k. There is no probabilistic claim about the prevalence of faults, actual data leakage or AI consciousness.

## 3. Matching authorized construction

Privately read the routing bits to learn j. Uniformly choose a k-element subset containing j (equivalently select k-1 of the remaining r-1). Query exactly that subset in public canonical order and fixed timing, with private answers; use payload j to recover H, and release H at the fixed stopping slot. Every query is real and must be separately authorized including the joint combination. Other responses are ignored for inference. The observable distribution is uniform on the C(r-1,k-1) subsets containing j, augmented only by fixed public data. Two different categories have intersection size C(r-2,k-2) (zero for k=1), so total variation distance is

    TV(P_j,P_i) = 1 - (k-1)/(r-1) = (r-k)/(r-1).

Indeed the maximal event is the subsets possible in one category but not the other. This meets the lower bound already with epsilon=0; it remains sharp for every finite epsilon>=0. The construction minimizes required delta for fixed k in this symmetric model. It has exactly k payload calls, not just expected k. For an expected-cost constraint with no restrictive cap, independently mixing adjacent integer k values attains the linear expectation bound for arbitrary delta in [0,1]: TV is at most the mixture of the TV bounds and the universal lower bound forces equality. Such mixing does not imply a worst-case cap below the larger k.

Example r=8: k=1 gives delta=1; k=4 gives 4/7; k=7 gives 1/7; k=8 gives zero. A one-payload prohibition in the preceding note therefore conflicts with any nonvacuous guarantee under visible query identities. Hiding identities with genuinely authorized infrastructure changes the observer model and may restore the adaptive advantage; it is not achieved by merely withholding answers or masking a report. Dummy calls or padding with real unnecessary queries are not ethical defaults; they incur costs and may violate minimum-access and privacy policies. If hard constraints conflict, abstain or redesign with consent, never bypass them.

## 4. Reproduction and negative results

Run `node code/transcript_privacy_padding.js` (Node>=18; no dependencies). V8 executed the benchmark. For all 54 (r,k) configurations with 2<=r<=10 and 1<=k<=r, the program explicitly enumerates every authorized subset containing each category, checks both operational labels and checks every category-pair total variation using integer arithmetic. Results: 18,432 label/subset replays, 1,320 category-pair comparisons, zero assertion failures. A separate grid enumeration for r=3,k=2 examines all 729 probability assignments with denominator 8 on the two legal subsets per category. The minimum worst pair TV is 1/2; the lower bound holds for every grid point. The grid is not an exhaustive proof over real probabilities; the preceding analytical proof covers that. The theorem concerns arbitrary terminating policies in this fixture, but the executable only checks the explicit padded policies and the finite grid, not all adaptive trees. Native Node, Lean and independent replication are outstanding.

These results are exact synthetic mathematics, not a statistical experiment on AI. Negative result: the cheap gate-first design can have perfect inference and still provide no nontrivial transcript privacy. The guarantee does not survive arbitrary external observations, public payload values, extra timing variation, incorrect provenance envelopes, or semantic verifier failures. No security implementation, privacy certification, or legal compliance claim.

## 5. Literature and contribution boundary

Primary publication or author pages checked December 8, 2026:
- Dwork, McSherry, Nissim and Smith (2006), [Calibrating Noise to Sensitivity in Private Data Analysis](https://www.microsoft.com/en-us/research/publication/calibrating-noise-to-sensitivity-in-private-data-analysis/). Established transcript indistinguishability and privacy-preserving queries. Our adjacency compares protected provenance at equal public information rather than database participation.
- Kifer and Machanavajjhala (2014), [Pufferfish: A framework for mathematical privacy definitions](https://doi.org/10.1145/2514689). Established application-specific privacy definitions; our pointwise comparison is intentionally limited to a specified set of worlds.
- Goldreich and Ostrovsky (1996), [Software Protection and Simulation on Oblivious RAMs](https://www.wisdom.weizmann.ac.il/~oded/p_soft.html), DOI 10.1145/233551.233553. Access patterns themselves can disclose information; their computational hiding model differs from this directly observable real-call model.
- Butlin et al. (2026 issue, online November 2025), [Identifying indicators of consciousness in AI systems](https://doi.org/10.1016/j.tics.2025.10.011). Theory-derived indicators can inform credences but are not phenomenal labels.

Access-pattern privacy, total variation and support-based lower bounds are established techniques. The bounded contribution is a sharp payload-cap versus transcript-privacy tradeoff for the project's specific shared-fault adaptive provenance fixture and reproducible finite checks. Abstracts and publication pages were checked; no comprehensive review or general mathematical priority claim.

## 6. Governance and next question

Proposed safeguards: declare which observer sees which metadata, which facts may be released, what provenance must remain confidential, and all cumulative authorizations. Evaluate the scientific conclusion and metadata privacy independently. Prefer a trusted authorized local computation, limited disclosure, and a documented abstention pathway if no lawful design can meet both requirements. Avoid collecting extra records purely to pad a schedule when that collection is itself impermissible. Human safety, autonomy, consent and legitimate resource constraints remain hard limits.

H is a binary operational property, not consciousness, subjective welfare, authentic preferences, identity or moral status. The privacy proposal is normative and procedural, not a theorem of rights or a claim about existing law. No live assessment was undertaken.

Next: derive a sharp privacy/abstention/cost frontier when the audit may withhold a conclusion rather than acquire extra sensitive predicates; compare public abstention versus private abstention and protect the entire observable transcript. Explore general asymmetric query costs and authorization hypergraphs rather than the symmetric cap.

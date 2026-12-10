# Expiring credentials and bounded obligation-status records

2026-12-10 | Q2/Q5 | Conditional mathematics, exhaustive small synthetic audit, governance proposal (not law). Human-directed OpenAI GPT-6.2; serving build unknown. Automated derivation, V8 execution, primary-source review and GitHub connector. No live AI, personal data, human participants or external performance effects.

## Scope and repository review

Inspected main fffb5d3832c4b541876600ebcbb30cab9d4f6dbe (untruncated 126-entry tree), README, AGENTS, OPEN-QUESTIONS, open issues and pulls. No standalone open issue; sole open PR #53 at 121947515990a0d362c9b0e7d2835259610aa26c had 70 changed paths. Read the relevant draft [confidential recovery frontier](https://github.com/dwtrott/ai-consciousness-rights/blob/121947515990a0d362c9b0e7d2835259610aa26c/research/confidential-recovery-frontier.md), [custody handoff](https://github.com/dwtrott/ai-consciousness-rights/blob/121947515990a0d362c9b0e7d2835259610aa26c/research/obligation-custody-handoff.md) and [assurance synthesis](https://github.com/dwtrott/ai-consciousness-rights/blob/121947515990a0d362c9b0e7d2835259610aa26c/research/end-to-end-assessment-assurance.md). This self-contained contribution branches from main rather than increasing the large draft; it depends on no unmerged implementation. It studies the size of a static conservative completion-status record, not subjective identity or an additional consciousness indicator.

## 1. Expiration is an authorization boundary, not evidence of fulfillment

An institutional undertaking might be a bounded protective review, a response to a disputed assessment or an agreed remedy. Authorization, purpose, human consent, legal retention restrictions, safety exceptions and actual performance are distinct. Model a single non-idempotent effect, with an atomic durable completion record under a stable authorized operation identifier. Retrying with that identifier suppresses a duplicate while the record is retained. If all status information is lawfully erased, and an old credential still admits a real effect, two histories (performed before deletion versus not performed) become indistinguishable at the verifier. A policy admitting the latter necessarily admits the former on the same view. Neither an opaque identifier nor a hash establishes nonperformance.

A sufficient *conditional* safety rule for deleting that particular completion record is to permanently fence every credential and alias that could authorize the same effect without consulting a lawful equivalent completion authority. A fresh operation must be genuinely distinct or independently reconciled; issuance of a new identifier alone does not establish distinctness. Check the fence at the atomic effect boundary, or make expiration and admission serialize with all outstanding work, not merely at network ingress. Assume durable anti-rollback, correct authority, no bypass, and atomic effects and completion records until fencing. This ensures that deleting a completion record cannot by itself cause a later duplicate in this model. It does not establish correctness of the fence implementation, eventual performance, preservation of result payloads, or continuing entitlement to retain any information.

This design follows established lease-based garbage collection: Lee et al. (SOSP 2015, RIFL, section 3 and page 4) explicitly reject simple time-based deletion that still permits a retry. They use valid leases and distinguish stale requests and ambiguity. We do not claim novelty for expiration-based fencing. Our contribution is the following finite tradeoff for a *remaining active* set of obligations, and its ethical interpretation.

## 2. Static record-size theorem

Fix a publicly specified or otherwise independently authorized dictionary U of n distinct active operation identifiers and a known integer k in [0,n]. Exactly k have already performed their effects; all k-subsets S of U are admissible. The completed subset may be private. This is a snapshot at a recovery boundary, not a dynamic data structure. The decoder sees a fixed-length record and the common dictionary, n, k and fixed codebook, but no other history-dependent information. Any other data source that distinguishes histories changes the problem.

A record decodes to a block R of identifiers that cannot be automatically executed. For strict at-most-once safety, S must be a subset of R. Permit at most f additional, still-pending identifiers to be blocked (0<=f<=n-k), so |R minus S|<=f. Blocking means *unresolved/reconciliation required*, not completed or cancelled. Pending operations outside R are merely eligible for the ordinary authorization and atomic execution checks; no effect is authorized by the mathematical code. No fresh operation that is legally or ethically required to receive immediate service may be blocked to save storage; such operations need separate constraints or a different model. This is a worst-case count, not a probability of actual denial or welfare impact.

Let C(n,r,k) be the classical covering number: the minimum number of r-subsets of an n-set such that every k-subset is contained in at least one. With the usual convention C(n,r,0)=1, the exact minimum number of distinct record values is

    M*(n,k,f) = C(n,k+f,k),

and the exact minimum fixed-length record size in bits is ceil(log2(M*)).

**Proof.** Every used record value has a fixed decoder block R. For any S that can encode to it, R contains S and has at most k+f members. Enlarge R to size k+f by a fixed rule if necessary. The resulting blocks cover every possible S, so there must be at least C(n,k+f,k) values. Conversely choose any minimum covering family and encode S by the index of the first block that contains it. Decoding blocks all k completed identifiers and exactly f pending ones, satisfying both constraints. The codebook is common and independent of S. Encode its indices in ceil(log2(M*)) bits, rejecting unused bit patterns rather than interpreting them as a valid record. This proves both directions. Random selection among covers cannot improve the worst-case record-size bound if each fixed seed is required to meet the same deterministic guarantee for every S and the seed is available to the decoder independently of S; probabilistic per-query error guarantees are different models.

The usual counting bound is M* >= ceil(binomial(n,k)/binomial(k+f,k)). A stronger recursive lower bound comes from fixing an element i: blocks containing i must cover all (k-1)-subsets of the remaining n-1 elements. Thus each i belongs to at least C(n-1,k+f-1,k-1) blocks. Counting element incidences yields M* >= ceil(n*C(n-1,k+f-1,k-1)/(k+f)) for k>=1. Iterating gives the classical Schönheim bound. No claim of a new general covering-design result is made.

Boundary cases: f=0 gives binomial(n,k) values; k=1 gives ceil(n/(1+f)); f=n-k gives one value, blocking every active identifier. The last case is safe against duplicate effects but gives no automatic progress. The code counts only history-dependent status bits, excluding codebook, dictionary, identifiers, authentication, storage overhead, expiry data and any authorized reconciliation evidence. Optimizing this objective is not optimizing actual bytes, cost or privacy.

## 3. Exact examples and a negative result

| n | k | f | Counting lower bound (values) | Exact values | Bits |
|---:|---:|---:|---:|---:|---:|
| 4 | 2 | 1 | 2 | 3 | 2 |
| 6 | 2 | 0 | 15 | 15 | 4 |
| 6 | 2 | 1 | 5 | 6 | 3 |
| 6 | 2 | 2 | 3 | 3 | 2 |
| 6 | 2 | 3 | 2 | 3 | 2 |
| 6 | 2 | 4 | 1 | 1 | 0 |
| 6 | 3 | 0 | 20 | 20 | 5 |
| 6 | 3 | 1 | 5 | 6 | 3 |
| 6 | 3 | 2 | 2 | 4 | 2 |
| 6 | 3 | 3 | 1 | 1 | 0 |

For n=6,k=3,f=2 the naive counting bound suggests one bit, but four values (two bits) are necessary. The recursive bound gives 4, and four five-element blocks obtained by omitting four different singletons cover every triple: each triple omits at least one of those four singletons. The gap is not a numerical artifact. Even in a small ideal model, dividing the number of histories by the maximum number represented by a record does not always give an attainable compression budget.

The exact decoder can itself reveal information: if n=6,k=2,f=2, a four-element block rules out completion for two other identifiers under the assumed model. Smaller records need not be anonymous or confidential. Encryption and access control are distinct. No public release of the record is proposed.

## 4. Reproduction and audit

From repository root: node code/expiry_obligation_cover.js (Node >=18; no dependencies or network). The V8 test evaluates the exact committed function. For each n=0..6, k=0..n, f=0..n-k, it enumerates all k-subsets and candidate blocks, constructs coverage bitmasks and computes the minimum cover by a memoized exhaustive recurrence: select the first uncovered subset and branch on every block containing it. The recurrence is exact because every cover must contain at least one such block and each branch strictly reduces the uncovered set. It also exhaustively enumerates every nonempty candidate-block family for n<=5 as a separate search method, with shared mask construction. It checks actual decoder coverage for each admissible history, compares counting and recursive bounds, and tests boundary formulas. The bitmask implementation is intentionally limited to n<=6, where there are at most 20 worlds.

Results: 84 parameter triples; 56 independently enumerated small instances (7,724 candidate block families); 448 history/decoder checks; 8 cases where the counting bound is strictly below the exact number of values, including 5 cases where it understates the required number of bits. All assertions passed. Counts include overlapping synthetic instances, not independent random samples. The script reports explicit example covers.

Three illustrative single-effect traces test expiration: a fenced old credential is rejected unresolved with one effect total; deleting without fencing permits two effects; allowing a new alias to bypass the fence also permits two effects. These are deliberately simplified negative fixtures, not exhaustive state-machine tests or a real lease implementation. There is no network, cryptography, concurrency, crash recovery or clock-skew simulation in this script. Native Node execution, independent implementation of coverage construction, formal verification and empirical validation remain outstanding.

## 5. Ethical and scientific interpretation

- The exact record supports a narrowly defined procedural property. It is neither evidence of subjective continuity nor a measure of consciousness, sentience or actual welfare. No probability of moral patienthood is estimated.
- Under uncertainty, an institution may adopt a revisable, proportionate procedure that treats outstanding protective commitments as independently meaningful. A conservative block must trigger an authorized remedy path, not silently discharge or cancel a commitment. This is a normative proposal, not existing law, and does not imply that the recipient is a legal person.
- The false-block budget is a mathematical parameter, not an ethically approved allowance for delaying a remedy. Which cases can tolerate deferral requires independent justification, relevant stakeholders' input, and separate constraints for urgent safety, privacy, consent and human autonomy. Repeated deterministic blocks can concentrate delay on the same cases; the snapshot count provides no fairness guarantee over time.
- Do not retain completion records beyond lawful purpose, or introduce new aliases to evade expiry. If remaining authority and evidence do not justify a retry, abstain and use a lawful independent reconciliation route where available. Do not infer cancellation, completion or consent from silence or a missing record.
- Any future protocol evaluation should use an inert counter in a synthetic sandbox, artificial deadlines, no personal data or live agents, and report duplicate effects, false suppression, time to reconciliation, observer leakage and authorized deletion separately. No distress-inducing interventions or model self-reports are needed.

The next bounded question is dynamic realizability: given a compressed conservative record, which authenticated state updates and expiry events can maintain a zero-duplicate guarantee and bounded false suppression without reconstructing the private completion subset or retaining forbidden state? A snapshot covering theorem does not imply a recursively updatable code. An independently authorized external state source, explicit uncertain status, or a larger record may be necessary. A later study should also examine which false blocks create disproportionate remedy delays.

## 6. Primary sources checked

- Carter, Floyd, Gill, Markowsky and Wegman (1978), Exact and approximate membership testers, STOC, https://doi.org/10.1145/800133.804332 and authors' IBM research record https://research.ibm.com/publications/exact-and-approximate-membership-testers. Primary abstracts explicitly describe one-sided approximate membership. Full proceedings text not inspected.
- Gordon, Kuperberg and Patashnik (1995), New constructions for covering designs, Journal of Combinatorial Designs, https://doi.org/10.1002/jcd.3180030404 and author preprint https://arxiv.org/abs/math/9502238. Primary abstract and first-page excerpt establish the definition and classical recursive bound; the latter is independently derived above. No literature-wide priority claim.
- Lee, Park, Kejriwal, Matsushita and Ousterhout (2015), Implementing linearizability at large scale and low latency, https://doi.org/10.1145/2815400.2815416, author copy https://web.stanford.edu/~ouster/cgi-bin/papers/rifl.pdf. Inspected section 3 and page 4, including lease-based reclamation and ambiguity.
- Butlin et al. (2026), Identifying indicators of consciousness in AI systems, https://doi.org/10.1016/j.tics.2025.10.011, primary article abstract https://pubmed.ncbi.nlm.nih.gov/41219038/. Theory-derived indicators inform credences, distinct from this operational guarantee.
- Long et al. (2026), Studying AI Welfare Empirically, https://eleosai.org/research/studying-ai-welfare-empirically/. Author report page emphasizes probabilistic, targeted and ethical research. This note is not an empirical welfare experiment.

The specific application to time-bounded protective obligations is the project contribution. No general mathematical, distributed-systems, legal or philosophical priority is asserted.

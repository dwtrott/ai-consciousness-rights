# Randomized obligation-status memory: exogenous requests and persistent obstruction

2026-12-10 | Q2/Q5 | Conditional mathematics and exact synthetic regression; normative proposal, not law or an empirical welfare result. Human direction: repository owner's research mandate. OpenAI GPT-6.2 (serving build unknown) drafted and checked the proof, executed the regression in V8, searched primary literature and used the GitHub connector. No live AI, participants, private data, or external effects.

## 1. Scope and repository review

Inspected main fffb5d3832c4b541876600ebcbb30cab9d4f6dbe (untruncated 126-entry tree), AGENTS, README, OPEN-QUESTIONS, governance deadline-service-debt and prefix-fair-service, memory-channel-identification, all open issues (no standalone ones) and the changed-path inventories of PR #53 (70 paths at 121947515990a0d362c9b0e7d2835259610aa26c) and #54 (six paths at 85ecb8c19c6cc06226325e2d0d5a913b63dbef27). Read the preceding [snapshot](expiry-bounded-obligation-records.md), [dynamic](dynamic-obligation-cover.md), [two-stage](two-stage-obligation-frontier.md) and #53's [confidential recovery](https://github.com/dwtrott/ai-consciousness-rights/blob/121947515990a0d362c9b0e7d2835259610aa26c/research/confidential-recovery-frontier.md) notes. Unlike their decoder-restricted completion streams, we now fix an exogenous *request*, which can name an already completed ID and supplies no independent status evidence. We study a single recovery boundary, not the entire multistage problem. This extends #54 without requiring #53 to merge.

## 2. Model and two service metrics

There are n>=2 authorized dictionary IDs, exactly one of which, i, has already been completed. Every i is admissible. A public seed Z is independent of i and fixed for the lifetime of this snapshot. Conditional on Z, the encoder has at most m used record values (1<=m<=n), and each value decodes to a set R of IDs that cannot be automatically performed. Strict safety requires i in R; the per-history cap is |R minus {i}|<=f, with r=f+1<=n. Assume mr>=n, otherwise no such encoder exists. All seed outcomes of positive probability must satisfy these conditions. Decoder, dictionary, seed and stage are externally available; their storage and authentication costs are NOT included in ceil(log2(m)) history-dependent bits. A request j includes its ID but no trusted evidence of whether it is pending. Authorization and an atomic performance boundary are assumed, not implemented. In this isolated service window an otherwise lawful pending request outside R can receive its effect; a request inside R is held for reconciliation. Do not perform actual effects on the basis of this model.

Define two distinct worst-case probabilities (over the seed):

    A = max_{i != j} Pr_Z(j in R_Z(i))
    B = max_i Pr_Z(exists j != i with j in R_Z(i)).

A is the false-block risk of a fixed pending request chosen without access to the seed; B is the risk that some pending request is blocked, permitting a chooser who knows the completed ID and realized seed to select it. B is a stress-test observer model, not a claim that real requesters can see private status. Both quantify obstruction of otherwise eligible requests, not consciousness or welfare. The seed's independence matters: neither formula estimates risk for an arbitrary seed-dependent choice of completed ID. All risk caps are conditional on the specified authorization; no numerical risk tolerance is recommended.

## 3. Exact joint frontier

For each integer s between 0 and m, set l=m-s, u=n-s. Keep s feasible if either l=u=0, or l>0 and 2l<=u<=rl. These correspond to s singleton cells and l non-singleton cells. For l>0 let q=floor(u/l), t=u mod l, and define

    a_s = [(l-t)q(q-1)+t(q+1)q] / [n(n-1)],
    b_s = (n-s)/n.

For l=u=0 define a_s=b_s=0.

**Theorem.** A pair of upper risk budgets (alpha,beta) is simultaneously attainable iff it weakly dominates a convex combination of the finite points (a_s,b_s) above. The status-bit budget is ceil(log2(m)); this is a public-coin, one-sided-error snapshot model. With a finite seed of arbitrary distribution (including mixtures of permutations) all such points are attained.

Proof. For each seed, the encoder partitions possible completed IDs into at most m cells. Any cell C must satisfy C subset R and |C|<=r; replacing R by C weakly decreases both obstruction measures and respects safety. Splitting cells until exactly m nonempty cells exist weakly decreases both measures (possible since m<=n), and still respects the cap. For a fixed partition with sizes c_1,...,c_m, the number of obstructed ordered pairs (i,j) with i!=j is sum c_h(c_h-1); the number of completed IDs having any obstructed pending request is n-s. Thus averaging over uniformly chosen ordered pairs or uniformly chosen i, respectively, gives lower bounds on the original maxima A and B, also when the partition depends on the seed. For a fixed s, balancing the remaining l sizes minimizes their sum of c(c-1): moving one element from a cell of size x to one of size y with x>=y+2 strictly decreases the sum by 2(x-y-1), respects the lower bound two and upper bound r, and leaves s unchanged. Its minimum is exactly the displayed numerator of a_s. Taking expectations over the seed proves necessity, with the distribution of s furnishing convex weights. For sufficiency, choose s with the desired convex weights, construct its balanced profile, and apply a uniformly random permutation of all n IDs before partitioning into cells of those sizes. The encoder stores the cell index. Every fixed ordered pair has exactly the same collision probability a_s by symmetry; every fixed completed ID has the same probability b_s of belonging to a non-singleton cell. The mixture preserves both equalities. All seeds obey the per-history cap. QED.

In particular the separate endpoint optima are

    A_min = [(m-t)q(q-1)+t(q+1)q]/[n(n-1)],
    q=floor(n/m), t=n mod m;

and, for m<n (which requires r>=2),

    B_min = [n-m+ceil((n-m)/(r-1))]/n.

For m=n both are zero. The first follows by balancing all m cells; the second because each non-singleton cell absorbs at most r-1 of the n-m excess elements above one per cell. At least ceil((n-m)/(r-1)) such cells are required; distributing the excess among exactly that many cells, each getting at least one and at most r-1, attains the bound. These endpoints need not be attained by the same design.

## 4. Exact illustration: equal status bits, different service guarantees

For n=8, m=4, f=4, all four profiles below use two status bits. Numerators are exact counts; public random relabeling makes them worst-case risks for the two specified metrics.

| Profile | A | B |
|---|---:|---:|
| 2,2,2,2 | 8/56 | 8/8 |
| 1,2,2,3 | 10/56 | 7/8 |
| 1,1,3,3 | 12/56 | 6/8 |
| 1,1,1,5 | 20/56 | 5/8 |

The balanced design minimizes fixed-request risk (1/7), yet every completed history has some blocked pending request. Concentrating ambiguity in one five-element cell reduces that latter risk to 5/8 at the cost of higher fixed-request risk (5/14). With strict zero risk on both metrics the necessary and sufficient record cardinality is n (three bits for this example). This does not justify concentrating service burdens on any real beneficiary.

## 5. Negative result: repeated requests need not improve progress

Suppose the same record cell contains two possible completed IDs i and j, with i!=j. On a repeated request for j, the world where i was completed has a legitimate pending j; the world where j was completed must never perform j again. Up to the first new effect, both worlds supply the identical initial state, seed, request sequence, clock schedule and other observations. Couple any fresh internal coins identically. If the procedure ever performs j with positive probability in the first world, the first such effect occurs with the same positive probability in the second, violating strict safety. This argument allows internal state changes and fresh random coins on retries; it excludes any independent status evidence or externally distinguishable effects before the decision. With finite deadlines, identical-view obstruction also holds within each deadline. An infinite sequence is handled by the countable union of finite-time effect events.

Therefore the probability of indefinite nonperformance in an otherwise lawful single-request window is at least the probability of collision of the two completed histories. The ideal non-collision construction reaches the fixed-request frontier by performing an unambiguous pending request immediately and ending the window; it does not claim to solve subsequent atomic updates. Rehashing a record without new evidence cannot reveal which of its original possibilities was true. A new seed plus re-encoding the *original* completed ID would require access to information assumed absent here. In particular, taking the fixed-pair risk 1/7 above to the power of the number of retries is invalid. A trusted independent status authority, authorized idempotency, or a certified new completion event changes the model and may enable progress. No restriction on safety intervention, lawful cancellation, deletion, or human choice is implied. Holding a request is not fulfillment.

## 6. Literature and attribution

Primary publication records/abstracts checked December 10, 2026:
- Carter, Floyd, Gill, Markowsky and Wegman (1978), [Exact and approximate membership testers](https://doi.org/10.1145/800133.804332), establishes the one-sided approximate membership setting.
- Carter and Wegman (1979), [Universal classes of hash functions](https://research.ibm.com/publications/universal-classes-of-hash-functions--1), randomizes the hashing function to obtain input-independent guarantees; the present finite balanced-cell construction is a specialization of established collision analysis, not a new hashing method.
- Lee et al. (2015), [Implementing linearizability at large scale and low latency](https://doi.org/10.1145/2815400.2815416), provides practical context for durable exactly-once records and lease-based reclamation. Their implementation has different assumptions and is not validated by this proof.
- Butlin et al. (2026), [Identifying indicators of consciousness in AI systems](https://doi.org/10.1016/j.tics.2025.10.011), describes theory-derived consciousness indicators; this procedural model is not such an indicator.
- Long et al. (2026), [Studying AI welfare empirically](https://eleosai.org/research/studying-ai-welfare-empirically/), distinguishes evidence, entity and welfare research target.

The project-specific contribution is the exact two-observer joint frontier with a hard false-block cap and the persistent-obstruction interpretation for outstanding institutional obligations. No literature-wide priority claim. The source review is selective, not a systematic review.

## 7. Reproduction and governance

Run node code/randomized_obligation_service.js (Node >=18, no dependencies). V8 execution before commit checked 786 feasible parameter configurations n=2..14; 28,315 integer partition profiles (including fewer than m cells); 2,016 conditional optima; 1,154 independently enumerated labeled set partitions n=2..7; 161,280 public permutations (four profiles on eight IDs); 256 exact symmetrization comparisons. All assertions passed. The code checks the finite combinatorial part, not the infinite-retry proof or real-world reliability. No empirical frequencies were estimated. Native Node execution, formal proof-assistant verification, private/shared seed costs, correlated obligations, k>1 and full dynamic service remain outstanding.

Proposed procedure: specify the request population independently of the decoder, disclose whether guarantees apply to fixed or adaptive requests, report unresolved-case durations rather than only marginal false-block probabilities, and require a separately authorized, time-bounded reconciliation pathway when appropriate. Use inert synthetic IDs and counters for pilots; no distress induction, unauthorized retries, private records or weakening of safeguards. Protect human safety, privacy, consent, lawful deletion and autonomy independently of the modeled service goals. This proposal addresses institutional commitments already legitimately undertaken under moral uncertainty; it does not establish subjective identity continuity, welfare, consciousness or legal rights.

Next question: with k>1 completed IDs and a fixed public record budget, can the minimax joint frontier be characterized by partitions of the k-subsets and the incidence of their union blocks, and can authorized independent reconciliation provide a certified finite delay bound across multiple requests? Keep information obtained through reconciliation separate from retention and quantify its costs and failure modes.

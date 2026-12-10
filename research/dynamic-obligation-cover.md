# Online conservative status records: exact dynamic memory penalty

2026-12-10 | Q2/Q5 | Conditional mathematics, exhaustive small synthetic audit, procedural proposal (not law). Human-directed OpenAI GPT-6.2; exact serving build unknown. Automated derivation, V8 execution, primary-source search and GitHub connector. No live AI, personal records, human participants or real performance effects.

## Scope and relationship to earlier work

Inspected main fffb5d3832c4b541876600ebcbb30cab9d4f6dbe (untruncated 126-entry tree), README, AGENTS, OPEN-QUESTIONS, no open standalone issues, and the two open PRs: #53 at 121947515990a0d362c9b0e7d2835259610aa26c (70 changed paths) and #54 at b2f49b90eda52452528a5b6dea1d4bdca9bf89c6 (two paths). Reviewed #54's [snapshot covering theorem](expiry-bounded-obligation-records.md), main's memory-channel identification note, and #53's [online updater audit](https://github.com/dwtrott/ai-consciousness-rights/blob/121947515990a0d362c9b0e7d2835259610aa26c/research/online-state-updater-audit.md) and joint online lumpability note. The present result is a specialized exact dynamic lower bound for conservative membership, not another general refinement theorem. It extends the focused #54 rather than the much larger #53.

## 1. Model and assumptions

Let U be a fixed authorized dictionary of n distinct operation IDs. An actual private completed set S has size k. An online deterministic record has a decoder R (a set of automatically blocked IDs) and satisfies S subset R and |R minus S| <= f at each stage. Blocking is unresolved, not evidence of completion or cancellation. Let r=f+1, with 1<=r<=n and r dividing n. At k=1 every singleton is admissible. Require the initial record to attain the minimum n/r *distinct values* (not merely the same rounded bit count). At later stages the decoder must support every new completion x outside R, through an authenticated event naming x alone, so S becomes S union {x}. No other history-dependent information, retained event log, timing channel or external oracle is accessible to the updater. The stage k and dictionary are common independent parameters. The updater is deterministic and only sees its current record, stage and the new ID. Each event is assumed valid and known to have occurred, not a request for permission to perform a real effect. The authorization and atomic effect guarantees of the prior note are assumed, not implemented. No removal, new operation ID, blocked-case reconciliation, expiration event, crash or stochastic policy is modeled here.

These assumptions matter: permitting arbitrary additional blocking could suppress the very events being counted; permitting an auxiliary source of evidence could distinguish histories previously merged. We study the necessary capacity when every currently eligible ID can be the next completion and the fixed false-block bound holds on every reachable history. This is neither a liveness theorem nor an entitlement to act.

## 2. Exact stagewise lower and upper bounds

Write m=n/r and t=r+k-1. At stage k, 1<=k<=n-r+1, the minimum number of reachable record values, conditional on a minimum-value initial record, is

    M_k = sum_{j=1}^m (-1)^(j+1) binom(m,j) binom(n-j*r,t-j*r),

where a binomial coefficient with an out-of-range lower argument is zero. Equivalently M_k counts the t-subsets containing at least one full group of a partition of U into m disjoint r-subsets. Each layer requires ceil(log2(M_k)) fixed-length status bits, exclusive of stage, dictionary, shared decoder, authentication and infrastructure. The same construction attains all these layer bounds simultaneously.

**Proof.** A record at k=1 can represent at most r singleton histories, because its decoder must contain their union and has size <=r. Covering n histories with exactly m=n/r records forces each record to represent exactly r distinct singleton histories. Thus the cells are a partition into disjoint r-sets G_i, and its decoder is exactly G_i. Start at any G_i. Choose any ordered list of k-1 distinct IDs outside G_i. For all r possible initial singletons in G_i, the same deterministic updater receives the same sequence, so the resulting record is identical across these r histories. At each prefix of length a, the union of their true completed sets is G_i union the a new IDs, of size r+a. The safety requirement forces the decoder to contain this union; the false-block bound limits its size to (a+1)+f=r+a. Consequently the decoder equals that union, so every next ID outside it is indeed eligible. By induction every such sequence is reachable and forces the stated decoder. For two distinct forced t-sets the decoder cannot be the same, since their union has more than t elements. Hence at least one value per t-set containing a full group is necessary. Conversely store the decoder itself as the index of that t-set, update it by adjoining x, and merge all histories with the same resulting set. True sets remain subsets and have cardinality k; the false-block budget is exactly r-1. This construction has precisely the forced set family at each stage. Inclusion-exclusion on the events that a t-set contains G_i gives the displayed formula. QED.

For r>=2, at k=2 no (r+1)-set can contain two disjoint r-sets, giving the particularly simple exact result

    M_2 = (n/r)(n-r).

For r=1, M_k=binom(n,k), the exact set representation. At the final stage k=n-r+1, M_k=1 and all remaining IDs are blocked; it does not guarantee their eventual service. If k is not independently available its representation must also be counted. A single common memory register must support the maximum layer size (or include stage in the encoding when necessary).

## 3. Negative result: independent snapshot optimality is not online optimality

Take six IDs, f=1 (r=2), initially one completed. The initial optimum has three records: a partition into three pairs. After a second eligible completion x, every pair plus an outside singleton is a possible forced decoder. There are exactly twelve distinct such triples. An online updater with only the three initial record values must therefore have at least twelve second-stage values (four bits).

By contrast, an offline stage-two record with complete access to the two-element true set needs just six triples (three bits), as established by the snapshot covering result C(6,3,2)=6. For an independent proof, each of six points must occur in at least three triples, since each triple containing it covers only two of the five incident pairs. Counting incidences gives at least six triples. An explicit cover on IDs 0..5 is {012,013,045,145,234,235}. This covers all fifteen pairs, including those not reachable via the compressed online protocol. In particular the lower bound of twelve online states is not an artifact of requiring coverage of *more* possible actual two-element sets; the online protocol actually has a smaller set of admissible histories, yet needs more state.

If the initial record instead retains the exact completed singleton (six values, three bits), the updater can compute the exact pair after the first new event and encode it using the six-triple cover (three bits). Thus deliberately spending one extra initial bit reduces the maximum bit capacity across these first two stages from four to three. This does not establish a globally optimal policy across longer horizons when the initial record is not constrained to its minimum cardinality. Nor does it justify retention of the extra bit without lawful authorization.

| n | r | k=1 | k=2 | k=3 | k=4 | k=5 |
|---:|---:|---:|---:|---:|---:|---:|
| 4 | 2 | 2 | 4 | 1 | — | — |
| 6 | 2 | 3 | 12 | 15 | 6 | 1 |
| 6 | 3 | 2 | 6 | 6 | 1 | — |
| 8 | 2 | 4 | 24 | 54 | 56 | 28 |
| 9 | 3 | 3 | 18 | 45 | 57 | 36 |

Values are record cardinalities under the initial-optimality constraint, not actual storage bytes or measured welfare. Rows may continue beyond the displayed horizon. In the six-ID r=2 case, the entire trajectory is [3,12,15,6,1].

## 4. Exact finite regression

Run from repository root: node code/dynamic_obligation_cover.js (Node >=18; no dependencies or network). The committed function was executed in V8 before submission. It enumerates every balanced unlabeled partition for n<=9 and r dividing n. It propagates sets of possible true completion masks through all allowed update edges and merges by decoder. At each layer it compares the actual decoder family with independent subset enumeration and the inclusion-exclusion formula. It checks safety, false-block counts, that each state's possible true sets have union equal to its decoder, and that no two distinct saturated decoders can be merged. It additionally enumerates all families of at most five triples on six IDs, verifies the six-triple witness, and tests all thirty ordered distinct singleton/new-ID updates with exact first-stage memory.

Actual results: 23 parameter pairs; 465 balanced partitions; 3,047 layer checks; 68,527 decoder states; 221,176 state/input transitions; 222,545 state/true-set pairs (not distinct ordered histories); 1,378,493 forbidden merge checks; 21,700 static candidate families including the empty family; 30 exact-first-stage updates; 2,359,636 assertions; zero failures. The small integer masks and counts are exact over this range. The proof is general within its assumptions, while the executable enumeration is deliberately bounded. The two counting methods share a bitmask representation. Native Node, formal proof assistant verification, independent replication and empirical evaluation remain outstanding.

## 5. Relation to established literature

Primary publication/author records checked December 10, 2026:

- Gordon, Kuperberg and Patashnik (1995), [New constructions for covering designs](https://arxiv.org/abs/math/9502238). The static covering framework and bounds are classical. The present result concerns the extra restriction of recursive updates and a saturated initial representation.
- Pagh, Segev and Wieder (2013), [How to approximate a set without knowing its size in advance](https://arxiv.org/abs/1304.1188) and [Microsoft Research publication record](https://www.microsoft.com/en-us/research/publication/how-to-approximate-a-set-without-knowing-its-size-in-advance/). Dynamic approximate membership and static/dynamic space distinctions are established. Their setting permits probabilistic false positives; ours uses deterministic worst-case false-block counts, a fixed finite dictionary and a restricted stream admitted by the conservative decoder. The result here is not a lower bound for their general randomized problem.
- Lee et al. (2015), [Implementing linearizability at large scale and low latency](https://doi.org/10.1145/2815400.2815416) and [author project page](https://seojinpark.net/projects/rifl/). Durable completion metadata and lease-based reclamation are established operational mechanisms; our theorem assumes the relevant boundaries, not a replacement implementation.
- Butlin et al. (2023), [Consciousness in Artificial Intelligence: Insights from the Science of Consciousness](https://arxiv.org/abs/2308.08708). Theory-derived indicator properties are conceptually separate from operational record correctness.
- Long et al. (2026), [Studying AI Welfare Empirically](https://eleosai.org/research/studying-ai-welfare-empirically/). The authors distinguish targets and forms of evidence and advocate careful, ethically conducted investigation.

The primary abstracts and author project pages substantiate the positioning, not a comprehensive priority search. No general novelty or priority is claimed for dynamic approximate membership, covering theory, automata or identity philosophy. This project-specific contribution is the exact conditional multi-stage count, the explicit counterexample to independently minimizing snapshots, and its procedural interpretation.

## 6. Interpretation and future work

Mathematical: the lower bound is conditional on initial cardinality optimality and a restricted stream. Computational: the regression tests synthetic sets, not actual AI systems. Scientific: successful record continuity is a narrow operational property; it establishes neither phenomenal consciousness, subjective identity nor welfare. Normative: institutions should distinguish a demonstrated loss of procedural capacity from an asserted inability to preserve a protective commitment. If a compressed representation cannot support promised updates within lawful storage constraints, use an authorized reconciliation path or revise the process transparently; do not silently deem unresolved cases fulfilled or cancelled. No new legal entitlement is asserted. Human safety, consent, legitimate deletion, confidentiality and autonomy remain independent requirements. Storing a larger state may itself be unacceptable; the theorem cannot override those constraints.

A follow-up synthetic evaluation should compare peak record capacity, duplicate-effect count, false blocks and delay across authorized revision/expiry events using inert counters. No actual agent memory, distressing stimuli, or personal data are required. Explicitly audit whether event identity, timing or external records leak private status.

**Next open question:** characterize the Pareto frontier of initial versus peak online record size without requiring a saturated initial partition. Then study what authenticated, lawful reconciliation events can reduce the ambiguity set when a blocked case is resolved or credentials expire. The current theorem does not establish dynamic optimality for arbitrary initial cardinality, external evidence, removals, revocation, randomized policies or indefinite operation.

# Multi-completion obstruction: exact partition profiles and a packing barrier

2026-12-10 | Q2/Q5 | Conditional mathematics and synthetic regression; proposed governance, not law. Human-directed OpenAI GPT-6.2 (serving build unknown), automated derivation, V8 execution, primary-source search and GitHub connector. Inspected main fffb5d3832c4b541876600ebcbb30cab9d4f6dbe (126 tree entries), charter, AGENTS, OPEN-QUESTIONS, open issues (only PRs #53 and #54), both PR head inventories, deadline-service-debt, noisy-audit-recourse, bounded-safe-recourse, deadline-limited-certification, bounded-resolution-selector-rounds and confidential-review-deadlines. Extends [randomized-obligation-service](randomized-obligation-service.md) to multiple completed obligations; does not solve the time-bounded reconciliation problem. No live AI or personal data.

## 1. Model and exact symmetrization

Fix n distinct authorized obligations and a known number k (1<=k<n) already completed. The history space H is all k-subsets of [n], N=binom(n,k). No new evidence arrives during a single decision window. At most m record values can be used for every public random seed. The seed, including all policy randomness, is drawn independently of the completed set; it is available to encoder, decoder and adaptive requester, not counted as history-dependent bits. No other history-dependent information is available. A deterministic encoder for each seed partitions H into at most m nonempty cells C. Define U(C)=union of its histories and d(C)=|U(C)|-k. Zero duplicate risk for every history forces every member of U(C) to be blocked (almost surely for randomized policies, since H is finite); blocking anything else is unnecessary for these objectives. Require d(C)<=f for every cell, a hard false-block cap per seed/history. A request may be legitimately ineligible for other reasons; this model includes only otherwise permitted pending actions. Blocking a pending request is not fulfillment.

Define A=max over fixed pairs (S,j), S in H and j outside S, of the probability that j is blocked. Define B=max over fixed S of the probability that some pending j can be selected after seeing the seed that is blocked. The adaptive selector knows S and the seed; this is a stronger observer than an ordinary claimant. Define integer cell-profile totals
    a(P)=sum_C |C| d(C),
    b(P)=sum_C |C| 1[d(C)>0].
Then the exact attainable upper-risk-budget region consists of nonnegative budgets weakly dominating a point in the convex hull of
    (a(P)/(N(n-k)), b(P)/N)
over all partitions satisfying the stated caps.

Proof: for each seed, average the actual fixed-pair obstruction over the N(n-k) equally weighted pairs and adaptive obstruction over the N histories. Each cell contributes at least the indicated totals, hence any worst-case budgets dominate the average profile under seed randomness. The finite set of deterministic partitions makes that average a convex combination. Conversely, for each chosen partition uniformly relabel all n obligation IDs with a public permutation and block exactly U(C). The permutation action is transitive on histories and on ordered history/pending-ID pairs. Thus each fixed pair and each fixed history attain exactly their respective average profile. Independently mixing these constructions realizes every convex combination with the same per-seed memory and false-block caps. No actual prior on histories is inferred; the uniform measure is only a symmetry proof device. This characterization is exact but exponentially large in the explicit history space and may be much larger in n. It is not a cryptographic confidentiality guarantee.

## 2. One false block: a combinatorial packing barrier

If f=1, every nonsingleton cell has union size k+1 and at most k+1 histories. Singletons have d=0, other cells have d=1; hence a=b and A=B/(n-k) at the efficient boundary. For a partition with M<=m cells, let D=N-M and q be the number of nonsingleton cells. Summing cell savings gives D<=kq, and b=D+q. Consequently
    b >= N-m + ceil((N-m)/k).
This lower bound may be strict because the cells are not arbitrary sets of history labels.

For k=2, interpret histories as edges of K_n. Each nonsingleton legal cell contains either two adjacent edges or the three edges of a triangle. Let t and p count those two types in order triangle, adjacent pair. Then D=2t+p and b=3t+2p=2D-t. The triangle cells are edge-disjoint, so if tau(K_n) is the maximum triangle packing size, then
    b >= max(N-m+ceil((N-m)/2), 2(N-m)-tau(K_n)).
This bound is not asserted tight for all n,m; leftover edges must still admit the required pairs.

Exact counterexample: n=5,k=2,m=4,f=1. N=10, D>=6. The size-only lower bound gives b>=9, achievable only with three triangle cells and one singleton at M=4. Three edge-disjoint triangles would leave exactly one edge in K5. All original degrees are even and deleting triangle edges preserves even degrees, but a single edge has odd endpoint degrees. Impossible. Two triangles exist (123 and 145), so tau=2. The two remaining adjacent-edge cells {24,25} and {34,35} cover all remaining edges. Thus b=10 is optimal: B=1 and A=1/3. Public randomization cannot beat this bound because every seed obeys it. The naive size bound would predict B>=.9 and A>=.3, but those values are unattainable. This is a concrete obstruction to treating a record cardinality alone as a service guarantee.

## 3. Exact finite computation and a second negative result

For general f, legal cells are nonempty subsets C of H with d(C)<=f. Define F(empty)={(0,0,0)}. For nonempty S subset H and any first member h in S, compute F(S) as the union over legal C subset S containing h of triples
    (M+1, a+|C|d(C), b+|C|1[d(C)>0])
for (M,a,b) in F(S minus C).
Every partition has a unique cell containing h, proving the recurrence by induction; filter M<=m and take convex hull and upward closure as above. Exponential exact-cover DP, not a scalability claim.

For n=5,k=2 the following are nondominated *deterministic profile averages*, in units (30 A,10 B) after symmetrization. They are not yet convexified:
| f | m | (a,b) |
|---|---|---|
| 1 | 4 | (10,10) |
| 1 | 5 | (8,8) |
| 1 | 6 | (6,6) |
| 2 | 3 | (14,10), (18,9) |
| 2 | 4 | (10,10), (12,9), (13,8) |
| 2 | 5 | (8,8), (11,7), (12,6) |
| 2 | 6 | (6,6), (10,5) |

At f=2,m=5, the nondominated deterministic point (11,7) is strictly improvable in A at the same B by equally mixing (8,8) and (12,6), giving (10,7). Both architectures have the same five-record cap (three fixed-length history-dependent bits). Thus even deterministic Pareto filtering is insufficient before randomization. This is an operational probability comparison, not a measure of welfare; no actual ethical recommendation to use these probabilities follows.

Reproduction: run node code/multicompletion_obstruction_frontier.js (Node >=18, no dependencies). Two enumeration methods: restricted-growth partition enumeration maintaining cell union and cardinality; and independent subset exact-cover DP using bitmask unions. V8 run: 232,297 labeled history partitions over n=3..5 and 1<=k<n; 28 (n,k,f) configurations, 454 distinct (M,a,b) triples cross-checked (sum over configurations); two feasible memory-cap cases with a strict gap above the size-only f=1 lower bound. Both main fixtures asserted. All checks passed. This is not an independent team replication or formal verification. Native Node not executed in this run. Code uses finite integer arithmetic and returns the deterministic profile Pareto points, not the convex hull itself. The convexification theorem and packing barrier are mathematical arguments separate from testing.

## 4. Literature and attribution

Selective primary publication records, author abstracts and accessible text checked December 10:
- Gordon, Patashnik and Kuperberg (1995), [New constructions for covering designs](https://doi.org/10.1002/jcd.3180030404), [author preprint](https://arxiv.org/abs/math/9502238): classical covering-number setting. Our partition profile objective is distinct from minimizing the number of possibly overlapping covering blocks.
- Allagan, [Enumeration and asymptotic analysis of edge-disjoint triangle packings in complete graphs](https://doi.org/10.61091/jcmcc128-01), published online October 24, 2025, volume 128 (2026), pp. 3–30; [publisher abstract](https://combinatorialpress.com/jcmcc-articles/volume-128/enumeration-and-asymptotic-analysis-of-edge-disjoint-triangle-packings-in-complete-graphs/): triangle packings are classical; the elementary K5 parity argument is not claimed new.
- Carter et al. (1978), [Exact and approximate membership testers](https://doi.org/10.1145/800133.804332), cited as established antecedent from the predecessor note; DOI access failed in this run, so no new claim based on its full text.
- Butlin et al. (2026 issue; online Nov 10, 2025), [Identifying indicators of consciousness in AI systems](https://doi.org/10.1016/j.tics.2025.10.011): theory-derived indicators, not established phenomenal ground truth. This work is not a consciousness test.
- Long et al. (2026), [Studying AI Welfare Empirically](https://eleosai.org/research/studying-ai-welfare-empirically/): author report distinguishes evidence, entity and research target and emphasizes ethical, transparent inquiry.

No general priority claim for symmetrization, exact cover, packing or approximate membership. Project-specific contribution: two-observer service-risk characterization for multiple completions, a packing barrier and an exact reproducible small-instance profile audit. Literature search is not systematic.

## 5. Governance proposal and limitations

An institution that has voluntarily undertaken independently justified protective commitments should distinguish risk to a fixed claimant from existence of a claimant who cannot obtain service. Disclose whether public seeds and actual requests satisfy the independence model; report absolute unresolved counts and provide separately authorized reconciliation where appropriate. Do not manufacture obligations, assume moral status, retain private data without authorization, or relax human safety, consent, lawful deletion and autonomy. The result is about records of commitments, not numerical personal identity, consciousness, subjective suffering or legal entitlements. No live experiments are necessary; a pilot can use inert synthetic IDs and counters. Neither information loss nor its administrative remedy is by itself evidence about a system's experience.

Next: investigate a separately authorized independent status oracle with finite query budget; can it resolve the worst obstructed request with a certified deadline when queries themselves have shared fault domains and expire? The current snapshot theorem assumes no such information. Larger exact-cover instances and scalable bounds remain open; consolidation and independent audit of the growing drafts are warranted.

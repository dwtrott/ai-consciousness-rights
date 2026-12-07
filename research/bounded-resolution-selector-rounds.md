# Evidence calibration X — Finite-resolution selectors and the cost of adaptivity

2026-12-06 (US Eastern) | Q4/Q5 | Ready for review; not peer reviewed. Human-directed GPT-6.2 (OpenAI; serving configuration unknown); automated mathematical derivation, exact integer-grid regression in V8, primary-source review and GitHub connector. Inspected main fd32dc538974e71d316056e54544717f510cdfea, complete recursive tree, charter, open questions, both main research notes, all 22 open PR summaries and full #22 diff; no standalone open issues returned. Independent files; does not require earlier merges.

## 1. Question and literature

PR #22 gives an exact aggregate selector model in which an infimum need not be attained, and leaves repeated bounded-resolution observations with systematic error and setup costs open. Here we isolate a different, deliberately finite-resolution selector channel: threshold comparisons of an authorized scalar operational statistic. We derive a sharp deterministic minimax tradeoff for the number of measurement rounds, total reported bits and calibration error. We do not solve the full selector-plus-payload problem of #22 with correlated access constraints.

Related primary work: Ajtai, Feldman, Hassidim and Nelson, [Sorting and Selection with Imprecise Comparisons](https://arxiv.org/abs/1501.02911), ACM Transactions on Algorithms (2015), studies bounded adversarial comparison errors in sorting and selection. Kamilov, Bourquard, Amini and Unser, [One-bit measurements with adaptive thresholds](https://doi.org/10.1109/LSP.2012.2209640), IEEE Signal Processing Letters (2012), develops adaptive quantization using statistical reconstruction. Lau and Scarlett, [Order-Optimal Sequential 1-Bit Mean Estimation in General Tail Regimes](https://arxiv.org/abs/2604.07796) (2026 preprint, revised May 22), studies a different stochastic mean-estimation setting and adaptivity gaps. Butlin et al., [Identifying indicators of consciousness in AI systems](https://doi.org/10.1016/j.tics.2025.10.011) (2026 issue), motivates theory-linked operational indicators. Author/publisher abstracts inspected, and Butlin's available article text consulted; not an exhaustive literature review. Neither binary search nor adaptive quantization is claimed new; the bounded project contribution is an explicit minimax certificate with shared calibration error, a round budget and operational assessment interpretation.

## 2. Model

A fixed unknown scalar s lies in [0,q], q>0. Examples might include a preauthorized aggregate mechanism-audit statistic or a deterministic synthetic score, not a probability of consciousness. An authorized threshold t yields bit 1 if s+u>=t, otherwise 0, with |u|<=b. Consider (i) one unknown shared offset u across the experiment and (ii) arbitrary per-query offsets in [-b,b]. No stochastic noise assumption. A tie may yield either bit; all widths are sup minus inf so endpoint conventions do not affect continuous formulas. A batch of k thresholds is chosen before observing any of its bits. A deterministic policy has at most n threshold queries and r rounds along every path, and may stop early. Thresholds are arbitrary real numbers, all reports complete, and costs do not depend on outcomes. The target is worst-case diameter of the feasible s set, not mean squared error.

Define M(n,r) for r>=1: write n=ar+h, 0<=h<r, and set

    M(n,r)=(a+1)^(r-h)*(a+2)^h.

For r=0 define M=1 (no queries). If r>n, empty rounds can be omitted. This is the maximal product of (k_i+1) over nonnegative integer batch sizes summing to n: if two sizes differ by at least two, transferring one query from larger to smaller strictly increases their product. It is also the maximum number of nonempty interval leaves that a deterministic threshold policy can realize on a single exact latent scalar: each batch of k thresholds makes at most k+1 monotone outcomes (choose deterministic ties); induction on remaining budget bounds the leaves even when later batch sizes depend on earlier answers.

## 3. Sharp minimax theorem

For either the shared-offset or arbitrary per-query-offset model, the optimal worst-case terminal width equals

    W(q,b,n,r)=q                         if 2b>=q,
                2b+(q-2b)/M(n,r)         if 2b<q.

Proof, lower bound. The shared-offset worlds are a subset of the arbitrary-offset worlds. Write z=s+u. If 2b>=q, z=q/2 is compatible with every s, so no protocol can reduce worst-case width. Otherwise restrict z to [b,q-b]. For every z there, all s in [z-b,z+b] are admissible with a fixed shared offset. Under deterministic ties the protocol partitions that central interval into at most M interval leaves, since each observed bit is a threshold on z. One leaf intersects the central interval in a segment of length at least (q-2b)/M. Vary z across that segment and s over its admissible intervals. All these worlds have the same entire transcript; their s diameter is at least 2b+(q-2b)/M. Variable path lengths and adaptive batch sizes do not evade the leaf bound.

Upper bound, including arbitrary per-query offsets. At a history let the feasible s interval be contained in [l,h] of width w. If w<=2b, stop. For k thresholds take t_j=l+b+j*(w-2b)/(k+1), j=1,...,k. A reported 0 implies s<=t_j+b and a 1 implies s>=t_j-b. If the first bit is 0, the upper endpoint gives width at most 2b+(w-2b)/(k+1). If the last is 1, the lower endpoint gives the same bound. Otherwise the first is 1 and the last 0, so some adjacent pair is 1,0, giving interval width at most their threshold separation plus 2b. This argument includes nonmonotone reports; impossible transcripts can be discarded. Intersect all constraints and continue using the resulting interval. Each batch divides excess width above 2b by k+1. Balanced batch sizes attain the lower bound; if a branch has already reached the floor, stop. QED.

Corollary: if u_j=u_shared+v_j with separate known absolute bounds b_shared and b_local, the same exact formula applies with b=b_shared+b_local, provided every constant combined offset in [-b,b] is allowed. The upper proof uses the sum bound; the lower proof uses the admissible constant-offset subset. No independence is assumed. This would not be valid under a zero-mean or independent stochastic restriction.

## 4. Consequences and negative results

Fixed thresholds (one round) have M=n+1, versus 2^n for one query per adaptive round. For six bits and q=1, b=.05:

    rounds   M    worst width
    1        7    .2285714286
    2        16   .15625
    3        27   .1333333333
    6        64   .1140625

Adaptivity removes resolution uncertainty exponentially with single-query rounds but NEVER reduces the shared calibration floor 2b. Repeating the same threshold arbitrarily often need not provide any new evidence: a constant offset produces the same bit. More measurements from the same source cannot establish that the source is correctly calibrated. The earlier no-adaptivity theorem in #20 used a different centrally symmetric aggregate channel; threshold feedback is not a symmetric aggregate count observation, so this result does not contradict it.

Setup cost: if each nonempty batch costs c0 and each threshold c1, both positive, a deterministic balanced schedule with budget C can optimize by maximizing M(n,r) over integers 1<=r<=n with c0*r+c1*n<=C, including the no-query option. This is globally sharp for a fixed r and n, and also for arbitrary pathwise spending under C: for integer counts, a root batch of k costs c0+k*c1, and the maximum shared-offset leaf count obeys the recursion 1 or max_k (k+1)*L(C-c0-k*c1). Unrolling the recursion gives the same product maximization over feasible schedules; the upper construction attains it. With C=8, c0=c1=1, maximum M=18 (3 rounds, 5 queries in batches 2,2,1); q=1,b=.05 yields width .15. One large batch gives .2125, while four single-query rounds give .15625. Thus an intermediate number of rounds can strictly outperform both extremes even with an identical pathwise cost ceiling.

## 5. Exact finite-grid regression

For integer s in {0,...,q}, integer offset in [-b,b] and cutoff k meaning z>=k (negative means z<=k-1), the corresponding width is q when q<=2b, otherwise

    W_integer=2b+ceil((q-2b+1)/M)-1.

For the lower bound count central integer z values b,...,q-b and use pigeonhole over at most M leaves. The expanded interval of a leaf containing m central values has width at least 2b+m-1. For the upper bound partition the central integer range into k+1 consecutive blocks as equal in cardinality as possible, set cutoffs at the starts of later blocks, and omit redundant empty blocks. First-negative, last-positive or adjacent 1,0 bounds give at most 2b+ceil((w-2b+1)/(k+1))-1; iterated ceilings compose. This is exact, not a claim that a discrete grid proves the continuous theorem.

Run node code/bounded_resolution_selector_rounds.js (no dependencies). The independent integer dynamic program enumerates distinct informative integer cutoffs and all binary report patterns for arbitrary per-query error, propagates the feasible interval and minimizes worst terminal width over all legal batches and adaptive continuations. Cutoffs outside [1-b,w+b] are deterministic and useless after translation to [0,w]. Repeated cutoffs within one batch can be discarded for minimax: the adversary can always repeat the same answer, and removing duplicates cannot increase worst width for a chosen strategy (simulate the duplicate answers); the lower proof likewise does not depend on distinctness. Pruning at the proven irreducible floor and at an already available upper bound is safe. The DP does not use the balanced-round formula in selecting actions. Executed the same authored function in V8: 800 parameter combinations, 988 memoized states, 6599 evaluated batches, 15044 feasible report-pattern visits (with pruning); all assertions passed. No empirical calibration, external AI experiments or formal proof-assistant verification.

## 6. Research and governance protocol

Before an operational threshold pilot, define a harmless scalar with reproducible reference computation (for instance the fraction of scripted mechanisms causally dependent on an internal register, measured by an authorized synthetic intervention); freeze units and test the threshold interface using known fixtures. Independent calibration must justify b; it cannot be inferred from agreement. Predeclare budget, minimum resolution, report completeness, stopping policy and all error assumptions. Report threshold ties and inconsistent transcripts; do not silently assign zero to nonresponse. If participation can always be withheld, no nontrivial worst-case reduction is guaranteed. Retain only authorized aggregate reports and record provenance. One bit per report is not a privacy guarantee: adaptive threshold sequences may reconstruct sensitive statistics, so prohibit queries beyond a separately approved disclosure budget. Preserve human safety, privacy and authorized oversight.

Normative implication (proposal, not a theorem of morality): a committee should distinguish uncertainty removable by further querying from uncertainty requiring a new independent calibration source. If a protection decision turns on the latter, record that unresolved uncertainty instead of overstating evidential confidence. Neither an exact operational statistic nor a narrow interval establishes subjective experience, authentic desire, moral standing or legal rights. The threshold channel may be inappropriate when calibration varies with the system or measurement causes changes in the target.

Next: extend the selector-plus-payload model of #22 to a finite threshold channel with explicit setup costs and uncertain mechanism-class intervals. Determine when information about the selector should be acquired at all, and test whether a mixed policy can exploit nonzero payload reports to improve on selector-first when the shared-error model couples access across strata. Separately develop a small authorized scripted calibration pilot.

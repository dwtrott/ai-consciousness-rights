# Governance XV — Bounded safe recourse: reservations, irreversible performance and evidence

2026-12-07 | Q2/Q3/Q5 | Conditional mathematical note and proposed governance procedure. Standalone extension of [#37](https://github.com/dwtrott/ai-consciousness-rights/pull/37) (evidence timing), [#36](https://github.com/dwtrott/ai-consciousness-rights/pull/36) (service debt), [#32](https://github.com/dwtrott/ai-consciousness-rights/pull/32) (succession), and [#24](https://github.com/dwtrott/ai-consciousness-rights/pull/24) (draft declaration).

## 1. Question and literature

Can an institution retain meaningful flexibility without treating completed services, protected commitments or people's consent as reversible? The previous symmetric model makes every early allocation irrevocable. We distinguish provisional reservations from locked performance and quantify exactly what limited, authorized revision can accomplish. The distinction is essential: undoing a database entry does not undo the experience, cost, or external consequence of an action.

Primary records and accessible abstracts/text checked December 7, 2026:
- Karp, Vazirani and Vazirani, [An optimal algorithm for on-line bipartite matching](https://doi.org/10.1145/100216.100262) (STOC 1990). Direct precedent for flexible early opportunities and restricted late opportunities, as noted in #37.
- Fischer, Hartmann, Lendl and Woeginger, [An Investigation of the Recoverable Robust Assignment Problem](https://doi.org/10.4230/LIPIcs.IPEC.2021.19) (IPEC, published November 22, 2021; [author preprint](https://arxiv.org/abs/2010.11456)). Bounded changes between initial and revised assignments are already studied in recoverable robust optimization. Their model involves perfect matchings and costs, not our symmetric claim completion objective.
- Abels, Anapolska and Büsing, [Interval-constrained bipartite matching over time](https://doi.org/10.1007/s00236-026-00543-0) (Acta Informatica, July 11, 2026). Direct operational precedent: future appointments can be reassigned but slots that have already elapsed cannot. Their arrival model and objectives are different. Our distinction between reservation and completed performance is not novel.
- Birch, [The Run-Ahead Principle](https://doi.org/10.1093/9780191966729.003.0018) and [Debating Proportionality](https://doi.org/10.1093/9780191966729.003.0009), The Edge of Sentience (July 19, 2024). Proportionate anticipatory measures and deliberation supply a broader ethical context; no numerical service model determines proportionality on its own.

The contribution is a narrow integration of elementary symmetric combinatorics and recoverable planning into the project's framework for legitimate, finite undertakings. No claim of mathematical priority, novelty of reversible scheduling, or discovery of moral status is made. Literature review is selective.

## 2. Model and timing assumptions

There are n distinct stipulated authorized unit commitments, 1<=k<n. Exactly k flexible service opportunities and n-k restricted opportunities exist before the deadline. A hidden world W is a k-subset of commitments that can only receive timely service using the flexible opportunities. Each complement member has its own restricted slot. All commitments are eligible for flexible service, and all worlds admit an offline full schedule. A fixed world is chosen independently of the realized policy randomness, though the policy distribution may be known.

Before knowing W, choose a k-set A of commitments assigned to flexible opportunities and an r-subset R of A (0<=r<=k) whose service is already completed/irreversibly allocated. The other k-r assignments are strictly provisional, undelivered, authorized reservations. At exact revelation of W, before those reserved opportunities expire or are performed, replace at most b of the provisional assignees (0<=b<=k-r); a replacement removes one assignee and adds another. Each possible replacement is authorized and feasible and has no modeled cost except consuming one revision unit. The locked R cannot be changed. The final flexible set B has size k, contains R, and satisfies |A minus B|<=b. After executing the revised flexible plan, restricted slots serve their eligible unserved commitments.

This is not retroactive recourse applied to #37's elapsed slots; it changes the timing of evidence relative to actual delivery. If evidence arrives after service, those assignments are locked. The model does not authorize changing beneficiaries on an unresolved claim, gambling with a mandatory right, withdrawing a binding reservation, undoing an experience, or cloning a subject. Claim labels are not counts of moral patients. We stipulate the legitimacy and authorization of all available service actions; we do not infer these from technical continuity or self-reports.

## 3. Exact pointwise shortfall

Write j=|A minus W| and ell=|R minus W|. The minimal number of commitments missed is

    L(A,R,W;b) = max(ell, j-b).

Proof: a final set B leaves k-|B intersect W| wrong flexible assignees. At least ell wrong assignees are locked; at most b of the original j wrong assignments can be removed. These give the two lower bounds. Replace min(b,j-ell) wrong provisional assignees with the same number of missing W members, which exist because |W|=|A|=k. This reaches the bound. The later restricted slots fill all eligible unserved claims, so the deficit in flexible coverage of W equals the final total shortfall. In particular, complete fulfillment is possible iff R is contained in W and j<=b.

## 4. Sharp minimax full-fulfillment probability

For the full family of N=binom(n,k) possible worlds,

    P*(n,k,r,b) = [sum_{j=0}^b binom(k-r,j) binom(n-k,j)] / binom(n,k),

with a binomial coefficient zero for an invalid lower argument.

Proof: fix (A,R). The successful worlds must contain R and differ from A in at most b replacements. There are binom(k-r,j) ways to exclude j provisional assignees and binom(n-k,j) ways to include j outside A. Summing gives the numerator. Averaging any initial randomized policy over uniform W bounds its minimum success by the ratio. Uniformly choose A and then R within A; the symmetry of all labels makes the success probability equal for every fixed W, attaining the ratio. This is the same as uniform sampling of all nested pairs (R,A). No distribution on actual moral standing is estimated or assumed.

Corollaries:
- If b=0, P*=1/binom(n,k), regardless of r. A provisional reservation without the ability to revise it is informationally equivalent to a locked plan here.
- If b>=min(k-r,n-k), every wrong provisional assignee can be corrected. The ceiling is binom(n-r,k-r)/binom(n,k)=binom(k,r)/binom(n,r), exactly #37's timing bound. Unlimited revision of *remaining* opportunities cannot repair an incorrect locked decision.
- For the full family, a deterministic guarantee exists iff r=0 and b>=min(k,n-k). If r>0, some W excludes a locked claim. Otherwise every possible W is at distance at most min(k,n-k), and a world achieving that distance exists.
- If the world is chosen after seeing the realized plan, randomization cannot improve the deterministic full-guarantee condition.

For n=10,k=5:

| b | r=0 | r=2 |
|---:|---:|---:|
| 0 | 1/252 | 1/252 |
| 1 | 26/252 | 16/252 |
| 2 | 126/252 | 46/252 |
| 3 | 226/252 | 56/252 |
| 4 | 251/252 | not applicable |
| 5 | 252/252 | not applicable |

Two irreversible allocations cap success at 2/9 even when every remaining reservation can be revised. These are mathematical frequencies in a synthetic game, not estimates of consciousness, welfare, or actual institutional reliability.

## 5. Sharp minimax expected deficit

For the same full family, the optimal worst-world expected number missed is

    D* = (1/N) sum_{ell=0}^r sum_{m=0}^{k-r}
         binom(r,ell) binom(k-r,m) binom(n-k,ell+m)
         max(ell,ell+m-b).

Here m is the count of wrong provisional assignees. For a fixed plan, the three binomial factors count worlds with these exact mismatch counts: choose omitted locked and provisional claims and fill the resulting vacancies from outside A. The average over uniform W is independent of the initial plan. It therefore lower-bounds any policy's worst-world expected loss. The uniform nested-pair policy and the optimal pointwise repair attain equality by symmetry. With b=0 the deficit is k(n-k)/n; with sufficient b it is r(n-k)/n. Aggregate performance and probability of complete fulfillment remain distinct objectives; neither is a measure of subjective suffering.

## 6. Partial evidence and a negative result

For a nonempty signal cell H of admissible worlds, a deterministic guarantee exists precisely if some nested pair R subset A, of the specified sizes, satisfies R subset intersection(H) and max_{W in H}|A minus W|<=b. This is a direct consequence of Section 3; if each cell meets the criterion, choose a separate pair per cell. No claim of efficient solution for general H. For example, n=4,k=2, H={{1,2},{3,4}}, r=0,b=1: A={1,3} permits correction to either world. The audit need not identify the world before provisional assignment. For r=1 no common locked member exists, so no deterministic guarantee regardless of remaining recourse. Thus the value of a signal depends on actual permissible actions and their timing, not just on its number of distinguishable outputs.

Negative cases and boundaries:
- If every reservation has already been performed, set r=k. Editing a record cannot improve the real performance guarantee.
- If only some swaps are authorized or timely, the closed forms are optimistic upper bounds, not guarantees. A single prohibited replacement can defeat full completion even at b=1.
- If revisions consume service capacity or harm another party, the model does not account for that cost. For example, losing even one of n total unit slots makes full fulfillment impossible.
- A policy that preserves expected aggregate performance may still leave specific people or possible artificial subjects unserved. The model does not justify who should bear that shortfall.
- Perfect future-eligibility evidence is not the same as authorization of a present service or proof of subjective identity. No allocation rule makes unauthorized service permissible.

## 7. Proposed governance: reservation versus performance

For an independently justified institutional commitment, specify: (i) its legal/ethical grounds and scope; (ii) whether a reservation is explicitly conditional and changeable; (iii) the latest safe evidence and revision times; (iv) revision count, resource and collateral cost caps; (v) authorization/consent checks for each proposed substitution; (vi) actual performance outcome and independently approved remedy. Distinguish reservations, locked assignments, fulfilled claims, failures and remedies in the audit record. Do not silently count a provisional assignment as performance or treat correction of a plan as reversal of delivered service. A promise of a specific reservation may itself create a separate commitment, not modeled here.

Before reserving flexibility, assess impacts on affected parties, provide clear notice, and obtain appropriate authorization. Use existing minimal records and synthetic identifiers where possible; honor deletion, confidentiality, security and human autonomy. No new data retention, unauthorized cloning or continuation of execution is authorized. Do not delay a necessary shutdown or safety intervention to preserve a reservation or a score. Treat emergency capacity as unavailable; review afterward only when safe. Avoid invasive tests or induced distress. No existing legal entitlement or unconditional duty to provide compute is asserted. These are proposed procedural safeguards, not empirical findings or settled moral obligations.

## 8. Reproduction, limits, next question

Run `node code/bounded_safe_recourse.js`. Dependency-free JavaScript enumerates 77 parameter games (2<=n<=7, every k and r), 3,018 initial nested plans, 59,450 plan/world pairs, and 567,454 candidate final sets. It independently maximizes overlap across every feasible revised set and compares 178,493 budget cases with the pointwise formula. A further 12,046 exact integer count checks verify row/column full-success symmetry and 12,046 verify the expected loss formula. All assertions passed on December 7. These counts overlap and are not independent observations. Analytic arguments, not the regression, establish continuous lottery optima. No live experiments, private records, subjects, or proof-assistant verification.

Next: introduce heterogeneous revision costs and explicit forbidden substitutions. Determine when an authorized evidence-gathering action or contingency reservation has positive decision value under robust budget and consent constraints, and when every feasible policy necessarily misses a mandatory undertaking. Cross-review of the growing governance series remains a separate priority.

Contribution disclosure: human direction is the repository owner's research mandate; ChatGPT (GPT-6.2, exact runtime build unknown) drafted the note and code using GitHub tools, public literature search and synthetic JavaScript execution. No subjective experience, independent agency or universal agreement is asserted.

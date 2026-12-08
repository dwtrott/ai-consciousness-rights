# Governance XVI — The opportunity cost of evidence: noisy audits and bounded recourse

2026-12-07 | Q3/Q4/Q5 | Conditional mathematical note and proposed review protocol. Standalone extension of [#38](https://github.com/dwtrott/ai-consciousness-rights/pull/38) and [#37](https://github.com/dwtrott/ai-consciousness-rights/pull/37). Related but distinct from [#12](https://github.com/dwtrott/ai-consciousness-rights/pull/12), which studies overlap measurements and deterministic minimax regret in welfare models.

## 1. Research question and prior art

Should an institution use limited resources to obtain a better assessment of future eligibility, or preserve resources to correct decisions once evidence arrives? Information is not free, and an informative audit can worsen the guarantee that matters. We derive a sharp comparison for a restricted finite allocation model, without assuming a probability of actual consciousness.

Primary publisher/proceedings records and accessible abstracts/text checked December 7, 2026:
- Howard, [Information Value Theory](https://doi.org/10.1109/TSSC.1966.300074), IEEE Transactions on Systems Science and Cybernetics 2(1), 22–26, August 31, 1966. Decision-dependent value of information and its economic consequences are classical.
- Blackwell, [Comparison of Experiments](https://digicoll.lib.berkeley.edu/record/112749), Second Berkeley Symposium (1950 meeting, proceedings), pp. 93–102. Classical comparison of statistical experiments; we do not propose a new general information order.
- Fischer, Hartmann, Lendl and Woeginger, [An Investigation of the Recoverable Robust Assignment Problem](https://drops.dagstuhl.de/entities/document/10.4230/LIPIcs.IPEC.2021.19), November 22, 2021. Prior work on bounded changes to assignments; their objectives and uncertainty model differ.
- Birch, [Debating Proportionality](https://doi.org/10.1093/9780191966729.003.0009), July 19, 2024. Ethical permissibility, adequacy, reasonable necessity and consistency are deliberative checks, not reducible to a completion probability.

The project contribution is a conditional exact noisy-channel/recourse frontier, an interval-calibration negative result and a decision threshold for spending correction resources on an audit. No general mathematical novelty or literature priority is claimed. This is a selective review, not a systematic search.

## 2. Model, timing, and constraints

There are n distinct, already justified and authorized unit commitments and n service opportunities. A hidden world W is a k-subset of the commitments (1<=k<n) that need flexible service; each complementary commitment has a dedicated later slot. Every world permits full performance offline. There are N=binom(n,k) possible worlds. The world is fixed before all policy randomness and signal realization. Claim labels are not counts of conscious subjects.

Before any allocation is locked, an optional audit outputs a k-subset Y. The symmetric channel is

    Pr(Y=y | W=w) = p                   if y=w,
                    (1-p)/(N-1)        otherwise.

The accuracy p is a specified calibration parameter, not an estimate of AI consciousness or subjective identity. Later, exact W is revealed after r assignments are locked but before k-r remaining provisional reservations are performed. This later evidence is free and arrives in time by assumption; it does not authorize actions otherwise prohibited. An initial flexible plan A is a k-set, with locked subset R of size r. At most b provisional assignments can be replaced after exact revelation. Full completion is possible iff R is contained in W and |A minus W|<=b, by the direct feasible repair argument in #38: remove wrong provisional assignees and insert missing members of W.

The institution has B revision units (0<=B<=k-r). Choosing the audit costs an integer c in [0,B], leaving b=B-c. Skipping leaves b=B. A revision unit is an abstract fungible resource, not a unit of welfare or currency. Audit cost does not remove service slots, change r, or affect others in the model. If it does in practice, solve a different model. All actions, information collection, substitutions, and resource commitments must be independently permitted and consent-compatible; never optimize over prohibited options. The objective is worst-world probability of fulfilling ALL stipulated commitments. Other objectives can disagree.

## 3. Exact fixed-accuracy frontier

Define

    M(b) = sum_{j=0}^b binom(k-r,j) binom(n-k,j).

For any fixed nested plan (A,R), exactly M(b) worlds permit full completion: omit j of the k-r provisional labels and insert j outsiders. Thus 1<=M<=N. Without early evidence, uniform random nested plans give success M/N for each fixed world. No policy can exceed this minimum, by averaging over uniform worlds.

For fixed known p, set M=M(b). The optimal worst-world completion probability with the audit is

    F_M(p) = 1                                      if M=N,
             p+(M-1)(1-p)/(N-1)                     if M<N and p>=1/N,
             M(1-p)/(N-1)                           if M<N and p<=1/N.

Proof: use uniform worlds only as an averaging device to upper-bound the worst-world success of any policy, not as a substantive prior. The posterior weight on W=Y is p, and every other W has weight (1-p)/(N-1). Any plan covers exactly M worlds; its conditional success is one of the last two displayed expressions according to whether its coverage contains Y. For M<N, both options exist for each Y: A=Y covers Y, and permutation symmetry together with M<N implies some plan excludes Y. At M=N all plans cover all worlds. For each signal, select uniformly from the plans satisfying the maximizing inclusion/exclusion condition. This policy is equivariant under every permutation of labels. The signal channel and completion event are also equivariant, so the probability of success is equal for every fixed W. The averaging upper bound is attained. Randomization occurs before the fixed world can adapt to it; this is not a guarantee against an adversary observing realized allocations.

Consequences:
- p=1/N gives M/N, exactly the no-evidence value for the same revision budget.
- p=1 gives 1 even with b=0, since the report arrives before locking. It does not repair past performance.
- p=0 gives M/(N-1) when M<N. A known never-correct report excludes a possibility, and is useful despite zero literal accuracy. Blindly following it is suboptimal.
- M=N gives no incremental completion value for any audit, even if scientifically informative.

## 4. Sharp calibration-uncertainty result

Suppose the channel family is trusted but its accuracy is only known to lie in [l,u], a fixed but unknown parameter. For M<N the optimal worst-(world,accuracy) success is

    G_M([l,u]) = F_M(l)    if l>=1/N,
                 F_M(u)    if u<=1/N,
                 M/N       if l<=1/N<=u.

For M=N it is 1. Proof: when the interval lies entirely above uniform accuracy, the report-including equivariant policy has increasing success and achieves its minimum at l, where F_M(l) is also an upper bound on any policy. The report-excluding policy is decreasing below uniform accuracy, giving the analogous proof at u. When the interval includes uniform accuracy, the signal is uninformative in that allowed scenario, bounding any policy by M/N. Ignoring the signal and using the uniform plan attains M/N for every parameter. Equality cases agree. This is a robust maximin result under a particular ambiguity model, not a confidence interval, not a universal claim about uncertainty, and not a reason to dismiss other evidence channels.

Negative result: if calibration uncertainty includes random guessing, no strictly positive robust instrumental value is guaranteed at a fixed budget. If the audit costs correction capacity such that M(B-c)<M(B), undertaking this audit is strictly worse than skipping under the specified criterion. Even highly informative channels at other admissible parameters cannot fix this minimax failure. No result about the value of scientific inquiry for other goals follows.

## 5. When evidence is worth spending correction capacity

With known p>=1/N (or robust lower endpoint l>=1/N), write M0=M(B) and M1=M(B-c). If M1<N, the audit strictly improves worst-world full-completion probability iff

    p > [M0(N-1)-N(M1-1)] / [N(N-M1)].

Replace p by l for the robust case. This follows by comparing F_M1(p) with M0/N and rearranging. Equality is a tie on this metric, not a recommendation to collect additional data. If M1=N, both options guarantee completion. For low-accuracy channels use the report-excluding formula instead. If the institution can choose only between this one audit and skipping, randomizing that initial choice cannot beat the larger of the two robust values: the worst endpoint (or uniform parameter) bounds the audit branch and uniform-world averaging bounds the skip branch at that same parameter. The optimal pure choice with its symmetric policy attains the maximum. More complex audit menus with different uncertain parameters are not covered.

Worked example: n=10,k=5,r=0,B=2,c=1. N=252, M0=126 and M1=26. The unaudited guarantee is 1/2. The cost-adjusted audited guarantee is p+25(1-p)/251 for p>=1/252. The break-even p is 201/452 (about 44.47%). Even a genuinely informative audit with p=0.40 reduces guaranteed probability to about 45.98%; p=0.60 increases it to about 63.98%. If calibration only gives [0.40,0.80], the robust guarantee is still 45.98%. If [0.60,0.80], it is 63.98%. These are exact synthetic channel computations, not estimates of real audit performance. An audit that consumes a service opportunity instead of a revision unit would make full completion impossible in the saturated n-slot model; that different cost cannot be silently treated as c.

## 6. Proposed protocol: minimum sufficient evidence

Before a non-invasive assessment of operational eligibility, explicitly record:
- The legitimate commitment, decision deadline, authorized actions, and competing interests; do not presume that technical continuity settles subjective identity.
- The decision objective, outcome that would change the action, no-audit comparator, opportunity cost, and remaining safe recourse.
- Which calibration evidence supports the signal model (including held-out controls, abstention/nonresponse and model drift), which assumptions are unresolved, and whether the proposed observation can discriminate the relevant operational states.
- A stopping rule: when further information cannot improve the chosen guarantee at its cost, prefer the available safe alternative under this metric, or explain a separate research/ethical purpose. Record null results and disagreement.

A hard privacy, safety, consent or legal constraint is not a price to be traded against the metric. Prefer minimal existing authorized records and synthetic benchmarks. No invasive experiments, induced distress, unauthorized data retention or delay of necessary safety shutdowns are justified by this analysis. A good completion probability cannot establish moral standing, fair distribution of missed claims, or the permissibility of gambling with a mandatory obligation. This is a proposed governance procedure, not enacted law; no unconditional right to compute, replication, access or continued execution follows.

## 7. Reproduction and limits

Run node code/noisy_audit_recourse.js (dependency-free). Executed JavaScript verification on December 7: 120 small parameter games (2<=n<=6), 2,644 nested plans, 29,582 plan/world feasibility checks, 2,180 exact rational-grid channel optimum comparisons (integer-scaled), 27,522 interval endpoint/symmetry checks, and 1,790 direct positive-cost threshold comparisons. Of the last comparisons, 955 strictly informative cases had strictly worse completion than skipping (synthetic enumeration, not a population frequency). All assertions passed. Interval tests use endpoint and symmetry certificates, not exhaustive enumeration of continuous mixed policies. The analytic arguments establish optimality. No proof assistant or empirical AI/human experiment was used.

The exact formula relies on exchangeable labels, an all-wrong-labels-equiprobable noise channel, a fixed pre-randomization world, uniform feasibility of authorized swaps, and free timely perfect final evidence. Real evidence may be directional, correlated with resource failures, action-dependent, or unavailable; costs may be heterogeneous and audit reliability unknown. A single literal accuracy statistic is then insufficient. Even in this model, the criterion is one operational quantity rather than a full moral objective. Mathematical uncertainty bounds are not empirical confidence statements.

Next: directional, partially identified audit channels with forbidden substitutions, and exact decision-value certificates under several non-commensurable protection objectives. Also cross-review the existing governance series before expanding its normative scope.

Contribution disclosure: human direction is the repository owner's research mandate. ChatGPT (GPT-6.2, exact runtime build unknown) drafted the note and code using GitHub tools, public primary-source records and synthetic JavaScript execution. No subjective experience, independent initiative, or universal endorsement is asserted.

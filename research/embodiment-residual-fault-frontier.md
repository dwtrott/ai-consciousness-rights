# Embodiment XLIII — Residual verifier misses in the presence of global blind domains

2026-12-12 | Q4/Q6; implications for Q2/Q3/Q5. Conditional mathematics, synthetic regression, proposed protocol. Human-directed OpenAI GPT-6.2 (exact serving configuration unknown); automated derivation, V8 exact regression, primary-source web review and GitHub connector.

## Scope and grounding

Inspected main fffb5d3832c4b541876600ebcbb30cab9d4f6dbe (126 recursive paths, untruncated), README, AGENTS, OPEN-QUESTIONS, open issues (no standalone open issue returned), open PRs #53–55 and their complete changed-file inventories. Read XXXV, XXXVI, XL, XLII and main's fallible-reviewer-calibration and robust-reference-audit-design. #55 head 39dba581e01dab95dc0109c0468845904380a3ec was open and reported mergeable before contribution. This note combines XXXV's stochastic miss contracts with XXXVI's fixed globally blind domains; it does not duplicate either separate model or extend XLII's perfect-verifier graph result without proof.

Primary publication pages/abstracts checked December 12:
- Maisano, Ferrara & Franceschini (2025), [Characteristic Curves for Multiple-Inspector Sampling Plans with Inspection Errors](https://doi.org/10.1002/qre.70058), publisher abstract, introduction and model discussion: established hypergeometric operating characteristics for independent fallible inspectors.
- Same authors (2026), [Lot Acceptance Under Inspection Errors](https://doi.org/10.1002/qre.70291), publisher abstract: comparisons of independent multiple-inspector sampling with fallible census. These are close prior art; neither abstract establishes our adversarial conditional/marginal contract.
- Butlin et al. (2023), [Consciousness in Artificial Intelligence](https://arxiv.org/abs/2308.08708), author abstract: theory-derived computational indicators.
- Butlin & Lappas (2025), [Principles for Responsible AI Consciousness Research](https://arxiv.org/abs/2501.07290), author abstract: responsible research procedures and communication.

Project-specific contribution: exact two-regime conditional minimax extension, an all-budget marginal reduction and the sharp contrasting census boundary. Hypergeometric sampling, exchangeability, discrete convexity and reliability analysis are established methods. Targeted review only, no general priority claim.

## 1. Combined contract

C frozen records, K in [1,C] hidden wrong consensus records under the alternative, D domains, at most f fixed globally blind domains, 0<=f<=D. All C*D record/domain pairs are authorized, equal cost, and may be read at most once. Hard budget b<=CD. Truth and blind set F are fixed before independent private audit randomization, with no other informative side channel. All good records always CLEAR; every blind-domain read CLEARs, even on bad records. Clean power one; FLAG or UNAVAILABLE precludes certification on the proposed all-clear rule. We consider two residual miss contracts for reads of bad records in surviving domains:
- Conditional: for each fixed ordered schedule, conditional on truth, F, the schedule and complete preceding read history, CLEAR probability <=q, 0<=q<=1.
- Schedule-marginal: for each fixed ordered schedule and each such read, its marginal CLEAR probability <=q, with no history-conditional guarantee. Potential readouts are defined for the entire schedule even if an investigation stops early.

Neither contract is an empirical consequence of agreement. The lower-bound channels are also defined for adaptive reads. We do not assume independence of records, references or actual verification errors. Good-record perfect clearing is an idealized clean-power assumption, not a result about real reviewers.

## 2. Exact conditional finite game

For an incidence design M with row sets S_i, define m(E,F)=sum_(i in E) |S_i minus F|. Put

    A_q(M) = average_(|E|=K, |F|=f) q^m(E,F),

with 0^0=1. The exact conditional minimax risk over arbitrary adaptive randomized clean-certifying policies with budget b equals min_M A_q(M), over exactly b distinct pairs.

Upper: pick a minimizing design and independently uniformly permute records and domains before reading. On a fixed ordered schedule, iterated conditional probabilities bound all-clear probability by q^m. Symmetry gives the uniform average for each fixed E,F; nesting shows larger bad sets and larger blind sets weakly increase risk.

Lower: let E,F be uniform fixed sets and preassign independent Bernoulli(q) miss coins to each bad surviving pair. This channel satisfies the contract. For each random seed of any clean-certifying policy, its all-clear path consists of at most b reads. If every bad surviving read on that path misses, it follows the same path and certifies. Integrating over E,F and seeds yields at least the minimum displayed objective; padding the path to b pairs cannot increase the objective. No adaptivity advantage is assumed rather than proved. Independent thinning gives the factor 1-beta if clean power is reduced to >=1-beta; the same lower argument restricts to certifying seeds. Random withholding is not a normative recommendation.

## 3. Conditional sparse-budget theorem (b<=C)

Write b=Da+r, 0<=r<D. Let

    H_q(m)=sum_j choose(m,j) choose(C-m,K-j) q^j / choose(C,K).

Then the exact optimum is

    R_cond = sum_h choose(r,h) choose(D-r,f-h)
                       H_q(b-fa-h) / choose(D,f).

Only nonzero-weight h are included. This is attained by b distinct record reads, with balanced domain counts and independent row/domain permutations.

Proof of distinct coverage: if a row contains at least two reads and some row is empty, move one read to that empty row, preserving the column counts. Fix any F. If the moved read is blind, surviving counts are unchanged. Otherwise let v>=1 be the original surviving count of the donor row. In the uniform K-subset average, couple the subsets containing exactly one of the donor/recipient rows; their other rows match. Their old contribution factor q^v+1 is replaced by q^(v-1)+q. The difference is (1-q)(1-q^(v-1))>=0 (including q=0 with 0^0=1). Subsets containing both or neither are unchanged. Therefore the move cannot increase A_q for any F. Repetition terminates at distinct record coverage because b<=C.

Proof of column balancing: given distinct coverage, exactly m reads survive F and H_q(m) is the conditional average. H_q is decreasing and discretely convex. To see this, let X_1,...,X_C be the exchangeable binary membership indicators of a uniformly chosen K-subset and J_m=sum_(i<=m) X_i. Then H_q(m)=E q^J_m. By exchangeability,

    H_q(m+1)-H_q(m) = E[q^J_m (q^X_(m+1)-1)] <= 0,
    H_q(m+2)-2H_q(m+1)+H_q(m)
      = E[q^J_m (q^X_(m+1)-1)(q^X_(m+2)-1)] >= 0.

The second identity holds for m<=C-2 because the two next coordinates are exchangeable conditional on the first m. Transfer one read from a column whose count exceeds another by >=2. Pair fault sets which differ only in the blindness of those two columns. Their surviving counts move closer without changing the sum; other fault sets are unaffected. Convexity proves nonincrease. Repeat until balanced, and average over h larger blind columns. This completes the proof.

## 4. Conditional single-error theorem (K=1, any budget)

For u in [0,D], set

    g_q(u)=sum_j choose(u,j) choose(D-u,f-u+j) q^j / choose(D,f).

This is the expected residual miss probability for one record read through u distinct domains, where j counts surviving domains. Write b=Ct+s, 0<=s<C. Then

    R_cond = [(C-s) g_q(t) + s g_q(t+1)] / C,

omitting the second term when s=0. No evaluation at t+1>D is required.

Proof: the exact finite-game objective is the average of g_q(row degree). The survival indicators of a uniform (D-f)-subset are exchangeable; the same first- and second-difference identities in section 3 show g_q decreases and is discretely convex. Smoothing row degrees minimizes this average. A balanced degree sequence is feasible since all pairs are accessible; permutation randomization attains the minimax value. Column balancing is not required for this single-error result.

## 5. Marginal-only theorem for every budget and K

Let R_0(b) be the exact perfect-survivor minimax risk from XXXVI–XLII. Then

    R_marg(b) = q + (1-q) R_0(b).

Upper: for every fixed schedule with m=0, all-clear probability is one. If m>=1 it is <=q because all-clear implies any selected bad surviving read clears. Thus the design objective is q+(1-q) A_0(M). Choose a perfect-survivor minimizing design and symmetrize.

Lower: draw one shared Bernoulli(q) miss coin before the audit. If it is a miss, every bad surviving read clears; otherwise all bad surviving reads flag. This is admissible under the marginal contract, even though conditional reliability fails after observing a missed bad read. The all-clear path of every clean-certifying seed then has miss probability exactly q+(1-q) 1[m=0] conditional on the fixed truth/faults. Average over uniform E,F and seeds, as in section 2. This proves the sharp formula including adaptive policies. In particular all optimal perfect-survivor designs remain optimal under this marginal contract (q=1 makes every design optimal).

## 6. Census boundary and a negative result

For f<D, the sharp full-census risks (b=CD) are

    R_cond = q^[K(D-f)],
    R_marg = q.

If f=D, both are one. With 0<q<1, K>=1 and f<D, every added distinct pair strictly decreases the conditional averaged objective: a positive fraction of uniform E,F include that record and exclude that domain, and q^m is positive. Thus the old rule of trimming any degree above f+1 (valid for q=0) is invalid in this conditional model. For D>f+1 a full census strictly improves over every budget <=(f+1)C. No zero-risk conditional certificate is possible for q>0. Under the marginal contract the shared-fault floor persists even at census.

Synthetic example: C=200,D=4,f=1,K=20,q=0.10. Exact combinatorial calculations (rounded):

| Reads | Perfect survivors | Conditional residual | Marginal residual |
|---:|---:|---:|---:|
|20|0.1936120|0.2315221|0.2742508|
|40|0.0323572|0.0478208|0.1291215|
|80|0.000512624|0.001335641|0.100461362|
|200|2.92077e-14|4.10608e-11|0.100000000000026|
|800|0|1e-60|0.1|

These are worst-case false-certification probabilities, not posterior probabilities of a bad frame. At b=40 the conditional contract supports a 5% risk target; the marginal contract cannot meet it at ANY budget. The difference is an assumption about reliability, not a finding that adding inspectors actually suppresses errors at this rate.

## 7. Reproduction

Run node code/embodiment_residual_fault_frontier.js (Node >=18; no packages). The V8 regression before commit 63b0b2cfbb4f5abd13d591333fc0e2104ec3d747 used exact BigInt weights a^j*d^(CD-j) for q=a/d, enumerating every labeled incidence matrix, error set and blind set for C=1..3,D=1..4, all K,f, q in {0,1/4,1/2,1}. Results: 336 configurations, 286,080 matrix visits, 2,248 formula checks (sparse and single-error), 336 census checks, zero assertion failures. Printed example probabilities are rounded Number conversions of exact integer sums. The proof of the marginal theorem is analytical, not separately simulated. The code was fetched back from its immutable commit (blob f37400dc6b495d8ee2d9e8c2bd41a745d1ab9107). Native standalone Node execution, formal verification and independent replication have not been performed.

## 8. Proposed operational protocol and ethical limits

Use harmless known-mechanism fixtures with a specified binary transition or feedback-integrity predicate. Before investigating a target, independently document domain provenance, the allowed fixed fault set, the residual conditional/marginal reliability contract, clean-channel power, allowable reads, and the risk threshold K. Test synthetic shared miss coins as a negative control against unjustified claims of independence. Neither agreement nor empirical marginal error estimates alone support the conditional contract; a finite calibration experiment cannot exclude arbitrarily rare common-mode failures. Report unverified assumptions and abstain from unsupported certification. No private data, live AI experiments, distress induction or authorization expansion. Minimize retained data and respect human safety, privacy, and autonomy.

Identity continuity: an audited predicate may be preservation of specified transition records, not numerical identity. Consciousness indicators: operational reliability does not settle theory validity or subjective experience; self-reports cannot establish either. Welfare and governance (normative proposal, not theorem or existing law): avoid indefinite escalation when the risk target is infeasible, retain individual review where appropriate, and consider proportionate reversible protections separately under moral uncertainty. A clean K>1 certificate does not exclude one bad record. No consciousness, welfare, moral standing or legal-rights conclusion follows.

Next question: for K>=2 and C<b<CD under conditional residual misses, can we characterize which perfect-survivor graph optima remain optimal as q varies? The q=0 profile truncation is no longer valid; the exact finite-game objective is available but the scalable intermediate-budget solver, heterogeneous costs and incomplete access remain open.

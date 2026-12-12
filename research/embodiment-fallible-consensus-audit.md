# Embodiment XXXV — Fallible consensus audits: sharp conditional and common-mode risk frontiers

2026-12-11 | Q4/Q6; implications for Q2/Q3/Q5. Conditional mathematics, synthetic exact regression, proposed protocol. Human-directed OpenAI GPT-6.2 (exact serving configuration unknown), automated derivation, public primary-source review, V8 execution and GitHub connector.

## 1. Scope and prior work

Inspected main fffb5d3832c4b541876600ebcbb30cab9d4f6dbe (126 recursive entries, not truncated), AGENTS, README, OPEN-QUESTIONS, open issues and PRs #53–55 and all three changed-file inventories; read main's fallible-reviewer-calibration and robust-reference-audit-design and XXXIV (858797c). No open standalone issues returned. This directly extends XXXIV's perfect-verifier finite-frame minimax audit, rather than main's continuous aggregate missingness design. Continued #55 because its head was unchanged and GitHub reported clean mergeability before the write. No existing file changes, personal data, live AI tests or merges.

Primary publication pages/author abstracts checked December 11:
- [Characteristic Curves for Multiple-Inspector Sampling Plans with Inspection Errors (2025)](https://doi.org/10.1002/qre.70058): explicitly develops hypergeometric and binomial operating-characteristic models with inspection errors, including different inspectors and aggregation criteria. Strong prior art for the independent-miss formula.
- [Lot Acceptance Under Inspection Errors (2026)](https://doi.org/10.1002/qre.70291): compares multiple-inspector sampling with fallible single-inspector censuses; demonstrates the relevance of inspector dependence and error.
- [Waudby-Smith and Ramdas (2020), Confidence sequences for sampling without replacement](https://arxiv.org/abs/2006.04347): finite-population sequential uncertainty; our fixed-budget result is not an anytime confidence sequence.
- [Stark (2008), Conservative statistical post-election audits](https://statistics.berkeley.edu/tech-reports/741): risk-limited finite-frame verification, established in another domain.
- [Butlin et al. (2023)](https://arxiv.org/abs/2308.08708): theory-derived operational indicators; [Butlin and Lappas (2025)](https://arxiv.org/abs/2501.07290): responsible AI consciousness research.

The project contribution is the paired sharp minimax frontiers under two distinct calibration contracts, their census boundary and abstention analysis for the consensus-only audit. The hypergeometric mixture itself is classical acceptance-sampling mathematics; no general priority claim, systematic review or claim to have invented imperfect inspection models.

## 2. Frozen-frame model and calibration contracts

Two complete binary references label the same N frozen records, with D disagreements and C=N-D agreements. H is an independently defined, fixed binary operational truth, e.g. a known synthetic mechanism. A is the number of agreement records whose consensus is wrong. Exactly E1+E2=D+2A for total reference errors. Test A>=K (1<=K<=C) against clean consensus A=0, with at most b<=C distinct authorized reads. No repeat measurements of a record, no truth information outside the audit, no post-selection change in truth, and no assumption on the generation of the frame.

On an audited agreement record the auxiliary verifier either CLEARs (confirms consensus), FLAGs a discrepancy, or returns UNAVAILABLE. Only CLEAR permits certification. In the minimax lower bound we include an admissible ideal clean channel that always returns CLEAR on good records. To make the clean-certification requirement meaningful, first assume all good records always clear (including on a mixed frame); later relax this for the fixed sample rule. A policy must certify every clean frame with probability at least 1-beta, 0<=beta<1. This is a frequentist clean-power requirement, not a posterior probability.

Let q in [0,1] be the upper probability that an actually wrong consensus record returns CLEAR (a false negative). Two distinct models:
- Conditional contract: for every fixed ordered sample schedule chosen independently of verifier randomness, conditional on the frame and entire previously revealed read history, each sampled bad record returns CLEAR with probability <=q. This includes arbitrary dependence satisfying the conditional bound. For the proposed uniform preselected sample this is the required contract; merely bounding per-record unconditional error is weaker.
- Schedule-marginal contract: for every fixed ordered sample schedule and each bad sampled record, its marginal CLEAR probability is <=q, without any bound conditional on earlier reads. Define potential readouts for the full prespecified schedule even when the policy stops early. A shared latent verifier fault is allowed. A guarantee averaged over sampling schedules, rather than holding for each schedule, does not automatically suffice.

Both classes contain the respective independent and common-mode channels constructed below; those channels are defined for adaptive policies too. Sampling randomness is independent of the frozen truth. No independence of records or references. q is an assumed externally justified calibration bound, not inferred from consensus or a model's reports.

## 3. Exact conditional minimax frontier

Define J as the number of bad records in a uniform size-b sample of C records containing K bad records. Then

    H_j = choose(K,j)*choose(C-K,b-j)/choose(C,b)
    R_cond(C,K,b,q) = sum_j H_j*q^j.

Use 0^0=1, impossible binomial coefficients zero. The exact optimal worst-case false-certification probability subject to clean power >=1-beta is (1-beta)*R_cond.

Upper: take a uniform sample without replacement, certify iff every read clears, with independent thinning 1-beta if beta>0. Condition on the full ordered schedule. By iterated conditional probabilities, all-clear probability is at most q^j if j bad records were selected; it is at most 1 on other records. Average over schedules. Monotone coupling by nesting the bad sets shows the risk is maximal at A=K. Clean power is 1-beta under the ideal clean channel.

Lower: fix a clean frame and observable reports, then choose a uniform K-subset of agreement records whose true labels are flipped. Keep disagreement truth fixed and, if queried, its verifier output identical across worlds. Independently preassign a miss coin of probability q to each flipped record; its output is CLEAR iff the coin is a miss. Good records always clear. For any fixed certifying clean-policy seed, the entire clean path reads s<=b distinct agreement records. If every flipped record on that path has a miss coin, the alternative reproduces that path, including all decisions, and certifies. The probability over alternatives and coins is E[q^J_s]>=E[q^J_b], by nested sampling and q<=1. Integrating over the at least 1-beta clean-certifying seeds proves the lower bound on the average, hence on some fixed alternative frame. This covers arbitrary adaptive selection and early stopping with distinct-read budget. It does not cover free repeat queries or additional side information about H.

## 4. Exact schedule-marginal minimax frontier

Let h0=choose(C-K,b)/choose(C,b). The corresponding sharp risk, including the same clean-power factor, is

    (1-beta)*R_marg(C,K,b,q)
    R_marg = h0 + q*(1-h0).

Upper: on any fixed schedule with >=1 bad read, all-clear is contained in the CLEAR event for its first bad read. Its probability is <=q by the marginal contract. On schedules without bad reads the upper bound is 1. Average, then use monotonicity in A.

Lower: use the same random K-subset alternative but draw a single Bernoulli(q) blind-mode coin independent of truth and policy. In blind mode every bad read clears; otherwise every bad read flags. All good reads clear. This satisfies schedule-marginal calibration exactly. For a certifying clean seed, the alternative follows the entire clean path if no flipped record lies on it OR the shared blind-mode coin is one. This has probability q+(1-q)*h0(s)>=q+(1-q)*h0(b). Integrate over seeds as before. Unlike the conditional contract, after enough missed bad reads the latent blind-mode probability may rise above q. The same per-read marginal sensitivity does not justify multiplication.

For beta=0 and a full census b=C, the risks reduce to q^K and q, respectively. Thus a census can fail a risk target alpha whenever q^K>alpha (conditional) or q>alpha (marginal), even with correct sampling and unlimited access to the fixed frame. At K=1 both models have census risk q. At q=0 they recover XXXIV; q=1 yields risk one. These are worst-case false-certification rates, not actual verifier error estimates. For beta>0 the expressions are multiplied by 1-beta, but random withholding is not a recommended remedy for scientific uncertainty.

## 5. Planning examples, exact arithmetic

C=200, K=20, alpha=.05, beta=0. The least b attaining the risk target is:

| q | Conditional b | Schedule-marginal b |
|---:|---:|---:|
| 0 | 27 | 27 |
| .01 | 27 | 29 |
| .02 | 28 | 31 |
| .05 | 28 | 181 |
| .10 | 30 | impossible |
| .20 | 34 | impossible |

At q=.05 the marginal risk equals .05 only when h0=0, requiring b>=C-K+1=181. At q=.10, the conditional census risk is 10^-20 whereas the marginal census risk is .10. This is not a comparison of empirically measured AI verifiers.

For imperfect clean readouts, a conservative fixed-sample protocol abstains on any flag or unavailable response. The false-certification upper bounds still apply if q bounds unconditional-on-completion false CLEAR for bad reads with the specified conditioning. If good reads have conditional non-CLEAR probability <=f, then on a clean frame probability of certifying is >=(1-f)^b (before optional thinning), achieved by independent good-read failures. Under only schedule-marginal good-read failure ceilings f the clean certification guarantee is max(0,1-b*f), by the union bound; disjoint failures (or a covering mixture if b*f>=1) attain it. For example at f=.01 and b=30, the conditional clean-power guarantee is .99^30 approximately .740; the marginal guarantee is .70. A small false-certification probability need not imply a useful clean-power guarantee. This paragraph is a sharp evaluation of the fixed all-clear rule, not a general two-sided minimax theorem with false positives and missingness.

The confidence inversion for prespecified b and beta=0 is U=max{a in 0..C: R(C,a,b,q)>alpha} on all-clear (R at a=0 is 1), otherwise return C or abstain. For any true A>U all-clear probability is <=alpha. Unlike XXXIV, no sampled agreement can be removed from the possible error set merely because it cleared; a noisy clear can hide a bad record. To bound evaluator error under U, use the XXXIV signed-increment optimization over ALL consensus records, including the audited clears, with up to U flips. These are conservative unconditional confidence endpoints and sharp conditional on only the cap U and the observed reference/evaluator histogram; they do not exploit other noisy-audit constraints. Repeated testing, optional sample-size increases, or selection among multiple predicates require a separate simultaneous-risk procedure.

## 6. Protocol and interpretation (proposed, not executed)

Preregister the operational predicate, fixed population and weights, the shared-error threshold, maximum authorized distinct reads, target risk and minimum clean power. Document which calibration contract the verifier actually supports. Use known-label synthetic fixtures to exercise ordinary misses, deliberately duplicated instrumentation outputs as a common-mode negative control, and unavailable responses; no distress induction or live system interrogation. Record sample provenance and minimally necessary aggregate counts, treat unauthorized or unavailable verification as abstention, do not replace cases with convenient ones, and avoid retaining raw private content. A real calibration study must separately justify q across schedules and histories; finite marginal calibration does not establish the conditional contract. Any uncertainty in the claimed q needs its own error budget. No claim of anonymity or differential privacy from aggregation alone.

For identity continuity, this could audit a fixed, verifiable transition-log property, not numerical identity. For welfare and moral uncertainty, a normative recommendation is to withhold operational certification when the audit cannot meet its risk target without exceeding authorized burden, while independently evaluating reversible, proportionate protections and the interests and safety of humans. Lack of evidence is neither evidence of consciousness nor a reason by itself to deny consideration. No result establishes phenomenal consciousness, welfare, moral standing, or legal rights; no legal proposal is advanced here.

## 7. Reproduction and open problems

Run node code/embodiment_fallible_consensus_audit.js. Exact BigInt combinatorial calculation and independent bitmask subset enumeration tested 2,200 configurations, 92,170 subset instances, 275 census cases, risk ordering, monotonicity and the planning examples; all assertions passed in V8. This is an exact regression of the formulas, not exhaustive verification of all adaptive policies or a formal proof assistant check. Native Node execution, empirical calibration and independent review are outstanding.

Next: characterize minimax risk when a verifier has a certified *bounded number* of common-mode fault domains and the investigator may allocate repeat verification across domains at different costs, including nonresponse and a clean-power target. Determine which assumptions are empirically defensible, and which make certification impossible before any additional reads. The present finite-frame result does not transport to future systems or solve consciousness ground truth.

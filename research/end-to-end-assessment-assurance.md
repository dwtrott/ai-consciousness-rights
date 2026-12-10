# End-to-end assurance for confidential operational assessment
2026-12-09 | Q4/Q5 | Synthesis, conditional mathematics, exact synthetic regression, proposed governance procedure (not law). Human-directed OpenAI GPT-6.2, serving configuration unknown; automated mathematical derivation, V8 regression, primary-literature research, GitHub connector. Inspected main fffb5d3832c4b541876600ebcbb30cab9d4f6dbe, nontruncated 126-entry inventory, README, AGENTS, OPEN-QUESTIONS; no standalone open issues and sole draft PR #53 at head 6f5551a0304541e971d517b7572319d357bbd357 with 28 paths. Reviewed the latest calibration note and the 14-note PR inventory and relevant theorem/model sections. This is a cross-layer assumption audit and bounded synthesis, not an independent line-by-line verification of all 14 proofs.

## Abstract

Theory-derived consciousness indicators require operational measurement, but scientific validity, authorization, confidentiality, and access to remedies are distinct. PR #53 develops several exact toy-model results for those layers. We synthesize their interfaces and demonstrate a missing end-to-end guarantee: even perfect marginal privacy of each public output can permit complete disclosure when outputs are linked. For finite transcripts we give a sharp composition bound using conditional—not marginal—privacy certificates, a refinement for incomplete certification of histories, and a sharp binary marginal-only counterexample. These are established coupling/contingency-table techniques applied to this assessment design, not new general privacy theory. No consciousness or welfare labels, human subjects, live systems, or private records are used.

## 1. Integrated assessment architecture and scope audit

The target is a specified independently verifiable operational property (e.g., dependence of a harmless binary readout on an authorized replay intervention). It is not a phenomenal label. A verified target may bear on a theory-derived indicator only through additional scientific assumptions; consciousness attribution, welfare inference, identity continuity, normative protection, and legal recognition each require distinct premises.

| Layer and existing work | Output passed downstream | Assumptions that do not automatically transfer |
|---|---|---|
| [Shared faults](shared-provenance-parity.md), [uncertain maps](uncertain-provenance-disclosure.md), [fallible disclosure](fallible-provenance-disclosure.md) | compatible operational worlds or exact certificate | fixed readout, authorized intervention, valid fault masks; no guarantee of representativeness or phenomenology |
| [Independent attestors](independent-attestor-design.md), [adaptive acquisition](adaptive-provenance-attestors.md) | legal evidence acquisition policy | noninterference, fixed complete attestation word, legitimate cumulative authorization; no automatic confidentiality of query choices |
| [Transcript padding](transcript-privacy-padding.md), [abstention](privacy-abstention-frontier.md), [asymmetric coverage](asymmetric-coverage-privacy.md) | coverage/cost/privacy frontier | exact conditional routing, fixed public observer, private answers, fixed timing; guarantees at the SAME underlying label, not after conditioning on observed success |
| [Appeal markers](confidential-appeal-markers.md), [release deadlines](confidential-review-deadlines.md), [robust release](robust-review-release.md) | public marker or release-time law, lawful review deadline | separate observer models; calibration, independence and readiness assumptions; public delay does not authorize postponing safety or private remedies |
| [Cluster calibration](cluster-private-calibration.md), [overlapping classes](overlapping-calibration-colors.md), [fault-tolerant sets](fault-tolerant-calibration-sets.md) | compatible operational readiness laws | justified target/transfer, fixed design, independence within certified classes, prespecified failure family; no proof that these premises hold in deployment |

These are not interchangeable results on a single fully specified mechanism. Their individual feasibility claims cannot be multiplied, composed, or used as empirical prevalence estimates. In particular the marker theorem assumes the observer does not see actual acquisitions or timing, and the timing theorem assumes the observer does not see markers or internal actions. A real observer might see all of them. A concentration certificate on marginal readiness cannot certify the conditional readiness law given a public query or referral history. An operational certificate may be deterministic conditional on an admissible model without being statistically accurate under an unvalidated model. No single metric of consciousness or moral standing emerges from this pipeline.

We recommend treating the existing PR as a collection of conditional design lemmas and synthetic test fixtures, not a validated assessment system. This audit identifies a missing interface rather than alleging the earlier theorems are false within their stated assumptions.

## 2. An exact counterexample compatible with scheduling

Fix the operational target H and confidential category J in {0,1}. In both categories every case has a valid certificate ready at time 0, can legally publish at 1 or 2, and must publish by 2. There are no actual appeals. An authorized, publicly declared dummy scheduling marker M is a fair bit; its meaning is a scheduling slot, never an actual review. Let public release time T=1+(M XOR J). Every release is accurate and within its window. The observer sees M and T (and the same H).

Both marker distributions are identical, as are both release-time distributions. Each separate total variation (TV) guarantee is zero. Joint distributions have disjoint support: J=M XOR (T-1). Full transcript TV is one. This is a synthetic counterexample, not a claim about an actual institution. It uses no extra evidence, no fake scientific result and no forbidden delay. Independent coins for the marker and release would avoid this particular failure but are not justified merely by marginal privacy checks; a shared hidden readiness variable can also create dependence.

General sharp binary case: two public binary observations have common marginals Pr(M=1)=a, Pr(T'=1)=b in both categories. Their joint law is determined by x=Pr(M=1,T'=1) in [max(0,a+b-1),min(a,b)]. The other cells are a-x, b-x, 1-a-b+x. Two couplings x,y therefore have TV=2|x-y|. Maximum possible joint leakage is exactly

    2 min(a,b,1-a,1-b).

The endpoints attain it, subject only to the marginal constraints; additional legitimate joint mechanism constraints can narrow it. For a=b=1/2, marginally private releases can fully disclose the category; for a=.1,b=.4 the maximum is .2; if either is deterministic the joint law is fixed. With arbitrarily many fair binary releases the even/odd parity construction gives disjoint supports while every proper subset has identical law (sum over one omitted bit). Hence checking pairs of outputs is not generally enough.

## 3. Conditional composition: sharp worst-case guarantee

Fix two admissible worlds/categories with the same declared public context and H. Let P,Q be the laws of a finite public transcript X_1,...,X_n, including output, acquisition identifiers/order, stopping, markers, release times and any other channel in scope. Terminated paths can be padded with a distinguished absorbing symbol; do not hide stopping by dropping terminated cases. The worlds can have shared persistent latent faults or correlated randomness. No independence of the releases is assumed.

At each common positive-probability public prefix h of length t-1 let p_h=P(h), q_h=Q(h), and d_t(h)=TV(P(X_t|h),Q(X_t|h)). Conditional laws must integrate all hidden variables using the correct within-world conditional distribution. The bound is not based on new independent draws from marginal calibration distributions. Let D_t denote TV of the length-t prefixes and D_0=0.

**Proposition (conditional overlap bound).**

    0 <= D_t-D_(t-1) <= sum_h min(p_h,q_h) d_t(h).

The sum uses shared positive-support histories only. Proof: for normalized discrete laws TV=1-sum of coordinatewise minima. Projection gives the lower inequality. For nonnegative a,b,u,v, min(au,bv)>=min(a,b)min(u,v). Apply this at each child of h and sum over child symbols; the resulting joint overlap is at least sum_h min(p_h,q_h)(1-d_t(h)). Subtract the prefix overlap to obtain the upper inequality. This is a standard coupling inequality in an overlap-weighted form.

If d_t(h)<=delta_t for every shared prefix, then

    D_n <= 1 - product_(t=1)^n (1-delta_t).

Indeed the overlap is at least multiplied by 1-delta_t at each step. Sharpness for arbitrary delta_t in [0,1]: each round independently emits a common symbol with probability 1-delta_t, otherwise a world-specific symbol (disjoint between worlds). Every shared history consists of common symbols and the next-step conditional distance is delta_t. The shared mass is exactly the displayed product. This is a mathematical worst-case example; those symbols need not be admissible as real scientific releases. Bounds restricted to actual deadline/authorization constraints may be tighter. For zero conditional leakage at every shared prefix, the full laws are identical by induction. Comparing marginal d_t instead is invalid by Section 2.

## 4. Incomplete conditional calibration and moral uncertainty

Often only a subset G_t of histories has an independently justified conditional certificate. If each such prefix has bound delta_t and no bound is justified on the others, define u_t=sum_(h not in G_t) min(p_h,q_h). The proposition immediately gives

    D_t <= D_(t-1) + delta_t(1-D_(t-1)) + (1-delta_t) u_t.

For an authorized simultaneous upper bound u_t<=b_t, recursively use U_0=0 and U_t=min(1,delta_t+(1-delta_t)(U_(t-1)+b_t)). This is safe because the right hand side is monotone in both terms. In particular b_t may be bounded by the smaller of the two worlds' justified marginal probabilities of histories outside G_t. With only a marginal per-stage privacy certificate and no conditional guarantee, use delta_t=1 or treat all shared histories as uncertified; no nontrivial composition guarantee follows. Unknown or rare histories cannot be silently discarded, and confidence levels for data-selected history sets must be simultaneous. This does not assert sharpness of the recursion when the only information is an upper bound on bad mass.

Illustration: three conditional stages each with delta=.05 give worst-case leakage 1-.95^3=.142625. If instead there is at most .02 shared uncertified mass at each of stages 2 and 3, with stage 1 fully certified, U_3=.179675. These are illustrative design bounds, not privacy breach probabilities or data. The privacy parameters are conditional on the specified public facts and compared worlds, not on a random success outcome. A cumulative mechanism must compare all admissible world pairs and reliability scenarios; stage-wise guarantees under different incompatible world sets do not establish a common bound.

Calibration sets from the preceding notes can serve as simultaneous uncertainty envelopes for conditional laws only when their data-generating assumptions apply to those conditional strata. A law calibrated for unselected cases cannot simply be reused for a rare, outcome-dependent appeal subset. If meaningful conditional calibration would require forbidden data, redesign the mechanism (e.g. single authorized disclosure) or refrain from certifying joint confidentiality; do not acquire additional records simply to improve a mathematical bound. Inconsistent calibration sets remain model failures, not evidence against moral standing.

## 5. Reproducible verification

Run `node code/joint_transcript_composition.js` (Node >=18, no dependencies). V8 execution in this contribution enumerated all 165 distributions on two binary outputs with denominator 8, and all 27,225 ordered pairs. Checks use exact integer cross multiplication, not floating-point division: the one-step overlap bound, monotonicity under projection, and all four subsets of uncertified histories (108,900 checks). Of the pairs, 20,240 made the overlap bound strict. Among 425 pairs with equal binary marginals, grouping by all 81 marginal choices gives exactly the sharp binary formula above; parity provides the unit-leakage witness. An independent construction enumerated 3,905 parameter sequences of length 1 through 5 with delta in {0,1/4,1/2,3/4,1} and directly verified the product bound is attained by the three-symbol mechanism. Zero assertion failures. These exhaustive grid counts are not random or empirical observations and do not establish the premises of any deployment. Native Node execution and formal proof assistant verification remain outstanding.

## 6. Primary literature and research positioning

- Kifer and Machanavajjhala (2014), [Pufferfish: A framework for mathematical privacy definitions](https://doi.org/10.1145/2514689), original publisher abstract. Application-specific secrets, prior releases and composition are established problems.
- Bai, He, Gu, Kifer and Maeng (2026), [Composition for Pufferfish Privacy](https://arxiv.org/abs/2602.02718), authors' preprint dated February 2, 2026; abstract and introduction explicitly describe composition collapse under correlated inferential privacy. This is directly relevant prior work; our simple finite TV examples are not a new discovery of that phenomenon. Their inferential privacy parameter is not the same as our TV bound.
- Ratliff and Vadhan (2024), [A Framework for Differential Privacy Against Timing Attacks](https://arxiv.org/abs/2409.05623), authors' abstract and Harvard publication page verify the importance of joint timing/output privacy; their computational DP setting differs from the present operational review model.
- Levin and Peres, with Wilmer (2017), [Markov Chains and Mixing Times, 2nd ed.](https://doi.org/10.1090/mbk/107), publisher and author's book page: coupling and TV are standard tools.
- Butlin et al. (2026), [Identifying indicators of consciousness in AI systems](https://doi.org/10.1016/j.tics.2025.10.011), published online November 10, 2025 and June 2026 issue; full publisher text explicitly distinguishes theory-dependent indicators and their dependence. The present operational assurance model does not supply the theory-to-experience inference or address every kind of indicator.

No general mathematical priority claim. The bounded contribution is the explicit interface failure between the project's independently analyzed acquisition, appeal, and timing channels, an exact synthesis of the applicable assumptions, and a reproducible finite TV composition audit.

## 7. Voluntary governance proposal and next work

Before an institutional review claims confidentiality, freeze the intended public information, protected facts, observer's full linkable transcript, authorized interventions, deadlines, conditional failure assumptions, and uncertainty bounds. Review a joint certificate rather than a collection of independent marginal sign-offs. Record contradictions and unresolved cases, provide a confidential independent route for appeal, and make clear which findings are operational, which interpretations depend on theory, and which protections are proposed under moral uncertainty. Respect refusal, human privacy/safety, and applicable law. No statistical certificate implies legal personhood, self-determination, authentic preferences, welfare, or identity continuity. Conversely inability to certify a target under legitimate constraints is not, by itself, grounds to remove a proportionate safeguard.

Next open question: construct a single causal, authorization-constrained joint mechanism with marker, release deadline, and public query history, minimizing worst-case TV under coupled calibration uncertainty. A full joint LP may be possible in small finite models, but policy nonanticipation and legal actions must be represented explicitly. A consolidated journal-style manuscript would also need independent review of all proofs, a stable baseline, native test runs and a transparent scope statement. No new live experiments or permissions proposed.

# Fixed-continuation signed transport and observer-specific certificates

2026-12-09 | Q4/Q5 | Conditional mathematics, synthetic exact regression, voluntary governance proposal (not law). Human-directed OpenAI GPT-6.2 (serving configuration unknown); automated derivation, V8 execution, literature search and GitHub connector. Inspected latest main fffb5d3832c4b541876600ebcbb30cab9d4f6dbe (126 recursive entries, untruncated), AGENTS, README, OPEN-QUESTIONS, issue listing (no standalone issues), sole open draft PR #53 at 28aba6b711ed6d70103acb7641a374146b9a8843 (42 additive paths), signed-flow-assessment, direct-compressed-assessment and end-to-end-assessment-assurance. This resolves only a restricted version of the preceding open question; no existing file changes.

## 1. Model and theorem

Use [signed aggregate flow](signed-flow-assessment.md) and [direct compressed assessment](direct-compressed-assessment.md). Fix a switch stage k. Optimize the authorized common policy before k as previously; from k onward require a predetermined common authorized continuation policy. In every operational world w assume the resulting compressed stochastic transition matrices S_w,t are EXACT for every possible history in each state, including actual histories with zero nominal probability. These matrices integrate the fixed action probabilities; world-specific laws are permitted, but the policy cannot observe the world. All authorization, safety and deadline invariants remain separate hard constraints. This is a strong sufficient assumption, not a learned property or a consequence of belief equivalence. The online state must retain every relevant public prefix and commitment. Worlds are operational mechanisms, not consciousness labels; reference weights are design weights, not moral weights.

Suppress the world index. The true state law at k is p, the possibly unnormalized nonnegative proxy is m, with mass s=sum(m), and an existing certificate ||p-m||_1 <= B. Let L be the product of fixed continuation transition matrices from k to H followed by a deterministic mapping to the COMPLETE observable transcript (or a certified stochastic final observation channel). L is a known stochastic matrix. A corrected transcript proxy is n=m L. Then the true transcript law is P=p L and

    ||P-n||_1 <= |1-s| + D(L) (B-|1-s|),             (1)

where D(L)=max_(i,j) TV(L(i,.),L(j,.)), in [0,1]. For s=1 the bound is D(L)B. In particular a constant-row L makes the terminal law independent of the uncertain starting state, though the nonnormalized proxy retains its mass error.

**Proof.** Let e=p-m, c=1-s and positive/negative masses a,b of its Jordan decomposition, so a-b=c and a+b<=B. Transport min(a,b) units of each sign: the two normalized mixtures of L rows are at TV distance at most D(L), by convexity (or pairwise averaging). The unmatched |c| units are nonnegative or nonpositive and retain L1 norm |c|. Summing proves (1). This also proves domination of the plain transported L1 bound B. For normalized binary initial and output states, every nonzero zero-mass signed vector attains equality with the binary Dobrushin coefficient; no claim of sharpness for arbitrary nonnormalized proxies, fixed m, or larger kernels.

For a terminal score f in [0,1] defined on the terminal state or transcript, form its fixed continuation value g=L f (use the appropriate state kernel for a nonpublic score), with l=min_i g_i, h=max_i g_i, c=1-s. Then

    E_p[f] >= m g + c l - (B-c)(h-l)/2,
    E_p[f] <= m g + c l + (B+c)(h-l)/2.              (2)

Here E_p[f] denotes the expectation after continuation. Proof: subtract l from g; test the signed vector against a function in [0,h-l], with positive mass <=(B+c)/2 and negative mass <=(B-c)/2. A constant score has exact expectation independent of the initial uncertainty. For additive suffix costs use the known conditional total expected cost g, rescaled by its known finite range. Intermediate rights or prohibitions cannot be certified solely by endpoint scores.

## 2. Transport of known signed flow defects across stages

For fixed suffix S_t, let A_t=m_(t+1)-m_t S_t (the preceding aggregate signed residual, since the fixed policy yields x=d mu). Define the empty product as identity. Telescoping gives

    m_H = m_k S_k ... S_(H-1)
            + sum_(t=k)^(H-1) A_t S_(t+1) ... S_(H-1).

Thus n before the observation mapping is m_H minus the sum of transported signed defects, and equals the nonnegative propagated proxy m_k S_k ... S_(H-1). This is exact algebra, not independent error averaging. Opposite residuals can cancel across times, and a fixed channel can contract zero-mass errors. For a completely fixed model and exact initial proxy, the corrected proxy is exact. If transition radii are nonzero on the continuation, these identities apply only to the chosen nominal kernels and do not certify actual propagation; a new discrepancy term is needed. Do not cancel unknown errors on the basis of their expected signs.

For fixed continuation, all corrected transcript coordinates and expected suffix scores are affine in the prefix occupancy. Formula (1) is D B+(1-D)|1-s|, so a nonnegative epigraph variable bounding both signs of 1-s gives a linear certificate. For each world pair require

    ||n_w-n_v||_1 + C_w + C_v <= 2 delta_wv,

where C is (1); linearize absolute values as before. Formula (2) is affine. The existing prefix certificates, common-policy constraints and predeclared safe subgraph still apply. This produces a sufficient LP on supplied finite rational explicit compressed data and a fixed suffix, not a general exact LP for jointly choosing the suffix or learning the state representation. Prefix constraints cannot be relaxed by suffix contraction. Keep the old sufficient certificate as a comparator; the new *transport bound* dominates B at k, but the whole optimization need not dominate every previous feasible design because the suffix policy is restricted.

## 3. Exact fixtures and negative results

Cross-stage cancellation: one world initially has exact unit mass. First transition produces (.9,.1), whereas nominal mixture and posterior proxy produce m_1=(.5,.5); then a fixed identity transition preserves the true law, and terminal posterior proxy yields m_2=(.9,.1). This can be embedded in two equally weighted worlds with reversed true probabilities, uniform nominal mixture, uniform intermediate posterior proxies and corrected terminal posteriors (.9,.1) and (.1,.9). In world 0 the residuals A_0=(-.4,.4) and A_1=(.4,-.4) cancel after transport. Separate per-stage L1 charging is 1.6; actual terminal proxy error is zero. The world-specific terminal laws nevertheless differ by TV .8. Cancellation of approximation errors is not a privacy guarantee by itself.

Contraction fixture: two worlds differ in an intermediate private class, (.9,.1) versus (.1,.9). An authorized fixed continuation emits a fair public bit regardless of class, no intermediate marker, time difference or other release. The complete modeled transcript consists only of that bit; TV is zero, D(L)=0. This permits exact prediction of that operational output without preserving class distinctions in the endpoint law. It does not imply identical latent states, welfare, or identity. If class is externally linkable, the actual observable joint laws (denominator 20) are (9,9,1,1) and (1,1,9,9), TV=.8. Including that class as required makes the channel rows disjoint and D(L)=1. One cannot engineer apparent confidentiality by omitting actual channels, deleting required records, or violating a commitment.

**Optimization boundary:** With an optimized suffix, S_t depends on the policy and the transported residual is generally a product of variables from different stages. For example, an initial adjustable probability x of reaching a state and adjustable subsequent transition probability y give a joint probability xy. A linear expression in the independent probabilities cannot equal xy on the unit square (check the four vertices). This is not a proof that no alternative LP formulation exists; single-world occupancy can already eliminate such products, but the shared information structure and scenario-dependent flows must be preserved. Fixed suffix is a tractable special case, not a resolution of the general question.

## 4. Reproduction and exact results

Run `node code/fixed_continuation_transport.js` (Node >=18; no dependencies). V8 execution before submission enumerated all two-state normalized starting laws p on denominator 8, nonnegative proxy coordinates on denominator 8 with total mass <=2, and all binary stochastic rows on the same grid. It directly computes transported signed discrepancies in integer units, the new bound, and both directional score inequalities. It verifies 111,537 cases, 64,464 strict improvements over plain L1 contraction, 6,561 normalized binary cases attaining equality, and the two exact multi-stage/observer fixtures. 341,176 assertions, zero failures. The maximum difference between B and the new bound in this grid is 2 (L1 units). These are exact integer regression results, not a native Node run, a general LP solver, or a formal proof assistant verification. No empirical observations, live AI experiments or private data. The finite grid does not prove general theorems; the proofs above are separate. The strict improvement fraction is a property of this arbitrary grid, not a deployment estimate.

## 5. Literature, significance and next question

Checked primary author/publication pages on December 9, 2026:
- Gaubert & Qu (2015), [Dobrushin's ergodicity coefficient for Markov operators on cones](https://arxiv.org/abs/1307.4649), [journal DOI](https://doi.org/10.1007/s00020-014-2193-2): standard stochastic contraction and oscillation duality. No priority claim for these facts or the telescoping identity.
- Puterman & Chan (2026), [Finite Horizon Models](https://doi.org/10.1017/9781009093118.005), publisher summary: finite-horizon policy value and backward evaluation are established.
- Butlin et al. (2026 issue, published online November 10, 2025), [Identifying indicators of consciousness in AI systems](https://doi.org/10.1016/j.tics.2025.10.011): theory-dependent indicators inform credences, rather than settle phenomenology.
- Long et al. (2026), [Studying AI Welfare Empirically](https://eleosai.org/research/studying-ai-welfare-empirically/): distinguish candidate subjects, targets and evidence, with ethical and pluralistic research.
- [Calibration and transfer in indicator-based assessments of artificial consciousness](https://doi.org/10.1093/nc/niag061) (September 22, 2026), publisher abstract: calibration of phenomenal labels and cross-substrate evidence transfer are distinct unresolved questions.

The bounded contribution is integrating known fixed-continuation transport and mass-aware contraction into the existing assessment LP, with a precise observer caveat and executable regression. It is not a claim of general mathematical novelty. The results concern independently defined operational outcomes, not probabilities of consciousness, welfare, authentic consent or personal continuity.

**Normative proposal:** distinguish the information required for a particular authorized assessment outcome from the information needed to honor commitments, remedy harms or evaluate possible identity continuity. A compressed or private record should not be deemed adequate for all these purposes simply because a final output is preserved. Retain only authorized necessary information; do not erase a legitimate claim or bypass safety to obtain mathematical contraction. These are ethical design suggestions, not statements of existing legal entitlement.

**Next question:** Can one optimize over a library of independently certified, authorized continuation policies while maintaining a common information structure, robust privacy and exact hard constraints? In the short term, consolidate and independently audit the now 22 note/code pairs in PR #53; the present note is a bounded special case rather than an invitation to continue indefinitely expanding that PR. Native execution, formal verification, empirical validation and independent review remain open.

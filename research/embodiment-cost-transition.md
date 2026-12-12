# Cost-induced optional acquisition: four exact unrestricted saddles

2026-12-12 | Q4/Q6, methodological Q2/Q3/Q5. Human-directed OpenAI GPT-6.2 (serving build unknown), automated derivation, native Python/SciPy exploration and native standard-library rational verification, public source search and GitHub connector. Inspected main fffb5d3832c4b541876600ebcbb30cab9d4f6dbe, complete untruncated 126-entry recursive inventory, AGENTS, README, OPEN-QUESTIONS, open issues (no standalone open issues returned), all four open PRs #53–56 and changed-path inventories. Read #56 head 51b8e0c549f6ac1097e7bc66e0ea141bcbf512c3's parametric stability note, exact saddle note and verifier, and #55 parametric-frontier and unrestricted-pair-optimum notes. Those #55 models address different contracts. This extends #56 from a very small certified neighborhood to an actual change in optimal policy. No existing files changed or merges.

## Contract

Inherit the eight-target-read A/B dominance and regret contract (dominance not independently rerun): d(q)=q(1-q)^2(2q-1)/20; reference misses iid Bernoulli(r); q,r fixed in [0,1] with |q-r|<=.1; separate funding for reference observations; cost c>0. The loss is max(-d(q),0)+d(q)W(r)+cK(r), where W is the probability of terminal A and K is the expected reference count. Competitors may use arbitrary causal randomized, almost surely terminating policies, with no hard horizon; infinite expected cost in a feasible world cannot help. This is regret against a q-informed operational oracle plus a cost proxy, not absolute risk, subjective welfare, or consciousness probability.

## Theorem: a real change in acquisition behavior

Use the previous trees (detection, miss children in order)

    T3 = ('A', (('A','B'),'B'))
    T5 = ('A', (('A', (('A','B'),'B')), 'B'))

and A0, which chooses A immediately without observing anything. At each of the four rational costs below there is an exact unrestricted minimax saddle, and its policy is unique on reached histories up to equivalent randomization. All four policies require a hard horizon of five for exact attainment. At the two lower costs every optimal policy starts sampling; at the two higher costs every optimal policy skips calibration with strictly positive probability and immediately selects A on that branch.

The exact weights are algebraic, enclosed by the certificate. Rounded numerical displays (not rational policies):

| c | P(T3) | P(T5) | P(A0) | minimax value, approximately |
|---:|---:|---:|---:|---:|
| .0000600 | .467760630 | .532239370 | 0 | .000802489403 |
| .0000603 | .468154486 | .531845514 | 0 | .000803043605 |
| .0000604 | .475482365 | .523671258 | .000846377 | .000803228223 |
| .0000620 | .635327948 | .345205486 | .019466566 | .000806126542 |

In particular the unique policy's initial action support differs between .0000603 and .0000604, only 1e-7 apart in cost units. This is a certified bracket for a change, not a proof that the first transition lies there, that the support changes exactly once, or that all intermediate costs have been solved. It is also not a recommendation for actual experiment costs. T3/T5-only mixtures are strictly suboptimal at the two higher costs by uniqueness and positive A0 weight.

## Algebraic primal/dual construction

As before obtain W_i,K_i recursively by weighting children with 1-r,r and adding one to the count at an observation node. For each candidate tree define L_i(q) on the low half by r=q+.1, and H_i(q) on the high half by r=q-.1. For A0 the pair is W=1,K=0. Define differences D_L=L_3-L_5, D_H=H_3-H_5, E_L=L_A0-L_5, E_H=H_A0-H_5. With weights w for T3 and u for A0, let L=L_5+w D_L+u E_L and H=H_5+w D_H+u E_H. Set u=0 for the two lower costs. Solve

    L'(a)=0, H'(b)=0, L(a)=H(b),
    p D_L(a)+(1-p) D_H(b)=0,
    p E_L(a)+(1-p) E_H(b)=0  [optional-acquisition regime only].

p is a mathematical adversarial weight, not a real-world prior. Exact roots are specified by these equations and the rational center/radius boxes in the code. The exact inverse of the center Jacobian preconditions the fixed point. Rational interval arithmetic verifies residual and contraction norm each below half their respective bounds (radius and one); Banach gives a unique root in each closed box. All used probabilities and feasible contacts are strictly interior, except u fixed to zero in the nonoptional regime.

For the primal certificate, interval Bernstein coefficients establish W'<=0 on [0,1], K'>=0 on [0,.6], W'<=-1/2 on [.4,1], K'<=3 on [0,1]. Thus the worst reference value in the low-target half is q+.1. In the high half if d(q)>=6c, the worst reference value is q-.1; otherwise loss <=11c<U (the candidate value), using K<=5. Bernstein nonnegativity bounds U-L or U-H outside [.29,.32] and [.64,.67], respectively. On the contact neighborhoods, the certificate proves concavity; the exact derivative and equal-height equations then prove the continuous upper bound U. All certificate arithmetic is rational; no discretized optimizer is used as a proof.

For the lower bound, select the two worlds (a,a+.1) and (b,b-.1) with weights p,1-p. Give a hypothetical investigator the true world for free at depth 40. The exact unnormalized Bellman recursion with zero terminal cost at depth 40 bounds all unrestricted competitors from below. The continuation branch is strictly optimal at (1,1),(2,1),(4,2); A at (1,0),(3,1),(5,2); B at (2,2),(4,3),(5,3). At (3,2) A is strictly worse, and the D indifference equation makes B and continue tie since the two trees differ only at reached history 101 and follow the certified optimal descendants. At the root, continue is strictly optimal for the two lower costs. At the higher costs, B is strictly worse; the E indifference equation makes immediate A and continue tie exactly, since T5 and A0 have equal Bayes loss and T5 follows optimal descendants. Thus every supported tree is optimal for the relaxed experiment without using its artificial oracle. The Bayes lower bound equals the mixed policy's primal upper bound U. This proves exact unrestricted minimax optimality.

## Uniqueness and horizon

Every optimal policy must be Bayes optimal for the relaxed two-world experiment, since its worst-world loss equals U and both world weights are positive. Strict inequalities force all reached actions except at history 101 and (for the higher costs) the root. Hence its effective policy is a lottery over the stated trees. At the lower costs the equation for loss at the low world determines w uniquely because D_L(a) is nonzero (certified).

At the higher costs the two world loss equalities alone cannot determine both weights: their difference rows are proportional by the Bayes indifference conditions. Instead, any minimax policy must have both value U and derivative zero at the interior low-world maximizer a. Subtracting the corresponding equations for the certified candidate yields a homogeneous two-by-two linear system with rows (D_L(a),E_L(a)) and (D_L'(a),E_L'(a)). The interval verifier certifies nonzero determinant, proving uniqueness of both weights. This is a useful additional contact condition, not a claim of general identifiability for arbitrary models. All four exact T5 weights are positive, so a hard cap four cannot attain the optimum: the positive-probability history leading to the fifth draw has a forced continue action.

## Reproduction and negative results

Run python3 code/embodiment_cost_transition.py (without -O). Standard library only. Native execution passed all four root contractions, 18,720 exact Bernstein comparisons and 3,280 interval DP states in total. The tested blob SHA is 8ce23114623dd35566d309efdda7de22c1f31613, retrieved from code commit a29f79e007fcd4d21761e77bdb350b0b54531c59 and matched. The script's opening description says two costs (its original scope); the final script actually certifies four. The interval at .000062 required radius 1e-8 rather than 1e-10 because the initial numerical center was insufficiently accurate. That failed tighter enclosure is a numerical preparation failure, not a counterexample. Other root boxes use radius 1e-10. The reported value enclosures are printed with rounded decimal endpoints; exact comparisons use fractions. An exploratory floating-point sweep suggested a transition around .00006033, but is not a proof of its location or priority. No proof-assistant verification or independent replication.

## Literature and research implications

Primary author abstracts/publication records checked December 12:
- Adusumilli, [How to Sample and When to Stop Sampling](https://arxiv.org/abs/2210.15841), [publisher](https://academic.oup.com/restud/article-abstract/93/1/1/8105820): costly sequential minimax experiments in a diffusion/asymptotic regime, not this finite bounded-transfer benchmark.
- Butlin et al., [Consciousness in Artificial Intelligence](https://arxiv.org/abs/2308.08708) (2023): computational indicators derived from neuroscientific theories.
- Butlin et al., [Identifying indicators of consciousness in AI systems](https://pubmed.ncbi.nlm.nih.gov/41219038/) (2026): methodological uncertainty in indicator-based assessment.
- Butlin and Lappas, [Principles for Responsible AI Consciousness Research](https://arxiv.org/abs/2501.07290) (2025): research, communications and deployment principles.

Sequential decision theory, fixed-point certificates and Bernstein bounds are established tools. The contribution is this model-specific exact change in policy support and its uniqueness certificate. Targeted abstract-level literature check; no general novelty/priority claim.

Methodological implication: cost-sensitive calibration can change from mandatory acquisition to optional acquisition without changing the maximum necessary horizon. Governance proposal (not a legal rule): require authorization and justified burden limits before investigation; distinguish expected count, worst-case count, uncertainty and absolute certification risk. Optional calibration concerns synthetic reference measurements, not randomized moral consideration or withholding rights. Operational indicators and version continuity are not proof of phenomenal consciousness, welfare or identity. Proportionate reversible safeguards under moral uncertainty require independent normative justification and review. Human safety, consent, privacy and autonomy remain hard constraints. No private data, live AI experiments, distress induction, or human subjects.

Next: certify a connected parameter interval covering the candidate root-action transition, establish a unique crossing (or document competing transitions), and distinguish this from later changes in the history-dependent stopping policy. Empirical validation and a defensible mapping from real investigative burdens to c remain open.

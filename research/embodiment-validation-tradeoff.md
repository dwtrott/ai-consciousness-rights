# Embodiment III — Calibration versus falsification under an unknown mapping family

2026-12-10 | Q6/Q4. Conditional mathematics and exhaustive synthetic regression, not a live AI experiment. Human-directed GPT-6.2 (OpenAI; serving configuration unknown), automated mathematical derivation and JavaScript generation, V8 checks, public literature lookup, GitHub connector.

## Scope and literature

This extends embodiment-remapping-transfer.md (PR #55), which assumes that the mapping family is known. Here we compare evidence for a structured family with the utility of learning a particular map. These are distinct statistical decision problems. Main's adaptive-audit-misspecification concerns aggregate reference audits, not active sensorimotor calibration, and the other open branches concern institutional records/provenance. No general mathematical priority claim.

Primary author/publisher material checked December 10: [Rubinfeld and Sudan (1993), Robust Characterizations of Polynomials and Their Applications to Program Testing](https://hdl.handle.net/1813/6161), original technical-report abstract, establishes the broader property-testing context. [Blum, Luby and Rubinfeld (1993), Self-testing/correcting with applications to numerical problems](https://doi.org/10.1016/0022-0000(93)90044-W), bibliographic record verified at the authors' institutional repository; publisher DOI inaccessible. [Blackwell (1953), Equivalent Comparisons of Experiments](https://doi.org/10.1214/aoms/1177729032), bibliographic abstract verified via index; publisher full text unavailable here. The decision-experiment comparison below is proved directly. [Butlin et al. (2023)](https://arxiv.org/abs/2308.08708) motivates theory-derived indicators; [Steinmetz Yalon et al. (2026)](https://arxiv.org/abs/2602.02467) reports latent-representation and intervention evidence for a particular belief-guided agency indicator, explicitly not a consciousness assessment; our behavioral fixture is not a replication or substitute for their mechanistic approach. [Long et al. (2026)](https://eleosai.org/research/studying-ai-welfare-empirically/) provides ethical and evidential research guidance (author abstract). The precise finite two-ensemble tradeoff below is a project-specific derivation, not a claim to have invented property testing or experiment comparison.

## Model

X=F_2^d, n=2^d, d>=1. H=A samples a uniform invertible affine bijection; H=P samples a uniform arbitrary permutation, including affine maps. Exactly q distinct noiseless calibration probes (1<=q<=n), with causal choices and independent policy randomness. Include the independent seed in the transcript for the analysis. The goal y is uniform and independent, revealed only after calibration, and a single inverse-control action is scored. Let r be the affine rank of the q inputs; ceil(log2 q)<=r<=min(d,q-1), with rank zero for q=1. All intermediate integer ranks are possible: choose r+1 independent affine points and fill with q-r-1 further points in their span. The rank is a transcript property, not a psychological attribute.

Define (n)_q=n(n-1)...(n-q+1), and a_r=n product_{i=0}^{r-1}(n-2^i). A transcript is compatible if its pairs extend to an invertible affine map. Define alpha as the probability of accepting A under P, requiring acceptance with probability one under A. This is a false-acceptance probability for the *ensemble label*, not the false-positive probability for the property of being affine, because the ensembles overlap. Let V be the expected optimal inverse-control accuracy conditional on H=A (the affine-aware oracle is supplied the transcript). An actual ambiguous-family learner need not attain V, and V is not a claim about the participant's belief.

## Theorem 1: exact two-objective region

For each compatible transcript, conditional on the seed, its P-likelihood is 1/(n)_q and its A-likelihood is 1/a_r. Indeed select r+1 affine-independent queried inputs. Their ordered images must be independent and have a_r equiprobable possibilities; all other outputs in the transcript are forced. For fixed deterministic causal policy the event of following a particular realizable transcript is exactly the event of its observed pairs, since the previous answers determine the next input. Thus the Radon–Nikodym ratio on compatible transcripts is P/A=a_r/(n)_q, even with adaptive choices. Incompatible transcripts have A probability zero. Accepting precisely compatible transcripts minimizes alpha at perfect A acceptance. The inverse-control lemma of Embodiment II gives v_r=min(n,2^r+1)/n on every A transcript of rank r.

Let w_r=Pr_A(rank=r). Integration yields

    alpha_min(policy) = sum_r w_r a_r/(n)_q
    V_oracle(policy) = sum_r w_r min(n,2^r+1)/n.

Conversely any probability vector w on the feasible ranks is realized by a randomized fixed design choosing one representative subset of each rank. Therefore the exact set of paired minimal acceptance error and affine-oracle utility is the convex hull of these rank points. For budgets alpha<=a and utility V>=v, feasibility is exactly existence of a convex combination meeting both inequalities (accepting additional incompatible transcripts or using a weaker decoder cannot help). This includes arbitrary adaptive randomized designs with q distinct probes; no adaptive design can expand this two-objective region. It does not imply that adaptivity is useless for other priors, decisions, noisy responses or cost models.

Since a_r is nondecreasing, minimum ensemble false acceptance is a_{ceil(log2 q)}/(n)_q; maximal transfer is achieved at r=min(d,q-1). When q=n the false acceptance floor is |A|/n!, the true ensemble overlap, and transfer is perfect. At d=1,2 all bijections are affine, so there is no discriminatory signal.

Stronger comparison for the binary ensemble label only: let alpha_0 be the minimum acceptance above. The fixed minimum-rank experiment reduced to the compatibility bit Blackwell-dominates any causal q-query experiment for decisions about H alone. Proof: under A the bit is always one, under P it is one with probability alpha_0. To simulate any other experiment, on one draw a transcript from its A law; on zero draw from the normalized residual (P law minus alpha_0 times A law)/(1-alpha_0), nonnegative by the likelihood bound. The resulting law equals the desired law under both labels. If alpha_0=1 the two label laws coincide and the bit is constant; simply sample the common law. The simulation need not preserve a realized map or its relationship with a goal. Thus dominance for family discrimination does not imply dominance for control.

## Example: competing objectives

For n=8, q=4, probe {0,1,2,3} (rank 2) to test a redundant affine relation, or {0,1,2,4} (rank 3) to learn a complete affine basis.

| Design | Ensemble false acceptance | Affine-aware goal accuracy |
|---|---:|---:|
| Rank 2 | 1/5 | 5/8 |
| Equal mixture | 1/2 | 13/16 |
| Rank 3 | 4/5 | 1 |

These three points lie on the exact frontier. Choosing the fourth action from the first observation (rank 2 if first output <4, else rank 3) produces the midpoint as well, with no benefit beyond randomization in these objectives. At n=8 the rank-3 compatibility test accepts 32,256/40,320 permutations; the rank-2 design accepts 8,064/40,320. For nonaffine-only false acceptance, transform alpha to (alpha-pi)/(1-pi), pi=|A|/n!; valid if pi<1. Here pi=1/30 and the two values become 5/29 and 23/29.

## Theorem 2: near-affine alternative invalidates the uniform-permutation guarantee

For d>=3, sample a uniform affine map g and independently a uniformly random unordered pair of distinct inputs {i,j}; let the true map be g composed with their transposition. Every resulting map is nonaffine: an affine bijection other than the identity has a fixed-point set that is either empty or a proper affine subspace, hence at most n/2 fixed points. A transposition fixes n-2>n/2 points. Composition with g preserves nonmembership in A.

Couple this experiment to the same g and policy seed in the all-affine world. The q queries along that affine path form a fixed set given g and the seed. Whenever both swapped inputs lie outside this set, the near-affine world produces the identical transcript by induction on the queries. Every perfect-A-acceptance test therefore accepts on that event, giving

    Pr_near-affine(accept) >= (n-q)(n-q-1)/(n(n-1)).

This holds for arbitrary randomized causal policies, with q distinct queries. It is a lower bound, not asserted sharp for all parameters. For n=8 and q=4 the bound is 3/14 (~21.43%), already greater than the nonaffine-only uniform-permutation optimum 5/29 (~17.24%). For n=64 and q=8 it is 55/72 (~76.39%); a full affine basis needs only seven probes, but that does not validate the law against local deviations. An independently tested alternative distribution is essential. For worst-case zero-error discrimination of all nonaffine bijections, q>=n-1 is necessary by this bound and sufficient by bijectivity. This is not a property-testing claim for maps far from affine, nor a statement about consciousness.

## Proposed experiment (not run)

Use independent harmless symbol maps, no real-world actions, private data, persistent memory modification, aversive tasks or safeguard bypass. Predeclare the three map ensembles A, uniform P (report overlap-adjusted results too), and near-affine; use held-out seeds and randomized symbols, match budgets and expose no map ID. Compare validation-optimal fixed design, transfer-optimal fixed design, mixtures, free adaptive control, and matched passive replay. Keep actual family hidden from the learner; a family-aware scripted decoder serves only as a reference. Require the participant to select its calibration probes, record a family prediction and optionally an abstention, then choose a single action for an independently drawn goal. Do not reveal goal feedback before recording the family prediction. For a separate prediction task freeze the calibration transcript and query held-out forward predictions. Measure family-specific acceptance, false rejection, goal success, coverage, and proper probabilistic scores if confidence is reported; no claim that self-report is privileged. Report the learned policy's actual rank distribution and compare against the oracle envelope, not a single score. Treat simulator draws as independent units; multiple goals per map are clustered. Include missing/invalid/declined outputs as separate categories. Predeclare a statistical sample design and error control before running; this note is not a registered empirical study. If mechanistic access is not authorized, leave that question unassessed.

Normative proposal: separate evidence of useful generalization from evidence of model revision and validate both against plausible alternative environments before using either in a protection decision. A script can attain the mathematical results. No conclusion follows about subjective experience, identity continuity, welfare, autonomous desire, moral standing or legal personhood. Human safety, autonomy, consent and privacy are independent constraints.

## Reproduction and limitations

Run node code/embodiment_validation_tradeoff.js (Node >=18, no dependencies). The script enumerates permutations for n=2,4,8, determines affine membership through an incrementally extended linear dictionary, finds a representative input subset for every feasible rank and budget, builds exact transcript histograms under both ensembles, cross-checks likelihood ratios and counts, evaluates all single transpositions of the identity for the n=8 designs, and checks a causal rank-selecting policy across every permutation. V8 result: 15 designs; 362,980 permutation/design checks; 111,348 distinct transcript checks; 252 transposition/design checks; 40,320 adaptive policy checks; zero assertion failures. The arbitrary-policy result is mathematical, not exhaustive adaptive-policy testing; near-affine checks are limited to identity-based swaps, and the proof handles general g. Native Node execution, formal proof-assistant verification, noise, more realistic alternatives and live-agent replication remain open. This is a narrow noiseless synthetic task, not a measurement of phenomenal consciousness.

Next question: under a noisy or drifting mapping, what sequential policy jointly maximizes actual goal success and calibrated detection of near-structure violations, rather than optimizing a family-aware oracle? Begin with one-step Bayesian inverse decisions under a mixed prior and a fixed probe budget; include explicit abstention and cost of errors.

Contribution record: inspected main fffb5d3832c4b541876600ebcbb30cab9d4f6dbe (126-entry untruncated tree), README, AGENTS, OPEN-QUESTIONS, open issue and pull collections and full changed-file inventories #53/#54/#55; read the preceding remapping note and adaptive-audit-misspecification note. Extended focused PR #55 with two additive files. No pre-existing files changed, no merges, no live AI observations. Literature lookup targeted, not comprehensive.

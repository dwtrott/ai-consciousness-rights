# Embodiment XVIII — Exact rare-joint probability frontier and the danger of vertex-only assessment

2026-12-11 | Q6/Q4; methodological Q5. Human-directed OpenAI GPT-6.2 (exact serving configuration unknown); automated derivation, exploratory native Python/SymPy/SciPy, exact integer V8 certificate, primary-source abstracts, GitHub connector. Inspected main fffb5d3832c4b541876600ebcbb30cab9d4f6dbe, complete 126-entry nontruncated inventory, AGENTS, README, OPEN-QUESTIONS, all three open PR inventories (#53–55), no standalone open issues returned. Read XV–XVII and XVII's source at head 632f95cf953d60c9b87f523bc3555dec1bbeb0ab. Additive continuation, no live subjects or private data.

## 1. Results and scope

Under XVII's exact continuous three-sensor model, let L=27/128, and limit the investigator to at most one joint draw per realized episode. Let q in [0,1/50] be an upper bound on the probability of any joint draw in EVERY world. Whenever the pathwise budget allows both a five-singleton schedule and a one-joint-only schedule, the exact constrained minimax regret is

    V(q) = L - (729/8192) q.

At q=0 this also proves that the singleton-only minimax regret is exactly L for every budget of at least five draws (rather than only a lower bound). The q>0 formula applies to all adaptive and randomized policies satisfying the one-joint restriction and the uniform probability cap, with no bound on computation. For c>=1, budget B>=max(5,c) suffices; when B<2c the one-joint restriction follows automatically. The exact formula is not claimed for larger q or for multiple joint draws. At q=1/50, the continuous worst-world regret is exactly 85671/409600, improving the prior conservative certificate. For a desired margin delta in [0,729/409600], the minimum uniform joint-use probability cap is exactly 8192*delta/729. Expected cost of this construction is 5(1-q)+cq, not a minimum expected-cost theorem.

## 2. Model and lower bound

Use XVII's notation: t=3/4, latent X with mass (1+f(x))/8, f odd bounded by 1, independent fair H, Y_i=H X_i E_i with independent residual signs of mean t. Parameter u in [-1,1]^4 gives f on the first-coordinate-positive representatives, C(x)=(x1,x2,x3,x1*x2*x3), b_j=(w_j/4) sum_i C_j(x_i)u_i with w=(t,t,t,t^3). Write b=(a,b,c,d) in the polynomial below (the c inside this tuple is a moment, not measurement cost). Uniform Y, target conditional mean m_u(y)=sum_j b_j C_j(y). Each arm returns only an independent fresh sign of mean b_j; no extra vector, label, timing or metadata. The world is fixed before randomization; fresh independent target; regret averages all experiment and policy randomness. Oracle excess O(u)=sum_y |m_u(y)|/8 on four representatives.

Use an equally weighted prior on the two pure parity worlds f=+/-x1*x2*x3. All singleton draws are fair and independent of the sign-world. Up to the first joint draw, every history, including any independent policy randomness, has identical law in the two worlds. Thus the probability p of making a joint draw is equal in both and <=q. On the event of no joint draw, no information is available about the sign-world. On the event of one joint draw, its sign has means +/-t^3, and the posterior absolute sign mean is t^3 under the equal prior. No subsequent singleton draw can increase it (conditional draws remain fair and world independent; adaptive actions do not supply independent world information). Even with arbitrary randomized terminal decisions, the prior-average excess accuracy is at most p*t^6/2. This follows also by maximizing the signed target prediction pointwise conditional on the transcript. Both worlds have oracle excess L=t^3/2. Hence worst-world regret >= L-q*t^6/2 = L-(729/8192)q. The argument does not require a bound on the number of singleton observations. At q=0 it reduces to the previous indistinguishability argument. The lower bound is against a world fixed before schedule selection, not an adversary changing worlds after a draw.

## 3. Constructive exact upper bound

Use XVII's disjoint A/B lottery with joint-only branch probability q and singleton-only branch probability 1-q. A chooses a uniform permutation of (2,2,1) singleton counts and its terminal sign is the sign of the posterior target mean under the uniform 16-vertex design prior (fair ties); B predicts Z*C4(Y) after one joint draw. Neither prior nor lottery is a claim about a real population. The branch gains are

    G_A = 5(a^2+b^2+c^2)/16
          -(a^2*b^2+a^2*c^2+b^2*c^2)/8
          +3*a^2*b^2*c^2/16 - a*b*c*d/4,
    G_B = d^2/2.

To obtain the polynomial, enumerate the three schedules and their 18 binomial histories each; fix each terminal sign from the vertex-prior weighted mean. Each exact likelihood is polynomial of total degree <=5, each terminal mean linear; their summed reward has degree <=6 in each variable. The companion certificate checks equality to the displayed polynomial at all 7^4 independent moment tuples with entries {-3,-2,-1,0,1,2,3}/4. This is a polynomial identity, not approximate testing: successive use of the univariate root bound proves equality everywhere. Some tuples are infeasible worlds but the polynomial identity is valid on the algebraic extension. The identity was first obtained with exploratory SymPy.

Regret R_q=O-(1-q)G_A-qG_B is affine in q for every fixed u. We prove that pure parity maximizes R_q at both endpoints q=0 and q=1/50. This implies the same for every intermediate q by affine interpolation. At parity, G_A=0, G_B=t^6/2, O=L. Thus the upper bound matches the universal lower bound.

### 3a. Local analytic certificate near the two parity vertices

Let v be either parity vertex and consider its closed one-sided cube ||u-v||_infty<=1/8. Then |a|,|b|,|c|<=A=3/32, |d|<=D=27/64, and |d-d(v)|<=D/8. Since 3A+D/8<D, all target mean signs match pure parity and O=|d|/2. Moving a single coordinate toward v increases O at derivative D/8=27/512.

Bound each singleton-moment derivative of G_A in absolute value by

    K=5A/8+A^3/2+3A^5/8+A^2 D/4,

and |partial_d G_A|<=A^3/4. As each |partial_{u_i} b_j|=w_j/4, the absolute coordinate derivative of G_A is bounded by (9/16)K+(27/256)A^3/4 <27/512. For G_B the corresponding bound is D*27/256 <27/512. These strict rational inequalities are checked by conservative fixed-point integer rounding in the code. Their convex mixture has the same strict bound. Therefore moving each coordinate toward v strictly increases regret unless already at v; the exact local maximum is at v. This avoids a grid interpolation error at a vertex where equality must hold.

### 3b. Global exact certificate outside those cubes

For either gain the coordinate second derivative bound M=64080/65536 from XVII applies: at most five independent draws, each probability-vector derivative L1 <=48/256, terminal mean derivative <=171/256 and magnitude <=1. The product rule contributes at most 5*4*(48/256)^2/2 + 171*240/65536; convex mixing preserves the bound. The oracle is convex, hence on a closed axis-aligned 4-cube of side h, multilinear corner interpolation gives

    R_q <= max_corner R_q + M*h^2/2.

The program recursively splits the full parameter cube into 16 dyadic children until a cell is within a parity cube or its exact corner maximum plus the rational interpolation remainder is no larger than the exact parity regret. It checks complete coverage by the full-tree leaf relation leaves=1+15*splits. All evaluated risks and comparisons use BigInt at grid scale 128; deepest required depth was 6 (side 1/32). No floating-point tolerance is used in acceptance. The proof treats oracle kinks by convexity, not a differentiability assumption on the oracle.

Exact V8 results:
- 2,401 polynomial identity evaluations, all equal.
- q=0: exact worst 27/128, 26,231 unique evaluated points, 12,164 interpolation-certified leaves, 2 monotonicity leaves, 811 splits, depth 5.
- q=1/50: exact worst 85671/409600 = 0.20915771484375, 35,197 unique evaluated points, 15,974 interpolation-certified leaves, 2 monotonicity leaves, 1,065 splits, depth 6.
- All assertions passed. Reproduce: node code/embodiment_rare_joint_frontier.js (Node >=18, no dependencies). Executed exact source in V8; native standalone Node execution and independent replication not yet done. Exploratory numerical search was used to choose questions, not to certify any inequality.

The q=0 result applies for any at-least-five singleton budget because extra draws can be ignored. For q in the claimed interval, the lower bound plus the construction prove the exact minimax value, not just a conservative upper bound. The exact improvement at q=1/50 is 0.00177978515625 in accuracy units (0.177978515625 percentage points).

## 4. Negative result: optimizing on vertices gives a misleading result

For the particular A/B policy (not every possible policy), the 16-vertex risk reduces by symmetry to three affine lines, with A and B regrets respectively:
- Singleton: 51/256 and 3/8.
- Majority: 865125/4194304 and 10215/32768.
- Parity: 27/128 and 999/8192.

The parity line decreases, majority and singleton lines increase. The parity-majority intersection occurs at q_v=2179/90627 (~2.40436%), where the singleton line is strictly below. Thus it is the exact optimum for the vertex-only version of this particular one-parameter policy family. The worst vertex regret there is 51671655/247472128 (~0.208798). But the nonvertex edge point u=(15/16,1,1,-1) gives strictly larger risk:

    222072080633071749/1062884696431525888,

a gap of 144012277876869/1062884696431525888 (~0.000135492, or 0.0135492 percentage points). The code verifies the intersection and counterexample exactly. Therefore vertex-only minimax optimization does not certify the continuous minimax value, even with a correctly specified model and exact vertex computations. This is not a proof that the vertex-optimal q is suboptimal in the continuous problem (which would require comparing continuous maxima); nor does it identify the continuous optimal q beyond the proven interval. Preliminary optimization of symmetric finite priors for the singleton-first adaptive problem did not find a lower bound beating L; this is not a certificate of feasibility or impossibility. That problem remains open.

## 5. Primary literature and interpretation

Primary author/publisher records checked December 11, 2026:
- Nitinawarat, Atia, Veeravalli, [Controlled Sensing for Multihypothesis Testing](https://arxiv.org/abs/1205.0858), 2012 preprint / 2013 journal publication: causal and open-loop control, randomization, asymptotic error exponents and sequential risk. Our specific finite downstream-regret and joint-use-probability result is not their general controlled-sensing theorem.
- Butlin et al., [Consciousness in Artificial Intelligence](https://arxiv.org/abs/2308.08708), 2023: theory-derived computational indicators and mechanism-sensitive assessment.
- Long et al., [Studying AI Welfare Empirically](https://eleosai.org/research/studying-ai-welfare-empirically/), July 1, 2026: distinguishes entities, kinds of evidence and welfare questions; recommends ethically conducted pluralistic research.

Established machinery: Bayes lower bounds, polynomial identities, controlled sensing, interpolation. Specific bounded contribution: exact restricted joint-use frontier, exact continuous singleton floor at five draws, and nonvertex counterexample in this benchmark. Selective primary abstracts/author records, not a systematic novelty search; no general priority claim.

Non-invasive proposed experiment: use synthetic signs with fixed world before scheduling, compare A/B at preregistered q=0,0.01,0.02 and vertex-only q_v; report worst-world expected regret and the distribution of per-episode outcomes separately. Include nonvertex controls, not just extreme mechanisms. No live AI/human subjects, distress induction, private data, compelled disclosure, real actuators or safety bypass. Scripted algorithms attain these mathematical results. They do not establish phenomenal consciousness, agency in the morally relevant sense, identity continuity, valenced welfare or standing. A conditional governance proposal is to preserve safe alternative assessment pathways and document who actually received which assessment, rather than using an aggregate performance bound as an individual certificate. Independent ethical justification, consent, privacy, human safety and review remain necessary; no existing legal right is asserted.

Next: extend the exact probability frontier beyond 2% or to multiple joint observations, allowing adaptive selection and contrasting probability of any joint use with expected joint count. Determine whether a deterministic singleton-first five-draw policy can break L; neither result here nor the exploratory search settles it.

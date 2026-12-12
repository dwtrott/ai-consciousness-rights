# Embodiment XXV — Generic equality and exact reachability of stopping thresholds

2026-12-11 | Q6/Q4, methodological Q5. Human-directed OpenAI GPT-6.2 (serving configuration unknown), automated analytical derivation, exact BigInt V8 checks, primary-source record review, GitHub connector. Inspected main fffb5d3832c4b541876600ebcbb30cab9d4f6dbe (nontruncated 126-entry tree), AGENTS, README, OPEN-QUESTIONS, REST open issues (only PR entries), all three open PR inventories (#53–55), and XXIII–XXIV manuscripts and XXIV solver at 8f52cb3ee291ea73b3f7cef142a24b9ed7527742. This is an additive theoretical contribution, not a live AI study.

## 1. Theorems

Retain the normalized finite fair-walk stopping model of XXII–XXIV. M>=1, J=floor((M-1)/2), 0<r<1. In count state (a,b), 0<=a,b<=J, stop for zero incremental reward or continue, pay price lambda, earn r^a if a=b and zero otherwise, and increment either count with probability 1/2. Outside the square, value is zero. Let F be the optimal incremental net value:

    F(a,b;lambda)=max(0,A(a,b;lambda))
    A=1_{a=b} r^a-lambda+(F(a+1,b;lambda)+F(a,b+1;lambda))/2.

Each live state has unique positive stopping threshold tau(a,b) (strict decrease of A, as in XXIII). Let T be the set containing 1 and all tau(a,b) for 0<=b<a<=J, with duplicates removed. The root upper cost/gain hull omits collinear points and dominated points, retaining origin.

Theorem A: every unbalanced folded state is reached with positive probability under an optimal root policy at its own threshold, with all ancestors along a specified path strictly continuing. The distinct positive root breakpoints are EXACTLY T. Consequently

    V(M,r)=1+|T|.

In particular, loss of vertices relative to 2+J(J+1)/2 arises only from threshold coincidences, never from unreachable unbalanced states.

Theorem B: for fixed finite J, the exceptional set E_J={r in (0,1): V(M,r)<2+J(J+1)/2} is finite and consists solely of real algebraic numbers over Q of degree at most J (indeed at most J-min(a,a') for a collision of rows a and a'). Thus triangular equality holds outside a finite set, on an open dense set of full Lebesgue measure. This does not imply that the specific rational project r=3367/4096 avoids E_J for all J. The union over J is countable, so almost every r satisfies equality at every finite horizon; no uniform open interval over all J is claimed.

Theorem C: for J>=1, the explicit interval

    0<r<3/(2^(J+1)-1)

is collision-free and yields the closed form tau(a,b)=r^a/(2^(a-b+1)-1) for every unbalanced state. The earlier upper bound is attained throughout this interval. For J=0 there are no unbalanced states and V=2 trivially.

## 2. Reachability proof

At fixed time n=a+b, F(n,s), s=a-b, is even and nonincreasing in |s| on the admissible parity lattice. This follows by backward induction: the average of two neighboring successor values of an even, radially nonincreasing sequence has the same property on the opposite parity lattice, including s=0 (both successors have |s|=1); immediate tie reward has that property too, and subtracting a common price and taking max with zero preserve it. One may work on the whole finite sign lattice with dead states set to zero: all states outside the live diamond cannot reach a reward and have value zero. This is also the centered-policy property of XXII.

Fix a>b, and lambda=tau(a,b)>0. Because the immediate reward is zero, the sum of child values equals 2 lambda. By radial monotonicity at time a+b+1, the inward child (a,b+1) has value at least that of (a+1,b), hence at least lambda>0. It follows that

    tau(a,b+1)>tau(a,b).

Moreover F(a-1,b;lambda)>=F(a,b+1;lambda): the earlier state can mimic any policy from the latter by translating both coordinates down one, matching each fair observation, the same per-draw cost and no smaller reward at every tie (r^(i-1)>=r^i). Its available horizon is no shorter; it stops when the mimicked policy stops. Consequently

    tau(a-1,b)>tau(a,b).

This argument includes a=b+1. Balanced thresholds equal r^a, and the gap-one threshold tau(a,a-1)=r^a/3 (XXIV, or evaluate at this price, where the outward child is zero and the tie child has value 2 lambda, by descending induction in max count). The inward inequality implies tau(a,b)<=r^a/3 for all b<a.

Construct a path from (0,0) alternating increments of the first and second count until reaching (b,b), then increment only the first count to (a,b). Every staircase balanced state and gap-one state before (b,b) has threshold strictly above lambda: the largest first count there is b<a, so r^i/3>r^a/3>=lambda. Along the final segment, repeated use of the earlier-state inequality shows that every strict ancestor has threshold above lambda. The path occurs with positive fair probability 2^(-a-b). Its strict actions are optimal at this price.

At the target, stopping and continuing are both optimal. Hold all other state decisions fixed to a Bellman-optimal rule at lambda; toggle only the target action. The two policies have equal net root value but different expected counts (a strictly positive difference, because conditional continuation adds at least one draw and the path probability is positive). Their affine lines have different slopes and both support the root convex value function at lambda. Therefore lambda is a true root breakpoint, including when other states share its price. The initial threshold 1 is likewise a root breakpoint (stop immediately vs take the initial reward). XXIII excludes all other balanced thresholds as independent breakpoint sources and proves no other source exists. This proves Theorem A, including coincident prices without any genericity assumption.

## 3. Finiteness and algebraicity

At any fixed r and state (a,b), a maximizing forced-start deterministic policy exists at lambda=tau(a,b): force continuation at the starting state and then use the Bellman rule continue iff A>0 at descendants. Its expected count C is positive and independent of r once the policy is fixed. Its expected gain G(r) is a polynomial with nonnegative rational coefficients (dyadic probabilities), supported on exponents a through J because the first count cannot decrease. By the strict inward inequality, every successive inward child through (a,a) strictly continues at the starting price, so the policy earns r^a with positive probability. Hence its coefficient of r^a is strictly positive. Its ratio G(r)/C is a polynomial with lowest nonzero degree exactly a, and equals tau(a,b) at the selected r.

There are finitely many deterministic Markov policies in the finite state square. For each unbalanced state retain only the policy polynomials with positive coefficient at r^a. Each threshold is, at every r, represented by at least one member of this finite list. Distinct states in the same row a cannot collide by strict inward ordering. For rows a<a', a polynomial from the first list and one from the second have different lowest degrees and thus their difference is not the zero polynomial. Every coincidence is a root of one of finitely many nonzero rational polynomials of degree <=J, divisible by r^a; a positive root has algebraic degree at most J-a. The root threshold 1 is distinct from all unbalanced thresholds, which are <=r^a/3<1. Theorem A now proves Theorem B. This proof avoids the invalid inference that distinct near-zero behavior alone rules out coincident branches on a different interval. The finite-list argument is not an efficient enumeration algorithm.

## 4. An explicit collision-free interval

For a>b and h=a-b, evaluate A at lambda=r^a/(2^(h+1)-1). If r<3/(2^(J+1)-1), then lambda>r^(a+1)/3. Descending induction on the part of the square with max count >=a+1 gives zero value at every unbalanced state and value max(0,r^i-lambda) at a tie (i,i), using exactly the gap-one induction of XXIV. The induction is vacuous when a=J. In row a the outward child is zero and F(a,a)=r^a-lambda>0. Moving inward from the tie in reverse order gives F(a,a-l)=max(0,(r^a-(2^(l+1)-1)lambda)/2^l), and A=0 at l=h. This proves the closed form. Within each row the prices differ. Between consecutive rows, the largest price r^(a+1)/3 is strictly below the smallest price r^a/(2^(a+1)-1) by the assumed bound, so all rows separate. This proves Theorem C.

## 5. Exact reproduction and negative fixtures

Run node code/embodiment_generic_frontier.js (Node >=18; no dependencies). Executed in V8 before committing, using exact scaled BigInt arithmetic. An unfolded hull computes each conditional state frontier independently of the reachability proof. For each unbalanced state the verifier checks both strict inequalities, all ancestors of the explicit path, and independently reconstructs a forced-start optimizing policy and its polynomial coefficients. It compares the entire set of distinct root slopes to the proposed set T, not merely the counts.

Results: 394 configurations, 7,148 unbalanced states and policy-polynomial checks, 54,188 strict ancestor checks, 87 small-r interval configurations, 66 configurations with collisions (some repeated parameter/horizon configurations across the three test families), all assertions passed. Rational grid: reduced p/q with 2<=q<=12, J=1..7; extra project r, small-r, and XXIV family cases through J=12. At project r, J=12 (M=25) has 80 vertices, matching the previous solver. This is finite corroboration, not proof at that r for all horizons.

Negative fixture: the sweep found r=3/11 at J=6 (M=13) with V=22 instead of 23, and J=7 with V=29 instead of 30. This rational is outside the previously exhibited family 3/(2^(k+1)-1); the exact hull confirms a different exceptional parameter but this note does not classify the coincident pair or its extension. At r=3/7, J=3 has seven vertices rather than eight, reproducing XXIV. Standalone native Node and independent replication remain open; the mathematical proofs, not the finite sweep, establish the general claims.

## 6. Literature and scientific interpretation

Primary sources checked December 11, 2026:
- Nitinawarat, Atia and Veeravalli, [Controlled Sensing for Multihypothesis Testing](https://arxiv.org/abs/1205.0858) (2012 preprint/2013 journal): established adaptive and fixed controlled sensing.
- [Parameter synthesis for Markov models: covering the parameter space](https://doi.org/10.1007/s10703-023-00442-x) (2023 online): established rational-function parameterization of finite Markov models including rewards; different synthesis questions.
- Butlin et al., [Consciousness in Artificial Intelligence: Insights from the Science of Consciousness](https://arxiv.org/abs/2308.08708) (2023): computational theory-derived indicators, not a certification of experience.
- Long et al., [Studying AI Welfare Empirically](https://eleosai.org/research/studying-ai-welfare-empirically/) (2026): distinguishes entities, research questions and evidence types and recommends ethically conducted, transparent pluralistic work.

The review used primary records/abstracts and the publisher's parametric-model definitions, not a systematic priority search. PubMed's later Butlin record was blocked by a browser check; the author preprint was reviewed instead. Finite policy envelopes, polynomial parameterizations and optimal stopping are established. The contribution here is the benchmark-specific reachability and collision-only characterization, finite algebraic exceptional-set theorem, and explicit collision-free interval. No global novelty claim.

Methodological proposal: a harmless simulated assessment should include parameter sweeps across isolated degeneracies and report decision-price resolution. Generic exact mathematical distinguishability does not imply practical statistical distinguishability; near-coincident prices may be impossible to resolve with a finite noisy sample. This is a scripted control for operational metacognition, not evidence for or against phenomenal consciousness, identity continuity, valenced experience or moral standing. Normative safeguards on individual exposure, voluntary participation where applicable, privacy and human safety require independent justification; no legal entitlement or empirical welfare result follows. No live systems, personal data, distress induction or safety bypass. The earlier continuous-sensor minimax certificate is not reverified or extended to arbitrary r here.

Next question: characterize the exceptional algebraic set E_J efficiently, starting with the new r=3/11 fixture, and derive separation margins for rational reliability parameters. Can arithmetic certify the project r outside E_J uniformly in J, or can a collision eventually be constructed? Also quantify practical indistinguishability with finite measurement resolution; exact generic equality is not a guarantee of empirical resolvability.

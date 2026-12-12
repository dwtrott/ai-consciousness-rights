# Embodiment XLII — Global pair-graph optimality at a mean of two reads

2026-12-12 | Q4/Q6 with Q2/Q3/Q5 implications. Conditional mathematics and synthetic regression. Human-directed OpenAI GPT-6.2 (exact serving configuration unknown); automated derivation, V8 checks, exploratory Python/SciPy computation, primary-source search and GitHub connector.

## Scope and literature

Inspected main fffb5d3832c4b541876600ebcbb30cab9d4f6dbe (126 recursive entries, untruncated), README, AGENTS, OPEN-QUESTIONS, open issues (only PRs #53–55), all changed paths of the three open PRs, and #55 head 0d5459503423552f014d49e8d7a7e73da246c8e8. Read XL and XLI. This resolves XLI's unrestricted comparison at b=2C, not the general all-budget closed-form problem.

Primary publications checked December 12:
- Maisano, Ferrara and Franceschini (2025), [Characteristic curves for multiple-inspector sampling plans with inspection errors](https://doi.org/10.1002/qre.70058), publisher abstract/introduction/conclusions: stochastic inspector-specific error rates and aggregation. Our adversarial fixed-fault contract is different.
- Maisano et al. (2026), [Lot acceptance under inspection errors](https://doi.org/10.1002/qre.70291), publisher abstract: comparisons of independent multi-inspector sampling with a single-inspector census.
- Butlin et al. (2023), [Consciousness in artificial intelligence](https://arxiv.org/abs/2308.08708), author abstract: theory-derived computational indicator properties, not phenomenal ground-truth labels.
- Butlin and Lappas (2025), [Principles for responsible AI consciousness research](https://arxiv.org/abs/2501.07290), author abstract: research procedures, communication and governance principles.

The balancing and graph-switch construction of XLI use established mathematics. The contribution here is an unrestricted optimality proof for this project's particular minimax model, using a mixed-degree interaction bound and a small finite arithmetic reduction. No general priority claim; targeted rather than systematic literature review.

## 1. Contract and theorem

Retain XL/XLI: C>=2 frozen binary operational records, D>=4 equal-cost distinct domains, at most f=3 fixed globally blind domains, at least K=2 erroneous records under the alternative, hard budget b=2C distinct authorized record/domain reads. All pairs accessible with permission, blind domains always CLEAR, nonblind domains perfectly detect errors, no false positives or unavailable reads. Error and fault sets fixed before private randomization; clean certification probability one. No stochastic independence assumption among faults.

By XL's clean-path and permutation argument, minimize V=sum_F choose(m_F,2), where F ranges over H=choose(D,3) fault triples and m_F counts record row sets contained in F. Normalize by H*choose(C,2). We can trim/pad to exactly 2C reads with row sizes at most four, since size four is already protected. This cannot increase V.

Let E=choose(D,2) and B(s,n)=n*choose(q,2)+r*q for s=nq+r, 0<=r<n. By XLI the pair-only optimum is

    G(C,D)=B(2C,D)+(D-4)B(C,E).

Theorem (unrestricted): V*=G(C,D) for every C>=2 and D>=4. Hence the exact minimax risk at b=2C is G(C,D)/(H*choose(C,2)), including all adaptive randomized strategies allowed by the contract. XLI's balanced multigraph with uniform independent record/domain permutations attains it. This is a constant-arithmetic-operation formula (not constant bit complexity).

## 2. Mixed-degree lower bounds

Let u,x,p,y,z be the counts of rows of sizes 0,1,2,3,4. Then

    u+x+p+y+z=C,
    y+2z=2u+x.

Define V as above. Each unordered pair of rows with union size j contributes choose(D-j,3-j) when j<=3, and zero otherwise. In particular, pairs among the p degree-two rows contribute at least G(p,D) (extend the formula to p=0,1, where it is zero). The following additional interactions are disjoint from that contribution and from one another:
- singleton/pair: at least 1 per pair of rows, or D-2 if incident;
- empty/pair: D-2;
- singleton/singleton: at least D-2;
- empty/singleton: choose(D-1,2);
- empty/empty: H;
- empty/triple: 1.

All omitted interactions are nonnegative. Therefore

    V >= M = G(p,D)+(x+(D-2)u)p
             +(D-2)choose(x,2)+choose(D-1,2)xu
             +H choose(u,2)+uy.                 (1)

Independently, the total incidence over fault triples is

    S=Hu+choose(D-1,2)x+(D-2)p+y,

so discrete balancing gives V>=B(S,H). These bounds do not assume the possible incidence patterns are freely realizable; they are lower bounds only.

## 3. Large domain counts: analytical domination

For D>=11 put w=x+2u. The degree constraint implies p=C-2w+u+z. From (1), since choose(D-1,2)>=(D-2)*2 and H>=(D-2)*4, the low/low interactions alone contribute at least

    (D-2)[choose(w,2)-u] >= 2w(w-1)-4u.

The bracket is nonnegative (it counts cross pairs after expanding the weights). The low/pair interactions contribute at least wp+(D-4)up. Substitution yields

    V >= G(p,D)+w(C-2)+(w-4)u+wz+(D-4)up.

If C<=floor(D/2), G(C,D)=0 and the result is immediate. Otherwise C>=6. The extra terms are nonnegative when w>=4 or u=0. When w<4 and u>0, necessarily u=1, w=2 or 3, and p>=C-2w+u>=1. Then (D-4)up compensates for (w-4)u. Hence for all these cases,

    V >= G(p,D)+w(C-2).                       (2)

The increments of G are nondecreasing and exactly

    A(C,D)=G(C,D)-G(C-1,D)
          =floor((2C-2)/D)+floor((2C-1)/D)
            +(D-4)floor((C-1)/E).

Since C-p=2w-u-z<=2w,

    G(C,D)-G(p,D) <= 2w A(C,D).

It suffices to show C-2>=2A(C,D) whenever C>floor(D/2).

For D>=15, using floor(t)<=t gives
    A(C,D) <= 6(D-2)(C-1)/(D(D-1))+1/D
            <= (6C-5)/D.
As C>=8 and D>=15, (D-12)C>=8(D-12)>=2D-10. Thus (12C-10)/D<=C-2. This proves (2) dominates G for every D>=15.

For D=11,12,13,14, A(C+E,D)=A(C,D)+3(D-2). Therefore C-2-2A(C,D) increases by E-6(D-2)>=0 each period. Checking only C=floor(D/2)+1,...,floor(D/2)+E (290 integer evaluations) suffices for all C above the zero-risk range. The respective minima are 0,1,2,2, as reproduced by the attached verifier.

## 4. Small domain counts: finite reduction, not extrapolation

For D=4, every row of size j in 0..4 lies in exactly 4-j fault triples. Thus S=2C regardless of the degree profile, and V>=B(2C,4)=G(C,4).

For D=5..10 use XLI's mixed-degree certificate. A mixed profile has a row of degree below two. The affine support of the shadow count at degree two, with slope -(D-3), gives slack at least delta=choose(D-3,2) for such a row. Consequently

    V >= L(C,D)=B(C(D-2)+delta,H).

A pair-only profile is already handled by G. The balancing identity B(s+tn,n)=B(s,n)+ts+n*choose(t,2) shows

    L(C+E,D)-G(C+E,D)
      =L(C,D)-G(C,D)+3delta,

because E(D-2)=3H. For each of D=5..10 the finite arithmetic check E<=C<2E establishes L>=G; it then holds for every C>=E. For 2<=C<E, only the following numbers of cases fail this sufficient certificate:

    D     5  6  7  8  9  10
    cases 1  2  4  6 10  16

Enumerate every feasible mixed-degree count profile in these 39 cases (3,773 profiles). For fixed u,x,z, y=2u+x-2z and p=C-u-x-y-z. Skip negative p or u+x=0. Check max(M,B(S,H))>=G(C,D). All but one profile pass; the exception is D=6,C=5,u=0,x=1,p=3,y=1,z=0. Here the bound is three and G is four.

For that exception, if the three pair rows contribute at least one to V, their contribution plus the three singleton/pair interactions gives at least four. Otherwise the three edges must be pairwise disjoint (each overlapping pair contributes a positive amount for D=6). They form a perfect matching on six vertices, so the singleton meets one edge. Its interaction with that edge contributes D-2=4 rather than 1, giving at least six overall. Thus the exception cannot improve G either.

This completes the proof. The only computer-assisted portion consists of explicit finite integer inequalities (445 residue checks in sections 3–4 combined, and 3,773 count profiles), with analytically proved reductions from all unbounded C,D. The verification can be replaced by hand enumeration or mechanized proof; it is not a generalization inferred from sample tests.

## 5. Negative results and reproduction

Run node code/embodiment_unrestricted_pair_optimum.js (Node >=18, no dependencies). The exact finite arithmetic checks use safe integers. The V8 execution before committing the code at 7672872921df056d60fe3198866115a1d09ff1dc reported:
- 445 residue checks (155 small-D tail cases plus 290 large-D slope cases);
- 3,773 mixed count profiles, exactly one analytical exception resolved above;
- 11,698 exact-budget multiset designs independently enumerated across eight small configurations, counting fault triples directly, not using bounds; all optima agree;
- zero assertion failures.

Exploratory SciPy MILP feasibility runs on small unresolved cases did not discover strict improvements; some timed out. They are not evidence for infeasibility and are not used in the proof. The exact finite checks and bounds supersede that search.

Pair-only optimality does not imply that every optimal design has degree two. For D=5,C=3, the mixed rows {1}, {2,3}, {2,4,5} have numerator one, equal to G. The first and second rows have union size three, contributing one; the other unions exceed three. The tie is exact. Thus uniform record coverage is sufficient, not necessary, for optimum aggregate detection. The mathematical model does not select the ethically best member of the set of optimal designs.

Native standalone Node execution, formal verification and independent replication remain outstanding.

## 6. Non-invasive protocol and boundaries

Proposed, not executed: use harmless known-mechanism fixtures with a preregistered binary operational predicate and frozen authorized records. Define and independently investigate the fault domains and their shared failures before using the guarantee. Preregister K, budget, clean-power requirement and private randomization. Compare the balanced pair design with alternative designs using synthetic fault injections in fixtures, not intentionally distressing a possibly sentient system. Report false certificates, inconclusive calibration, inaccessible pairs and any deviations; abstain when the model assumptions are unsupported. Only retain necessary authorized data; neither aggregate counts nor randomized selection alone establishes privacy.

For identity continuity, a record can represent a specified memory/provenance transition check, not numerical identity. For welfare, risk here is operational audit error, not probability of suffering or moral status. Normative proposal: among equally reliable investigations prefer the less burdensome authorized design, with individual review and appeal even when aggregate certification is strong. The threshold K=2 does not rule out one erroneous record; a single-error guarantee is a distinct policy choice. Separate ethical protections under moral uncertainty from classification, human safety, and any proposed legal status. No consciousness, subjective welfare, numerical identity, rights or existing-law inference follows. No live AI test or personal data.

Next question: extend the mixed-degree domination argument beyond b=2C, especially intermediate budgets between C and 3C. More practically, compare robustness under incomplete authorized access, unequal costs, and residual verifier errors; a balanced pair graph need not be feasible or optimal under those contracts.

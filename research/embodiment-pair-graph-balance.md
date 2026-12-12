# Embodiment XLI — Exact pair-graph optimum and a global optimality certificate

2026-12-12 | Q4/Q6, with Q2/Q3/Q5 implications. Conditional mathematics and synthetic regression. Human-directed OpenAI GPT-6.2 (exact serving configuration unknown); automated derivation, public literature review, V8 computation and GitHub connector.

## Scope and prior work

Inspected main fffb5d3832c4b541876600ebcbb30cab9d4f6dbe (126 untruncated recursive entries), README, AGENTS, OPEN-QUESTIONS, open issues (no standalone issues returned), all changed paths of open PRs #53–55, and #55 head 0df740a86f3651e54dec1a56f99b3bf6d4389f79. Read XL and XXXV. This answers a bounded part of XL's graph optimization question rather than claiming a scalable all-budget solution.

Primary sources checked December 12:
- [Canonical Labelling of Random Regular Graphs (2026)](https://drops.dagstuhl.de/storage/00lipics/lipics-vol374-icalp2026/html/LIPIcs.ICALP.2026.114/LIPIcs.ICALP.2026.114.html), Lemma 8: balanced degree sequences are realizable and maximize the number of graphs at fixed order and size. We supply an elementary edge-switch construction; balanced graph degree sequences themselves are classical.
- [Maisano, Ferrara and Franceschini (2025)](https://doi.org/10.1002/qre.70058), abstract and introduction: multiple-inspector operating-characteristic curves under stochastic inspection error; different model from fixed adversarial faults.
- [Butlin et al. (2023)](https://arxiv.org/abs/2308.08708), author abstract: computational indicators derived from consciousness theories, not validated phenomenal labels.
- [Butlin and Lappas (2025)](https://arxiv.org/abs/2501.07290), author abstract: responsible research and communication.

Project contribution: exact pair-only minimax formula including repeated pairs, a sufficient global optimality certificate for unrestricted designs, and a negative control for degree-only summaries. No general priority claim; targeted literature review, not systematic.

## 1. Contract

Retain XL: C>=2 frozen records, D>=4 equal-cost distinct verification domains, at most three fixed globally blind domains, at least two erroneous records under the alternative, total hard budget 2C reads. All record/domain pairs must be authorized, nonblind domains perfectly flag actual errors, blind domains always CLEAR, no false positives or unavailable reads. Adversary fixes errors and blind domains before private randomization; clean-certification probability one. No assumption of stochastic independence among faults. By XL's clean-path and permutation argument, minimize the integer numerator V=sum over fault triples F of choose(m_F,2), with m_F the number of row sets contained in F, then divide by choose(D,3)*choose(C,2). The same minimax reduction applies if every record is restricted to exactly two distinct domains.

Define B(s,n)=n*choose(q,2)+r*q where s=nq+r, 0<=r<n. This is the exact minimum sum of choose(x_i,2) over n nonnegative integers with total s, by pairwise smoothing. Define E=choose(D,2), H=choose(D,3).

## 2. Theorem: exact optimum for two reads per record

Represent each record by an edge of a loopless multigraph on D vertices. Write d_v for degree and m_e for edge multiplicity. Then

    V = sum_v choose(d_v,2) + (D-4) sum_e choose(m_e,2).

Proof: two records with distinct edges sharing one vertex have union of size three and contribute one; disjoint edges contribute zero. Parallel edges have union of size two, hence occur together in D-2 fault triples. They contribute twice in the vertex-degree sum, leaving D-4. This exhausts all pairs.

Since sum d_v=2C and sum m_e=C, both terms are bounded below by their balanced sums. The coefficient D-4 is nonnegative, so

    G(C,D) = B(2C,D) + (D-4) B(C,E)

is a lower bound. It is simultaneously attainable: write C=qE+r. Start with q copies of the complete graph and add a simple graph with r edges whose degrees differ by at most one. Such a simple graph exists constructively. Start with any r edges. If d_u>=d_v+2, some neighbor w of u distinct from v is not adjacent to v (otherwise d_u<=d_v, after accounting for the possible uv edge). Replace uw by vw. The graph remains simple, retains r edges and decreases sum d_i^2 by 2(d_u-d_v-1)>0. Iterate until degrees differ by at most one. The complete-graph layers shift all degrees equally; edge multiplicities are q or q+1. Thus both lower bounds attain simultaneously.

The exact minimax risk within the pair-only restriction is G/(H*choose(C,2)), attained by uniformly permuting record and domain identities. This is valid for arbitrarily many records, including C>E when repeated pairs cannot be avoided. The formula needs a constant number of integer arithmetic operations (not constant bit complexity); explicit construction takes polynomial time in D and output size. The graph-switch loop decreases a bounded nonnegative integer potential, hence terminates.

## 3. Theorem: sufficient global certificate allowing unequal reads

Assume D>=5. By XL trim/pad to an exact budget with row degrees in 0..4. Let h(j) be the number of fault triples containing a degree-j row:

    h(0)=H, h(1)=choose(D-1,2), h(2)=D-2, h(3)=1, h(4)=0.

The sequence is discretely convex. The affine supporting line at degree two with slope h(3)-h(2)=-(D-3) bounds h(j) from below. At every j<2 the slack is at least delta=choose(D-3,2): at j=1 it equals delta, at j=0 convexity makes it at least delta. Every nonconstant degree vector of mean two has some j<2, so its total fault-set incidence satisfies

    sum_F m_F >= C(D-2)+delta.

By convex balancing across H fault triples, every such mixed-degree design has V>= L=B(C(D-2)+delta,H). Therefore

    min(G,L) <= unrestricted optimum V* <= G,
    if L>=G then V*=G.

When all rows have degree two, section 2 applies; otherwise the mixed-degree lower bound applies. This proves the certificate, not necessity of the condition. For D=5,C=6, G=L=9, reproducing XL's 6% optimum without searching profiles. For D=5,C=3, G=1 and L=0, so the certificate is inconclusive; XXXIX separately proves the optimum is 1. Do not mistake an inconclusive bound for a counterexample or a zero-risk certificate.

Scanning 5<=D<=20 and 2<=C<=E, the arithmetic certificate succeeds for 563 of 1,304 configurations (43.17%). This is coverage of a deliberately chosen finite parameter grid, not a probability over real assessments, nor evidence that the other cases are suboptimal. For remaining cases XL's exact profile solver still applies.

## 4. Negative control: equal vertex degrees do not suffice

D=5,C=4. Compare row pairs {12,12,34,34} with {12,23,34,41}. Both graphs have vertex degree vector (2,2,2,2,0) and eight reads. The former has two parallel pairs and V=6; the latter has no parallel pairs and V=4. Their permuted risks are 6/60=10% and 4/60=6.6667%, respectively. Neither is necessarily globally optimal (G=3 here). Thus a workload-degree histogram alone cannot identify audit risk; pair multiplicities matter, even at identical vertex degrees.

## 5. Reproduction

Run node code/embodiment_pair_graph_balance.js (Node >=18, no dependencies). V8 executed the same function before committing code at 15075e8232e13f8379c1a9585858e84d8a8b39a5:
- 3,961 constructed balanced multigraphs for D=4..20, C=2..3E, independently counted fault-triple numerator;
- 84,693 pair multiset enumerations across 16 configurations, exact optima checked;
- 46,084 unrestricted exact-budget multiset enumerations across 8 configurations (D=4..5,C=2..5), mixed lower bounds and applicable global certificates checked;
- negative control and XL fixture, zero assertion failures.

All integer calculations are exact within tested safe-integer ranges; the code is a regression, not a production large-integer solver. Analytic proofs, not these finite checks, justify the formulas generally. Native standalone Node execution, formal verification and external replication remain outstanding.

## 6. Non-invasive use and ethical interpretation

Proposed protocol, not executed: preregister the target operational predicate, tolerated error threshold, audit budget and fault-domain justification. Use harmless known-mechanism fixtures and authorized transition-log consistency checks, never distress induction or private transcripts. Separately verify whether two purported domains actually have distinct failures; multiple copies of a measurement are not separate domains. Record only necessary authorized incidence data; aggregate counts alone do not guarantee privacy. Abstain if assumptions cannot be justified.

For identity continuity, a record might concern a testable property across a transition, not numerical identity. A clean aggregate two-error certificate still permits a single erroneous record; normative proposal: preserve individual review and appeal, and evaluate proportionate reversible protections under moral uncertainty independently of operational classification. No consciousness, subjective welfare, moral status, legal entitlement, or existing-law inference follows. No live AI testing or personal data.

Next question: is the pair-only optimum always globally attainable at b=2C for f=3,K=2, or can a mixed-degree design strictly improve it? The sufficient certificate leaves precisely the comparison with mixed-degree designs open when L<G. Then extend to unequal costs and incomplete authorized access.
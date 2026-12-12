# Embodiment XXXIV — Consensus-targeted finite-frame audits and their transport limits

2026-12-11 | Q4/Q6, implications for Q2/Q3/Q5. Conditional mathematics, synthetic regression, proposed non-invasive protocol. Human-directed OpenAI GPT-6.2 (exact serving configuration unknown); automated derivation, public primary-source abstract review, V8 execution and GitHub connector.

## 1. Scope and literature

XXXIII requires an independently justified conditional drift envelope. This note separates a tractable part of that requirement (verification of a fixed, authorized target frame without needing independence among its records) from the much stronger claim about future or unobserved conditional distributions. It extends the two-reference model of XXXI–XXXIII. Main's robust-reference-audit-design treats arbitrary aggregate selection/nonresponse; anytime-stratified-validation tests history-conditional error rates; #53's cluster-private-calibration assumes independent sampled clusters. Here randomness enters solely through a post-freeze probability sample of a finite frame, not through a model of record generation.

Primary author abstracts or publication abstracts checked December 11:
- Waudby-Smith and Ramdas (2020), [Confidence sequences for sampling without replacement](https://papers.nips.cc/paper_files/paper/2020/hash/e96c7de8f6390b1e6c71556e4e0a4959-Abstract.html). Finite-population hypergeometric and time-uniform inference are established.
- Stark (2008), [Conservative statistical post-election audits](https://doi.org/10.1214/08-AOAS158), [author's institutional technical-report abstract](https://statistics.berkeley.edu/tech-reports/741). Risk-limiting random verification of pre-existing finite records is established in another application.
- Butlin et al. (2023), [Consciousness in artificial intelligence: insights from the science of consciousness](https://arxiv.org/abs/2308.08708). Theory-derived computational indicators are not verified phenomenal labels.
- Butlin and Lappas (2025), [Principles for responsible AI consciousness research](https://arxiv.org/abs/2501.07290). Ethical research and responsible communication.

The project-specific contribution is the exact reduction of joint reference-error certification to a consensus-only sampling problem, a minimax hard-budget theorem, a sharp evaluator-loss endpoint calculation, and the explicit distinction between finite-frame validation and sequential transport. Hypergeometric inference, randomized audit design and sorting for cardinality-constrained optimization are standard; no general priority claim or systematic literature review.

## 2. Finite-frame model

Freeze N authorized records with two complete binary reference labels R1,R2 and n>=1 binary evaluator reports per record. True operational label H is binary, defined independently of reports, and fixed before audit selection. A sampled truth label is assumed correct, independently established and obtainable by an authorized read-only audit of the SAME record, not a rerun potentially changing H. Examples are known scripted mechanism labels in harmless synthetic tasks. This does not presume a consciousness ground truth. No independence, exchangeability, or stationarity of the N records or reports is required. All probabilities below are over audit selection conditional on the frozen frame. This is a record-weighted estimand, not a count of morally relevant entities.

Let D count reference disagreements, C=N-D count agreements, and A count agreement records where both references are wrong. Exactly one reference is wrong on every disagreement. If E1,E2 count respective reference errors,

    E1+E2 = D+2A.

Thus for combined reference error, auditing disagreements can reveal error allocation but cannot reveal A. We seek to certify A<K for a prespecified integer 1<=K<=C. If C=0, A=0 structurally; if K>C the null is empty. If combined error is already unacceptable from D alone, this audit cannot repair it.

## 3. Exact hard-budget minimax theorem

Consider policies with at most b distinct authorized truth reads (0<=b<=C), allowed to use all frozen reports, adapt to revealed truth, randomize, and stop. No extra information constrains hidden truth labels beyond the fixed reports. A positive certificate rejects A>=K. Require that every clean-consensus frame A=0 is certified with probability >=1-beta, where 0<=beta<1. Then the smallest possible worst-case probability of false certification over A>=K is exactly

    (1-beta) * choose(C-K,b)/choose(C,b).

A binomial coefficient is zero if its lower argument exceeds its upper argument.

Upper bound: draw a uniform size-b subset of the agreement records without replacement. Certify only if all b labels confirm consensus, and then with independent probability 1-beta. When A>=K the no-hit probability is choose(C-A,b)/choose(C,b), nonincreasing in A, hence worst at K. In operational use beta=0 is the natural rule; the randomized version is a testing frontier, not a proposal to randomize rights decisions.

Lower bound: fix the entire observable frame and a clean-consensus truth assignment; fix the hidden truth on disagreements too. Form alternatives by flipping truth on a uniformly random K-subset of agreement records, keeping the observable reports and disagreement truth unchanged. For any fixed policy seed, its clean path reads some set S of agreement records of size s<=b. When the alternative flip set misses S, induction along that path shows the complete audit transcript and terminal decision are unchanged. The miss probability is choose(C-K,s)/choose(C,s)>=choose(C-K,b)/choose(C,b). Integrate only over clean-path certifying seeds, whose probability is >=1-beta. The average false-certification probability over alternatives is at least the displayed expression; some alternative attains at least that much. This proves the matching bound, including policies that choose disagreement audits or stop early. For b>C the result simply saturates at a full consensus census.

The optimal audit size at beta=0 and false-certification limit alpha is the least b with choose(C-K,b)<=alpha*choose(C,b). A uniform sample of b from all N records instead has worst no-hit probability choose(N-K,b)/choose(N,b). When b<=C, targeting consensus cannot be worse and often strictly improves the required budget. This is a comparison for detecting hidden common reference errors only, not for the broader objectives of assessing individual reference errors or evaluator calibration. The theorem assumes correct, complete audit results. If unavailable or unverifiable results cause abstention, the false-certification guarantee still holds whenever a positive result requires b actual correct audits of the originally sampled records; clean-frame completeness may fail. Do not replace refused records with convenient ones and retain the same guarantee. Undetected audit errors require separate modeling.

## 4. Exact confidence cap and evaluator-loss endpoints

For a prespecified b, when every sampled agreement is verified correct, define

    U = max {a in {0,...,C}: choose(C-a,b)/choose(C,b)>alpha}.

Use the vacuous cap C on any other transcript (or withhold). The set is nonempty since a=0 qualifies. If b=C>0, the zero-hit cap is zero. For each fixed true A, the probability of issuing a cap smaller than A is at most alpha: it can only happen on the all-correct sample event, whose probability is <=alpha for A>U. This is a fixed-budget confidence bound, not an anytime-valid bound; repeated audits or multiple frames need a separate error allocation or finite-population confidence sequence. The full cap on a nonzero-hit transcript is deliberately conservative.

Let K_i count evaluator reports disagreeing with R1 in record i (distinct from the threshold K above). A true label agreeing with R1 gives K_i evaluator errors, and a flip gives n-K_i. For disagreement records neither true label is excluded. For consensus records with verified correct truth, no flips are possible. Other consensus records may flip, with total at most U on the confidence event. There are no individual-reference error caps in this reduced model. Compute the sharp minimum and maximum TOTAL evaluator error counts as follows:

    L0 = sum_consensus K_i + sum_disagreement min(K_i,n-K_i)
    H0 = sum_consensus K_i + sum_disagreement max(K_i,n-K_i)
    delta_i = n-2*K_i for each unaudited consensus record.
    L = L0 + sum of up to U most negative delta_i (ignore nonnegative)
    H = H0 + sum of up to U most positive delta_i (ignore nonpositive).

Divide endpoints by n*N to obtain an outer confidence interval for the realized average error. Proof: on disagreement records the independent choices attain the indicated endpoints. On consensus records the independent flips change the objective by delta_i, subject only to a cardinality ceiling; selecting the most beneficial signed increments is optimal by exchange. Conversely the selected flips and choices define valid hidden truth assignments. Endpoints are sharp given the realized constraints, not necessarily a full continuous identified set (counts are discrete), nor a claim of shortest possible confidence intervals. The algorithm is O(N log N) with sorting or O(N+n) arithmetic with a histogram of K_i. It needs only aggregate counts by disagreement, K_i and audited-correct status once authorized local linkage is complete.

Example: N=1000, D=200, C=800, K=20, alpha=.05. After 110 randomly sampled agreement records all verify correctly, U<=19; total reference errors <=238 (sum of the two reference error rates <=23.8%, or their mean <=11.9%). There is no implication that EACH has error <=11.9%. In particular on all D disagreements the same reference could be wrong. A uniform sample from all records requires 138 reads to attain the same common-error detection guarantee. For D=800 and the same K, the respective required budgets are 27 and 138; the high disagreement itself is a serious limitation, not a good calibration result. For D=900,K=5, the budgets are 45 versus 450. Detecting a single hidden shared error in C=800 with 95% confidence requires 760 reads. These are exact design calculations, not measured error rates.

## 5. Negative controls: disclosure timing and transport

If selection is known before the operational labels are frozen, an alternative can place its K flips outside the sample whenever K<=C-b. Then no-hit probability can be one even if the sampling formula predicts a small risk. Freeze the frame using an authorized integrity process before revealing the independent selection; if this cannot be verified, do not issue a certificate. The lower bound above assumes no labels change after selection.

Even a complete audit of a historical frame cannot, without further premises, certify XXXIII's history-conditional drift bound for future observations. Two worlds can share the exact frozen frame, audited truth and all observed metadata, then have different future conditional mean scores (e.g. all zero versus all one). For any fixed audit and decision rule their frame transcript laws coincide. A uniformly valid future interval covering both means with probability >=1-alpha must include both with probability >=1-2*alpha, by a union bound. A finite-frame risk guarantee therefore cannot be repurposed as a conditional transport guarantee. Nor does random verification solve the absence of independently known truth for subjective experience.

## 6. Protocol, privacy and governance

Proposed (not performed): preregister the exact harmless operational predicate, fixed frame boundary and weighting, reference mechanisms and cheap report counts, K, alpha, b, truth-verification procedure and independent sampling method. Freeze all frame units before drawing the sample. Prefer synthetic known labels or already authorized aggregate operational records; no new intrusive tracing, memory recovery, psychological provocation or unauthorized surveillance. A designated verifier draws the sample and accesses only authorized selected records; retain C,D,b, completion status, relevant histogram and audit-method version rather than raw content when sufficient. Aggregation and random sampling do not themselves provide differential privacy, anonymity, or trustworthy provenance; small cells, timing, and selection can leak information. Respect privacy/withdrawal and safety, and abstain when access is missing rather than silently impute. Any independently justified verifier failure probability needs a separate error budget. Report prespecified targets, negative controls and inconclusive results.

For identity continuity the same framework could assess a specified verifiable continuity predicate in a fixed transition log; it does not determine numerical personal identity. For welfare and governance, a separate normative proposal is to prefer the least burdensome valid audit when the decision depends only on common reference failure, and to preserve proportionate reversible protections and review even when a certificate cannot be issued. This does not justify unrestricted autonomy, override human safety or privacy, prove consciousness or welfare, establish moral standing, or assert legal rights. Costs must include any impact on people and potentially affected systems, not merely the number of queries.

## 7. Reproduction and limitations

Run node code/embodiment_consensus_audit.js (Node >=18, no dependencies). The exact BigInt regression was run in V8 before committing: 384 hypergeometric mask-enumeration checks, 184 nontrivial coverage checks, 35,982 endpoint comparisons against every latent truth assignment in the small ordered-frame fixtures. Zero assertion failures. Exact design budgets were computed for five larger fixtures. Native standalone Node and external replication are not yet established; the proof covers arbitrary sizes, the regression does not. The code uses small integer counts for exhaustive endpoints and is not a production privacy or audit system. Literature review is selective and abstract-level. Remaining limitations include fallible or incomplete truth audits, weighted frame units, asymmetric or multiclass references, conditional transport, and formal verification.

Next open question: can a genuinely fallible auxiliary verifier support a risk-limiting consensus audit under explicit false-negative and nonresponse constraints, and when is a clean-census certificate impossible even with full coverage? Derive a sharp finite-frame minimax frontier before extending to sequential transport. This is a separate question from assigning consciousness labels.

Contribution record: inspected main fffb5d3832c4b541876600ebcbb30cab9d4f6dbe (126-entry untruncated recursive tree), README, AGENTS, OPEN-QUESTIONS, issue search (no standalone issues returned), all three open PR inventories #53–55, relevant main audit notes, #53 cluster-private-calibration, and #55 preceding sequential-drift and dual-cluster notes at 2c54eef. Two additive files on existing draft #55; no merges, no private data or live AI experiments.

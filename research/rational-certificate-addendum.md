# Numerical assurance addendum: exact rational bounds for the factorized certificate

2026-12-08 | Q4/Q5 | Addendum to PR #52, not a separate PR. No prior file changed. This addresses a numerical assurance gap before adding a more complicated joint confidence geometry.

## Scope and prior art

Primary publication records checked on December 8: Chernoff (1952), https://www.jstor.org/stable/2236576 (exponential-moment inference); Gleixner, Steffy and Wolter (2016), https://doi.org/10.1287/ijoc.2016.0692 (exact rational LP computation, an established field, not the same nonlinear problem); Butlin et al. (2026), https://doi.org/10.1016/j.tics.2025.10.011 (theory-derived indicators are not consciousness ground truth). For the next joint-region step see Wasserman, Ramdas and Balakrishnan (2020), https://pubmed.ncbi.nlm.nih.gov/32631986/ (finite-sample likelihood-ratio confidence sets). These are selective primary-source checks, not a priority claim. The contribution is an independently implemented rational realization of #52's specific relaxation, not a new general optimization theorem.

## 1. Exact confidence inversion

Let k successes in n iid Bernoulli observations and one-sided tolerance a=A/C be given. For grid t=j/D <= k/n, D=2^b, compare integers

    C n^n j^k (D-j)^(n-k) <= A D^n k^k (n-k)^(n-k).

This is precisely exp[-n KL(k/n || t)] <= a, with 0^0=1. On this side of the empirical proportion, the left/right ratio increases monotonically in t. Integer bisection finds the largest grid point satisfying the inequality. If k=0 or n=0 return zero. The grid result is no greater than the continuous Chernoff lower endpoint, with discrepancy at most 1/D, including k=n. Complement the count for the upper endpoint. Thus no logarithm, exponential, floating-point tolerance, or numerical root estimate is used in the statistical decision.

Apply the identical #52 simultaneous event: a=alpha/(3J+2) for J cells across both arms, and a separate beta allocation for calibration. qL=max(lower cell mass, lower completed mass), mL=lower completed mass, pL=lower conditional reference-positive rate. Calibration B=2 upper(error count, calibration n, beta) assumes balanced iid calibration with independently established truth and zero upward drift; no calibration gives B=2. Conditional binomial inference and the union bound are unchanged. At b=20 the individual grid loss is at most 2^-20; no global effect-loss rate follows automatically, since mL can approach zero. The resulting lower certificate has coverage at least 1-alpha-beta under #52's assumptions; no multiple-method selection after looking at results is licensed.

## 2. Rational primal-dual enclosure

Use #52's H(s)=mL*s+(qL-mL)*s/[Gamma-(Gamma-1)*s] for finite rational Gamma>=1, or H(s)=mL*s for unrestricted selection. For mL=0 or pL=0 omit the row. The optimization minimizes sum H_j(s_j) subject to sum mL_j(pL_j-s_j)<=B and 0<=s_j<=pL_j.

For any rational lambda>=0, define the convex function
    F_j(s)=H_j(s)+lambda*mL_j*(pL_j-s).

Its derivative is monotone. Exact comparisons of H'_j(s) with lambda*mL_j locate a bracket [l_j,h_j] containing an inner minimizer. If an endpoint is optimal the bracket is a singleton. For rational midpoint t_j, the tangent inequality yields

    min F_j >= F_j(t_j)+min(F'_j(t_j)*(l_j-t_j), F'_j(t_j)*(h_j-t_j)).

The restriction to the bracket is legitimate because it contains a global inner minimum, even when the minimum is not unique. Hence the sum of these rational minorants minus lambda*B is a certified lower bound by weak duality. No assertion of exact square roots or rounding guards is needed.

An upper bound on the *relaxed optimization value* is obtained by taking the approximate d_j=mL_j(pL_j-t_j) and repairing the sum to B, using rational transfers within [0,mL_j*pL_j]. For 0<B<sum capacities, the total repair is feasible. Boundary budgets return their exact value. Evaluating the primal on the repaired point bounds the minimum from above. The outer multiplier bisection uses approximate inner minimizers and is only a search heuristic; validity of both endpoints is independent of whether its updates track the exact optimal multiplier. Retain the best lower and upper values across iterations. Both bounds remain valid at every completed iteration, and their gap is an explicit a posteriori numerical diagnostic. The upper optimization endpoint is emphatically NOT an upper confidence bound on the actual operational effect.

Finally take the maximum of the certified lower relaxation endpoint minus one, the shared-event direct lower bound, and -1. The corresponding maximum applied to the feasible primal upper gives an enclosure for that relaxed certificate's optimum, not for the true effect. All comparisons controlling decisions are exact BigInt rational operations; display decimals are truncated toward zero and must not be re-used as certified endpoints.

## 3. Reproduction and negative results

Run `node code/rational_factorized_certificate.js` (Node >=18; no dependencies). Executed the underlying function in V8 before committing. All 264 exact small-binomial coverage checks and 3,300 exact comparisons to feasible allocation grid points passed. The optimizer also checks primal feasibility and weak duality in every iteration and a gap <.001 on 180 small optimization instances. These are tests, not proof-assistant verification.

Four deterministic count fixtures are hard-coded, with identical oriented counts in both arms. They are illustrative, not independent random trials, power estimates, held-out evaluation or actual AI data. Alpha=.04, beta=.01; b=20 and 24 bisection steps. Values below are display approximations.

| Fixture | n per arm | Calibration n | Unrestricted | Gamma=1 | Gamma=4 |
|---|---:|---:|---:|---:|---:|
| High coverage | 2000 | 4000 | +.56160926 | +.65275722 | +.60763724 |
| Selective coverage | 2000 | 4000 | -.70272254 | +.29558673 | -.10585586 |
| Same selective proportions, fourfold counts | 8000 | 16000 | -.67160606 | +.45924823 | +.10868336 |
| No completed reference | 2000 | 4000 | -1 | -1 | -1 |

The displayed optimization gaps are 0 or 4e-8; zero displayed means gap <1e-8, not necessarily equality. Every fixture gap is <5e-8 (display truncation at 8 decimal places). The selective fixture under Gamma=4 remains negative at the smaller n despite negligible optimizer error. At fourfold hypothetical counts the same factorized method certifies a positive direction under Gamma=4. This is a demonstration for constructed counts, not a sample-size guarantee; the unrestricted direction still cannot be certified and zero completed references correctly withhold. It separates numerical optimization error from the uncertainty contributed by the finite-sample confidence construction. It does not isolate statistical uncertainty from structural assumptions.

## 4. Next joint-region experiment

A joint multinomial region is still outstanding. A candidate established construction: for fixed prespecified arm counts n and K categories, use the uniform Dirichlet predictive count law Q(c)=1/binom(n+K-1,K-1). For the multinomial count law P_p(c), the likelihood ratio Q(c)/P_p(c) is an e-variable under P_p, since its expected value is the sum of Q over P_p's support, at most one. Therefore the set P_p(c)>=alpha*Q(c) has coverage at least 1-alpha by Markov (including boundary distributions). The product predictive law may similarly be used across independent arms. This can be evaluated for rational p using integer products. It is a joint likelihood constraint, not a guarantee of tighter confidence than the factorized method; the predictive complexity penalty can be substantial. A certified outer relaxation or interval branch-and-bound plus a prespecified held-out benchmark is required before reporting power gains. Neither this optimizer nor that experiment is implemented in this addendum.

## 5. Governance and contribution record

Numerical exactness does not establish that an endpoint measures welfare, personal identity, genuine preferences or consciousness. The endpoint, selection odds, calibration transfer, relevant moral interests and normative protections need independent justification. No ethical or legal entitlement follows automatically. Use only authorized, harmless synthetic data, preserve nonparticipation as distinct from failure, and never override privacy, safety, consent or lawful deletion to improve validation. No live AI or human experiment was conducted.

Human-directed ChatGPT GPT-6.2 (exact serving configuration unknown); automated mathematical derivation, V8 tests, literature lookup and GitHub connector. Inspected main fd32dc538974e71d316056e54544717f510cdfea, complete inventory, charter, AGENTS, OPEN-QUESTIONS, main research notes, issue collection (52 PRs, no standalone issues), all 52 open PR titles, detailed #51/#52 manuscripts and #52 code. Chose to extend existing #52 rather than add PR #53, and to isolate numerical assurance before tackling joint confidence geometry. Rational grid size, finite iteration budget and constructed fixtures are choices, not prespecified empirical design. Native Node execution and Lean verification remain outstanding. BigInt complexity for very large counts is not benchmarked. No prior file modified and no PR merged.

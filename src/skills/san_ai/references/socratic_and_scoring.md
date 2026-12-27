# Socratic Discovery, 40-Point Matrix & Pre-Mortem Rubric (`/san_ai plan`)

## 1. Socratic Alignment (Ask Only What Isn't in `PRODUCT.md`)
Ask 3–5 concise closed questions before writing a roadmap:
1. **Goal & Horizon:** Quick fix / 48h MVP / full refactor / production hardening?
2. **Users & Environment:** Global web SaaS / CLI devs / API consumers / mobile / low-bandwidth offline?
3. **Non-Negotiables:** Auth, billing, compliance, zero-downtime migration, or backwards compatibility?
4. **External Skills & Assets:** Existing design system (`DESIGN.md`), mockups, or companion skills (e.g., `impeccable`) to weave into prompts?
5. **Hard Constraints:** What must remain untouched or excluded from scope?

## 2. 40-Point Deterministic Scoring Matrix (`scripts/score_idea.py`)
| Pillar | Weight | Max | Scale |
| :--- | :---: | :---: | :--- |
| 1. User & Business Impact | `1.0` | `10` | `1` trivial -> `10` high leverage |
| 2. Feasibility & Simplicity (inverted) | `1.0` | `10` | `1` fragile mega-rewrite -> `10` clean minimal slice |
| 3. Workflow / Environment Fit | `1.2` | `12` | `1` high friction -> `10` native fit (veto `< 4.0`) |
| 4. Risk & Dependency Control (inverted) | `0.8` | `8` | `1` critical exposure -> `10` safe & reversible (veto `< 3.0`) |

- **Thresholds:** `< 28` REJECT | `28–31.9` GO_CONDITIONAL | `>= 32` GO_PRIORITY.

## 3. Pre-Mortem Prompt (6 Months Post-Launch)
Ask: *"We are 6 months after shipping this change and it caused an outage, regression, or security incident. What are the 3–5 exact structural causes — and what mechanical check prevents each one today?"*

Typical real-world causes to check:
- Authorization gaps (IDOR/BOLA), mass assignment, leaked secrets
- Non-idempotent retries or missing ACID transactions
- Parallel worker file collisions or uncontracted API drift
- Fake green tests (mocking the unit under test, skipped tests, missing E2E)
- Context drift across long sessions (`> 120k` tokens) or unverified UI states

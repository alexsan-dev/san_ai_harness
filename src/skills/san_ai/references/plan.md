# `/san_ai plan` — Discovery, Prompt-Roadmap & Visual HTML/SVG Technical Plan

Combine Socratic discovery, Pre-Mortem risk analysis, deterministic 3-option scoring, executable **Prompt-Roadmaps** (`.md`), and self-contained **Visual Technical Plans** (`.html` + inline SVG diagrams).

## Protocol
1. **Socratic Alignment (3–5 Closed Questions):** Read `.agents/rules/PRODUCT.md` and `.agents/rules/PROJECT.md` first; ask only unresolved scope/risk decisions via `ask_question` (or `question`). See [socratic_and_scoring.md](socratic_and_scoring.md).
2. **Parallel Read-Only Recon:** Dispatch `san-explorer` (`file:line` facts, installed external skills) and `san-architect` (6-month Pre-Mortem, Contract-First lock, 3 viable options — zero strawman).
3. **Deterministic Option Scoring:**
   ```bash
   python3 .agents/skills/san_ai/scripts/score_idea.py \
     --profile <global_saas|cli_devtools|api_platform|mobile_consumer|low_bandwidth_offline> \
     --impact <1-10> --effort <1-10> --fit <1-10> --risk <1-10>
   ```
4. **Compile Prompt-Roadmap (`roadmaps/<PHASE>_<TOPIC>_<DDMMYYYY>.md`):**
   Use [PROMPT_ROADMAP_TEMPLATE.md](../templates/PROMPT_ROADMAP_TEMPLATE.md) with factual baseline, Pre-Mortem, disjoint `Owned files`, copy-pasteable wave prompts (weaving external skills like `/impeccable` and `/goal`), and `exit 0` verification gates. Validate mechanically:
   ```bash
   node .agents/skills/san_ai/scripts/validate_prompt_roadmap.mjs roadmaps/<FILE>.md
   ```
5. **Generate Visual Technical Plan (HTML + 2 Inline SVG Diagrams):**
   ```bash
   node .agents/skills/san_ai/scripts/render_plan_html.mjs roadmaps/<FILE>.md --out=design/plans/<SLUG>.html
   # Optional local browser preview (Ctrl+C to stop) or A4 PDF export:
   node .agents/skills/san_ai/scripts/render_plan_html.mjs roadmaps/<FILE>.md --serve --port=0
   node .agents/skills/san_ai/scripts/render_plan_html.mjs roadmaps/<FILE>.md --pdf
   ```
   The generated HTML is zero-CDN, print-ready, and embeds Wave Topology + Gate Architecture SVGs, Pre-Mortem table, Copy buttons for every prompt block, and Decision Cards awaiting GO.

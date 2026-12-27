# `/san_ai build` — Adaptive Execution & Parallel Disjoint Waves

Execute validated Prompt-Roadmaps or scoped changes safely without file collisions or Testing Theater.

## Protocol
1. **Pick Execution Mode:**
   - **Small / Single-Layer Task:** Direct `Plan -> Execute` in the current session (fastest path, zero worker overhead).
   - **Multi-Layer / Parallel Waves:** Dispatch `san-builder` workers via `swarm` (`agy.executor`) or `san_swarm` (`opencode.executor`) configured in `.agents/models.json`.
2. **Enforce Disjoint Ownership:** Assign every concurrent lot an explicit, non-overlapping `Owned files` list. Never let two active workers edit the same file.
3. **External Skills First:** When a lot targets UI/UX and `impeccable` is installed, read its relevant playbook (including `craft-floor.md` before UI edits) instead of inventing generic styling.
4. **Engineering Discipline:**
   - Keep UI components `< 220` lines and backend services `< 200` lines.
   - Wrap multi-table writes in ACID transactions; enforce server-side ownership checks (anti-IDOR) and idempotency on retry-prone mutations.
   - Write real unit/integration tests covering happy path, validation failures, auth/IDOR rejection, and idempotent retries.
   - Optional scripted orchestration: `python3 .agents/skills/san_ai/scripts/autonomous_slice_workflow.py --self-test`.
5. **Handoff:** Run `/san_ai verify` before checking off any `- [x]` roadmap item.

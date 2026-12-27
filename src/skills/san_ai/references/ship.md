# `/san_ai ship` — Archive, Changelog & Release Readiness

Turn verified work into a clean, reversible, documented release.

## Protocol
1. **Archive Completed Roadmap (100% Checked Only):**
   ```bash
   bash .agents/skills/san_ai/scripts/archive_roadmap.sh roadmaps/<FILE>.md
   ```
   Fails with exit `1` if any `- [ ]` checkbox remains open or zero `- [x]` tasks exist. Moves the file to `roadmaps/archives/` and outputs a SHA-256 verification digest.
2. **Record `CHANGELOG.md` (English Keep a Changelog 1.1.0):**
   ```bash
   bash .agents/skills/san_ai/scripts/changelog_helper.sh \
     --type <Added|Changed|Deprecated|Removed|Fixed|Security|Performance> \
     --desc "<concise summary of verified change>"
   ```
   Template: [CHANGELOG_TEMPLATE.md](../templates/CHANGELOG_TEMPLATE.md).
3. **Rollback & Health Readiness:**
   - Confirm `git status` is clean of `.agents/`, temp files, and secrets.
   - Verify rollback takes `< 30s` (atomic release swap or pinned immutable tag).
   - For database/volume changes, confirm a restore test ran in an ephemeral container (`docker run --rm`).
   - Run local health check when applicable:
     ```bash
     bash .agents/skills/san_ai/scripts/infra_health_check.sh --local
     ```
4. **Never Publish Unasked:** Only commit, push, tag, publish, or deploy with explicit user approval.

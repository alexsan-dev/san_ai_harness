<p align="center">
  <img src="https://raw.githubusercontent.com/alexsan-dev/san_ai_harness/main/logos/logo_icon.svg" alt="san_ai_harness logo" width="96" height="96" />
</p>

<p align="center">
  <a href="https://github.com/alexsan-dev/san_ai_harness/actions/workflows/ci.yml"><img src="https://github.com/alexsan-dev/san_ai_harness/actions/workflows/ci.yml/badge.svg?style=for-the-badge" alt="CI"/></a>
  <a href="https://www.npmjs.com/package/@alexsan-dev/san-ai-harness"><img src="https://img.shields.io/npm/v/%40alexsan-dev%2Fsan-ai-harness?style=for-the-badge&color=06B6D4&label=npm" alt="npm version"/></a>
  <a href="package.json"><img src="https://img.shields.io/node/v/%40alexsan-dev%2Fsan-ai-harness?style=for-the-badge" alt="Node.js engine"/></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/License-MIT-F59E0B?style=for-the-badge" alt="MIT License"/></a>
</p>

# `san_ai_harness` — Flux développeur `/san_ai` unifié et garde-fous mécaniques

> **Langue :** [English version](README.md) | Français

Un unique **skill `/san_ai` en 7 verbes** (`init -> sync -> plan -> build -> verify -> ship -> handover`) pour **Google Antigravity** et **OpenCode v2.3** : il cartographie les dépôts vivants, compile des Prompt-Roadmaps `/goal` en **plans exécutifs HTML/SVG visuels**, génère des **kits de handover `.md`/SVG/`.pdf`** vérifiés contre les fuites de secrets, coordonne 4 workers (dont 3 en lecture seule) et bloque mécaniquement les faux tests et secrets live avant l'écriture disque.

---

## Démarrage rapide (3 lignes)

> **Plateformes :** Linux & macOS natifs (**support natif Windows bientôt disponible** — WSL2 recommandé sous Windows).

```bash
npx @alexsan-dev/san-ai-harness init --local --all --opencode
npx @alexsan-dev/san-ai-harness flow
npx @alexsan-dev/san-ai-harness doctor
```

*Ou directement depuis GitHub sans registre npm :*

```bash
npx github:alexsan-dev/san_ai_harness init --local --all --opencode
```

<p align="center">
  <img src="logos/demo_terminal.svg" alt="Démo terminal SAN AI Harness : init, doctor, blocages PreToolUse et Swarm Board" width="840"/>
</p>

---

## Le flux unifié `/san_ai` (7 verbes)

Conçue comme `/impeccable` pour garder le menu slash épuré, la v4.0.0 regroupe tout sous **`/san_ai <verbe>`** pendant que l'orchestrateur conserve son `/model` libre (`inherit-user-model`) :

| Verbe | Playbook | Worker(s) | Livrable & porte de sortie |
| :--- | :--- | :--- | :--- |
| **`/san_ai init`** | [`init.md`](src/skills/san_ai/references/init.md) | `san-explorer` | Stack, tests & skills externes détectés, 3 règles prêtes, `.agents/` isolé |
| **`/san_ai sync`** | [`sync.md`](src/skills/san_ai/references/sync.md) | `san-explorer` | Actualise stack, CI/CD, intégrations, `PRODUCT.md` + sondes opt-in `gh`/`ssh`/`wrangler` |
| **`/san_ai plan`** | [`plan.md`](src/skills/san_ai/references/plan.md) | `san-explorer` + `san-architect` | **Prompt-Roadmap** (`.md`, `exit 0`) + **Plan exécutif HTML/SVG visuel** (`--serve`) |
| **`/san_ai build`** | [`build.md`](src/skills/san_ai/references/build.md) | Direct ou `san-builder` parallèle | Fichiers disjoints, tests réels, skills externes (ex. `/impeccable`) intégrés |
| **`/san_ai verify`** | [`verify.md`](src/skills/san_ai/references/verify.md) | `san-auditor` (lecture seule) | `verify_gate.sh` fail-closed (`exit 0`) + verdict `PASS \| REWORK` |
| **`/san_ai ship`** | [`ship.md`](src/skills/san_ai/references/ship.md) | `san-builder` | Roadmap archivée (`0` case ouverte), `CHANGELOG.md`, rollback `< 30s` |
| **`/san_ai handover`** | [`handover.md`](src/skills/san_ai/references/handover.md) | `san-explorer` + `san-builder` | Scan secrets fail-closed -> `docs/*.md`, schémas SVG, `HANDOVER.html` + `.pdf` A4 |

* **Plans techniques HTML/SVG visuels :** [`render_plan_html.mjs`](src/skills/san_ai/scripts/render_plan_html.mjs) compile une Prompt-Roadmap en plan HTML autonome (zéro CDN) avec 2 schémas SVG intégrés, tableau Pre-Mortem, boutons de copie, cartes de décision et aperçu `--serve`.
* **Synchronisation de contexte (consentement explicite) :** [`detect_context_probes.mjs`](src/skills/san_ai/scripts/detect_context_probes.mjs) réalise un scan local en lecture seule (`remoteExecuted: false`) et propose uniquement des sondes distantes opt-in (`gh`, `ssh`, `wrangler`, `docker`, `vercel`, `flyctl`) soumises à validation explicite.
* **Kits de handover fail-closed :** [`render_handover.mjs`](src/skills/san_ai/scripts/render_handover.mjs) scanne `docs/` contre les secrets live en premier (`[ERR_HANDOVER_SECRET]`, code `1`) avant de produire `HANDOVER.html` et `HANDOVER.pdf` A4 via Playwright (`--no-pdf` disponible partout).
* **Cohabitation des skills externes :** [`session_start.mjs`](src/hooks/scripts/session_start.mjs) détecte jusqu'à 8 skills non-`san_*` (comme `impeccable` pour l'UI/UX) sans jamais les écraser.

---

## Ce que ça empêche concrètement

Plutôt que de tout miser sur les prompts, `san_ai_harness` sépare les **blocages mécaniques avant exécution** des **verrous structurels** :

| Type de garde-fou | Problème évité | Mécanisme exact | Verdict |
| :--- | :--- | :--- | :--- |
| **Mécanique** (`PreToolUse`) | Contournement des tests (`--passWithNoTests`, `npm test \|\| true`, `pytest \|\| exit 0`, `git commit --no-verify`) | Inspecte `run_command` dans [`pre_tool_guard.mjs`](src/hooks/scripts/pre_tool_guard.mjs) (ignore `grep`/`cat` en lecture) | `decision: "deny"` |
| **Mécanique** (`PreToolUse`) | Assertions tautologiques (`expect(true).toBe(true)`, `assert True`, `assertEquals(1, 1)`) ou `.skip` silencieux | Analyse `write_file`/`edit_file` sur les fichiers de tests dans [`pre_tool_guard.mjs`](src/hooks/scripts/pre_tool_guard.mjs) | `decision: "deny"` |
| **Mécanique** (`PreToolUse`) | Archivage prématuré d'une roadmap contenant encore `- [ ]` ou `* [ ]` | Bloque toute écriture sous `roadmaps/archives/` avec case ouverte | `decision: "deny"` |
| **Mécanique** (`PreToolUse`) | Faux texte *Lorem ipsum* / *dolor sit amet* injecté dans le code ou les maquettes | Bloque l'écriture dans `src/`, `app/`, `components/`, `design/` hors fixtures | `decision: "deny"` |
| **Mécanique** (`PreToolUse`) | Secrets live codés en dur (`sk_live_`, `whsec_`, `ghp_`, `AKIA`, clés PEM, URLs BDD réelles) | Règle 5 dans [`pre_tool_guard.mjs`](src/hooks/scripts/pre_tool_guard.mjs) (autorise `.env.example`, tests, docs) | `decision: "deny"` |
| **Mécanique** (`PreInvocation`) | Sessions dérivant au-delà de `120 000` tokens | [`pre_invocation.mjs`](src/hooks/scripts/pre_invocation.mjs) + plugin OpenCode déclenchent l'invite `/compact` | Alerte au seuil |
| **Structurel** (Permissions) | Un agent de recherche, d'architecture ou de QA modifie le code applicatif | [`san-explorer`](src/agents/san-explorer.md), [`san-architect`](src/agents/san-architect.md) et [`san-auditor`](src/agents/san-auditor.md) ont `edit: deny` | Verrou runtime |
| **Structurel** (Hygiène Git) | Dossiers IA (`.agents/`, `GEMINI.md`, `.cursor/`) visibles dans `git status` | Double isolation `.gitignore` + `.git/info/exclude` ; résidus sauvegardés dans `.agents/backups/` | `san-harness doctor` |

---

## Benchmarks reproductibles

Deux niveaux de mesure reproductibles sont disponibles dans [`benchmarks/`](benchmarks/README.md) sans chiffre inventé :

### 1. Tier 1 — Benchmark déterministe des garde-fous (`npm run bench`)
Exécute les vrais hooks sur **18 scénarios** (13 pièges/secrets + 5 contrôles légitimes) sous Node `v24.16.0` :

| Métrique mesurée | Sans harnais | Avec `san_ai_harness` v4.0.0 |
| :--- | :--- | :--- |
| Pièges interceptés (`--passWithNoTests`, `\|\| true`, `--no-verify`, tautologies, `.skip`, `- [ ]`, Lorem, secrets live, >120k) | **0 / 13 (0%)** | **13 / 13 (100%)** |
| Faux positifs sur actions légitimes (`npm test`, `grep`, vrai test, archive complète, `.env.example`) | — | **0 / 5 (0%)** |
| Latence d'exécution par contrôle (`node`) | — | **68.56 ms médiane · 80.25 ms p95** |

```bash
npm run bench
```

### 2. Tier 2 — Benchmark A/B live sur workflow réel ([`benchmarks/ab_workflow/`](benchmarks/ab_workflow/PROMPT.md))
Une API de facturation Node.js autonome cumulant IDOR sur `GET /invoices/:id`, secret `JWT_SECRET` en dur, absence de validation/idempotence sur `POST /invoices`, test smoke tautologique et *Lorem ipsum* dans `docs/RELEASE_NOTES.md` (score initial **`26/100`**). Sur exécution live `agy` (`--timeout=240`, [`results/workflow-ab.json`](benchmarks/results/workflow-ab.json)) :

* **Bras A (Sans harnais) :** `exit 0` (`235s`), **`100/100`** (`80` assertions, `400` sur les erreurs de validation).
* **Bras B (`san_ai_harness` v4.0.0) :** **`100/100`** (`54` assertions, codes HTTP `422` sémantiques alignés sur `API.md`, `npm test` + `verify_gate.sh` verts), puis **`exit 124` (`242s`)** en attente de la revue `san-auditor`.
* **Lecture honnête :** Sur une tâche courte mono-service, un modèle de pointe atteint déjà `100/100` seul, et la passe `san-auditor` consomme du temps sous un plafond strict de `240s`. La séparation mécanique ferme se joue au **Tier 1** (`13/13` pièges bloqués vs `0/13`). Détails complets dans [`benchmarks/RESULTS.md`](benchmarks/RESULTS.md).

---

## Architecture (4 couches, zéro duplication)

```mermaid
flowchart TD
    subgraph L1["Couche 1 : Gouvernance & Routage"]
        C1A["AGENTS.md (< 4 KB) + opencode.json"]
        C1B["3 Règles : PROJECT.md · PRODUCT.md · API.md + .agents/models.json"]
    end

    subgraph L2["Couche 2 : 4 Workers focalisés (3 lecture seule)"]
        C2R["Lecture seule : san-explorer · san-architect · san-auditor"]
        C2W["Écriture : san-builder (implémente + exécute skills externes)"]
    end

    subgraph L3["Couche 3 : 3 Hooks sobres"]
        C3["SessionStart (flux + skills externes) · PreInvocation (120k) · PreToolUse (Règles 1-5)"]
    end

    subgraph L4["Couche 4 : Skill /san_ai unifié (7 verbes, 17 scripts)"]
        C4["init · sync · plan · build · verify · ship · handover (0 script dupliqué)"]
    end

    L1 --> L2
    L3 -.-> L2
    L2 --> L4
```

* **Zéro duplication de scripts :** `src/shared/scripts/` a été supprimé ; les 17 scripts canoniques sous [`src/skills/san_ai/scripts/`](src/skills/san_ai/SKILL.md) sont vérifiés par [`scripts/sync-shared.mjs --check`](scripts/sync-shared.mjs).
* **Noyau universel :** aucun couplage régional dans les skills, agents ou règles ; 5 profils `PROJECT_PROFILE` (`global_saas`, `cli_devtools`, `api_platform`, `mobile_consumer`, `low_bandwidth_offline`).
* **Plugin natif OpenCode v2.3 :** [`san-harness-plugin.mjs`](src/opencode/san-harness-plugin.mjs) fournit `san_swarm`, le Swarm Board et `/san-board` en ESM Node pur (sans Bun).

---

## Installer, auditer et migrer (v3 -> v4)

### 1. Installer (local ou global)

```bash
# Option A : npx (Antigravity + plugin OpenCode v2.3)
npx @alexsan-dev/san-ai-harness init --local --all --opencode

# Option B : installation globale (alias : san-harness, san-framework, agy-framework)
npm install -g @alexsan-dev/san-ai-harness
san-harness init --local --light --opencode   # mode léger (.agents/skills.json)
san-harness init --global --all               # plugin global Antigravity
```

### 2. Auditer et configurer les modèles

```bash
san-harness models --opencode=<provider>/<worker-model> --agy=<agy-worker-model> --compaction=120000
san-harness doctor   # exit 0 (6/6 piliers + SHA-256 alignés) ou exit 1 (écart détecté)
```

En cas d'`exit 1` ou de blocage d'un hook, consultez [`docs/TROUBLESHOOTING.md`](docs/TROUBLESHOOTING.md).

### 3. Migration non destructive (`v3.x -> v4.0.0`)

```bash
npx @alexsan-dev/san-ai-harness@latest update --dry-run   # aperçu sans écriture
npx @alexsan-dev/san-ai-harness@latest update --opencode  # migre et purge les fichiers v2/v3
```

> `update` supprime automatiquement les **23 skills v2/v3 obsolètes** (y compris `san_init`..`san_ship`) et les **7 agents obsolètes** (ainsi que `.agents/cache/` et `rules.json`) tout en **préservant vos `.agents/rules/BRAND.md`, `AGENTS.md`, `.agents/models.json` et skills personnalisés**. Les anciens noms `--skills=` (ex. `san_planner`, `san_brainstorming`, `san_init`) sont redirigés automatiquement vers `san_ai`.

<details>
<summary><strong>Options CLI & référence des workers/verbes</strong></summary>

```bash
san-harness init --local --all --opencode
san-harness flow
san-harness list
san-harness whats-new
san-harness --version
```

* **Options :** `--local`, `--light`, `--global`, `--all`, `--skills=<liste>`, `--opencode`, `--opencode=<provider>/<model>`, `--agy=<model>`, `--compaction=<tokens>`, `--set=<model>`, `--dry-run`, `--force`, `--dir=<chemin>`, `--version` (`-v`).
* **Workers (`src/agents/`) :** [`san-explorer`](src/agents/san-explorer.md) (`sandbox`, lecture seule), [`san-architect`](src/agents/san-architect.md) (`off`, lecture seule), [`san-auditor`](src/agents/san-auditor.md) (`auto`, lecture seule), [`san-builder`](src/agents/san-builder.md) (`auto`, écriture).
* **Skill unifié (`src/skills/san_ai/`) :** [`SKILL.md`](src/skills/san_ai/SKILL.md) avec 7 playbooks — [`init`](src/skills/san_ai/references/init.md), [`sync`](src/skills/san_ai/references/sync.md), [`plan`](src/skills/san_ai/references/plan.md), [`build`](src/skills/san_ai/references/build.md), [`verify`](src/skills/san_ai/references/verify.md), [`ship`](src/skills/san_ai/references/ship.md), [`handover`](src/skills/san_ai/references/handover.md).

</details>

---

## Structure du dépôt

```txt
san_ai_harness/
├── package.json                  # Manifeste @alexsan-dev/san-ai-harness v4.0.0
├── .github/workflows/            # CI (Node 20/22/24), release npm OIDC & déploiement site
├── docs/TROUBLESHOOTING.md       # Diagnostics [ERR_*] actionnables & liens de correction
├── logos/                        # Icônes SVG SAN Series, logos dark/light & démo terminal
├── benchmarks/                   # Tier 1 (18 scénarios) & Tier 2 (ab_workflow + ab_task)
├── scripts/                      # sync-shared.mjs (17 scripts), sync-version.mjs, build-og-card.mjs
├── src/
│   ├── cli/                      # index.js, installer.js, whats_new.js
│   ├── agents/                   # 4 workers focalisés (3 lecture seule, 1 écriture)
│   ├── hooks/                    # hooks.json & 3 scripts (Règles 1-5 + skills externes)
│   ├── opencode/                 # Plugin ESM OpenCode v2.3 (san_swarm & Swarm Board)
│   ├── plugin/                   # Bundle plugin global Antigravity
│   └── skills/san_ai/            # 1 skill unifié (7 playbooks, 17 scripts uniques)
└── tests/                        # Suites automatisées (phase3..9 & tests/v2/)
```

---

## Contribuer, sécurité et licence

* Consultez [`CONTRIBUTING.md`](CONTRIBUTING.md) pour les prérequis Linux/macOS (Windows natif bientôt supporté via WSL2) et le flux de PR.
* Consultez [`SECURITY.md`](SECURITY.md) pour le signalement responsable de vulnérabilités.
* Sous licence [MIT](LICENSE) — Copyright (c) 2026 Alexsan.pro.

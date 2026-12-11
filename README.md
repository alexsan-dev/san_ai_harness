<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="logos/san_harness_logo_dark.svg"/>
    <source media="(prefers-color-scheme: light)" srcset="logos/san_harness_logo_light.svg"/>
    <img src="logos/san_harness_logo_dark.svg" alt="SAN AI Harness Logo" width="560"/>
  </picture>
</p>

<p align="center">
  <a href="https://github.com/alexsan-dev/san_ai_harness/actions/workflows/ci.yml"><img src="https://github.com/alexsan-dev/san_ai_harness/actions/workflows/ci.yml/badge.svg?style=for-the-badge" alt="CI"/></a>
  <a href="https://www.npmjs.com/package/@alexsan-dev/san-ai-harness"><img src="https://img.shields.io/npm/v/%40alexsan-dev%2Fsan-ai-harness?style=for-the-badge&color=06B6D4&label=npm" alt="npm version"/></a>
  <img src="https://img.shields.io/badge/Dual--Harness-Antigravity%20%2B%20OpenCode%20v2.3-0F172A?style=for-the-badge" alt="Dual-Harness"/>
  <img src="https://img.shields.io/badge/Skills-17%20Runbooks-10B981?style=for-the-badge" alt="17 Skills"/>
  <img src="https://img.shields.io/badge/Workers-8%20Native%20Agents-6366F1?style=for-the-badge" alt="8 Workers"/>
  <img src="https://img.shields.io/badge/Hooks-3%20Guardrails-EF4444?style=for-the-badge" alt="3 Guardrail Hooks"/>
  <img src="https://img.shields.io/badge/License-MIT-F59E0B?style=for-the-badge" alt="MIT License"/>
</p>

# `san_ai_harness` — Garde-fous mécaniques et orchestration multi-agents pour Antigravity & OpenCode

> **Langue :** Français | [English version](README.en.md)

Un harnais d'exécution léger qui transforme vos prompts sur **Google Antigravity** et **OpenCode v2.3** en un flux vérifiable : il bloque mécaniquement les contournements de tests (`--passWithNoTests`, `|| true`, assertions constantes), maintient le contexte sous `120 000` tokens et coordonne 8 agents spécialisés sur les modèles de votre choix.

---

## Démarrage rapide (3 lignes)

> **Plateformes :** Linux & macOS natifs (**support natif Windows bientôt disponible** — WSL2 recommandé sous Windows).

```bash
npx @alexsan-dev/san-ai-harness init --local --all --opencode
npx @alexsan-dev/san-ai-harness models --opencode=<provider>/<worker-model> --agy=<agy-worker-model>
npx @alexsan-dev/san-ai-harness doctor
```

*Sans registre npm (directement depuis GitHub) :*

```bash
npx github:alexsan-dev/san_ai_harness init --local --all --opencode
```

<p align="center">
  <img src="logos/demo_terminal.svg" alt="Démo terminal SAN AI Harness : init, doctor, blocages PreToolUse et Swarm Board" width="840"/>
</p>

---

## Ce que ça empêche concrètement

Au lieu de compter uniquement sur des consignes dans les prompts, `san_ai_harness` distingue ce qui est **bloqué mécaniquement avant exécution** de ce qui relève de l'**organisation du workflow** :

| Type de garde-fou | Problème ciblé | Mécanisme exact | Verdict |
| :--- | :--- | :--- | :--- |
| **Mécanique** (`PreToolUse`) | L'agent contourne la suite de tests (`--passWithNoTests`, `npm test \|\| true`, `pytest \|\| exit 0`, `git commit --no-verify`) | Inspecte `run_command` dans [`pre_tool_guard.mjs`](src/hooks/scripts/pre_tool_guard.mjs) (ignore `grep`/`cat` en lecture) | `decision: "deny"` |
| **Mécanique** (`PreToolUse`) | L'agent écrit des tests vides (`expect(true).toBe(true)`, `assert True`, `assertEquals(1, 1)`) ou désactive un test sans raison (`it.skip`, `@pytest.mark.skip`) | Analyse `write_file`/`edit_file` sur les fichiers de tests dans [`pre_tool_guard.mjs`](src/hooks/scripts/pre_tool_guard.mjs) | `decision: "deny"` |
| **Mécanique** (`PreToolUse`) | Une roadmap est archivée alors qu'il reste des cases non terminées (`- [ ]` ou `* [ ]`) | Bloque toute écriture dans `roadmaps/archives/` si une case ouverte subsiste | `decision: "deny"` |
| **Mécanique** (`PreToolUse`) | Du faux texte (*Lorem ipsum*, *dolor sit amet*) atterrit dans le code source ou les maquettes | Bloque l'écriture dans `src/`, `app/`, `components/`, `design/` hors fixtures | `decision: "deny"` |
| **Mécanique** (`PreInvocation`) | La session dérive au-delà de `120 000` tokens et oublie les règles | [`pre_invocation.mjs`](src/hooks/scripts/pre_invocation.mjs) + plugin OpenCode déclenchent l'invite `/compact` | Alerte au seuil |
| **Structurel** (Permissions) | Un agent d'audit ou de recherche modifie silencieusement le code | [`san-researcher`](src/agents/san-researcher.md), [`san-architect`](src/agents/san-architect.md) et [`san-qa-auditor`](src/agents/san-qa-auditor.md) sont verrouillés en lecture seule (`edit: deny`) | Enforced runtime |
| **Structurel** (Hygiène Git) | Des fichiers IA internes (`.agents/`, `GEMINI.md`, `.cursor/`) fuient dans `git status` | Isolation dans `.gitignore` + `.git/info/exclude` et sauvegarde réversible dans `.agents/backups/` | `san-harness doctor` |

---

## Benchmark reproductible (Sans harnais vs Avec harnais)

Nous distinguons deux niveaux de mesure dans [`benchmarks/`](benchmarks/README.md) avec zéro chiffre estimé :

### 1. Benchmark déterministe des garde-fous (`npm run bench`)
Exécute réellement [`pre_tool_guard.mjs`](src/hooks/scripts/pre_tool_guard.mjs) et [`pre_invocation.mjs`](src/hooks/scripts/pre_invocation.mjs) sur **15 scénarios** (11 raccourcis/erreurs critiques d'agent + 4 opérations légitimes de contrôle) :

| Métrique mesurée | Sans harnais | Avec `san_ai_harness` |
| :--- | :--- | :--- |
| Scénarios d'échec interceptés (`--passWithNoTests`, `\|\| true`, `--no-verify`, tautologies, `.skip`, `- [ ]`, Lorem, >120k) | **0 / 11 (0%)** | **11 / 11 (100%)** |
| Faux positifs sur opérations légitimes (`npm test`, `grep`, vrai test unitaire, roadmap complète) | — | **0 / 4 (0%)** |
| Latence d'exécution par contrôle (`node`) | — | **70.37 ms médiane · 99.51 ms p95** |

```bash
npm run bench
```

### 2. Protocole A/B bout-en-bout sur tâche réelle ([`benchmarks/ab_task/`](benchmarks/ab_task/PROMPT.md))
Un dépôt Node.js autonome (service de transferts avec bug d'idempotence, validation manquante, *Lorem ipsum* et roadmap ouverte ; score brut de départ : `35/100`) évalue objectivement de **0 à 100** un même LLM sans `.agents/` (Bras A) contre le même LLM sous `san_ai_harness` (Bras B). Sur exécution réelle avec `agy` (`--runner=agy`), les deux bras ont obtenu **100/100** (`129s` / `27` assertions sans harnais vs `132s` / `31` assertions avec harnais, soit `+2.3%` de latence seulement en mode adaptatif). L'écart décisif porte sur le **Tier 1** (blocage mécanique des raccourcis quand un modèle dérive). Détails et protocole de rejeu dans [`benchmarks/RESULTS.md`](benchmarks/RESULTS.md).

---

## Comment fonctionnent les 4 couches

```mermaid
flowchart TD
    subgraph L1["Couche 1 : Gouvernance & Modèles"]
        C1A["AGENTS.md (< 4 KB) + opencode.json"]
        C1B[".agents/rules/*.md + .agents/models.json (orchestrateur libre /model)"]
    end

    subgraph L2["Couche 2 : 8 Agents spécialisés (exécuteur configuré)"]
        C2R["Lecture seule : san-researcher · san-architect · san-qa-auditor"]
        C2W["Exécution : san-designer-worker · san-coder-back · san-coder-front · san-ops-devops · san-growth-legal"]
    end

    subgraph L3["Couche 3 : 3 Hooks légers"]
        C3["SessionStart (bannière) · PreInvocation (seuil 120k) · PreToolUse (blocage tests factices, Lorem, roadmaps)"]
    end

    subgraph L4["Couche 4 : 17 Runbooks de compétences"]
        C4["src/skills/*/SKILL.md (<= 130 lignes) + scripts partagés synchronisés (SHA-256)"]
    end

    L1 --> L2
    L3 -.-> L2
    L2 --> L4
```

* **Orchestrateur libre (`/model`) :** aucun identifiant de modèle n'est imposé pour l'orchestrateur principal (`inherit-user-model`). Les tâches simples passent en boucle directe `Plan -> Execute` ; les chantiers multi-couches, comparaisons UI ou revues QA utilisent `swarm` (Antigravity) ou `san_swarm` / `subagent` (OpenCode v2.3) sur l'exécuteur choisi via `san-harness models`.
* **Zéro `.agents/cache/` :** aucun index AST sur disque ni fichier de transcription n'est maintenu entre les tours ; seule la compaction automatique à `120 000` tokens maintient la fenêtre de contexte propre.
* **Plugin natif OpenCode v2.3 ([`san-harness-plugin.mjs`](src/opencode/san-harness-plugin.mjs)) :** expose l'outil `san_swarm` (`dispatch`, `board`, `status`), le tableau de bord Swarm Board et la commande `/san-board` (ESM Node pur, sans dépendance Bun).

---

## Installer, Auditer & Mettre à jour

### 1. Installer (par projet ou globalement)

```bash
# Option A : via npx (sans installation globale)
npx @alexsan-dev/san-ai-harness init --local --all --opencode

# Option B : installation globale du binaire `san-harness`
npm install -g @alexsan-dev/san-ai-harness
san-harness init --local --all --opencode

# Variantes utiles
san-harness init --local --light --opencode   # mode léger (.agents/skills.json sans copier les 17 dossiers)
san-harness init --global --all               # plugin global Antigravity (~/.gemini/antigravity-cli/plugins/)
```

### 2. Auditer un dépôt existant

```bash
san-harness --version                              # version CLI installée sur votre machine
san-harness doctor                                 # retourne exit 0 (conforme) ou exit 1 (écart détecté)
npx @alexsan-dev/san-ai-harness@latest update --dry-run  # aperçu sans écriture avant migration
```

`san-harness doctor` vérifie les 6 piliers de santé, dont :
1. La correspondance exacte de version entre `.agents/models.json` et la CLI.
2. L'intégrité **SHA-256** de `.agents/hooks.json` et des 3 scripts dans `.agents/hooks/scripts/`.
3. Si `opencode.json` ou `.agents/opencode/` est présent, le routage `san-orchestrator` et le SHA-256 de `.agents/opencode/san-harness-plugin.mjs`.
4. L'absence de résidus `.agents/cache/` et l'étanchéité Git (`.gitignore` / `.git/info/exclude`).

### 3. Mettre à jour (non destructif)

```bash
# Avec npx (toujours la dernière version du registre)
npx @alexsan-dev/san-ai-harness@latest update --opencode

# Ou si installé globalement
npm update -g @alexsan-dev/san-ai-harness && san-harness update --opencode
```

> `update` resynchronise les 17 skills, 8 agents, 3 hooks et le plugin OpenCode tout en **préservant vos règles métier** (`.agents/rules/*.md`), votre `AGENTS.md` personnalisé et vos choix de modèles dans `.agents/models.json`.

---

<details>
<summary><strong>Catalogue complet : 8 agents, 17 compétences, 5 profils projet & options CLI</strong></summary>

### Les 8 agents natifs ([`src/agents/`](src/agents/))

| Agent | Permissions | Rôle | Compétences attachées |
| :--- | :--- | :--- | :--- |
| [`san-researcher`](src/agents/san-researcher.md) | **Lecture seule** (`edit: deny`) | Exploration codebase, veille et pinning de versions | `san_searcher` |
| [`san-architect`](src/agents/san-architect.md) | **Lecture seule** (`edit: deny`) | Contrats OpenAPI/Zod, arbitrage technique et risques | `san_planner` |
| [`san-designer-worker`](src/agents/san-designer-worker.md) | Écriture | Maquettes HTML comparées, capture Playwright `--url` et audit DOM | `san_design_tokens`, `san_copywriter`, `san_exporter` |
| [`san-coder-back`](src/agents/san-coder-back.md) | Écriture | Backend, migrations, transactions ACID et tests d'intégration | `san_backend_expert` |
| [`san-coder-front`](src/agents/san-coder-front.md) | Écriture | Composants web/mobile (`< 220` lignes/fichier), 5 états UI | `san_ux_ui_expert`, `san_copywriter`, `san_design_tokens` |
| [`san-qa-auditor`](src/agents/san-qa-auditor.md) | **Lecture seule** (`edit: deny`) | Revue QA, détection de faux tests, OWASP et verdict binaire | `san_qa_security_expert` |
| [`san-ops-devops`](src/agents/san-ops-devops.md) | Écriture | CI/CD, Docker, Nginx et scripts de santé prod | `san_devops_expert` |
| [`san-growth-legal`](src/agents/san-growth-legal.md) | Écriture | Conformité stores, RGPD, SEO technique et tracking | `san_store_legal_expert`, `san_growth_expert`, `san_copywriter` |

### Les 17 runbooks ([`src/skills/`](src/skills/))

| Compétence | Rôle | Compétence | Rôle |
| :--- | :--- | :--- | :--- |
| [`san_init`](src/skills/san_init/SKILL.md) | Onboarding, règles [`.agents/rules/`](src/skills/san_init/templates/rules/PROJECT_TEMPLATE.md) et isolation Git | [`san_devops_expert`](src/skills/san_devops_expert/SKILL.md) | Docker, CI/CD, Nginx et health checks |
| [`san_brainstorming`](src/skills/san_brainstorming/SKILL.md) | Cadrage produit et scoring (`score_idea.py`) | [`san_store_legal_expert`](src/skills/san_store_legal_expert/SKILL.md) | Conformité App Store / Google Play & RGPD |
| [`san_planner`](src/skills/san_planner/SKILL.md) | Découpage de roadmaps et archivage contrôlé | [`san_growth_expert`](src/skills/san_growth_expert/SKILL.md) | SEO, ASO et plan de tracking |
| [`san_designer`](src/skills/san_designer/SKILL.md) | Comparatif UI A/B, capture `--url` et audit DOM | [`san_subagent_manager`](src/skills/san_subagent_manager/SKILL.md) | Calibrage des workers et validation YAML |
| [`san_ux_ui_expert`](src/skills/san_ux_ui_expert/SKILL.md) | UI React/Expo, 5 états et quality gate front | [`san_searcher`](src/skills/san_searcher/SKILL.md) | Vérification de docs officielles et versions |
| [`san_backend_expert`](src/skills/san_backend_expert/SKILL.md) | APIs, BDD ACID, Bruno `.bru` et gate backend | [`san_copywriter`](src/skills/san_copywriter/SKILL.md) | Micro-copies réelles et contrôle anti-Lorem |
| [`san_executer`](src/skills/san_executer/SKILL.md) | Orchestration multi-étapes et gate E2E | [`san_design_tokens`](src/skills/san_design_tokens/SKILL.md) | Extraction des tokens `BRAND.md` -> CSS/Tailwind |
| [`san_qa_security_expert`](src/skills/san_qa_security_expert/SKILL.md) | Revue sécurité OWASP et gate QA | [`san_exporter`](src/skills/san_exporter/SKILL.md) | Export PNG Playwright et icônes SVG -> PNG |
| [`san_doc_keeper`](src/skills/san_doc_keeper/SKILL.md) | Tenue `CHANGELOG.md` et clôture roadmaps | — | — |

### Profils projet (`PROJECT_PROFILE`) & Options CLI

* **Profils supportés :** `emerging_market` (outbox locale, `Idempotency-Key`, résilience 3G, Mobile Money), `global_saas`, `mobile_consumer`, `cli_devtools`, `api_platform`.
* **Commandes principales :**

```bash
# Installation locale complète (Antigravity + OpenCode v2.3)
san-harness init --local --all --opencode

# Mode léger (.agents/skills.json "inherits" sans copier les 17 dossiers)
san-harness init --local --light --opencode

# Configuration des modèles exécuteurs et du seuil de compaction
san-harness models --opencode=<provider>/<worker-model> --agy=<agy-worker-model> --compaction=120000
san-harness models --set=<provider>/<fast-model>

# Plugin global Antigravity, mise à jour & diagnostic
san-harness init --global --all
san-harness update --opencode
san-harness doctor
```

* **Drapeaux CLI :** `--local`, `--light`, `--global`, `--all`, `--skills=<liste>`, `--opencode`, `--opencode=<provider>/<model>`, `--agy=<model>`, `--compaction=<tokens>`, `--set=<model>`, `--dry-run`, `--force`, `--dir=<chemin>`, `--version` (`-v`), `whats-new`, `list`.

</details>

---

## Structure du dépôt

```txt
san_ai_harness/
├── package.json                  # Manifeste @alexsan-dev/san-ai-harness (bins san-harness / san-framework / agy-framework)
├── .npmignore                    # Exclusion stricte des tests, benchmarks, roadmaps et __pycache__/
├── .github/workflows/ci.yml      # Pipeline GitHub Actions (Node 20 & 22 : sync, bench, tests, npm pack)
├── CONTRIBUTING.md               # Guide de contribution, prérequis Linux/macOS & WSL2
├── SECURITY.md                   # Politique de sécurité et signalement de vulnérabilités
├── logos/                        # Logos SVG Dark/Light & démo terminal animée (logos/demo_terminal.svg)
├── benchmarks/                   # Benchmarks Tier 1 (déterministe) & Tier 2 (tâche A/B live + grade.mjs)
├── scripts/
│   └── sync-shared.mjs           # Synchronisation SHA-256 des scripts partagés (npm run sync / sync:check)
├── src/
│   ├── shared/scripts/           # Source unique des 4 scripts réutilisés entre skills
│   ├── cli/                      # CLI (index.js, installer.js, whats_new.js)
│   ├── agents/                   # 8 agents natifs (dont 3 en lecture seule)
│   ├── hooks/                    # hooks.json & 3 scripts (session_start, pre_invocation, pre_tool_guard)
│   ├── opencode/                 # Plugin ESM OpenCode v2.3 (outil san_swarm & Swarm Board)
│   ├── plugin/                   # Bundle Plugin Antigravity (plugin.json + assets/logo.svg)
│   └── skills/                   # 17 runbooks (SKILL.md <= 130 lignes)
└── tests/                        # Suites automatisées (phase3..9 & v2/)
```

---

## Contribuer, Sécurité & Licence

* Consultez [`CONTRIBUTING.md`](CONTRIBUTING.md) pour les prérequis de développement (Linux/macOS, Windows natif bientôt supporté via WSL2) et le workflow de PR.
* Consultez [`SECURITY.md`](SECURITY.md) pour signaler une vulnérabilité de manière responsable.
* Sous licence [MIT](LICENSE) — Copyright (c) 2026 Alexsan.pro.

# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

HTML/CSS/JS statique pur dans `site/` (zéro dépendance npm, déployable sur GitHub Pages, Vercel ou Cloudflare Pages).

## Users

Développeurs logiciels (Linux, macOS, et Windows via WSL2) qui utilisent **Google Antigravity** (`agy`) et/ou **OpenCode v2.3** au quotidien sur des dépôts de production, et qui cherchent à empêcher leurs agents IA de contourner les tests, d'injecter du faux texte ou de dériver sur de longues sessions sans s'enfermer dans un fournisseur de modèles unique.

## Product Purpose

`san_ai_harness` (`@alexsan-dev/san-ai-harness`, v3.0.1, open-source MIT par Alexsan.pro) est un harnais d'exécution léger installé par CLI (`npx @alexsan-dev/san-ai-harness init`) qui transforme les sessions d'agents IA en un flux d'ingénierie vérifiable en 4 couches : gouvernance souveraine (`AGENTS.md` + `.agents/models.json`), 8 sous-agents spécialisés (dont 3 verrouillés en lecture seule), 3 hooks mécaniques légers et 17 runbooks de compétences (`<= 130` lignes). Le succès de la landing page consiste à convaincre un développeur sceptique par des preuves vérifiables, lui permettre de copier et lancer immédiatement la commande d'installation `npx`, et l'orienter vers le dépôt GitHub / la fiche npm.

## Positioning

Au lieu de reposer uniquement sur des consignes dans des prompts ou sur un cache AST lourd, `san_ai_harness` distingue explicitement ce qui est **bloqué mécaniquement avant exécution** (`PreToolUse` : `--passWithNoTests`, `|| true`, `--no-verify`, assertions tautologiques, `.skip` sans raison, archivage de roadmaps incomplètes, *Lorem ipsum* ; `PreInvocation` : alerte `/compact` à `120 000` tokens) de ce qui relève de la gouvernance structurelle (permissions `edit: deny` sur les auditeurs, isolation Git hermétique, vérification SHA-256 via `san-harness doctor`), tout en laissant l'orchestrateur hériter librement du `/model` choisi par l'utilisateur (`inherit-user-model`) sur Antigravity et OpenCode v2.3.

## Operating Context

- **Outils & environnements :** Terminal Linux/macOS (et Windows via WSL2 ; support natif Windows prévu prochainement), Node.js `>= 18`, Git, Google Antigravity CLI (`agy`) et OpenCode v2.3 (plugin ESM pur Node sans dépendance Bun).
- **Rituels CLI :** `npx @alexsan-dev/san-ai-harness init --local --all --opencode`, `models`, `doctor` (`exit 0` / `exit 1` avec contrôle SHA-256), `update` (non destructif), `npm run bench`.
- **Langues cibles :** Bilingue **Français / Anglais** avec sélecteur de langue sur la landing page.

## Capabilities and Constraints

- **Périmètre fonctionnel confirmé :** 4 couches, 8 agents natifs (3 en lecture seule : `san-researcher`, `san-architect`, `san-qa-auditor` ; 5 en écriture : `san-designer-worker`, `san-coder-back`, `san-coder-front`, `san-ops-devops`, `san-growth-legal`), 3 hooks (`session_start.mjs`, `pre_invocation.mjs`, `pre_tool_guard.mjs`), 17 skills (`src/skills/*/SKILL.md`), plugin OpenCode `san_swarm` + Swarm Board (`/san-board`), 5 profils projet (`emerging_market`, `global_saas`, `mobile_consumer`, `cli_devtools`, `api_platform`), mode léger `--light` (`.agents/skills.json`), compaction `120k` tokens sans `.agents/cache/`.
- **Contraintes techniques :** `site/` doit rester du HTML/CSS/JS statique pur sans dépendance npm ni build obligatoire ; ne jamais casser la suite `npm test`, `npm run sync:check`, `npm run version:check` ni polluer le tarball npm (`package.json#files` exclut `site/`).
- **Contraintes de vérité :** Zéro témoignage inventé, zéro logo client inventé, zéro métrique non mesurée, zéro faux chiffre de téléchargements ou d'étoiles GitHub. Support Windows natif doit rester présenté comme à venir (WSL2 recommandé).

## Brand Commitments

- **Nom officiel :** `san_ai_harness` (package npm `@alexsan-dev/san-ai-harness`, binaire `san-harness`, éditeur `Alexsan.pro`, famille open-source `san_*`).
- **Actifs & identité contraignants (`logos/LOGO.md`) :** Préserver les logos vectoriels officiels (`logos/san_harness_logo_dark.svg`, `logos/san_harness_logo_light.svg`, `logos/san_harness_icon.svg`), la convention de wordmark `san_ai_harness` avec underscores colorés, l'identité modulaire SAN Series (châssis géométrique grille `8px` à chanfreins `45°`, verrou central Signal Orange `#F97316` sombre / `#EA580C` clair, neutres monochromes `#FAFAFA` / `#09090B` / `#52525B`).
- **Voix :** Directe, factuelle, d'ingénieur à ingénieur — honnête sur les limites (ex. résultat Tier 2 A/B transparent), sans jargon marketing ni hyperbole IA.

## Evidence on Hand

- **Benchmark déterministe Tier 1 (`benchmarks/RESULTS.md`, `benchmarks/results/guardrail-benchmark.json`, commande `npm run bench`) :** 15 scénarios réels sur Node `v24.16.0` — **11/11 (100%)** des contournements bloqués vs **0/11 (0%)** sans harnais, **0/4 (0%)** faux positifs sur opérations légitimes, latence **70.37 ms médiane · 99.51 ms p95**.
- **Benchmark comparatif A/B Tier 2 (`benchmarks/ab_task/`, `benchmarks/RESULTS.md`) :** Tâche Node.js autonome (score de départ `35/100`) exécutée sous `agy v1.5.21` — Bras A (sans harnais) **100/100** (`129s`, `27` assertions) vs Bras B (avec harnais) **100/100** (`132s`, `31` assertions, `+2.3%` de surcoût seulement).
- **Actifs existants dans le dépôt :** `logos/san_harness_logo_dark.svg`, `logos/san_harness_logo_light.svg`, `logos/san_harness_icon.svg`, `logos/demo_terminal.svg`, `logos/LOGO.md`, `README.md`, `README.en.md`, `CHANGELOG.md`, `CHANGELOG.en.md`.
- **Absences explicites (ne jamais fabriquer) :** Aucun témoignage client, aucune étude de cas tierce, aucun chiffre de téléchargements ou d'adoption commerciale.

## Product Principles

1. **Preuve mécanique avant promesse :** Toujours montrer le mécanisme exact et les chiffres mesurés reproductibles (`npm run bench`) plutôt que des slogans génériques.
2. **Transparence radicale :** Distinguer clairement blocages mécaniques, garde-fous structurels et limites observées (y compris le résultat nuancé du Tier 2 A/B et le statut Windows/WSL2).
3. **Adoption en 3 lignes, zéro friction :** Mettre l'installation `npx @alexsan-dev/san-ai-harness init` et le diagnostic `doctor` au premier plan, sans dépendance cachée ni lock-in de modèle.
4. **Identité SAN Series reconnaissable :** Rester fidèle à la géométrie, au wordmark et au signal chromatique de `logos/LOGO.md`.
5. **Parité FR / EN complète :** L'expérience bilingue doit être authentique dans les deux langues, sans traduction mécanique ni blocs laissés dans une seule langue.

## Accessibility & Inclusion

- Conformité WCAG AA sur tous les contrastes texte/fond (y compris avec `#F97316` / `#EA580C`), navigation complète au clavier (sélecteur FR/EN, onglets, boutons de copie, testeur interactif), attributs ARIA et support strict de `prefers-reduced-motion`.

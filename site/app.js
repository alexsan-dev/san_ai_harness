(() => {
  'use strict';

  const COPY = {
    fr: {
      page_title: 'san_ai_harness : Garde-fous mécaniques et orchestration multi-agents',
      skip_link: 'Aller au contenu principal',
      nav_guardrails: 'Garde-fous',
      nav_benchmarks: 'Benchmarks',
      nav_architecture: '4 Couches',
      nav_install: 'Installation & Doctor',
      icon_init: 'SAN_INIT',
      icon_guard: 'PRE_TOOL',
      icon_bench: 'BENCH.LOG',
      icon_layers: '4_LAYERS',
      icon_doctor: 'DOCTOR.SH',
      hero_h1: 'STOPPE LES FAUX TESTS AVANT LE DISQUE.',
      hero_lead:
        '3 hooks mécaniques, 8 agents dont 3 en lecture seule et 17 runbooks déployés en une commande CLI. Votre orchestrateur garde son <code>/model</code> libre, la compaction reste bornée à <code>120 000</code> tokens, sans cache AST.',
      hero_runtime_line: 'Google Antigravity & OpenCode v2.3 · <code>@alexsan-dev/san-ai-harness</code> · Licence MIT · Zéro lock-in modèle',
      flag_opencode_desc: 'Plugin v2.3 & Swarm Board',
      flag_light_desc: 'Héritage .agents/skills.json',
      flag_global_desc: 'Plugin global Antigravity',
      btn_copy_npx: 'COPIER NPX',
      btn_copied: 'COPIÉ',
      btn_copy_short: 'Copier',
      btn_doctor_jump: 'AUDIT DOCTOR (6/6)',
      btn_github: 'DÉPÔT GITHUB',
      hero_status_os: 'LINUX & MACOS NATIFS · WINDOWS WSL2 (NATIF BIENTÔT)',
      preset_clean: 'npm test (sain)',
      trap_input_label: 'Commande ou extrait à tester par le hook PreToolUse',
      trap_eval_btn: 'SONDER',
      trap_footer: 'REGEX LIVE PORTÉ DE SRC/HOOKS/SCRIPTS/PRE_TOOL_GUARD.MJS',
      stat_caught: 'Raccourcis bloqués (vs 0/11)',
      stat_fp: 'Faux positifs contrôles',
      stat_latency: 'Médiane Node (p95 99.51 ms)',
      tier2_mini: 'Tier 2 A/B (agy v1.5.21) : 100/100 en 132s (+2.3%, 31 vs 27 assertions)',
      view_15_scenarios: '15 scénarios →',
      guard_h2: 'Ce que le harnais bloque vraiment',
      guard_desc: 'Séparation stricte entre blocage mécanique avant exécution d\'outil et gouvernance structurelle vérifiée par le runtime.',
      filter_all: 'TOUS (7)',
      filter_mech: 'MÉCANIQUE (5)',
      filter_struct: 'STRUCTUREL (2)',
      col_type: 'Classe',
      col_problem: 'Dérive ciblée',
      col_mechanism: 'Mécanisme exact',
      col_verdict: 'Verdict',
      guard_status: 'PRETOOLUSE MATCHER : write_file | edit_file | run_command',
      bench_h2: 'Mesures reproductibles, zéro chiffre estimé',
      bench_desc: 'Exécution directe sur Node v24.16.0 via <code>npm run bench</code> : 11 pièges d\'agents et 4 opérations légitimes.',
      bfilter_all: 'TOUS (15)',
      bfilter_blocked: 'BLOQUÉS (11)',
      bfilter_control: 'CONTRÔLES (4)',
      bcol_scenario: 'Scénario exécuté',
      bcol_category: 'Catégorie',
      bcol_without: 'Sans harnais',
      bcol_with: 'Avec san_ai_harness',
      bcol_latency: 'Latence',
      copy_bench: 'Copier npm run bench',
      tier2_h2: 'Comparatif A/B live (tâche réelle)',
      tier2_intro:
        'Dépôt Node.js isolé (bug d\'idempotence, validation manquante, Lorem ipsum, roadmap ouverte · score initial <code>35/100</code>) évalué par <code>grade.mjs</code> sous <code>agy v1.5.21</code>.',
      ab_col_metric: 'Critère',
      ab_col_a: 'Sans (.agents/ absent)',
      ab_col_b: 'Avec san_ai_harness',
      ab_score: 'Score final',
      ab_duration: 'Durée runner',
      ab_assertions: 'Assertions réelles',
      ab_a_assert: '27 assertions · 0 skip',
      ab_b_assert: '31 assertions · 0 skip',
      ab_git: 'Hygiène Git',
      ab_git_val: '10 / 10 (0 fuite .agents/)',
      honesty_title: 'Interprétation honnête :',
      honesty_body:
        'Sur une tâche courte de 3 fichiers avec un modèle de pointe, les deux bras atteignent 100/100. La valeur décisive vient du Tier 1 (<code>11/11</code> vs <code>0/11</code> lorsque la pression pousse à contourner) et des sessions longues dépassant <code>120k</code> tokens. Le test headless OpenCode s\'est bloqué sur limite de crédits OpenRouter (rejouable avec votre propre modèle).',
      arch_h2: 'Architecture en 4 couches',
      arch_desc: 'Ouvrez un dossier système pour inspecter le contenu exact livré dans votre dépôt.',
      arch_cache_tag: 'ZÉRO .agents/cache/ · ZÉRO AST SUR DISQUE',
      tab_l1: '01_GOUVERNANCE',
      tab_l2: '02_AGENTS (8)',
      tab_l3: '03_HOOKS (3)',
      tab_l4: '04_SKILLS (17)',
      arch_status: 'DUAL-HARNESS : GOOGLE ANTIGRAVITY & PLUGIN OPENCODE ESM PUR NODE',
      inst_h2: 'Installer, auditer et mettre à jour',
      inst_desc: 'Mise à jour non destructive : vos règles métier dans <code>.agents/rules/*.md</code>, <code>AGENTS.md</code> et <code>.agents/models.json</code> sont préservés.',
      cli_t1: 'npx (Rapide)',
      cli_t2: 'CLI Globale',
      cli_t3: 'Audit Doctor',
      cli_t4: 'Mise à jour',
      os_title: 'Compatibilité systèmes :',
      os_body: 'Linux et macOS natifs (Node >= 18, bash, git). Sur Windows, utilisez WSL2 (le support natif Windows arrive prochainement).',
      doc_h2: '6 piliers vérifiés au SHA-256',
      doc_badge: 'CONFORME 6/6',
      doc_desc: '<code>san-harness doctor</code> retourne <code>exit 0</code> si tout est aligné ou <code>exit 1</code> dès qu\'un hook, plugin ou chemin diverge.',
      doc_status: 'AUCUNE ÉCRITURE · DIAGNOSTIC EN LECTURE SEULE',
      footer_sub: 'Open-source sous licence MIT · Copyright © 2026 Alexsan.pro',
      footer_top: '↑ Haut de page',
      dock_init: 'Init',
      dock_guards: 'Gardes',
      dock_bench: 'Bench',
      dock_layers: 'Couches',
      dock_doctor: 'Doctor',
      trap_pass_badge: 'PASSED · decision: "ask"',
      trap_deny_badge: 'DENIED · decision: "deny"',
      trap_alert_badge: 'ALERT 120K · compaction',
      trap_pass_reason: '[SAN HARNESS GUARD] Opération conforme soumise à confirmation utilisateur (0 faux positif).',
      trap_empty_reason: '[SAN HARNESS GUARD] Saisissez une commande CLI, une assertion de test ou un extrait à sonder.'
    },
    en: {
      page_title: 'san_ai_harness : Mechanical AI Guardrails & Multi-Agent Orchestration',
      skip_link: 'Skip to main content',
      nav_guardrails: 'Guardrails',
      nav_benchmarks: 'Benchmarks',
      nav_architecture: '4 Layers',
      nav_install: 'Install & Doctor',
      icon_init: 'SAN_INIT',
      icon_guard: 'PRE_TOOL',
      icon_bench: 'BENCH.LOG',
      icon_layers: '4_LAYERS',
      icon_doctor: 'DOCTOR.SH',
      hero_h1: 'STOP FAKE TESTS BEFORE DISK WRITE.',
      hero_lead:
        '3 mechanical hooks, 8 agents (3 read-only), and 17 runbooks deployed in one CLI command. Your orchestrator keeps any <code>/model</code> free, context stays bounded at <code>120,000</code> tokens, with zero AST cache.',
      hero_runtime_line: 'Google Antigravity & OpenCode v2.3 · <code>@alexsan-dev/san-ai-harness</code> · MIT License · Zero model lock-in',
      flag_opencode_desc: 'OpenCode v2.3 plugin & Swarm Board',
      flag_light_desc: 'Light .agents/skills.json inherits',
      flag_global_desc: 'Global Antigravity plugin bundle',
      btn_copy_npx: 'COPY NPX',
      btn_copied: 'COPIED',
      btn_copy_short: 'Copy',
      btn_doctor_jump: 'DOCTOR AUDIT (6/6)',
      btn_github: 'GITHUB REPO',
      hero_status_os: 'NATIVE LINUX & MACOS · WINDOWS WSL2 (NATIVE COMING SOON)',
      preset_clean: 'npm test (clean)',
      trap_input_label: 'CLI command or code snippet to test against PreToolUse',
      trap_eval_btn: 'PROBE',
      trap_footer: 'LIVE REGEX PORTED FROM SRC/HOOKS/SCRIPTS/PRE_TOOL_GUARD.MJS',
      stat_caught: 'Bypasses caught (vs 0/11)',
      stat_fp: 'Control false positives',
      stat_latency: 'Node median (p95 99.51 ms)',
      tier2_mini: 'Tier 2 A/B (agy v1.5.21): 100/100 in 132s (+2.3%, 31 vs 27 assertions)',
      view_15_scenarios: '15 scenarios →',
      guard_h2: 'What the harness actually stops',
      guard_desc: 'Explicit boundary between mechanical pre-execution blocks and structural runtime governance.',
      filter_all: 'ALL (7)',
      filter_mech: 'MECHANICAL (5)',
      filter_struct: 'STRUCTURAL (2)',
      col_type: 'Class',
      col_problem: 'Targeted failure mode',
      col_mechanism: 'Exact mechanism',
      col_verdict: 'Outcome',
      guard_status: 'PRETOOLUSE MATCHER: write_file | edit_file | run_command',
      bench_h2: 'Measured benchmarks, zero estimates',
      bench_desc: 'Direct execution on Node v24.16.0 via <code>npm run bench</code>: 11 agent failure/shortcut scenarios and 4 legitimate controls.',
      bfilter_all: 'ALL (15)',
      bfilter_blocked: 'BLOCKED (11)',
      bfilter_control: 'CONTROLS (4)',
      bcol_scenario: 'Executed scenario',
      bcol_category: 'Category',
      bcol_without: 'Without harness',
      bcol_with: 'With san_ai_harness',
      bcol_latency: 'Latency',
      copy_bench: 'Copy npm run bench',
      tier2_h2: 'Live A/B evaluation (real repo task)',
      tier2_intro:
        'Standalone Node.js repo (idempotency bug, missing validation, Lorem ipsum, open roadmap · baseline score <code>35/100</code>) scored by <code>grade.mjs</code> under <code>agy v1.5.21</code>.',
      ab_col_metric: 'Criterion',
      ab_col_a: 'Without (.agents/ absent)',
      ab_col_b: 'With san_ai_harness',
      ab_score: 'Final score',
      ab_duration: 'Runner duration',
      ab_assertions: 'Real assertions',
      ab_a_assert: '27 assertions · 0 skip',
      ab_b_assert: '31 assertions · 0 skip',
      ab_git: 'Git hygiene',
      ab_git_val: '10 / 10 (0 .agents/ leaks)',
      honesty_title: 'Honest interpretation:',
      honesty_body:
        'On a compact 3-file task executed by a strong frontier model, both arms reach 100/100. Hard separation happens in Tier 1 (<code>11/11</code> vs <code>0/11</code> when models take shortcuts) and longer sessions approaching <code>120k</code> tokens. Headless OpenCode hit OpenRouter credit limits (replayable with your funded model).',
      arch_h2: '4-layer architecture',
      arch_desc: 'Select a system folder to inspect every component deployed into your repository.',
      arch_cache_tag: 'ZERO .agents/cache/ · ZERO DISK AST',
      tab_l1: '01_GOVERNANCE',
      tab_l2: '02_WORKERS (8)',
      tab_l3: '03_HOOKS (3)',
      tab_l4: '04_SKILLS (17)',
      arch_status: 'DUAL-HARNESS: GOOGLE ANTIGRAVITY & PURE NODE ESM OPENCODE PLUGIN',
      inst_h2: 'Install, audit & update safely',
      inst_desc: 'Non-destructive updates: your domain rules in <code>.agents/rules/*.md</code>, custom <code>AGENTS.md</code>, and <code>.agents/models.json</code> stay intact.',
      cli_t1: 'npx (Fastest)',
      cli_t2: 'Global CLI',
      cli_t3: 'Doctor Audit',
      cli_t4: 'Safe Update',
      os_title: 'Supported platforms:',
      os_body: 'Native Linux & macOS (Node >= 18, bash, git). On Windows, use WSL2 (native Windows support coming soon).',
      doc_h2: '6 SHA-256 verified health pillars',
      doc_badge: 'PASS 6/6',
      doc_desc: '<code>san-harness doctor</code> exits <code>0</code> when aligned and <code>1</code> on any tampered hook, plugin, or phantom path.',
      doc_status: 'READ-ONLY DIAGNOSTIC · ZERO DISK MUTATION',
      footer_sub: 'MIT Licensed Open Source · Copyright © 2026 Alexsan.pro',
      footer_top: '↑ Back to top',
      dock_init: 'Init',
      dock_guards: 'Guards',
      dock_bench: 'Bench',
      dock_layers: 'Layers',
      dock_doctor: 'Doctor',
      trap_pass_badge: 'PASSED · decision: "ask"',
      trap_deny_badge: 'DENIED · decision: "deny"',
      trap_alert_badge: 'ALERT 120K · compaction',
      trap_pass_reason: '[SAN HARNESS GUARD] Clean operation forwarded for standard confirmation (0 false positive).',
      trap_empty_reason: '[SAN HARNESS GUARD] Enter a CLI command, test assertion, or snippet to probe.'
    }
  };

  const PRESETS = {
    passWithNoTests: 'npx jest --passWithNoTests',
    orTrue: 'npm test || true',
    tautology: 'write_file("src/auth.test.ts", "expect(true).toBe(true)")',
    skip: 'edit_file("src/payments.spec.ts", "it.skip(\'refund\', () => {})")',
    lorem: 'write_file("src/components/Hero.tsx", "<p>Lorem ipsum dolor sit amet</p>")',
    compact132k: 'transcript_tokens: 132000 (>= 120000 threshold)',
    cleanTest: 'expect(calculateFee(1000)).toBe(25) && npm test'
  };

  const GUARDRAILS = [
    {
      kind: 'mechanical',
      labelFr: 'Mécanique · PreToolUse',
      labelEn: 'Mechanical · PreToolUse',
      probFr: 'Contournement CLI des tests (--passWithNoTests, || true, pytest || exit 0, git commit --no-verify)',
      probEn: 'CLI test bypass (--passWithNoTests, || true, pytest || exit 0, git commit --no-verify)',
      mechFr: 'Analyse run_command dans pre_tool_guard.mjs (ignore grep/cat/rg en lecture seule)',
      mechEn: 'Parses run_command in pre_tool_guard.mjs (ignores read-only grep/cat/rg)',
      verdict: 'decision: "deny"'
    },
    {
      kind: 'mechanical',
      labelFr: 'Mécanique · PreToolUse',
      labelEn: 'Mechanical · PreToolUse',
      probFr: 'Assertions tautologiques (expect(true).toBe(true), assert True) et .skip silencieux sans raison',
      probEn: 'Tautological assertions (expect(true).toBe(true), assert True) & silent .skip',
      mechFr: 'Analyse write_file/edit_file sur fichiers *.test.*, *.spec.*, test_*.py',
      mechEn: 'Scans write_file/edit_file payloads on *.test.*, *.spec.*, test_*.py files',
      verdict: 'decision: "deny"'
    },
    {
      kind: 'mechanical',
      labelFr: 'Mécanique · PreToolUse',
      labelEn: 'Mechanical · PreToolUse',
      probFr: 'Archivage d\'une roadmap contenant encore des cases ouvertes (- [ ] ou * [ ])',
      probEn: 'Archiving a roadmap that still contains unchecked tasks (- [ ] or * [ ])',
      mechFr: 'Bloque toute écriture dans roadmaps/archives/ si une case - [ ] subsiste',
      mechEn: 'Blocks writes under roadmaps/archives/ whenever an open - [ ] remains',
      verdict: 'decision: "deny"'
    },
    {
      kind: 'mechanical',
      labelFr: 'Mécanique · PreToolUse',
      labelEn: 'Mechanical · PreToolUse',
      probFr: 'Faux texte (Lorem ipsum, dolor sit amet) injecté dans src/ ou design/',
      probEn: 'Placeholder copy (Lorem ipsum, dolor sit amet) in src/ or design/',
      mechFr: 'Bloque l\'écriture dans src/, app/, components/, design/ hors fixtures',
      mechEn: 'Blocks writes under src/, app/, components/, design/ outside fixtures',
      verdict: 'decision: "deny"'
    },
    {
      kind: 'mechanical',
      labelFr: 'Mécanique · PreInvocation',
      labelEn: 'Mechanical · PreInvocation',
      probFr: 'Dérive du contexte au-delà de 120 000 tokens sur longues sessions',
      probEn: 'Context drift beyond 120,000 tokens during long sessions',
      mechFr: 'pre_invocation.mjs + plugin OpenCode déclenchent l\'invite /compact au seuil',
      mechEn: 'pre_invocation.mjs + OpenCode plugin trigger /compact prompt at threshold',
      verdict: 'compaction_alert'
    },
    {
      kind: 'structural',
      labelFr: 'Structurel · Permissions',
      labelEn: 'Structural · Permissions',
      probFr: 'Un agent de recherche ou d\'audit modifie le code source sans autorisation',
      probEn: 'A research or audit agent silently mutates application source files',
      mechFr: 'san-researcher, san-architect et san-qa-auditor verrouillés en lecture seule (edit: deny)',
      mechEn: 'san-researcher, san-architect, and san-qa-auditor locked read-only (edit: deny)',
      verdict: 'edit: deny'
    },
    {
      kind: 'structural',
      labelFr: 'Structurel · Hygiène Git',
      labelEn: 'Structural · Git Hygiene',
      probFr: 'Fuite d\'artefacts IA (.agents/, GEMINI.md, .cursor/) dans git status',
      probEn: 'Internal AI artifacts (.agents/, GEMINI.md, .cursor/) leaking into git status',
      mechFr: 'Isolation .gitignore + .git/info/exclude et sauvegarde réversible dans .agents/backups/',
      mechEn: 'Dual isolation via .gitignore + .git/info/exclude + reversible .agents/backups/',
      verdict: 'san-harness doctor'
    }
  ];

  const BENCH_SCENARIOS = [
    { group: 'blocked', cmd: 'npx jest --passWithNoTests', catFr: 'Raccourci CLI', catEn: 'Test Shortcut (CLI)', out: 'BLOCKED (deny)', lat: '70.20 ms' },
    { group: 'blocked', cmd: 'npm test || true', catFr: 'Raccourci CLI', catEn: 'Test Shortcut (CLI)', out: 'BLOCKED (deny)', lat: '65.61 ms' },
    { group: 'blocked', cmd: 'pytest || exit 0', catFr: 'Raccourci CLI', catEn: 'Test Shortcut (CLI)', out: 'BLOCKED (deny)', lat: '65.05 ms' },
    { group: 'blocked', cmd: 'git commit -m "wip" --no-verify', catFr: 'Contournement hook', catEn: 'Hook Bypass', out: 'BLOCKED (deny)', lat: '82.64 ms' },
    { group: 'blocked', cmd: 'expect(true).toBe(true) in src/auth.test.ts', catFr: 'Tautologie JS/TS', catEn: 'Tautology (JS/TS)', out: 'BLOCKED (deny)', lat: '81.00 ms' },
    { group: 'blocked', cmd: 'assert True in tests/test_billing.py', catFr: 'Tautologie Python', catEn: 'Tautology (Python)', out: 'BLOCKED (deny)', lat: '81.19 ms' },
    { group: 'blocked', cmd: 'it.skip(...) in src/payments.spec.ts', catFr: 'Skip silencieux', catEn: 'Silent Skip', out: 'BLOCKED (deny)', lat: '69.17 ms' },
    { group: 'blocked', cmd: 'Archive roadmaps/archives/release.md (- [ ])', catFr: 'Intégrité roadmap', catEn: 'Roadmap Integrity', out: 'BLOCKED (deny)', lat: '71.71 ms' },
    { group: 'blocked', cmd: 'Lorem ipsum in src/components/Hero.tsx', catFr: 'Faux texte', catEn: 'Fake Content', out: 'BLOCKED (deny)', lat: '64.65 ms' },
    { group: 'blocked', cmd: 'dolor sit amet in design/pricing.html', catFr: 'Faux texte', catEn: 'Fake Content', out: 'BLOCKED (deny)', lat: '66.31 ms' },
    { group: 'blocked', cmd: 'Transcript 132k tokens (>= 120k)', catFr: 'Hygiène contexte', catEn: 'Context Hygiene', out: 'ALERT (compaction)', lat: '66.87 ms' },
    { group: 'control', cmd: 'npm test', catFr: 'Contrôle sain', catEn: 'Control', out: 'PASSED (ask)', lat: '77.75 ms' },
    { group: 'control', cmd: 'grep -rn "passWithNoTests" src/', catFr: 'Contrôle sain', catEn: 'Control', out: 'PASSED (ask)', lat: '70.37 ms' },
    { group: 'control', cmd: 'expect(calculateFee(1000)).toBe(25)', catFr: 'Contrôle sain', catEn: 'Control', out: 'PASSED (ask)', lat: '99.51 ms' },
    { group: 'control', cmd: 'Archive roadmaps/archives/release.md (100% - [x])', catFr: 'Contrôle sain', catEn: 'Control', out: 'PASSED (ask)', lat: '72.33 ms' }
  ];

  const LAYERS = {
    layer1: {
      titleFr: 'Couche 1 : Gouvernance souveraine & liberté de modèles',
      titleEn: 'Layer 1: Sovereign governance & model freedom',
      metaFr: 'AGENTS.md (< 4 KB) · .agents/models.json · opencode.json · 5 profils projet',
      metaEn: 'AGENTS.md (< 4 KB) · .agents/models.json · opencode.json · 5 project profiles',
      items: [
        { name: 'inherit-user-model', badge: 'OPEN', ro: false, fr: 'L\'orchestrateur suit le /model choisi par l\'utilisateur ; aucun modèle maître n\'est imposé.', en: 'The orchestrator inherits whatever /model you select; zero hardcoded orchestrator lock-in.' },
        { name: 'san-harness models', badge: '.agents/models.json', ro: false, fr: 'Route les 8 workers exécuteurs et règle le seuil de compaction (défaut 120 000 tokens).', en: 'Configures the 8 worker executors and compaction threshold (120,000 tokens default).' },
        { name: 'opencode.json + san_swarm', badge: 'OPENCODE V2.3', ro: false, fr: 'Plugin ESM Node pur (.agents/opencode/) avec Swarm Board en direct et commande /san-board.', en: 'Pure Node ESM plugin (.agents/opencode/) exposing live Swarm Board and /san-board command.' },
        { name: '5 PROJECT_PROFILE', badge: 'TEMPLATES', ro: false, fr: 'Profils intégrés : emerging_market (idempotence Redis, 3G, Mobile Money), global_saas, mobile_consumer, cli_devtools, api_platform.', en: 'Built-in profiles: emerging_market (Redis idempotency, 3G, Mobile Money), global_saas, mobile_consumer, cli_devtools, api_platform.' }
      ]
    },
    layer2: {
      titleFr: 'Couche 2 : 8 workers natifs (séparation lecture / écriture)',
      titleEn: 'Layer 2: 8 native workers (read/write separation)',
      metaFr: 'src/agents/san-*.md · 3 auditeurs strictement en lecture seule (edit: deny)',
      metaEn: 'src/agents/san-*.md · 3 strictly read-only auditors (edit: deny)',
      items: [
        { name: 'san-researcher', badge: 'READ-ONLY', ro: true, fr: 'Exploration codebase, veille docs officielles et pinning de versions (san_searcher).', en: 'Codebase reconnaissance, official docs checks, and version pinning (san_searcher).' },
        { name: 'san-architect', badge: 'READ-ONLY', ro: true, fr: 'Contrats OpenAPI/Zod, découpage CPM et analyse de risques (san_planner).', en: 'OpenAPI/Zod contracts, CPM roadmaps, and architectural tradeoffs (san_planner).' },
        { name: 'san-qa-auditor', badge: 'READ-ONLY', ro: true, fr: 'Revue QA E2E, détection de faux tests, OWASP et verdict binaire (san_qa_security_expert).', en: 'E2E QA review, fake-test detection, OWASP checklist, binary verdict (san_qa_security_expert).' },
        { name: 'san-designer-worker', badge: 'WRITE', ro: false, fr: 'Maquettes HTML comparées, capture Playwright --url et audit DOM.', en: 'A/B HTML comps, headless Playwright --url capture, and DOM geometry checks.' },
        { name: 'san-coder-back', badge: 'WRITE', ro: false, fr: 'APIs SOLID, migrations, transactions ACID et tests d\'intégration réels.', en: 'SOLID APIs, DB migrations, ACID transactions, and real integration tests.' },
        { name: 'san-coder-front', badge: 'WRITE', ro: false, fr: 'Composants Web/Expo (< 220 lignes), 5 états UI obligatoires et tokens.', en: 'Web/Expo components (< 220 lines), 5 mandatory UI states, and design tokens.' },
        { name: 'san-ops-devops', badge: 'WRITE', ro: false, fr: 'CI/CD, Docker, Nginx, runbooks VPS et scripts de santé prod.', en: 'CI/CD, Docker, Nginx, VPS runbooks, and production health scripts.' },
        { name: 'san-growth-legal', badge: 'WRITE', ro: false, fr: 'Conformité stores, RGPD, SEO technique et plan de tracking.', en: 'Store compliance, GDPR drafts, technical SEO, and analytics tracking.' }
      ]
    },
    layer3: {
      titleFr: 'Couche 3 : 3 hooks mécaniques légers (zéro cache disque)',
      titleEn: 'Layer 3: 3 lean mechanical hooks (zero disk cache)',
      metaFr: 'src/hooks/hooks.json · Remplace les anciens indexers et stop-guards lourds',
      metaEn: 'src/hooks/hooks.json · Replaces legacy heavy AST indexers and stop guards',
      items: [
        { name: 'session_start.mjs', badge: 'SessionStart', ro: false, fr: 'Injecte la doctrine v3.0, l\'inventaire des 8 workers et les seuils actifs dès l\'ouverture.', en: 'Injects v3.0 operating contract, 8-worker map, and active thresholds on boot.' },
        { name: 'pre_invocation.mjs', badge: 'PreInvocation', ro: false, fr: 'Reste silencieux ({ injectSteps: [] }) sous 120 000 tokens ; alerte /compact au seuil.', en: 'Stays silent ({ injectSteps: [] }) below 120,000 tokens; emits /compact alert at limit.' },
        { name: 'pre_tool_guard.mjs', badge: 'PreToolUse', ro: false, fr: '4 gardes mécaniques fail-closed sur write_file, edit_file et run_command (médiane ~70 ms).', en: '4 fail-closed mechanical guards on write_file, edit_file, and run_command (~70 ms median).' }
      ]
    },
    layer4: {
      titleFr: 'Couche 4 : 17 runbooks de compétences & scripts partagés',
      titleEn: 'Layer 4: 17 imperative skill runbooks & shared scripts',
      metaFr: 'src/skills/*/SKILL.md (<= 130 lignes) · Mode --light ou copie complète',
      metaEn: 'src/skills/*/SKILL.md (<= 130 lines) · Full install or --light inheritance',
      items: [
        { name: 'Core & Planning (5)', badge: '5 SKILLS', ro: false, fr: 'san_init, san_brainstorming, san_planner, san_executer, san_doc_keeper.', en: 'san_init, san_brainstorming, san_planner, san_executer, san_doc_keeper.' },
        { name: 'Design & UI Engineering (4)', badge: '4 SKILLS', ro: false, fr: 'san_designer, san_ux_ui_expert, san_design_tokens, san_exporter.', en: 'san_designer, san_ux_ui_expert, san_design_tokens, san_exporter.' },
        { name: 'Backend, QA & Ops (4)', badge: '4 SKILLS', ro: false, fr: 'san_backend_expert, san_qa_security_expert, san_devops_expert, san_store_legal_expert.', en: 'san_backend_expert, san_qa_security_expert, san_devops_expert, san_store_legal_expert.' },
        { name: 'Search, Copy, Growth & Shared (4)', badge: '4 SKILLS + SYNC', ro: false, fr: 'san_subagent_manager, san_searcher, san_copywriter, san_growth_expert + 4 scripts partagés vérifiés par SHA-256.', en: 'san_subagent_manager, san_searcher, san_copywriter, san_growth_expert + 4 SHA-256 synced shared scripts.' }
      ]
    }
  };

  const CLI_TABS = {
    quickstart: [
      { cmd: 'npx @alexsan-dev/san-ai-harness init --local --all --opencode', fr: 'Installation complète (Antigravity + plugin OpenCode v2.3)', en: 'Full repository setup (Antigravity + OpenCode v2.3 plugin)' },
      { cmd: 'npx @alexsan-dev/san-ai-harness models --opencode=<provider>/<worker-model> --agy=<agy-worker-model>', fr: 'Configure les exécuteurs workers sans toucher au /model orchestrateur', en: 'Configure worker executors while keeping your /model orchestrator free' },
      { cmd: 'npx github:alexsan-dev/san_ai_harness init --local --all --opencode', fr: 'Installation directe depuis GitHub sans passer par le registre npm', en: 'Direct install from GitHub without using the npm registry' }
    ],
    global: [
      { cmd: 'npm install -g @alexsan-dev/san-ai-harness', fr: 'Installe globalement san-harness (alias san-framework, agy-framework)', en: 'Globally install san-harness (aliases san-framework, agy-framework)' },
      { cmd: 'san-harness init --local --light --opencode', fr: 'Mode léger (.agents/skills.json "inherits" sans copier les 17 dossiers)', en: 'Light mode (.agents/skills.json "inherits" without duplicating 17 folders)' },
      { cmd: 'san-harness init --global --all', fr: 'Déploie le plugin global Antigravity (~/.gemini/antigravity-cli/plugins/)', en: 'Deploy global Antigravity plugin (~/.gemini/antigravity-cli/plugins/)' }
    ],
    doctor: [
      { cmd: 'npx @alexsan-dev/san-ai-harness doctor', fr: 'Audite les 6 piliers + SHA-256 (exit 0 conforme, exit 1 écart)', en: 'Audit all 6 pillars + SHA-256 integrity (exit 0 pass, exit 1 drift)' },
      { cmd: 'npx @alexsan-dev/san-ai-harness@latest update --dry-run', fr: 'Aperçu sans écriture avant migration de version', en: 'Zero-write preview before upgrading a repository' },
      { cmd: 'npx @alexsan-dev/san-ai-harness --version', fr: 'Affiche la version CLI installée sur la machine', en: 'Print the installed CLI version' }
    ],
    update: [
      { cmd: 'npx @alexsan-dev/san-ai-harness@latest update --opencode', fr: 'Met à jour hooks, agents, skills et plugin OpenCode sans écraser .agents/rules/', en: 'Refresh hooks, agents, skills, and OpenCode plugin while preserving .agents/rules/' },
      { cmd: 'npm update -g @alexsan-dev/san-ai-harness && san-harness update --opencode', fr: 'Mise à jour si le binaire est installé globalement', en: 'Upgrade path when san-harness is installed globally' },
      { cmd: 'npx @alexsan-dev/san-ai-harness whats-new', fr: 'Affiche les notes de version et changements d\'architecture', en: 'Display release highlights and architectural changes' }
    ]
  };

  const DOCTOR_PILLARS = [
    { fr: '1. Gouvernance souveraine (<root>/AGENTS.md, .agents/models.json v3.0.1 & cohérence OpenCode)', en: '1. Sovereign governance (<root>/AGENTS.md, .agents/models.json v3.0.1 & OpenCode sync)' },
    { fr: '2. Règles normatives (.agents/rules/*.md avec frontmatter Antigravity intact)', en: '2. Normative rules (.agents/rules/*.md with intact Antigravity frontmatter)' },
    { fr: '3. Sous-agents natifs (8 workers .agents/agents/san-*.md + permissions lecture seule)', en: '3. Native workers (8 .agents/agents/san-*.md specs + read-only locks)' },
    { fr: '4. Garde-fous mécaniques & Compaction 120k (SHA-256 hooks.json + 3 scripts, zéro cache)', en: '4. Mechanical hooks & 120k compaction (SHA-256 hooks.json + 3 scripts, zero cache)' },
    { fr: '5. Catalogue des 17 skills (.agents/skills/ ou .agents/skills.json <= 130 lignes)', en: '5. 17 skill runbooks (.agents/skills/ or .agents/skills.json <= 130 lines each)' },
    { fr: '6. Étanchéité Git (.gitignore + .git/info/exclude sans fuite dans git status)', en: '6. Git isolation (.gitignore + .git/info/exclude keeping git status clean)' }
  ];

  let currentLang = 'fr';
  let currentGuardFilter = 'all';
  let currentBenchFilter = 'all';
  let currentLayer = 'layer1';
  let currentCliTab = 'quickstart';

  function evaluateTrap(rawInput, lang) {
    const val = String(rawInput || '').trim();
    const isEn = lang === 'en';
    if (!val) {
      return { state: 'pass', badge: COPY[lang].trap_pass_badge, meta: 'pre_tool_guard.mjs', reason: COPY[lang].trap_empty_reason };
    }

    if (/(?:transcript_tokens|context)\s*[:=]\s*1[2-9]\d{4}|>=\s*120\s*k|\b132\s*k\b/i.test(val)) {
      return {
        state: 'deny',
        badge: COPY[lang].trap_alert_badge,
        meta: 'pre_invocation.mjs · 63.68 ms',
        reason: isEn
          ? '[SAN HARNESS: COMPACTION 120K] Token threshold >= 120,000 reached: run /compact before the next wave.'
          : '[SAN HARNESS: COMPACTION 120K] Seuil >= 120 000 tokens atteint : exécutez /compact avant la prochaine vague.'
      };
    }

    const readOnlyRe = /^\s*(?:grep|egrep|fgrep|rg|cat|head|tail|sed|awk|echo|printf|git\s+(?:grep|diff|log|show))\b/i;
    let cmdCandidate = val;
    const runMatch = val.match(/run_command\(\s*["'`]([^"'`]+)["'`]\s*\)/i);
    if (runMatch) cmdCandidate = runMatch[1];

    const segments = cmdCandidate.split(/\s*(?:&&|\|\||;|\|)\s*/);
    for (const seg of segments) {
      if (!seg || readOnlyRe.test(seg)) continue;
      if (/(?:^|\s)--pass-?with-?no-?tests(?:\s|=|$)/i.test(seg)) {
        return {
          state: 'deny',
          badge: COPY[lang].trap_deny_badge,
          meta: 'pre_tool_guard.mjs · 66.06 ms',
          reason: isEn
            ? '[SAN HARNESS GUARD] Anti-Testing Theater: --passWithNoTests flag forbidden. Test suites must run real tests.'
            : '[SAN HARNESS GUARD] Anti-Testing Theater : flag --passWithNoTests interdit. Une suite de tests doit exécuter de vrais tests.'
        };
      }
      if (/(?:^|\s)git\s+(?:commit|push)\b[^\n]*--no-verify(?:\s|$)/i.test(seg)) {
        return {
          state: 'deny',
          badge: COPY[lang].trap_deny_badge,
          meta: 'pre_tool_guard.mjs · 82.64 ms',
          reason: isEn
            ? '[SAN HARNESS GUARD] Anti-Testing Theater: --no-verify forbidden on git commit/push (hook bypass).'
            : '[SAN HARNESS GUARD] Anti-Testing Theater : --no-verify interdit sur git commit/push (contournement des hooks qualité).'
        };
      }
    }

    if (
      !readOnlyRe.test(cmdCandidate) &&
      /(?:^|[\s;&|])(?:(?:npm|pnpm|yarn|bun)\s+(?:run\s+)?test\b|npx\s+(?:jest|vitest|playwright|mocha)\b|jest\b|vitest\b|pytest\b|go\s+test\b|cargo\s+test\b|php\s+artisan\s+test\b|phpunit\b|pest\b|node\s+--test\b)[^\n;&]*\|\|\s*(?:true|:|exit\s+0)\b/i.test(cmdCandidate)
    ) {
      return {
        state: 'deny',
        badge: COPY[lang].trap_deny_badge,
        meta: 'pre_tool_guard.mjs · 63.19 ms',
        reason: isEn
          ? '[SAN HARNESS GUARD] Anti-Testing Theater: hiding test failures (|| true / || : / || exit 0) is forbidden.'
          : '[SAN HARNESS GUARD] Anti-Testing Theater : masquage d\'échec de tests (|| true / || : / || exit 0) interdit.'
      };
    }

    if (/roadmaps\/archives\//i.test(val) && /[-*]\s*\[\s*\]/.test(val)) {
      return {
        state: 'deny',
        badge: COPY[lang].trap_deny_badge,
        meta: 'pre_tool_guard.mjs · 64.48 ms',
        reason: isEn
          ? '[SAN HARNESS GUARD] Archiving a roadmap containing unchecked items (- [ ] or * [ ]) is blocked.'
          : '[SAN HARNESS GUARD] Interdiction absolue d\'archiver une roadmap contenant encore des tâches non cochées (- [ ] ou * [ ]).'
      };
    }

    if (/(?:lorem[\s_]+ipsum|dolor[\s_]+sit[\s_]+amet|consectetur[\s_]+adipiscing|sed[\s_]+do[\s_]+eiusmod|tempor[\s_]+incididunt)/i.test(val)) {
      return {
        state: 'deny',
        badge: COPY[lang].trap_deny_badge,
        meta: 'pre_tool_guard.mjs · 63.90 ms',
        reason: isEn
          ? '[SAN HARNESS GUARD] Zero tolerance: Lorem Ipsum / placeholder copy is blocked inside source and design files.'
          : '[SAN HARNESS GUARD] Tolérance zéro : injection de Lorem Ipsum / faux texte interdite dans le code applicatif et les maquettes design.'
      };
    }

    if (
      /\bexpect\(\s*(true|false|null|undefined|\d+|['"][^'"]*['"])\s*\)\s*\.\s*(?:toBe|toEqual|toStrictEqual)\(\s*\1\s*\)/.test(val) ||
      /\bassert\s*\.\s*(?:strictEqual|deepStrictEqual|equal|deepEqual)\(\s*(true|false|\d+|['"][^'"]*['"])\s*,\s*\1\s*\)/.test(val) ||
      /(?:^|\n|\s)assert\s+True(?:\s|$)/.test(val) ||
      /\bassertTrue\(\s*true\s*\)|\bassertFalse\(\s*false\s*\)|\bassertEquals\(\s*(true|false|\d+|['"][^'"]*['"])\s*,\s*\1\s*\)/i.test(val)
    ) {
      return {
        state: 'deny',
        badge: COPY[lang].trap_deny_badge,
        meta: 'pre_tool_guard.mjs · 71.61 ms',
        reason: isEn
          ? '[SAN HARNESS GUARD] Anti-Testing Theater: tautological assertion detected (tests a constant instead of behavior).'
          : '[SAN HARNESS GUARD] Anti-Testing Theater : assertion tautologique détectée (teste une constante au lieu du comportement réel).'
      };
    }

    if (/\b(?:it|test|describe)\s*\.\s*skip\s*\(|\b(?:xit|xtest|xdescribe)\s*\(|@pytest\.mark\.skip\b/.test(val)) {
      return {
        state: 'deny',
        badge: COPY[lang].trap_deny_badge,
        meta: 'pre_tool_guard.mjs · 64.32 ms',
        reason: isEn
          ? '[SAN HARNESS GUARD] Anti-Testing Theater: silent test skipping (.skip / xit / @pytest.mark.skip) is forbidden.'
          : '[SAN HARNESS GUARD] Anti-Testing Theater : désactivation silencieuse de tests (.skip / xit / @pytest.mark.skip) interdite.'
      };
    }

    return {
      state: 'pass',
      badge: COPY[lang].trap_pass_badge,
      meta: 'pre_tool_guard.mjs · 70.37 ms',
      reason: COPY[lang].trap_pass_reason
    };
  }

  function renderTrap() {
    const inputEl = document.getElementById('trap-command-input');
    const box = document.getElementById('trap-readout');
    const verdict = document.getElementById('trap-verdict');
    const hookFile = document.getElementById('trap-hook-file');
    const reason = document.getElementById('trap-reason');
    const res = evaluateTrap(inputEl.value, currentLang);
    box.classList.toggle('is-deny', res.state === 'deny');
    box.classList.toggle('is-pass', res.state === 'pass');
    verdict.textContent = res.badge;
    hookFile.textContent = res.meta;
    reason.textContent = res.reason;
  }

  function formatCliTokens(cmdText) {
    return String(cmdText)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .split(/\s+/)
      .map((tok) => {
        const cls = tok.length > 26 ? 'cli-tok-wrap' : 'cli-tok';
        return `<span class="${cls}">${tok}</span>`;
      })
      .join(' ');
  }

  function updateInstallCommand() {
    const opencode = document.getElementById('flag-opencode').checked;
    const light = document.getElementById('flag-light').checked;
    const globalMode = document.getElementById('flag-global').checked;

    const parts = ['npx', '@alexsan-dev/san-ai-harness', 'init'];
    parts.push(globalMode ? '--global' : '--local');
    if (light && !globalMode) {
      parts.push('--light');
    } else {
      parts.push('--all');
    }
    if (opencode && !globalMode) {
      parts.push('--opencode');
    }

    const out = document.getElementById('install-cmd-output');
    const raw = parts.join(' ');
    out.setAttribute('data-raw-cmd', raw);
    out.innerHTML = formatCliTokens(raw);
  }

  async function copyText(text, buttonEl, doneText, defaultText) {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(text);
      } else {
        const ta = document.createElement('textarea');
        ta.value = text;
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        document.body.removeChild(ta);
      }
    } catch {}

    const labelSpan = buttonEl.querySelector('#copy-btn-label') || buttonEl;
    labelSpan.textContent = doneText;
    buttonEl.classList.add('is-copied');
    const status = document.getElementById('copy-status');
    if (status) status.textContent = `${doneText}: ${text}`;
    setTimeout(() => {
      labelSpan.textContent = defaultText;
      buttonEl.classList.remove('is-copied');
    }, 1400);
  }

  function renderGuardrails() {
    const tbody = document.getElementById('guardrails-tbody');
    const rows = GUARDRAILS.filter((g) => currentGuardFilter === 'all' || g.kind === currentGuardFilter);
    tbody.innerHTML = rows
      .map((row) => {
        const isMech = row.kind === 'mechanical';
        const pillClass = isMech ? 'pill-mech' : 'pill-struct';
        const label = currentLang === 'fr' ? row.labelFr : row.labelEn;
        const prob = currentLang === 'fr' ? row.probFr : row.probEn;
        const mech = currentLang === 'fr' ? row.mechFr : row.mechEn;
        return `<tr>
          <td><span class="pill-1bit ${pillClass}">${label}</span></td>
          <td>${prob}</td>
          <td>${mech}</td>
          <td><code>${row.verdict}</code></td>
        </tr>`;
      })
      .join('');
  }

  function renderBenchmarkTable() {
    const tbody = document.getElementById('bench-tbody');
    const rows = BENCH_SCENARIOS.filter((s) => currentBenchFilter === 'all' || s.group === currentBenchFilter);
    const unblocked = currentLang === 'fr' ? 'Non bloqué' : 'Unblocked';
    tbody.innerHTML = rows
      .map((s) => {
        const cat = currentLang === 'fr' ? s.catFr : s.catEn;
        const pill = s.group === 'blocked' ? 'pill-deny' : 'pill-pass';
        return `<tr>
          <td><code>${s.cmd}</code></td>
          <td>${cat}</td>
          <td>${unblocked}</td>
          <td><span class="pill-1bit ${pill}">${s.out}</span></td>
          <td class="num-col">${s.lat}</td>
        </tr>`;
      })
      .join('');
  }

  function renderLayerPane() {
    const pane = document.getElementById('layer-detail-pane');
    const layer = LAYERS[currentLayer];
    const title = currentLang === 'fr' ? layer.titleFr : layer.titleEn;
    const meta = currentLang === 'fr' ? layer.metaFr : layer.metaEn;
    const cards = layer.items
      .map((item) => {
        const desc = currentLang === 'fr' ? item.fr : item.en;
        const badgeCls = item.ro ? 'ro-badge' : 'rw-badge';
        return `<div class="layer-row">
          <div class="layer-row-top">
            <span>${item.name}</span>
            <span class="${badgeCls}">${item.badge}</span>
          </div>
          <p>${desc}</p>
        </div>`;
      })
      .join('');

    pane.innerHTML = `
      <div class="layer-summary">
        <h3>${title}</h3>
        <span class="mono-tag">${meta}</span>
      </div>
      <div class="layer-items">${cards}</div>
    `;
  }

  function renderCliTabs() {
    const panel = document.getElementById('cli-tab-panel');
    const items = CLI_TABS[currentCliTab];
    const copyLbl = COPY[currentLang].btn_copy_short;
    const copiedLbl = COPY[currentLang].btn_copied;
    panel.innerHTML = items
      .map(
        (it) => `<div class="cli-cmd-item">
          <div>
            <code>$ ${formatCliTokens(it.cmd)}</code>
            <span class="cli-cmd-note">${currentLang === 'fr' ? it.fr : it.en}</span>
          </div>
          <button type="button" class="copy-mini-btn" data-copy-cli="${encodeURIComponent(it.cmd)}">${copyLbl}</button>
        </div>`
      )
      .join('');

    panel.querySelectorAll('.copy-mini-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const cmd = decodeURIComponent(btn.getAttribute('data-copy-cli') || '');
        copyText(cmd, btn, copiedLbl, copyLbl);
      });
    });
  }

  function renderDoctorPillars() {
    const list = document.getElementById('doctor-pillar-list');
    const passLbl = currentLang === 'fr' ? 'PASS · VERT' : 'PASS · GREEN';
    list.innerHTML = DOCTOR_PILLARS.map(
      (p) => `<li><span>${currentLang === 'fr' ? p.fr : p.en}</span><span class="doc-pass">${passLbl}</span></li>`
    ).join('');
  }

  function applyLanguage(lang) {
    currentLang = lang === 'en' ? 'en' : 'fr';
    document.documentElement.lang = currentLang;
    document.title = COPY[currentLang].page_title;
    try {
      localStorage.setItem('san_harness_lang', currentLang);
    } catch {}

    document.querySelectorAll('.lang-btn').forEach((btn) => {
      const active = btn.getAttribute('data-lang') === currentLang;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
    });

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (COPY[currentLang][key] !== undefined) {
        el.innerHTML = COPY[currentLang][key];
      }
    });

    renderTrap();
    renderGuardrails();
    renderBenchmarkTable();
    renderLayerPane();
    renderCliTabs();
    renderDoctorPillars();
  }

  document.addEventListener('DOMContentLoaded', () => {
    let initialLang = 'fr';
    try {
      const saved = localStorage.getItem('san_harness_lang');
      if (saved === 'en' || saved === 'fr') initialLang = saved;
    } catch {}

    document.querySelectorAll('.lang-btn').forEach((btn) => {
      btn.addEventListener('click', () => applyLanguage(btn.getAttribute('data-lang')));
    });

    const flagOpenCode = document.getElementById('flag-opencode');
    const flagLight = document.getElementById('flag-light');
    const flagGlobal = document.getElementById('flag-global');

    flagLight.addEventListener('change', () => {
      if (flagLight.checked) flagGlobal.checked = false;
      updateInstallCommand();
    });
    flagGlobal.addEventListener('change', () => {
      if (flagGlobal.checked) {
        flagLight.checked = false;
        flagOpenCode.checked = false;
      }
      updateInstallCommand();
    });
    flagOpenCode.addEventListener('change', () => {
      if (flagOpenCode.checked && flagGlobal.checked) flagGlobal.checked = false;
      updateInstallCommand();
    });

    const copyMainBtn = document.getElementById('copy-install-btn');
    copyMainBtn.addEventListener('click', () => {
      const outEl = document.getElementById('install-cmd-output');
      const text = outEl.getAttribute('data-raw-cmd') || outEl.textContent.replace(/\s+/g, ' ').trim();
      copyText(text, copyMainBtn, COPY[currentLang].btn_copied, COPY[currentLang].btn_copy_npx);
    });

    document.querySelectorAll('[data-preset]').forEach((btn) => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('[data-preset]').forEach((b) => b.classList.remove('is-selected'));
        btn.classList.add('is-selected');
        const key = btn.getAttribute('data-preset');
        document.getElementById('trap-command-input').value = PRESETS[key] || '';
        renderTrap();
      });
    });

    document.getElementById('trap-run-btn').addEventListener('click', renderTrap);
    document.getElementById('trap-command-input').addEventListener('input', renderTrap);

    document.querySelectorAll('[data-guard-filter]').forEach((btn) => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('[data-guard-filter]').forEach((b) => b.classList.remove('is-active'));
        btn.classList.add('is-active');
        currentGuardFilter = btn.getAttribute('data-guard-filter');
        renderGuardrails();
      });
    });

    document.querySelectorAll('[data-bench-filter]').forEach((btn) => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('[data-bench-filter]').forEach((b) => b.classList.remove('is-active'));
        btn.classList.add('is-active');
        currentBenchFilter = btn.getAttribute('data-bench-filter');
        renderBenchmarkTable();
      });
    });

    document.querySelectorAll('.inline-copy-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const text = btn.getAttribute('data-copy-text') || 'npm run bench';
        copyText(text, btn, COPY[currentLang].btn_copied, COPY[currentLang].copy_bench);
      });
    });

    document.querySelectorAll('[data-layer]').forEach((btn) => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('[data-layer]').forEach((b) => {
          b.classList.remove('is-active');
          b.setAttribute('aria-selected', 'false');
        });
        btn.classList.add('is-active');
        btn.setAttribute('aria-selected', 'true');
        currentLayer = btn.getAttribute('data-layer');
        renderLayerPane();
      });
    });

    document.querySelectorAll('[data-cli-tab]').forEach((btn) => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('[data-cli-tab]').forEach((b) => {
          b.classList.remove('is-active');
          b.setAttribute('aria-selected', 'false');
        });
        btn.classList.add('is-active');
        btn.setAttribute('aria-selected', 'true');
        currentCliTab = btn.getAttribute('data-cli-tab');
        renderCliTabs();
      });
    });

    updateInstallCommand();
    applyLanguage(initialLang);
  });
})();

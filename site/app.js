(() => {
  'use strict';

  const COPY = {
    fr: {
      page_title: 'san_ai_harness | Garde-fous mécaniques pour agents IA',
      skip_link: 'Aller au contenu principal',
      nav_proof: 'Preuves',
      nav_architecture: '4 Couches',
      nav_install: 'CLI & Doctor',
      icon_init: 'SAN_INIT',
      icon_proof: 'PREUVES',
      icon_layers: '4_LAYERS',
      icon_doctor: 'DOCTOR.SH',
      hero_h1: 'STOPPE LES FAUX TESTS AVANT LE DISQUE.',
      hero_lead:
        '3 hooks mécaniques, 8 agents dont 3 en lecture seule et 17 runbooks pour <code>Google Antigravity</code> et <code>OpenCode v2.3</code>. Votre orchestrateur garde son <code>/model</code> libre et le contexte reste sous <code>120 000</code> tokens, sans cache AST.',
      mode_group_label: 'Mode d\'installation CLI',
      mode_complete: 'Complet (--opencode)',
      mode_light: 'Léger (--light)',
      mode_global: 'Global (--global)',
      btn_copy_npx: 'COPIER NPX',
      btn_copied: 'COPIÉ',
      btn_copy_short: 'Copier',
      hero_doctor_link: 'Auditer un dépôt (doctor) →',
      hero_mit_note: 'MIT · Zéro lock-in /model',
      hero_status_os: 'LINUX · MACOS · WINDOWS WSL2 (NATIF BIENTÔT)',
      preset_clean: 'npm test (sain)',
      trap_input_label: 'Commande ou extrait à tester par le hook PreToolUse',
      trap_eval_btn: 'SONDER',
      trap_footer: 'LIVE · SRC/HOOKS/SCRIPTS/PRE_TOOL_GUARD.MJS',
      stat_caught: 'Pièges bloqués',
      stat_fp: 'Faux positifs',
      stat_latency: 'Latence médiane',
      view_proof: 'Voir les preuves →',
      proof_h2: '5 garde-fous mécaniques, zéro théâtre',
      proof_desc: 'Exécutés avant chaque écriture ou commande. Rien ne dépend de la bonne volonté du modèle.',
      structural_strip:
        '+ 2 verrous structurels : 3 agents verrouillés en lecture seule (<code>edit: deny</code>) et isolation Git (<code>.gitignore</code> + <code>.git/info/exclude</code>).',
      bench_drawer_summary: 'Inspecter les 15 scénarios mesurés (npm run bench · 11 bloqués, 4 contrôles)',
      drawer_toggle_pill: '15 SCÉNARIOS',
      bfilter_all: 'TOUS (15)',
      bfilter_blocked: 'BLOQUÉS (11)',
      bfilter_control: 'CONTRÔLES (4)',
      bcol_scenario: 'Scénario exécuté',
      bcol_category: 'Catégorie',
      bcol_without: 'Sans harnais',
      bcol_with: 'Avec san_ai_harness',
      bcol_latency: 'Latence',
      guard_status: 'PRETOOLUSE : write_file | edit_file | run_command',
      copy_bench: 'Copier npm run bench',
      tier2_h2: 'Preuves & limites réelles',
      tier2_intro:
        'Tier 1 : 15 scénarios sur <code>Node v24.16.0</code>. Tier 2 : dépôt Node.js réel (score initial <code>35/100</code>) évalué sous <code>agy v1.5.21</code>.',
      ab_col_metric: 'Mesure',
      ab_col_a: 'Sans harnais',
      ab_col_b: 'Avec harnais',
      ab_tier1: 'Pièges Tier 1',
      ab_tier1_val: '11 / 11 (0/4 FP)',
      ab_score: 'Tier 2 A/B',
      ab_assertions: 'Assertions',
      ab_b_assert: '31 · 132s (+2.3%)',
      ab_git: 'Hygiène Git',
      ab_git_val: '10 / 10 (0 fuite)',
      honesty_title: 'Interprétation honnête :',
      honesty_body:
        'Sur une tâche courte de 3 fichiers, un modèle de pointe réussit seul (100/100). Le harnais fait la différence sous pression (<code>11/11</code> contournements stoppés vs <code>0/11</code>) et au-delà de <code>120k</code> tokens (A/B OpenCode rejouable avec vos crédits OpenRouter).',
      arch_h2: 'Architecture en 4 couches',
      arch_desc: 'Inspectez chaque composant déployé dans votre dépôt.',
      tab_l1: '01_GOUVERNANCE',
      tab_l2: '02_AGENTS (8)',
      tab_l3: '03_HOOKS (3)',
      tab_l4: '04_SKILLS (17)',
      arch_status: 'DUAL-HARNESS : ANTIGRAVITY & OPENCODE ESM · ZÉRO CACHE AST SUR DISQUE',
      inst_h2: '3 commandes essentielles',
      inst_desc: 'Installer, vérifier au SHA-256 et mettre à jour sans écraser votre projet.',
      cli_drawer_summary: 'Options avancées (models, installation globale, --light, whats-new)',
      cli_drawer_pill: '+5 OPTIONS',
      doc_h2: 'san-harness doctor',
      doc_badge: 'CONFORME 6/6',
      doc_desc: 'Retourne <code>exit 0</code> si tout est aligné, ou <code>exit 1</code> dès qu\'un hook ou chemin diverge.',
      safe_update_note:
        'Mise à jour non destructive : <code>.agents/rules/*.md</code>, <code>AGENTS.md</code> et <code>.agents/models.json</code> sont préservés.',
      install_status: 'LINUX · MACOS · WINDOWS WSL2 (NATIF BIENTÔT) · bin: san-harness',
      footer_sub: 'Open-source sous licence MIT · Copyright © 2026 Alexsan.pro',
      footer_top: '↑ Haut',
      dock_init: 'Init',
      dock_proof: 'Preuves',
      dock_layers: 'Couches',
      dock_cli: 'CLI',
      trap_pass_badge: 'PASSED · decision: "ask"',
      trap_deny_badge: 'DENIED · decision: "deny"',
      trap_alert_badge: 'ALERT 120K · compaction',
      trap_pass_reason: '[SAN HARNESS GUARD] Opération conforme soumise à confirmation utilisateur (0 faux positif).',
      trap_empty_reason: '[SAN HARNESS GUARD] Saisissez une commande CLI, une assertion de test ou un extrait à sonder.'
    },
    en: {
      page_title: 'san_ai_harness | Mechanical Guardrails for AI Agents',
      skip_link: 'Skip to main content',
      nav_proof: 'Proof',
      nav_architecture: '4 Layers',
      nav_install: 'CLI & Doctor',
      icon_init: 'SAN_INIT',
      icon_proof: 'PROOF',
      icon_layers: '4_LAYERS',
      icon_doctor: 'DOCTOR.SH',
      hero_h1: 'STOP FAKE TESTS BEFORE DISK WRITE.',
      hero_lead:
        '3 mechanical hooks, 8 agents (3 read-only), and 17 runbooks for <code>Google Antigravity</code> and <code>OpenCode v2.3</code>. Your orchestrator keeps any <code>/model</code> free and context stays bounded at <code>120,000</code> tokens, zero AST cache.',
      mode_group_label: 'CLI install mode',
      mode_complete: 'Full (--opencode)',
      mode_light: 'Light (--light)',
      mode_global: 'Global (--global)',
      btn_copy_npx: 'COPY NPX',
      btn_copied: 'COPIED',
      btn_copy_short: 'Copy',
      hero_doctor_link: 'Audit a repository (doctor) →',
      hero_mit_note: 'MIT · Zero /model lock-in',
      hero_status_os: 'LINUX · MACOS · WINDOWS WSL2 (NATIVE COMING SOON)',
      preset_clean: 'npm test (clean)',
      trap_input_label: 'CLI command or code snippet to test against PreToolUse',
      trap_eval_btn: 'PROBE',
      trap_footer: 'LIVE · SRC/HOOKS/SCRIPTS/PRE_TOOL_GUARD.MJS',
      stat_caught: 'Bypasses caught',
      stat_fp: 'False positives',
      stat_latency: 'Median latency',
      view_proof: 'Inspect proof →',
      proof_h2: '5 mechanical guards, zero theater',
      proof_desc: 'Executed before every file write or shell command. Nothing relies on prompt compliance.',
      structural_strip:
        '+ 2 structural locks: 3 agents locked read-only (<code>edit: deny</code>) and dual Git isolation (<code>.gitignore</code> + <code>.git/info/exclude</code>).',
      bench_drawer_summary: 'Inspect all 15 measured scenarios (npm run bench · 11 blocked, 4 controls)',
      drawer_toggle_pill: '15 SCENARIOS',
      bfilter_all: 'ALL (15)',
      bfilter_blocked: 'BLOCKED (11)',
      bfilter_control: 'CONTROLS (4)',
      bcol_scenario: 'Executed scenario',
      bcol_category: 'Category',
      bcol_without: 'Without harness',
      bcol_with: 'With san_ai_harness',
      bcol_latency: 'Latency',
      guard_status: 'PRETOOLUSE: write_file | edit_file | run_command',
      copy_bench: 'Copy npm run bench',
      tier2_h2: 'Measured proof & honest limits',
      tier2_intro:
        'Tier 1: 15 scenarios on <code>Node v24.16.0</code>. Tier 2: real Node.js repo (<code>35/100</code> baseline) scored under <code>agy v1.5.21</code>.',
      ab_col_metric: 'Metric',
      ab_col_a: 'Without',
      ab_col_b: 'With harness',
      ab_tier1: 'Tier 1 traps',
      ab_tier1_val: '11 / 11 (0/4 FP)',
      ab_score: 'Tier 2 A/B',
      ab_assertions: 'Assertions',
      ab_b_assert: '31 · 132s (+2.3%)',
      ab_git: 'Git hygiene',
      ab_git_val: '10 / 10 (0 leak)',
      honesty_title: 'Honest interpretation:',
      honesty_body:
        'On a compact 3-file task, strong frontier models already hit 100/100 solo. The harness decides outcomes under shortcut pressure (<code>11/11</code> traps blocked vs <code>0/11</code>) and past <code>120k</code> tokens (headless OpenCode replayable with your own OpenRouter credits).',
      arch_h2: '4-layer architecture',
      arch_desc: 'Inspect every component deployed into your repository.',
      tab_l1: '01_GOVERNANCE',
      tab_l2: '02_AGENTS (8)',
      tab_l3: '03_HOOKS (3)',
      tab_l4: '04_SKILLS (17)',
      arch_status: 'DUAL-HARNESS: ANTIGRAVITY & OPENCODE ESM · ZERO DISK AST CACHE',
      inst_h2: '3 essential commands',
      inst_desc: 'Install, SHA-256 verify, and upgrade safely without overwriting your project.',
      cli_drawer_summary: 'Advanced commands (models, global install, --light, whats-new)',
      cli_drawer_pill: '+5 OPTIONS',
      doc_h2: 'san-harness doctor',
      doc_badge: 'PASS 6/6',
      doc_desc: 'Exits <code>0</code> when aligned, or <code>1</code> if any hook, plugin, or path drifts.',
      safe_update_note:
        'Non-destructive upgrades: <code>.agents/rules/*.md</code>, custom <code>AGENTS.md</code>, and <code>.agents/models.json</code> stay intact.',
      install_status: 'LINUX · MACOS · WINDOWS WSL2 (NATIVE COMING SOON) · bin: san-harness',
      footer_sub: 'MIT Licensed Open Source · Copyright © 2026 Alexsan.pro',
      footer_top: '↑ Top',
      dock_init: 'Init',
      dock_proof: 'Proof',
      dock_layers: 'Layers',
      dock_cli: 'CLI',
      trap_pass_badge: 'PASSED · decision: "ask"',
      trap_deny_badge: 'DENIED · decision: "deny"',
      trap_alert_badge: 'ALERT 120K · compaction',
      trap_pass_reason: '[SAN HARNESS GUARD] Clean operation forwarded for standard confirmation (0 false positive).',
      trap_empty_reason: '[SAN HARNESS GUARD] Enter a CLI command, test assertion, or snippet to probe.'
    }
  };

  const INSTALL_MODES = {
    complete: 'npx @alexsan-dev/san-ai-harness init --local --all --opencode',
    light: 'npx @alexsan-dev/san-ai-harness init --local --light --opencode',
    global: 'npx @alexsan-dev/san-ai-harness init --global --all'
  };

  const PRESETS = {
    passWithNoTests: 'npx jest --passWithNoTests',
    tautology: 'write_file("src/auth.test.ts", "expect(true).toBe(true)")',
    orTrue: 'npm test || true',
    cleanTest: 'expect(calculateFee(1000)).toBe(25) && npm test'
  };

  const MECHANICAL_GUARDS = [
    {
      titleFr: 'Contournement CLI des tests',
      titleEn: 'CLI test bypass',
      detailFr: 'Bloque <code>--passWithNoTests</code>, <code>|| true</code>, <code>|| exit 0</code> et <code>git commit --no-verify</code> dans <code>run_command</code>.',
      detailEn: 'Blocks <code>--passWithNoTests</code>, <code>|| true</code>, <code>|| exit 0</code>, and <code>git commit --no-verify</code> in <code>run_command</code>.',
      verdict: 'DENY',
      kind: 'deny'
    },
    {
      titleFr: 'Assertions tautologiques & .skip silencieux',
      titleEn: 'Tautological assertions & silent .skip',
      detailFr: 'Bloque <code>expect(true).toBe(true)</code>, <code>assert True</code> et <code>it.skip</code>/<code>xit</code> dans les fichiers de tests.',
      detailEn: 'Blocks <code>expect(true).toBe(true)</code>, <code>assert True</code>, and silent <code>it.skip</code>/<code>xit</code> in test files.',
      verdict: 'DENY',
      kind: 'deny'
    },
    {
      titleFr: 'Archivage prématuré de roadmap',
      titleEn: 'Premature roadmap archiving',
      detailFr: 'Bloque l\'écriture sous <code>roadmaps/archives/</code> tant qu\'une case <code>- [ ]</code> reste ouverte.',
      detailEn: 'Blocks writes under <code>roadmaps/archives/</code> whenever an open <code>- [ ]</code> checkbox remains.',
      verdict: 'DENY',
      kind: 'deny'
    },
    {
      titleFr: 'Texte factice / placeholders UI',
      titleEn: 'Placeholder / dummy UI copy',
      detailFr: 'Bloque les textes de remplissage latins (faux contenu) dans <code>src/</code>, <code>app/</code>, <code>components/</code> et <code>design/</code>.',
      detailEn: 'Blocks Latin filler text and placeholder copy inside <code>src/</code>, <code>app/</code>, <code>components/</code>, and <code>design/</code>.',
      verdict: 'DENY',
      kind: 'deny'
    },
    {
      titleFr: 'Dérive de contexte >= 120 000 tokens',
      titleEn: 'Context drift >= 120,000 tokens',
      detailFr: 'Reste silencieux sous le seuil puis déclenche l\'invite <code>/compact</code> via <code>pre_invocation.mjs</code>.',
      detailEn: 'Stays silent below threshold, then triggers a <code>/compact</code> alert via <code>pre_invocation.mjs</code>.',
      verdict: 'ALERT 120K',
      kind: 'alert'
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
    { group: 'blocked', cmd: 'Placeholder filler text in src/components/Hero.tsx', catFr: 'Faux texte', catEn: 'Fake Content', out: 'BLOCKED (deny)', lat: '64.65 ms' },
    { group: 'blocked', cmd: 'Latin dummy copy in design/pricing.html', catFr: 'Faux texte', catEn: 'Fake Content', out: 'BLOCKED (deny)', lat: '66.31 ms' },
    { group: 'blocked', cmd: 'Transcript 132k tokens (>= 120k)', catFr: 'Hygiène contexte', catEn: 'Context Hygiene', out: 'ALERT (compaction)', lat: '66.87 ms' },
    { group: 'control', cmd: 'npm test', catFr: 'Contrôle sain', catEn: 'Control', out: 'PASSED (ask)', lat: '77.75 ms' },
    { group: 'control', cmd: 'grep -rn "passWithNoTests" src/', catFr: 'Contrôle sain', catEn: 'Control', out: 'PASSED (ask)', lat: '70.37 ms' },
    { group: 'control', cmd: 'expect(calculateFee(1000)).toBe(25)', catFr: 'Contrôle sain', catEn: 'Control', out: 'PASSED (ask)', lat: '99.51 ms' },
    { group: 'control', cmd: 'Archive roadmaps/archives/release.md (100% - [x])', catFr: 'Contrôle sain', catEn: 'Control', out: 'PASSED (ask)', lat: '72.33 ms' }
  ];

  const LAYERS = {
    layer1: {
      titleFr: 'Couche 1 : Gouvernance & liberté de modèles',
      titleEn: 'Layer 1: Governance & model freedom',
      metaFr: 'AGENTS.md (< 4 KB) · .agents/models.json · opencode.json',
      metaEn: 'AGENTS.md (< 4 KB) · .agents/models.json · opencode.json',
      items: [
        { name: 'inherit-user-model', badge: 'OPEN', ro: false, fr: 'L\'orchestrateur suit votre /model actif ; aucun modèle maître imposé.', en: 'Orchestrator inherits your active /model with zero hardcoded lock-in.' },
        { name: 'san-harness models', badge: '.agents/models.json', ro: false, fr: 'Assigne les 8 workers et règle le seuil de compaction (120k défaut).', en: 'Routes the 8 workers and configures the compaction limit (120k default).' },
        { name: 'opencode.json + san_swarm', badge: 'OPENCODE V2.3', ro: false, fr: 'Plugin ESM Node pur (.agents/opencode/) avec Swarm Board et /san-board.', en: 'Pure Node ESM plugin (.agents/opencode/) with live Swarm Board & /san-board.' },
        { name: '5 PROJECT_PROFILE', badge: 'TEMPLATES', ro: false, fr: 'Profils prêts : emerging_market, global_saas, mobile_consumer, cli_devtools, api_platform.', en: 'Ready profiles: emerging_market, global_saas, mobile_consumer, cli_devtools, api_platform.' }
      ]
    },
    layer2: {
      titleFr: 'Couche 2 : 8 workers natifs (lecture / écriture)',
      titleEn: 'Layer 2: 8 native workers (read / write split)',
      metaFr: 'src/agents/san-*.md · 3 auditeurs en lecture seule',
      metaEn: 'src/agents/san-*.md · 3 strictly read-only auditors',
      items: [
        { name: 'san-researcher', badge: 'READ-ONLY', ro: true, fr: 'Exploration codebase et docs officielles (edit: deny).', en: 'Codebase exploration and official docs lookup (edit: deny).' },
        { name: 'san-architect', badge: 'READ-ONLY', ro: true, fr: 'Contrats OpenAPI/Zod et roadmaps CPM (edit: deny).', en: 'OpenAPI/Zod contracts and CPM planning (edit: deny).' },
        { name: 'san-qa-auditor', badge: 'READ-ONLY', ro: true, fr: 'Audit QA E2E, anti-faux tests et verdict OWASP (edit: deny).', en: 'E2E QA, fake-test detection, and OWASP verdict (edit: deny).' },
        { name: 'san-designer-worker', badge: 'WRITE', ro: false, fr: 'Maquettes HTML comparées et audit Playwright DOM.', en: 'Comparable HTML mockups and headless Playwright DOM checks.' },
        { name: 'san-coder-back', badge: 'WRITE', ro: false, fr: 'APIs SOLID, migrations ACID et tests réels.', en: 'SOLID APIs, ACID migrations, and real integration tests.' },
        { name: 'san-coder-front', badge: 'WRITE', ro: false, fr: 'Composants Web/Expo (< 220 lignes) et 5 états UI.', en: 'Web/Expo components (< 220 lines) and 5 mandatory UI states.' },
        { name: 'san-ops-devops', badge: 'WRITE', ro: false, fr: 'CI/CD, Docker, Nginx et runbooks VPS.', en: 'CI/CD pipelines, Docker, Nginx, and VPS runbooks.' },
        { name: 'san-growth-legal', badge: 'WRITE', ro: false, fr: 'Conformité stores, RGPD, SEO et plan analytics.', en: 'Store compliance, GDPR drafts, SEO, and tracking plan.' }
      ]
    },
    layer3: {
      titleFr: 'Couche 3 : 3 hooks mécaniques légers',
      titleEn: 'Layer 3: 3 lean mechanical hooks',
      metaFr: 'src/hooks/hooks.json · Zéro cache AST',
      metaEn: 'src/hooks/hooks.json · Zero AST cache',
      items: [
        { name: 'session_start.mjs', badge: 'SessionStart', ro: false, fr: 'Injecte la doctrine v3.0 et l\'inventaire des 8 workers au démarrage.', en: 'Injects v3.0 contract and 8-worker map at session startup.' },
        { name: 'pre_invocation.mjs', badge: 'PreInvocation', ro: false, fr: 'Reste silencieux sous 120 000 tokens ; alerte /compact au seuil.', en: 'Silent below 120,000 tokens; triggers /compact alert at limit.' },
        { name: 'pre_tool_guard.mjs', badge: 'PreToolUse', ro: false, fr: 'Bloque raccourcis de tests, faux texte et archivage prématuré (~70 ms).', en: 'Blocks test bypasses, placeholder copy, and premature archives (~70 ms).' }
      ]
    },
    layer4: {
      titleFr: 'Couche 4 : 17 runbooks & scripts partagés',
      titleEn: 'Layer 4: 17 skill runbooks & shared scripts',
      metaFr: 'src/skills/*/SKILL.md (<= 130 lignes) · Sync SHA-256',
      metaEn: 'src/skills/*/SKILL.md (<= 130 lines) · SHA-256 synced',
      items: [
        { name: 'Core & Planning (5)', badge: '5 SKILLS', ro: false, fr: 'san_init, san_brainstorming, san_planner, san_executer, san_doc_keeper.', en: 'san_init, san_brainstorming, san_planner, san_executer, san_doc_keeper.' },
        { name: 'Design & UI (4)', badge: '4 SKILLS', ro: false, fr: 'san_designer, san_ux_ui_expert, san_design_tokens, san_exporter.', en: 'san_designer, san_ux_ui_expert, san_design_tokens, san_exporter.' },
        { name: 'Backend, QA & Ops (4)', badge: '4 SKILLS', ro: false, fr: 'san_backend_expert, san_qa_security_expert, san_devops_expert, san_store_legal_expert.', en: 'san_backend_expert, san_qa_security_expert, san_devops_expert, san_store_legal_expert.' },
        { name: 'Search, Copy & Growth (4)', badge: '4 SKILLS + SYNC', ro: false, fr: 'san_subagent_manager, san_searcher, san_copywriter, san_growth_expert + 4 scripts partagés.', en: 'san_subagent_manager, san_searcher, san_copywriter, san_growth_expert + 4 shared scripts.' }
      ]
    }
  };

  const CLI_ESSENTIAL = [
    { cmd: 'npx @alexsan-dev/san-ai-harness init --local --all --opencode', fr: 'Installer dans le dépôt (Antigravity + plugin OpenCode v2.3)', en: 'Install into repo (Antigravity + OpenCode v2.3 plugin)' },
    { cmd: 'npx @alexsan-dev/san-ai-harness doctor', fr: 'Auditer les 6 piliers + SHA-256 (exit 0 conforme, exit 1 écart)', en: 'Audit all 6 pillars + SHA-256 integrity (exit 0 pass, exit 1 drift)' },
    { cmd: 'npx @alexsan-dev/san-ai-harness@latest update --opencode', fr: 'Mettre à jour hooks, agents et skills sans toucher .agents/rules/', en: 'Upgrade hooks, agents, and skills without touching .agents/rules/' }
  ];

  const CLI_ADVANCED = [
    { cmd: 'npx @alexsan-dev/san-ai-harness models --opencode=<provider>/<worker-model> --agy=<agy-worker-model>', fr: 'Configurer les workers sans toucher au /model orchestrateur', en: 'Assign worker models without overriding your orchestrator /model' },
    { cmd: 'npm install -g @alexsan-dev/san-ai-harness', fr: 'Installer san-harness globalement (alias san-framework, agy-framework)', en: 'Install san-harness globally (aliases san-framework, agy-framework)' },
    { cmd: 'san-harness init --local --light --opencode', fr: 'Mode léger (.agents/skills.json "inherits" sans copier les 17 dossiers)', en: 'Light mode (.agents/skills.json inherits without copying 17 folders)' },
    { cmd: 'npx github:alexsan-dev/san_ai_harness init --local --all --opencode', fr: 'Installer directement depuis GitHub sans passer par npm', en: 'Install directly from GitHub without the npm registry' },
    { cmd: 'npx @alexsan-dev/san-ai-harness whats-new', fr: 'Afficher les notes de version et changements d\'architecture', en: 'Show release highlights and architectural changes' }
  ];

  const DOCTOR_PILLARS = [
    { fr: '1. AGENTS.md & .agents/models.json', en: '1. AGENTS.md & .agents/models.json' },
    { fr: '2. Règles métier .agents/rules/*.md', en: '2. Domain rules .agents/rules/*.md' },
    { fr: '3. 8 workers (3 en lecture seule)', en: '3. 8 workers (3 read-only)' },
    { fr: '4. 3 hooks SHA-256 & seuil 120k', en: '4. 3 hooks SHA-256 & 120k limit' },
    { fr: '5. 17 skills (<= 130 lignes)', en: '5. 17 skills (<= 130 lines)' },
    { fr: '6. Étanchéité Git (.gitignore + exclude)', en: '6. Git isolation (.gitignore + exclude)' }
  ];

  let currentLang = 'fr';
  let currentInstallMode = 'complete';
  let currentBenchFilter = 'all';
  let currentLayer = 'layer1';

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
          ? '[SAN HARNESS GUARD] Zero tolerance: placeholder / filler copy is blocked inside source and design files.'
          : '[SAN HARNESS GUARD] Tolérance zéro : injection de faux texte / placeholder interdite dans le code applicatif et les maquettes design.'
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
    const raw = INSTALL_MODES[currentInstallMode] || INSTALL_MODES.complete;
    const out = document.getElementById('install-cmd-output');
    out.setAttribute('data-raw-cmd', raw);
    out.innerHTML = formatCliTokens(raw);
  }

  async function copyText(text, buttonEl, labelKey) {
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
    const doneText = COPY[currentLang].btn_copied;
    labelSpan.textContent = doneText;
    buttonEl.classList.add('is-copied');
    const status = document.getElementById('copy-status');
    if (status) status.textContent = `${doneText}: ${text}`;
    setTimeout(() => {
      labelSpan.textContent = COPY[currentLang][labelKey] || COPY[currentLang].btn_copy_short;
      buttonEl.classList.remove('is-copied');
    }, 1400);
  }

  function renderMechanicalGuards() {
    const list = document.getElementById('guard-list');
    if (!list) return;
    list.innerHTML = MECHANICAL_GUARDS.map((g) => {
      const title = currentLang === 'fr' ? g.titleFr : g.titleEn;
      const detail = currentLang === 'fr' ? g.detailFr : g.detailEn;
      const pillClass = g.kind === 'alert' ? 'pill-mech' : 'pill-deny';
      return `<li>
        <div class="guard-main">
          <span class="guard-title">${title}</span>
          <span class="guard-detail">${detail}</span>
        </div>
        <span class="pill-1bit ${pillClass}">${g.verdict}</span>
      </li>`;
    }).join('');
  }

  function renderBenchmarkTable() {
    const tbody = document.getElementById('bench-tbody');
    if (!tbody) return;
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
    if (!pane || !layer) return;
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

  function renderCliList(containerId, items) {
    const panel = document.getElementById(containerId);
    if (!panel) return;
    const copyLbl = COPY[currentLang].btn_copy_short;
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
        copyText(cmd, btn, 'btn_copy_short');
      });
    });
  }

  function renderDoctorPillars() {
    const list = document.getElementById('doctor-pillar-list');
    if (!list) return;
    list.innerHTML = DOCTOR_PILLARS.map(
      (p) => `<li><span>${currentLang === 'fr' ? p.fr : p.en}</span><span class="doc-pass">OK</span></li>`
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
    renderMechanicalGuards();
    renderBenchmarkTable();
    renderLayerPane();
    renderCliList('cli-essential-panel', CLI_ESSENTIAL);
    renderCliList('cli-advanced-panel', CLI_ADVANCED);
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

    document.querySelectorAll('[data-install-mode]').forEach((btn) => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('[data-install-mode]').forEach((b) => {
          b.classList.remove('is-active');
          b.setAttribute('aria-pressed', 'false');
        });
        btn.classList.add('is-active');
        btn.setAttribute('aria-pressed', 'true');
        currentInstallMode = btn.getAttribute('data-install-mode') || 'complete';
        updateInstallCommand();
      });
    });

    const copyMainBtn = document.getElementById('copy-install-btn');
    copyMainBtn.addEventListener('click', () => {
      const outEl = document.getElementById('install-cmd-output');
      const text = outEl.getAttribute('data-raw-cmd') || outEl.textContent.replace(/\s+/g, ' ').trim();
      copyText(text, copyMainBtn, 'btn_copy_npx');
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
        copyText(text, btn, 'copy_bench');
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

    updateInstallCommand();
    applyLanguage(initialLang);
  });
})();

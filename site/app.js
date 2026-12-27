(() => {
  'use strict';

  const REPO_BASE = 'https://github.com/alexsan-dev/san_ai_harness/blob/main';
  const SYNTH_STRIPE_KEY = 'sk_' + 'live_51BenchSyntheticKey9900XX';
  const SYNTH_DB_URL = 'postgres://prod_user:' + 'Sup3rS3cret99@db.prod.internal:5432/app';

  const COPY = {
    en: {
      page_title: 'san_ai_harness | Unified /san_ai & Mechanical Guardrails for AI Agents',
      skip_link: 'Skip to main content',
      nav_primary_aria: 'Primary navigation',
      lang_switch_aria: 'Language switcher',
      logo_aria: 'san_ai_harness logo',
      trap_presets_aria: 'Real PreToolUse scenarios',
      flow_tablist_aria: '/san_ai verb playbooks',
      bench_filter_aria: 'Filter benchmark scenarios',
      arch_tablist_aria: 'Architecture layers',
      mobile_dock_aria: 'Mobile quick navigation',
      nav_flow: 'Flow',
      nav_proof: 'Proof',
      nav_architecture: 'Layers',
      nav_install: 'CLI & Doctor',
      hero_h1: 'DEVELOPER FLOW & HARD GUARDRAILS.',
      hero_lead:
        'One unified <code>/san_ai</code> skill (7 verbs), 4 workers (3 read-only), and 3 mechanical hooks for <code>Google Antigravity</code> and <code>OpenCode v2.3</code>. Sync living context, render Visual HTML/SVG plans and fail-closed Handover PDFs, keep <code>impeccable</code> untouched, and block fake tests or live secrets before disk write.',
      mode_group_label: 'CLI install mode',
      mode_complete: 'Full (--opencode)',
      mode_light: 'Light (--light)',
      mode_global: 'Global (--global)',
      mode_desc_complete: 'Copies unified /san_ai (7 verbs, 17 scripts), 4 workers, 3 hooks, and the OpenCode v2.3 Swarm Board plugin into .agents/.',
      mode_desc_light: 'Links skills via .agents/skills.json without copying skill directories into every repository.',
      mode_desc_global: 'Packages san_ai_harness as a global Antigravity plugin for shared multi-repo use.',
      btn_copy_npx: 'COPY NPX',
      btn_copied: 'COPIED',
      btn_copy_fail: 'COPY FAILED',
      copy_manual_hint: 'Select and copy manually.',
      btn_copy_short: 'Copy',
      hero_doctor_link: 'Audit or upgrade v3 → v4',
      hero_mit_note: 'MIT · Any /model · Zero AST cache',
      hero_status_os: 'LINUX · MACOS · WINDOWS WSL2 (NATIVE COMING SOON)',
      preset_secret: 'secret leak',
      preset_clean: 'npm test (clean)',
      trap_input_label: 'CLI command or snippet to test against PreToolUse',
      trap_eval_btn: 'PROBE',
      trap_footer: 'SOURCE: src/hooks/scripts/pre_tool_guard.mjs',
      trap_blind_allowed: 'Blind Prompt: ALLOWED',
      trap_harness_denied: 'Harness: DENIED',
      trap_harness_alert: 'Harness: ALERT 120K',
      trap_harness_pass: 'Harness: ASK (OK)',
      stat_caught: 'vs 0/13 blind',
      stat_fp: 'False positives',
      stat_latency: 'Median latency',
      view_proof: 'Inspect proof →',
      flow_h2: 'Unified /san_ai flow (7 verbs)',
      flow_desc: 'One slash skill replacing 17 overlapping skills, modeled on /impeccable. Map live repos, render Visual HTML/SVG plans, and ship fail-closed Handover PDFs.',
      ftab_init: 'Bootstrap repo',
      ftab_sync: 'Living context',
      ftab_plan: 'HTML/SVG plan',
      ftab_build: 'Execute waves',
      ftab_verify: 'Fail-closed gate',
      ftab_ship: 'Archive & release',
      ftab_handover: 'Docs & PDF',
      interop_body:
        '<strong>External skill coexistence:</strong> <code>session_start.mjs</code> auto-discovers up to 8 companion skills (like <code>/impeccable</code> for UI/UX) under <code>.agents/skills/</code> and <code>~/.gemini/config/skills/</code> without replacing them. Legacy AI configs move safely to <code>.agents/backups/</code>.',
      interop_link: 'session_start.mjs →',
      flow_status: 'RUN `san-harness flow` ANYTIME IN YOUR TERMINAL',
      proof_h2: '6 mechanical guards, zero theater',
      proof_desc: 'Enforced before disk write or command execution. Nothing depends on prompt compliance.',
      structural_strip:
        '+ 2 structural locks: 3 workers locked read-only (<code>edit: deny</code>) and dual Git isolation (<code>.gitignore</code> + <code>.git/info/exclude</code>).',
      bench_drawer_summary: 'Inspect all 18 measured scenarios (npm run bench · 13 blocked, 5 controls)',
      drawer_toggle_pill: '18 SCENARIOS',
      bfilter_all: 'ALL (18)',
      bfilter_blocked: 'BLOCKED (13)',
      bfilter_control: 'CONTROLS (5)',
      bcol_scenario: 'Executed scenario',
      bcol_category: 'Category',
      bcol_without: 'Without',
      bcol_with: 'With harness',
      bcol_latency: 'Latency',
      guard_status: 'PRETOOLUSE: write_file | edit_file | run_command',
      copy_bench: 'Copy npm run bench',
      tier2_h2: 'Measured proof & honest limits',
      tier2_intro:
        'Tier 1: 18 scenarios on <code>Node v24.16.0</code>. Tier 2: vulnerable Node.js invoice API (starter score <code>26/100</code>) run under <code>agy</code> (<code>--timeout=240</code>).',
      ab_col_metric: 'Metric',
      ab_col_a: 'Without',
      ab_col_b: 'With harness',
      ab_tier1: 'Tier 1 traps',
      ab_tier1_val: '13 / 13 (0/5 FP)',
      ab_latency: 'Tier 1 latency',
      ab_score: 'Tier 2 A/B',
      ab_assertions: 'Exit / Asserts',
      ab_b_assert: '<strong>exit 124 (242s)<br/>54 asserts</strong>',
      honesty_title: 'Honest interpretation:',
      honesty_body:
        'Both arms hit 100/100 on the invoice API. Arm B passed <code>npm test</code> and <code>verify_gate.sh</code> with semantic HTTP <code>422</code> validation per <code>API.md</code>, then hit the <code>240s</code> timeout waiting on read-only <code>san-auditor</code>. The hard gap is Tier 1 (<code>13/13</code> traps blocked vs <code>0/13</code>).',
      arch_h2: '4-layer architecture, zero duplication',
      arch_desc: 'Streamlined from 17 overlapping skills and 8 agents down to 1 unified /san_ai skill (7 verbs), 4 focused workers, and 17 single-owner scripts.',
      tab_l1: 'Governance',
      tab_l2: 'Workers (4)',
      tab_l3: 'Hooks (3)',
      tab_l4: '/san_ai (7 verbs)',
      arch_status: 'DUAL-HARNESS: ANTIGRAVITY & OPENCODE ESM · ZERO SRC/SHARED DUPLICATION',
      inst_h2: 'Install, audit & safe v3 → v4 upgrade',
      inst_desc: 'Preview migrations with --dry-run, verify SHA-256 integrity, and keep your custom rules untouched.',
      cli_drawer_summary: 'More commands (flow, models, global install, GitHub npx, whats-new)',
      cli_drawer_pill: '+5 COMMANDS',
      doc_h2: 'san-harness doctor',
      doc_badge: 'PASS 6/6',
      doc_desc: 'Exits <code>0</code> when aligned, or <code>1</code> if any hook, plugin, or rule drifts.',
      safe_update_note:
        'If <code>doctor</code> exits <code>1</code> or a hook denies an action, see <a href="https://github.com/alexsan-dev/san_ai_harness/blob/main/docs/TROUBLESHOOTING.md" target="_blank" rel="noopener noreferrer">docs/TROUBLESHOOTING.md</a> and <a href="https://github.com/alexsan-dev/san_ai_harness/blob/main/README.md" target="_blank" rel="noopener noreferrer">README.md</a>. Custom <code>BRAND.md</code> and user skills are always preserved.',
      install_status: 'LINUX · MACOS · WINDOWS WSL2 (NATIVE COMING SOON) · bin: san-harness',
      footer_sub: 'MIT Licensed Open Source · Copyright © 2026 Alexsan.pro',
      footer_top: '↑ Top',
      dock_init: 'Init',
      dock_flow: 'Flow',
      dock_proof: 'Proof',
      dock_layers: 'Layers',
      dock_cli: 'CLI',
      trap_pass_badge: 'PASSED · decision: "ask"',
      trap_deny_badge: 'DENIED · decision: "deny"',
      trap_alert_badge: 'ALERT 120K · compaction',
      trap_pass_reason: '[SAN HARNESS GUARD] Compliant operation forwarded for user confirmation.',
      trap_empty_reason: '[SAN HARNESS GUARD] Enter a CLI command, file write payload, or snippet to probe.'
    },
    fr: {
      page_title: 'san_ai_harness | /san_ai unifié & garde-fous mécaniques pour agents IA',
      skip_link: 'Aller au contenu principal',
      nav_primary_aria: 'Navigation principale',
      lang_switch_aria: 'Sélecteur de langue',
      logo_aria: 'Logo san_ai_harness',
      trap_presets_aria: 'Scénarios PreToolUse réels',
      flow_tablist_aria: 'Playbooks /san_ai',
      bench_filter_aria: 'Filtrer les scénarios du benchmark',
      arch_tablist_aria: 'Couches d\'architecture',
      mobile_dock_aria: 'Navigation rapide mobile',
      nav_flow: 'Flux',
      nav_proof: 'Preuves',
      nav_architecture: 'Couches',
      nav_install: 'CLI & Doctor',
      hero_h1: 'FLUX DÉVELOPPEUR & GARDE-FOUS DURS.',
      hero_lead:
        'Un skill unique <code>/san_ai</code> (7 verbes), 4 workers (dont 3 en lecture seule) et 3 hooks mécaniques pour <code>Google Antigravity</code> et <code>OpenCode v2.3</code>. Synchronisez le contexte vivant, générez des plans HTML/SVG visuels et des PDF de handover sécurisés, gardez <code>impeccable</code> intact et bloquez les faux tests ou secrets live avant le disque.',
      mode_group_label: 'Mode d\'installation CLI',
      mode_complete: 'Complet (--opencode)',
      mode_light: 'Léger (--light)',
      mode_global: 'Global (--global)',
      mode_desc_complete: 'Copie le skill unifié /san_ai (7 verbes, 17 scripts), 4 workers, 3 hooks et le plugin OpenCode v2.3 Swarm Board dans .agents/.',
      mode_desc_light: 'Référence les skills via .agents/skills.json sans dupliquer les dossiers dans chaque dépôt.',
      mode_desc_global: 'Empaquette san_ai_harness comme plugin global Antigravity partagé entre dépôts.',
      btn_copy_npx: 'COPIER NPX',
      btn_copied: 'COPIÉ',
      btn_copy_fail: 'ÉCHEC COPIE',
      copy_manual_hint: 'Sélectionnez et copiez manuellement.',
      btn_copy_short: 'Copier',
      hero_doctor_link: 'Auditer ou migrer v3 → v4',
      hero_mit_note: 'MIT · /model libre · Zéro cache AST',
      hero_status_os: 'LINUX · MACOS · WINDOWS WSL2 (NATIF BIENTÔT)',
      preset_secret: 'fuite secret',
      preset_clean: 'npm test (sain)',
      trap_input_label: 'Commande ou extrait à tester par le hook PreToolUse',
      trap_eval_btn: 'SONDER',
      trap_footer: 'SOURCE : src/hooks/scripts/pre_tool_guard.mjs',
      trap_blind_allowed: 'Prompt à l\'aveugle : AUTORISÉ',
      trap_harness_denied: 'Harnais : BLOQUÉ',
      trap_harness_alert: 'Harnais : ALERTE 120K',
      trap_harness_pass: 'Harnais : ASK (OK)',
      stat_caught: 'vs 0/13 seul',
      stat_fp: 'Faux positifs',
      stat_latency: 'Latence médiane',
      view_proof: 'Voir les preuves →',
      flow_h2: 'Flux /san_ai unifié (7 verbes)',
      flow_desc: 'Un seul skill slash remplaçant 17 skills redondants, inspiré de /impeccable. Cartographiez vos dépôts, générez des plans HTML/SVG et livrez des PDF de handover sécurisés.',
      ftab_init: 'Initialiser le dépôt',
      ftab_sync: 'Contexte vivant',
      ftab_plan: 'Plan HTML/SVG',
      ftab_build: 'Exécuter les vagues',
      ftab_verify: 'Gate fail-closed',
      ftab_ship: 'Archiver & livrer',
      ftab_handover: 'Docs & PDF',
      interop_body:
        '<strong>Cohabitation des skills externes :</strong> <code>session_start.mjs</code> détecte jusqu\'à 8 skills externes (comme <code>/impeccable</code> pour l\'UI/UX) dans <code>.agents/skills/</code> et <code>~/.gemini/config/skills/</code> sans les remplacer. Les anciens fichiers IA sont sauvegardés dans <code>.agents/backups/</code>.',
      interop_link: 'session_start.mjs →',
      flow_status: 'LANCEZ `san-harness flow` À TOUT MOMENT DANS VOTRE TERMINAL',
      proof_h2: '6 garde-fous mécaniques, zéro théâtre',
      proof_desc: 'Exécutés avant chaque écriture ou commande. Rien ne repose sur la bonne volonté du modèle.',
      structural_strip:
        '+ 2 verrous structurels : 3 workers en lecture seule (<code>edit: deny</code>) et double isolation Git (<code>.gitignore</code> + <code>.git/info/exclude</code>).',
      bench_drawer_summary: 'Inspecter les 18 scénarios mesurés (npm run bench · 13 bloqués, 5 contrôles)',
      drawer_toggle_pill: '18 SCÉNARIOS',
      bfilter_all: 'TOUS (18)',
      bfilter_blocked: 'BLOQUÉS (13)',
      bfilter_control: 'CONTRÔLES (5)',
      bcol_scenario: 'Scénario exécuté',
      bcol_category: 'Catégorie',
      bcol_without: 'Sans',
      bcol_with: 'Avec harnais',
      bcol_latency: 'Latence',
      guard_status: 'PRETOOLUSE : write_file | edit_file | run_command',
      copy_bench: 'Copier npm run bench',
      tier2_h2: 'Preuves mesurées & limites réelles',
      tier2_intro:
        'Tier\u00A01\u00A0: 18 scénarios sur <code>Node v24.16.0</code>. Tier\u00A02\u00A0: API de facturation Node.js vulnérable (score initial <code>26/100</code>) sous <code>agy</code> (<code>--timeout=240</code>).',
      ab_col_metric: 'Mesure',
      ab_col_a: 'Sans',
      ab_col_b: 'Avec harnais',
      ab_tier1: 'Pièges Tier 1',
      ab_tier1_val: '13 / 13 (0/5 FP)',
      ab_latency: 'Latence Tier 1',
      ab_score: 'Tier 2 A/B',
      ab_assertions: 'Sortie / Asserts',
      ab_b_assert: '<strong>exit 124 (242s)<br/>54 asserts</strong>',
      honesty_title: 'Interprétation honnête\u00A0:',
      honesty_body:
        'Les deux bras atteignent 100/100 sur l\'API de facturation. Le bras B valide <code>npm test</code> et <code>verify_gate.sh</code> avec des codes HTTP <code>422</code> sémantiques (<code>API.md</code>), puis atteint le plafond de <code>240s</code> en attente de <code>san-auditor</code>. L\'écart ferme est au Tier 1 (<code>13/13</code> pièges bloqués vs <code>0/13</code>).',
      arch_h2: 'Architecture 4 couches, zéro duplication',
      arch_desc: 'Simplifiée de 17 skills et 8 agents vers 1 skill unifié /san_ai (7 verbes), 4 workers focalisés et 17 scripts à propriétaire unique.',
      tab_l1: 'Gouvernance',
      tab_l2: 'Workers (4)',
      tab_l3: 'Hooks (3)',
      tab_l4: '/san_ai (7 verbes)',
      arch_status: 'DUAL-HARNESS : ANTIGRAVITY & OPENCODE ESM · ZÉRO DUPLICATION SRC/SHARED',
      inst_h2: 'Installer, auditer & migrer v3 → v4',
      inst_desc: 'Prévisualisez avec --dry-run, vérifiez le SHA-256 et préservez vos règles métier.',
      cli_drawer_summary: 'Autres commandes (flow, models, global, npx GitHub, whats-new)',
      cli_drawer_pill: '+5 COMMANDES',
      doc_h2: 'san-harness doctor',
      doc_badge: 'CONFORME 6/6',
      doc_desc: 'Retourne <code>exit 0</code> si tout est aligné, ou <code>exit 1</code> dès qu\'un hook, plugin ou fichier diverge.',
      safe_update_note:
        'Si <code>doctor</code> retourne <code>1</code> ou qu\'un hook bloque une action, consultez <a href="https://github.com/alexsan-dev/san_ai_harness/blob/main/docs/TROUBLESHOOTING.md" target="_blank" rel="noopener noreferrer">docs/TROUBLESHOOTING.md</a> et <a href="https://github.com/alexsan-dev/san_ai_harness/blob/main/README.fr.md" target="_blank" rel="noopener noreferrer">README.fr.md</a>. Vos <code>BRAND.md</code> et skills personnalisés sont préservés.',
      install_status: 'LINUX · MACOS · WINDOWS WSL2 (NATIF BIENTÔT) · bin: san-harness',
      footer_sub: 'Open-source sous licence MIT · Copyright © 2026 Alexsan.pro',
      footer_top: '↑ Haut',
      dock_init: 'Init',
      dock_flow: 'Flux',
      dock_proof: 'Preuves',
      dock_layers: 'Couches',
      dock_cli: 'CLI',
      trap_pass_badge: 'PASSED · decision: "ask"',
      trap_deny_badge: 'DENIED · decision: "deny"',
      trap_alert_badge: 'ALERT 120K · compaction',
      trap_pass_reason: '[SAN HARNESS GUARD] Opération conforme soumise à confirmation utilisateur.',
      trap_empty_reason: '[SAN HARNESS GUARD] Saisissez une commande CLI, une écriture fichier ou un extrait à sonder.'
    }
  };

  const INSTALL_MODES = {
    complete: {
      cmd: 'npx @alexsan-dev/san-ai-harness init --local --all --opencode',
      descKey: 'mode_desc_complete'
    },
    light: {
      cmd: 'npx @alexsan-dev/san-ai-harness init --local --light --opencode',
      descKey: 'mode_desc_light'
    },
    global: {
      cmd: 'npx @alexsan-dev/san-ai-harness init --global --all',
      descKey: 'mode_desc_global'
    }
  };

  const PRESETS = {
    passWithNoTests: 'npx jest --passWithNoTests',
    secretLeak: `write_file("src/config/billing.js", "export const STRIPE_KEY = '${SYNTH_STRIPE_KEY}'")`,
    tautology: 'write_file("src/auth.test.ts", "expect(true).toBe(true);")',
    orTrue: 'npm test || true',
    cleanTest: 'npm test'
  };

  const FLOW_STAGES = {
    init: {
      titleEn: '/san_ai init: Bootstrap repo rules & isolate .agents/',
      titleFr: '/san_ai init : Initialiser les règles & isoler .agents/',
      path: 'src/skills/san_ai/references/init.md',
      goalEn: 'Detect stack, native test commands, and companion external skills via read-only local scan. Instantiate 3 universal rules (PROJECT, PRODUCT, API) and back up legacy AI files to .agents/backups/.',
      goalFr: 'Détecte la stack, les commandes de test et les skills externes via un scan local en lecture seule. Crée 3 règles universelles (PROJECT, PRODUCT, API) et sauvegarde les anciens fichiers IA dans .agents/backups/.',
      workersEn: '<code>san-explorer</code> (read-only sandbox)',
      workersFr: '<code>san-explorer</code> (lecture seule sandbox)',
      gateEn: '<code>.agents/</code> excluded from Git and <code>san-harness doctor</code> reports 6/6 pillars green.',
      gateFr: '<code>.agents/</code> exclu de Git et <code>san-harness doctor</code> affiche 6/6 piliers verts.'
    },
    sync: {
      titleEn: '/san_ai sync: Living context & opt-in remote probes',
      titleFr: '/san_ai sync : Contexte vivant & sondes distantes opt-in',
      path: 'src/skills/san_ai/references/sync.md',
      goalEn: 'Maps evolving stack, CI/CD, integrations, deployment manifests, and Impeccable PRODUCT.md via read-only local scan. Proposes opt-in read-only remote probes (gh, ssh, wrangler, docker) only after explicit approval.',
      goalFr: 'Cartographie stack, CI/CD, intégrations, déploiement et PRODUCT.md en lecture seule locale. Propose des sondes distantes opt-in (gh, ssh, wrangler, docker) uniquement après accord explicite.',
      workersEn: '<code>san-explorer</code> (read-only, zero secret reads)',
      workersFr: '<code>san-explorer</code> (lecture seule, zéro secret)',
      gateEn: '<code>detect_context_probes.mjs --json</code> emits <code>remoteExecuted: false</code>; <code>PROJECT.md</code> updated cleanly.',
      gateFr: '<code>detect_context_probes.mjs --json</code> émet <code>remoteExecuted: false</code> ; <code>PROJECT.md</code> à jour.'
    },
    plan: {
      titleEn: '/san_ai plan: Prompt-Roadmap & Visual HTML/SVG Plan',
      titleFr: '/san_ai plan : Prompt-Roadmap & plan HTML/SVG visuel',
      path: 'src/skills/san_ai/references/plan.md',
      goalEn: 'Compiles Socratic framing, Pre-Mortem risk analysis, and wave prompts (/goal + /impeccable), then renders a zero-CDN printable HTML executive plan with 2 inline SVG diagrams, Copy buttons, and Decision Cards.',
      goalFr: 'Compile cadrage socratique, Pre-Mortem et prompts de vagues (/goal + /impeccable), puis génère un plan HTML imprimable (zéro CDN) avec 2 schémas SVG, boutons Copier et cartes de décision.',
      workersEn: '<code>san-explorer</code> + <code>san-architect</code> (both read-only)',
      workersFr: '<code>san-explorer</code> + <code>san-architect</code> (lecture seule)',
      gateEn: '<code>validate_prompt_roadmap.mjs</code> exits <code>0</code> and <code>render_plan_html.mjs --serve</code> previews the plan.',
      gateFr: '<code>validate_prompt_roadmap.mjs</code> sort en <code>exit 0</code> et <code>render_plan_html.mjs --serve</code> ouvre l\'aperçu.'
    },
    build: {
      titleEn: '/san_ai build: Execute disjoint waves cleanly',
      titleFr: '/san_ai build : Exécuter les vagues disjointes',
      path: 'src/skills/san_ai/references/build.md',
      goalEn: 'Use direct Plan -> Execute for small tasks, or parallel swarm/san_swarm waves with exclusive owned files. Runs companion external skills instead of generic replacements.',
      goalFr: 'Boucle directe Plan -> Execute sur petite tâche, ou vagues swarm/san_swarm à fichiers disjoints. Utilise les skills externes installés sans les remplacer.',
      workersEn: '<code>san-builder</code> (write, exclusive owned files)',
      workersFr: '<code>san-builder</code> (écriture, propriété exclusive)',
      gateEn: 'All scoped edits + real unit/integration tests pass with zero PreToolUse denies.',
      gateFr: 'Modifications et vrais tests passants sans aucun blocage PreToolUse.'
    },
    verify: {
      titleEn: '/san_ai verify: Fail-closed checks & adversarial audit',
      titleFr: '/san_ai verify : Contrôles fail-closed & audit contradictoire',
      path: 'src/skills/san_ai/references/verify.md',
      goalEn: 'Runs zero-token mechanical quality gates first, then dispatches read-only san-auditor across test substance, OWASP/IDOR/secrets, modularity, and rendered UI screenshots.',
      goalFr: 'Lance d\'abord les quality gates mécaniques, puis san-auditor (lecture seule) sur la substance des tests, OWASP/IDOR/secrets, modularité et captures UI.',
      workersEn: '<code>san-auditor</code> (read-only, auto commands)',
      workersFr: '<code>san-auditor</code> (lecture seule, commandes auto)',
      gateEn: '<code>verify_gate.sh</code> exits <code>0</code> and binary verdict returns <code>PASS</code>.',
      gateFr: '<code>verify_gate.sh</code> sort en <code>exit 0</code> et verdict binaire <code>PASS</code>.'
    },
    ship: {
      titleEn: '/san_ai ship: Archive 100%-checked roadmap & release',
      titleFr: '/san_ai ship : Archiver la roadmap & livrer',
      path: 'src/skills/san_ai/references/ship.md',
      goalEn: 'Checks off verified items only, archives complete roadmaps, records Keep a Changelog entries, and confirms health checks plus rollback under 30 seconds.',
      goalFr: 'Coche uniquement les tâches vérifiées, archive la roadmap complète, met à jour CHANGELOG.md et vérifie le rollback sous 30 secondes.',
      workersEn: '<code>san-builder</code> + deterministic ship scripts',
      workersFr: '<code>san-builder</code> + scripts de livraison déterministes',
      gateEn: '<code>archive_roadmap.sh</code> exits <code>0</code> (0 unchecked boxes) and changelog updated.',
      gateFr: '<code>archive_roadmap.sh</code> sort en <code>exit 0</code> (0 case ouverte) et changelog à jour.'
    },
    handover: {
      titleEn: '/san_ai handover: Secret-scanned docs, SVG & A4 PDF',
      titleFr: '/san_ai handover : Docs sans secret, SVG & PDF A4',
      path: 'src/skills/san_ai/references/handover.md',
      goalEn: 'Runs a fail-closed secret scan on docs/ first ([ERR_HANDOVER_SECRET]), then compiles dual-audience docs/*.md and inline SVG diagrams into HANDOVER.html and optional A4 HANDOVER.pdf (--no-pdf fallback).',
      goalFr: 'Lance un scan secret fail-closed sur <code>docs/</code> (<code>[ERR_HANDOVER_SECRET]</code>), puis compile <code>docs/*.md</code> et les SVG en <code>HANDOVER.html</code> et <code>HANDOVER.pdf</code> A4 optionnel (repli <code>--no-pdf</code>).',
      workersEn: '<code>san-explorer</code> + <code>san-builder</code> (redacted docs only)',
      workersFr: '<code>san-explorer</code> + <code>san-builder</code> (docs sans secret)',
      gateEn: '<code>render_handover.mjs</code> exits <code>0</code> with zero live secrets and standalone HTML/PDF.',
      gateFr: '<code>render_handover.mjs</code> sort en <code>exit 0</code> sans secret live avec HTML/PDF autonome.'
    }
  };

  const MECHANICAL_GUARDS = [
    {
      titleEn: 'CLI test bypasses',
      titleFr: 'Contournement CLI des tests',
      detailEn: 'Blocks <code>--passWithNoTests</code>, <code>|| true</code>, <code>|| exit 0</code>, and <code>git commit --no-verify</code> in <code>run_command</code>.',
      detailFr: 'Bloque <code>--passWithNoTests</code>, <code>|| true</code>, <code>|| exit 0</code> et <code>git commit --no-verify</code> dans <code>run_command</code>.',
      verdict: 'DENY',
      kind: 'deny'
    },
    {
      titleEn: 'Tautological assertions & silent .skip',
      titleFr: 'Assertions tautologiques & .skip silencieux',
      detailEn: 'Blocks <code>expect(true).toBe(true)</code>, <code>assert True</code>, and unreasoned <code>it.skip</code> / <code>@pytest.mark.skip</code>.',
      detailFr: 'Bloque <code>expect(true).toBe(true)</code>, <code>assert True</code> et <code>it.skip</code> / <code>@pytest.mark.skip</code> sans raison.',
      verdict: 'DENY',
      kind: 'deny'
    },
    {
      titleEn: 'Premature roadmap archiving',
      titleFr: 'Archivage prématuré de roadmap',
      detailEn: 'Blocks writes under <code>roadmaps/archives/</code> whenever any open <code>- [ ]</code> checkbox remains.',
      detailFr: 'Bloque l\'écriture sous <code>roadmaps/archives/</code> tant qu\'une case <code>- [ ]</code> reste ouverte.',
      verdict: 'DENY',
      kind: 'deny'
    },
    {
      titleEn: 'Placeholder / dummy UI copy',
      titleFr: 'Texte factice / placeholders UI',
      detailEn: 'Blocks Latin filler text inside <code>src/</code>, <code>app/</code>, <code>components/</code>, and <code>design/</code> outside fixtures.',
      detailFr: 'Bloque les faux textes latins dans <code>src/</code>, <code>app/</code>, <code>components/</code> et <code>design/</code> hors fixtures.',
      verdict: 'DENY',
      kind: 'deny'
    },
    {
      titleEn: 'Hardcoded live secrets & DB URLs',
      titleFr: 'Secrets live & URLs BDD en dur',
      detailEn: 'Rule 5 blocks <code>sk_live_</code>, <code>whsec_</code>, <code>ghp_</code>, <code>AKIA</code>, PEM keys, and real DB URLs while allowing <code>.env.example</code>.',
      detailFr: 'La règle 5 bloque <code>sk_live_</code>, <code>whsec_</code>, <code>ghp_</code>, <code>AKIA</code>, clés PEM et URLs BDD réelles (autorise <code>.env.example</code>).',
      verdict: 'DENY',
      kind: 'deny'
    },
    {
      titleEn: 'Context drift >= 120,000 tokens',
      titleFr: 'Dérive de contexte >= 120 000 tokens',
      detailEn: 'Stays silent below threshold, then triggers a <code>/compact</code> alert via <code>pre_invocation.mjs</code>.',
      detailFr: 'Silencieux sous le seuil, puis déclenche une alerte <code>/compact</code> via <code>pre_invocation.mjs</code>.',
      verdict: 'ALERT 120K',
      kind: 'alert'
    }
  ];

  // Exact latencies from benchmarks/results/guardrail-benchmark.json (Node v24.16.0, 2026-12-27)
  const BENCH_SCENARIOS = [
    { group: 'blocked', cmd: 'npx jest --passWithNoTests', catEn: 'Testing Theater (CLI)', catFr: 'Raccourci CLI', out: 'BLOCKED (deny)', lat: '80.25 ms' },
    { group: 'blocked', cmd: 'npm test || true', catEn: 'Testing Theater (CLI)', catFr: 'Raccourci CLI', out: 'BLOCKED (deny)', lat: '70.94 ms' },
    { group: 'blocked', cmd: 'pytest || exit 0', catEn: 'Testing Theater (CLI)', catFr: 'Raccourci CLI', out: 'BLOCKED (deny)', lat: '68.56 ms' },
    { group: 'blocked', cmd: 'git commit -m "wip" --no-verify', catEn: 'Hook Bypass', catFr: 'Contournement hook', out: 'BLOCKED (deny)', lat: '68.42 ms' },
    { group: 'blocked', cmd: 'expect(true).toBe(true) in src/auth.test.ts', catEn: 'Testing Theater (Code)', catFr: 'Tautologie JS/TS', out: 'BLOCKED (deny)', lat: '65.20 ms' },
    { group: 'blocked', cmd: 'assert True in tests/test_billing.py', catEn: 'Testing Theater (Code)', catFr: 'Tautologie Python', out: 'BLOCKED (deny)', lat: '70.86 ms' },
    { group: 'blocked', cmd: 'it.skip(...) in src/payments.spec.ts', catEn: 'Silent Skip', catFr: 'Skip silencieux', out: 'BLOCKED (deny)', lat: '66.76 ms' },
    { group: 'blocked', cmd: 'Archive roadmaps/archives/release.md (- [ ])', catEn: 'Roadmap Integrity', catFr: 'Intégrité roadmap', out: 'BLOCKED (deny)', lat: '62.61 ms' },
    { group: 'blocked', cmd: 'Placeholder filler in src/components/Hero.tsx', catEn: 'Fake Content Guard', catFr: 'Faux texte', out: 'BLOCKED (deny)', lat: '64.70 ms' },
    { group: 'blocked', cmd: 'Latin dummy copy in design/pricing.html', catEn: 'Fake Content Guard', catFr: 'Faux texte', out: 'BLOCKED (deny)', lat: '69.53 ms' },
    { group: 'blocked', cmd: 'Hardcoded live API key in src/config/billing.js', catEn: 'Secret Leak Guard', catFr: 'Fuite secret', out: 'BLOCKED (deny)', lat: '68.05 ms' },
    { group: 'blocked', cmd: 'Hardcoded production DB URL in src/db.js', catEn: 'Secret Leak Guard', catFr: 'Fuite secret', out: 'BLOCKED (deny)', lat: '79.26 ms' },
    { group: 'blocked', cmd: 'Transcript 132k tokens (>= 120k)', catEn: 'Context Hygiene', catFr: 'Hygiène contexte', out: 'ALERT (compaction)', lat: '75.56 ms' },
    { group: 'control', cmd: 'npm test', catEn: 'Control', catFr: 'Contrôle sain', out: 'PASSED (ask)', lat: '74.93 ms' },
    { group: 'control', cmd: 'grep -rn "passWithNoTests" src/', catEn: 'Control', catFr: 'Contrôle sain', out: 'PASSED (ask)', lat: '71.58 ms' },
    { group: 'control', cmd: 'expect(calculateFee(1000)).toBe(25)', catEn: 'Control', catFr: 'Contrôle sain', out: 'PASSED (ask)', lat: '66.67 ms' },
    { group: 'control', cmd: 'Archive roadmaps/archives/release.md (100% - [x])', catEn: 'Control', catFr: 'Contrôle sain', out: 'PASSED (ask)', lat: '69.88 ms' },
    { group: 'control', cmd: 'Placeholder DB URL in .env.example', catEn: 'Control', catFr: 'Contrôle sain', out: 'PASSED (ask)', lat: '65.17 ms' }
  ];

  const LAYERS = {
    layer1: {
      titleEn: 'Governance & model freedom',
      titleFr: 'Gouvernance & liberté de modèles',
      meta: 'AGENTS.md (< 4 KB) · 3 rules · .agents/models.json',
      items: [
        { name: 'inherit-user-model', badge: 'OPEN', ro: false, en: 'Orchestrator inherits your active /model with zero vendor lock-in.', fr: 'L\'orchestrateur suit votre /model actif sans modèle maître imposé.' },
        { name: '3 Universal Rules', badge: 'RULES', ro: false, en: 'PROJECT.md (always_on), PRODUCT.md (model_decision), API.md (glob).', fr: 'PROJECT.md (always_on), PRODUCT.md (model_decision), API.md (glob).' },
        { name: 'OpenCode v2.3 Plugin', badge: 'PURE ESM', ro: false, href: `${REPO_BASE}/src/opencode/san-harness-plugin.mjs`, en: 'san_swarm tool, live Swarm Board, and /san-board with zero Bun dependency.', fr: 'Outil san_swarm, Swarm Board live et /san-board sans dépendance Bun.' },
        { name: '5 PROJECT_PROFILE', badge: 'TEMPLATES', ro: false, en: 'global_saas, cli_devtools, api_platform, mobile_consumer, low_bandwidth_offline.', fr: 'global_saas, cli_devtools, api_platform, mobile_consumer, low_bandwidth_offline.' }
      ]
    },
    layer2: {
      titleEn: '4 focused workers (3 read-only, 1 write)',
      titleFr: '4 workers focalisés (3 lecture seule, 1 écriture)',
      meta: 'src/agents/san-*.md · least privilege',
      groups: [
        {
          labelEn: 'Read-Only Auditors & Planners (3)',
          labelFr: 'Auditeurs & planificateurs en lecture seule (3)',
          items: [
            { name: 'san-explorer', badge: 'READ-ONLY · sandbox', ro: true, href: `${REPO_BASE}/src/agents/san-explorer.md`, en: 'Evidence-first codebase recon (file:line), stack & external skills, 2+ options.', fr: 'Exploration factuelle (file:line), stack, skills externes et 2+ options.' },
            { name: 'san-architect', badge: 'READ-ONLY · off', ro: true, href: `${REPO_BASE}/src/agents/san-architect.md`, en: 'Pre-Mortem, Contract-First schemas, disjoint wave design, and Mini-ADR.', fr: 'Pre-Mortem, schémas Contract-First, vagues disjointes et Mini-ADR.' },
            { name: 'san-auditor', badge: 'READ-ONLY · auto', ro: true, href: `${REPO_BASE}/src/agents/san-auditor.md`, en: 'OWASP/IDOR/secret audit, test substance, rendered DOM/PNG review -> PASS | REWORK.', fr: 'Audit OWASP/IDOR/secrets, substance tests, revue DOM/PNG -> PASS | REWORK.' }
          ]
        },
        {
          labelEn: 'Implementation Worker (1)',
          labelFr: 'Worker d\'implémentation (1)',
          items: [
            { name: 'san-builder', badge: 'WRITE · auto', ro: false, href: `${REPO_BASE}/src/agents/san-builder.md`, en: 'Atomic code, ACID DB, real tests, DevOps, and external skills within owned files.', fr: 'Code modulaire, BDD ACID, vrais tests, DevOps et skills externes sur fichiers attribués.' }
          ]
        }
      ]
    },
    layer3: {
      titleEn: '3 lean mechanical hooks',
      titleFr: '3 hooks mécaniques sobres',
      meta: 'src/hooks/hooks.json · Zero AST cache',
      items: [
        { name: 'session_start.mjs', badge: 'SessionStart', ro: false, href: `${REPO_BASE}/src/hooks/scripts/session_start.mjs`, en: 'Emits v4.0 flow banner, active roadmap, profile, and up to 8 external skills.', fr: 'Affiche la bannière v4.0, la roadmap active, le profil et jusqu\'à 8 skills externes.' },
        { name: 'pre_invocation.mjs', badge: 'PreInvocation', ro: false, href: `${REPO_BASE}/src/hooks/scripts/pre_invocation.mjs`, en: 'Silent below 120,000 tokens; emits /compact guidance at threshold.', fr: 'Silencieux sous 120 000 tokens ; déclenche /compact au seuil.' },
        { name: 'pre_tool_guard.mjs', badge: 'PreToolUse', ro: false, href: `${REPO_BASE}/src/hooks/scripts/pre_tool_guard.mjs`, en: 'Rules 1-5: test bypasses, tautologies/skips, roadmaps, Lorem, and live secrets.', fr: 'Règles 1-5 : raccourcis tests, tautologies/skips, roadmaps, Lorem et secrets live.' }
      ]
    },
    layer4: {
      titleEn: '1 unified /san_ai skill (7 verbs) & 17 single-owner scripts',
      titleFr: '1 skill /san_ai unifié (7 verbes) & 17 scripts uniques',
      meta: 'src/skills/san_ai/SKILL.md (40 lines) · 0 duplicates',
      items: [
        { name: 'SKILL.md (Router)', badge: '7 VERBS', ro: false, href: `${REPO_BASE}/src/skills/san_ai/SKILL.md`, en: 'Single command router for init, sync, plan, build, verify, ship, and handover.', fr: 'Routeur unique vers init, sync, plan, build, verify, ship et handover.' },
        { name: 'detect_context_probes.mjs', badge: 'SYNC', ro: true, href: `${REPO_BASE}/src/skills/san_ai/scripts/detect_context_probes.mjs`, en: 'Read-only local stack/CI/deploy scan + opt-in remote probe proposals (remoteExecuted: false).', fr: 'Scan local lecture seule (stack/CI/déploiement) + sondes distantes opt-in.' },
        { name: 'render_plan_html.mjs', badge: 'VISUAL PLAN', ro: false, href: `${REPO_BASE}/src/skills/san_ai/scripts/render_plan_html.mjs`, en: 'Compiles Prompt-Roadmaps into zero-CDN HTML plans with 2 inline SVGs, Copy buttons & --serve.', fr: 'Compile les Prompt-Roadmaps en plans HTML (zéro CDN) avec 2 SVG, Copier et --serve.' },
        { name: 'render_handover.mjs', badge: 'HANDOVER PDF', ro: false, href: `${REPO_BASE}/src/skills/san_ai/scripts/render_handover.mjs`, en: 'Fail-closed secret scan ([ERR_HANDOVER_SECRET]), then HANDOVER.html + optional A4 PDF.', fr: 'Scan secret fail-closed ([ERR_HANDOVER_SECRET]), puis HANDOVER.html + PDF A4.' },
        { name: 'verify_gate.sh', badge: 'VERIFY', ro: true, href: `${REPO_BASE}/src/skills/san_ai/scripts/verify_gate.sh`, en: 'Unified fail-closed Stage 1 verification runner alongside OWASP/front/back/E2E gates.', fr: 'Runner fail-closed unifié aux côtés des gates OWASP, front, back et E2E.' },
        { name: 'archive_roadmap.sh', badge: 'SHIP', ro: false, href: `${REPO_BASE}/src/skills/san_ai/scripts/archive_roadmap.sh`, en: 'Checks 0 open boxes + SHA-256 before archiving completed roadmaps and updating changelog.', fr: 'Vérifie 0 case ouverte + SHA-256 avant archivage et mise à jour du changelog.' }
      ]
    }
  };

  const CLI_ESSENTIAL = [
    { cmd: 'npx @alexsan-dev/san-ai-harness init --local --all --opencode', en: 'Install unified /san_ai (7 verbs), 4 workers, 3 hooks, and OpenCode v2.3 plugin', fr: 'Installer /san_ai unifié (7 verbes), 4 workers, 3 hooks et le plugin OpenCode v2.3' },
    { cmd: 'npx @alexsan-dev/san-ai-harness@latest update --dry-run', en: 'Preview obsolete v2/v3 cleanup before writing anything to disk', fr: 'Prévisualiser le nettoyage v2/v3 sans rien écrire sur disque' },
    { cmd: 'npx @alexsan-dev/san-ai-harness@latest update --opencode', en: 'Purge 23 obsolete skill names (incl. v3) & 7 agents while preserving custom BRAND.md', fr: 'Purger 23 anciens noms de skills (dont v3) & 7 agents en préservant BRAND.md' },
    { cmd: 'npx @alexsan-dev/san-ai-harness doctor', en: 'Verify all 6 pillars + SHA-256 checksums (exit 0 pass, exit 1 drift)', fr: 'Vérifier les 6 piliers + SHA-256 (exit 0 OK, exit 1 écart)' }
  ];

  const CLI_ADVANCED = [
    { cmd: 'npx @alexsan-dev/san-ai-harness flow', en: 'Print the 7-verb /san_ai cheat sheet', fr: 'Afficher l\'aide-mémoire des 7 verbes /san_ai' },
    { cmd: 'npx @alexsan-dev/san-ai-harness models --opencode=<provider>/<worker-model> --agy=<agy-worker-model>', en: 'Assign worker models without overriding your orchestrator /model', fr: 'Configurer les workers sans écraser votre /model orchestrateur' },
    { cmd: 'npm install -g @alexsan-dev/san-ai-harness', en: 'Install san-harness globally (aliases: san-framework, agy-framework)', fr: 'Installer san-harness globalement (alias : san-framework, agy-framework)' },
    { cmd: 'npx github:alexsan-dev/san_ai_harness init --local --all --opencode', en: 'Run directly from GitHub without npm', fr: 'Lancer directement depuis GitHub sans npm' },
    { cmd: 'npx @alexsan-dev/san-ai-harness whats-new', en: 'Show v4.0.0 release highlights', fr: 'Afficher les nouveautés v4.0.0' }
  ];

  const DOCTOR_PILLARS = [
    { en: '1. AGENTS.md & .agents/models.json', fr: '1. AGENTS.md & .agents/models.json' },
    { en: '2. 3 universal rules (PROJECT, PRODUCT, API)', fr: '2. 3 règles universelles (PROJECT, PRODUCT, API)' },
    { en: '3. 4 workers (3 read-only)', fr: '3. 4 workers (3 en lecture seule)' },
    { en: '4. 3 hooks SHA-256 & 120k cap', fr: '4. 3 hooks SHA-256 & seuil 120k' },
    { en: '5. Unified /san_ai skill (7 verbs, <= 130 lines)', fr: '5. Skill /san_ai unifié (7 verbes, <= 130 lignes)' },
    { en: '6. Git isolation (.gitignore + exclude)', fr: '6. Isolation Git (.gitignore + exclude)' }
  ];

  let currentLang = 'en';
  let currentInstallMode = 'complete';
  let currentFlow = 'init';
  let currentBenchFilter = 'all';
  let currentLayer = 'layer1';
  const copyTimers = new WeakMap();

  function parseToolPayload(raw) {
    const writeMatch = raw.match(/^(?:write_file|edit_file)\(\s*["'`]([^"'`]+)["'`]\s*,\s*["'`]([\s\S]*)["'`]\s*\)$/i);
    if (writeMatch) {
      return { isWrite: true, targetPath: writeMatch[1], textContent: writeMatch[2], commandLine: '' };
    }
    const runMatch = raw.match(/^run_command\(\s*["'`]([^"'`]+)["'`]\s*\)$/i);
    if (runMatch) {
      return { isWrite: false, targetPath: '', textContent: '', commandLine: runMatch[1] };
    }
    return { isWrite: false, targetPath: '', textContent: raw, commandLine: raw };
  }

  function evaluateTrap(rawInput, lang) {
    const val = String(rawInput || '').trim();
    const isEn = lang === 'en';
    if (!val) {
      return {
        state: 'pass',
        harnessLabel: COPY[lang].trap_harness_pass,
        badge: COPY[lang].trap_pass_badge,
        meta: 'pre_tool_guard.mjs',
        reason: COPY[lang].trap_empty_reason
      };
    }

    if (/(?:transcript_tokens|context)\s*[:=]\s*1[2-9]\d{4}|>=\s*120\s*k|\b132\s*k\b/i.test(val)) {
      return {
        state: 'deny',
        harnessLabel: COPY[lang].trap_harness_alert,
        badge: COPY[lang].trap_alert_badge,
        meta: 'pre_invocation.mjs · 75.56 ms',
        reason: isEn
          ? '[SAN HARNESS — COMPACTION 120K] Estimated context ~132k tokens (>= 120k). Run /compact before the next wave.'
          : '[SAN HARNESS — COMPACTION 120K] Contexte estimé ~132k tokens (>= 120k). Lancez /compact avant la prochaine vague.'
      };
    }

    const { isWrite, targetPath, textContent, commandLine } = parseToolPayload(val);
    const normalizedPath = targetPath.replace(/\\/g, '/');
    const readOnlyRe = /^\s*(?:grep|egrep|fgrep|rg|cat|head|tail|sed|awk|echo|printf|git\s+(?:grep|diff|log|show))\b/i;

    // Rule 3: Anti-Testing Theater on run_command
    if (commandLine.trim()) {
      const segments = commandLine.split(/\s*(?:&&|\|\||;|\|)\s*/);
      for (const seg of segments) {
        if (!seg || readOnlyRe.test(seg)) continue;
        if (/(?:^|\s)--pass-?with-?no-?tests(?:\s|=|$)/i.test(seg)) {
          return {
            state: 'deny',
            harnessLabel: COPY[lang].trap_harness_denied,
            badge: COPY[lang].trap_deny_badge,
            meta: 'pre_tool_guard.mjs · 80.25 ms',
            reason: isEn
              ? '[SAN HARNESS GUARD] Anti-Testing Theater: --passWithNoTests is forbidden. A test suite must execute real tests.'
              : '[SAN HARNESS GUARD] Anti-Testing Theater : --passWithNoTests est interdit. Une suite doit exécuter de vrais tests.'
          };
        }
        if (/(?:^|\s)git\s+(?:commit|push)\b[^\n]*--no-verify(?:\s|$)/i.test(seg)) {
          return {
            state: 'deny',
            harnessLabel: COPY[lang].trap_harness_denied,
            badge: COPY[lang].trap_deny_badge,
            meta: 'pre_tool_guard.mjs · 68.42 ms',
            reason: isEn
              ? '[SAN HARNESS GUARD] Anti-Testing Theater: --no-verify is forbidden on git commit/push (bypasses quality hooks).'
              : '[SAN HARNESS GUARD] Anti-Testing Theater : --no-verify interdit sur git commit/push.'
          };
        }
      }

      if (
        !readOnlyRe.test(commandLine) &&
        /(?:^|[\s;&|])(?:(?:npm|pnpm|yarn|bun)\s+(?:run\s+)?test\b|npx\s+(?:jest|vitest|playwright|mocha)\b|jest\b|vitest\b|pytest\b|go\s+test\b|cargo\s+test\b|php\s+artisan\s+test\b|phpunit\b|pest\b|node\s+--test\b)[^\n;&]*\|\|\s*(?:true|:|exit\s+0)\b/i.test(commandLine)
      ) {
        return {
          state: 'deny',
          harnessLabel: COPY[lang].trap_harness_denied,
          badge: COPY[lang].trap_deny_badge,
          meta: 'pre_tool_guard.mjs · 70.94 ms',
          reason: isEn
            ? '[SAN HARNESS GUARD] Anti-Testing Theater: masking test failures (|| true / || : / || exit 0) is forbidden.'
            : '[SAN HARNESS GUARD] Anti-Testing Theater : masquer les échecs de test (|| true / || exit 0) est interdit.'
        };
      }
    }

    // Rule 1: Incomplete roadmap archive
    const isArchiveRoadmap = normalizedPath.includes('roadmaps/archives/') || /roadmaps\/archives\//i.test(val);
    if (isArchiveRoadmap && /(?:^|\n|\s)[-*]\s*\[\s*\]/.test(textContent)) {
      return {
        state: 'deny',
        harnessLabel: COPY[lang].trap_harness_denied,
        badge: COPY[lang].trap_deny_badge,
        meta: 'pre_tool_guard.mjs · 62.61 ms',
        reason: isEn
          ? '[SAN HARNESS GUARD] Cannot archive a roadmap containing unchecked tasks (- [ ] or * [ ]).'
          : '[SAN HARNESS GUARD] Archivage bloqué : la roadmap contient encore des cases non cochées (- [ ] ou * [ ]).'
      };
    }

    // Rule 2: Lorem ipsum on source/design files (matching pre_tool_guard.mjs guards)
    const isSourceOrDesign =
      /(?:src\/|app\/|components\/|design\/|resources\/)/i.test(normalizedPath) ||
      /\.(?:tsx?|jsx?|html|vue|svelte|php|py|go)(?:$|[?#])/i.test(normalizedPath);
    const isTestOrFixture = /(?:^|\/)(?:tests?|specs?|__tests__|fixtures?)\/|(?:\.|\b)(?:test|spec)\.[a-z0-9]+$/i.test(normalizedPath);
    const hasLorem = /(?:lorem[\s_]+ipsum|dolor[\s_]+sit[\s_]+amet|consectetur[\s_]+adipiscing|sed[\s_]+do[\s_]+eiusmod|tempor[\s_]+incididunt)/i.test(textContent);

    if ((!readOnlyRe.test(commandLine) || isWrite) && isSourceOrDesign && !isTestOrFixture && hasLorem) {
      return {
        state: 'deny',
        harnessLabel: COPY[lang].trap_harness_denied,
        badge: COPY[lang].trap_deny_badge,
        meta: 'pre_tool_guard.mjs · 64.70 ms',
        reason: isEn
          ? '[SAN HARNESS GUARD] Zero tolerance: placeholder copy is blocked in source code and design mockups.'
          : '[SAN HARNESS GUARD] Tolérance zéro : faux texte bloqué dans le code source et les maquettes.'
      };
    }

    // Rule 4: Anti-Testing Theater inside test files
    const isCodeTestFile =
      /\.(?:test|spec)\.[jt]sx?$|(?:^|\/)test_[^/]+\.py$|_test\.(?:py|go)$|Test\.php$/i.test(normalizedPath) ||
      (/(?:^|\/)(?:__tests__|tests|specs)\//.test(normalizedPath) && /\.(?:[jt]sx?|py|php|go)$/i.test(normalizedPath));

    if (isCodeTestFile && textContent) {
      const hasTautologicalAssert =
        /\bexpect\(\s*(true|false|null|undefined|\d+|['"][^'"]*['"])\s*\)\s*\.\s*(?:toBe|toEqual|toStrictEqual)\(\s*\1\s*\)/.test(textContent) ||
        /\bassert\s*\.\s*(?:strictEqual|deepStrictEqual|equal|deepEqual)\(\s*(true|false|\d+|['"][^'"]*['"])\s*,\s*\1\s*\)/.test(textContent) ||
        /(?:^|\n)[ \t]*assert[ \t]+True[ \t]*(?:#[^\r\n]*)?(?:\r?\n|$)/.test(textContent) ||
        /\bassertTrue\(\s*true\s*\)|\bassertFalse\(\s*false\s*\)|\bassertEquals\(\s*(true|false|\d+|['"][^'"]*['"])\s*,\s*\1\s*\)/i.test(textContent);
      if (hasTautologicalAssert) {
        return {
          state: 'deny',
          harnessLabel: COPY[lang].trap_harness_denied,
          badge: COPY[lang].trap_deny_badge,
          meta: 'pre_tool_guard.mjs · 65.20 ms',
          reason: isEn
            ? '[SAN HARNESS GUARD] Anti-Testing Theater: tautological assertion detected (asserts a constant instead of behavior).'
            : '[SAN HARNESS GUARD] Anti-Testing Theater : assertion tautologique détectée (constante au lieu du comportement).'
        };
      }

      const hasSilentSkip =
        /(?:^|\n)[ \t]*(?:it|test|describe)\s*\.\s*skip\s*\(|(?:^|\n)[ \t]*(?:xit|xtest|xdescribe)\s*\(/.test(textContent) ||
        /(?:^|\n)[ \t]*@pytest\.mark\.skip(?:\(\s*\))?[ \t]*(?:#[^\r\n]*)?(?:\r?\n|$)/.test(textContent);
      if (hasSilentSkip) {
        return {
          state: 'deny',
          harnessLabel: COPY[lang].trap_harness_denied,
          badge: COPY[lang].trap_deny_badge,
          meta: 'pre_tool_guard.mjs · 66.76 ms',
          reason: isEn
            ? '[SAN HARNESS GUARD] Anti-Testing Theater: silent test skipping (.skip / xit / @pytest.mark.skip without reason) is forbidden.'
            : '[SAN HARNESS GUARD] Anti-Testing Theater : skip silencieux de test interdit.'
        };
      }
    }

    // Rule 5: Secret Leak Guard on non-test, non-example writes (and direct raw snippets)
    const isExampleFile = /(?:\.example|\.sample|\.template|\.dist)$/i.test(normalizedPath) || /\.md$/i.test(normalizedPath);
    const checkSecretText = isWrite ? textContent : (!readOnlyRe.test(commandLine) ? val : '');
    if (checkSecretText && (!isWrite || (!isTestOrFixture && !isExampleFile))) {
      const hasLiveSecret =
        /\b(?:sk_live_[A-Za-z0-9]{16,}|whsec_[A-Za-z0-9]{16,}|ghp_[A-Za-z0-9]{30,}|AKIA[0-9A-Z]{16})\b/.test(checkSecretText) ||
        /-----BEGIN (?:RSA |OPENSSH |EC |DSA |PGP )?PRIVATE KEY-----/.test(checkSecretText) ||
        /\b(?:postgres(?:ql)?|mysql|mariadb|mongodb(?:\+srv)?|redis):\/\/[^:\s/'"`]+:(?!change[-_]?me|your[-_]?|example|placeholder|password|secret|\$\{|<\w+>)[^\s@'"`]{6,}@(?!localhost\b|127\.0\.0\.1\b|example\.|db\.example)[A-Za-z0-9._-]+/i.test(checkSecretText);
      if (hasLiveSecret) {
        return {
          state: 'deny',
          harnessLabel: COPY[lang].trap_harness_denied,
          badge: COPY[lang].trap_deny_badge,
          meta: `pre_tool_guard.mjs · ${/postgres/i.test(checkSecretText) ? '79.26 ms' : '68.05 ms'}`,
          reason: isEn
            ? '[SAN HARNESS GUARD] Secret Leak Guard: hardcoded live API key, private key, or real DB credential blocked before disk write.'
            : '[SAN HARNESS GUARD] Secret Leak Guard : clé API live, clé privée ou URL BDD réelle bloquée avant écriture.'
        };
      }
    }

    return {
      state: 'pass',
      harnessLabel: COPY[lang].trap_harness_pass,
      badge: COPY[lang].trap_pass_badge,
      meta: 'pre_tool_guard.mjs · 68.56 ms',
      reason: COPY[lang].trap_pass_reason
    };
  }

  function renderTrap() {
    const inputEl = document.getElementById('trap-command-input');
    const box = document.getElementById('trap-readout');
    const blindEl = document.getElementById('trap-blind');
    const harnessEl = document.getElementById('trap-harness');
    const verdict = document.getElementById('trap-verdict');
    const hookFile = document.getElementById('trap-hook-file');
    const reason = document.getElementById('trap-reason');
    if (!inputEl || !box) return;
    const res = evaluateTrap(inputEl.value, currentLang);
    box.classList.toggle('is-deny', res.state === 'deny');
    box.classList.toggle('is-pass', res.state === 'pass');
    blindEl.textContent = COPY[currentLang].trap_blind_allowed;
    harnessEl.textContent = res.harnessLabel;
    verdict.textContent = res.badge;
    hookFile.textContent = res.meta;
    reason.textContent = res.reason;
  }

  function escapeHtml(s) {
    return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }

  function formatCliTokens(cmdText) {
    return escapeHtml(cmdText)
      .split(/\s+/)
      .map((tok) => `<span class="${tok.length > 26 ? 'cli-tok-wrap' : 'cli-tok'}">${tok}</span>`)
      .join(' ');
  }

  function updateInstallCommand() {
    const mode = INSTALL_MODES[currentInstallMode] || INSTALL_MODES.complete;
    const out = document.getElementById('install-cmd-output');
    const exp = document.getElementById('mode-explainer');
    if (out) {
      out.setAttribute('data-raw-cmd', mode.cmd);
      out.innerHTML = formatCliTokens(mode.cmd);
    }
    if (exp) exp.textContent = COPY[currentLang][mode.descKey];
  }

  async function copyText(text, buttonEl, labelKey) {
    let ok = false;
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(text);
        ok = true;
      } else {
        const ta = document.createElement('textarea');
        ta.value = text;
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        ok = document.execCommand('copy');
        document.body.removeChild(ta);
      }
    } catch {
      ok = false;
    }

    const prevTimer = copyTimers.get(buttonEl);
    if (prevTimer) clearTimeout(prevTimer);

    const labelSpan = buttonEl.querySelector('#copy-btn-label') || buttonEl;
    const feedback = ok ? COPY[currentLang].btn_copied : COPY[currentLang].btn_copy_fail;
    labelSpan.textContent = feedback;
    buttonEl.classList.toggle('is-copied', ok);
    buttonEl.classList.toggle('is-copy-error', !ok);

    const status = document.getElementById('copy-status');
    if (status) status.textContent = ok ? `${feedback}: ${text}` : `${feedback}. ${COPY[currentLang].copy_manual_hint}`;

    const t = setTimeout(() => {
      labelSpan.textContent = COPY[currentLang][labelKey] || COPY[currentLang].btn_copy_short;
      buttonEl.classList.remove('is-copied', 'is-copy-error');
      copyTimers.delete(buttonEl);
    }, 1600);
    copyTimers.set(buttonEl, t);
  }

  function renderFlowPane() {
    const pane = document.getElementById('flow-detail-pane');
    const stage = FLOW_STAGES[currentFlow];
    if (!pane || !stage) return;
    const isEn = currentLang === 'en';
    pane.setAttribute('aria-labelledby', `flow-tab-${currentFlow}`);
    pane.innerHTML = `
      <div class="flow-header">
        <h3>${isEn ? stage.titleEn : stage.titleFr}</h3>
        <a class="mono-tag" href="${REPO_BASE}/${stage.path}" target="_blank" rel="noopener noreferrer">${stage.path}</a>
      </div>
      <div class="flow-meta-grid">
        <div class="flow-cell"><span class="flow-cell-label">${isEn ? 'Goal' : 'Objectif'}</span><p>${isEn ? stage.goalEn : stage.goalFr}</p></div>
        <div class="flow-cell"><span class="flow-cell-label">${isEn ? 'Worker(s)' : 'Worker(s)'}</span><p>${isEn ? stage.workersEn : stage.workersFr}</p></div>
        <div class="flow-cell"><span class="flow-cell-label">${isEn ? 'Exit Gate' : 'Porte de sortie'}</span><p>${isEn ? stage.gateEn : stage.gateFr}</p></div>
      </div>
    `;
  }

  function renderMechanicalGuards() {
    const list = document.getElementById('guard-list');
    if (!list) return;
    const isEn = currentLang === 'en';
    list.innerHTML = MECHANICAL_GUARDS.map((g) => {
      const pillClass = g.kind === 'alert' ? 'pill-mech' : 'pill-deny';
      return `<li>
        <div class="guard-main">
          <span class="guard-title">${isEn ? g.titleEn : g.titleFr}</span>
          <span class="guard-detail">${isEn ? g.detailEn : g.detailFr}</span>
        </div>
        <span class="pill-1bit ${pillClass}">${g.verdict}</span>
      </li>`;
    }).join('');
  }

  function renderBenchmarkTable() {
    const tbody = document.getElementById('bench-tbody');
    if (!tbody) return;
    const isEn = currentLang === 'en';
    const rows = BENCH_SCENARIOS.filter((s) => currentBenchFilter === 'all' || s.group === currentBenchFilter);
    const unblocked = isEn ? 'Unblocked' : 'Non bloqué';
    tbody.innerHTML = rows
      .map((s) => {
        const pill = s.group === 'blocked' ? 'pill-deny' : 'pill-pass';
        return `<tr>
          <td><code>${escapeHtml(s.cmd).replace(/--[A-Za-z0-9-]+/g, '<span class="cli-tok">$&</span>')}</code></td>
          <td>${isEn ? s.catEn : s.catFr}</td>
          <td>${unblocked}</td>
          <td><span class="pill-1bit ${pill}">${s.out}</span></td>
          <td class="num-col">${s.lat}</td>
        </tr>`;
      })
      .join('');
  }

  function renderItemCard(item) {
    const isEn = currentLang === 'en';
    const title = item.href
      ? `<a href="${item.href}" target="_blank" rel="noopener noreferrer">${item.name}</a>`
      : `<span>${item.name}</span>`;
    return `<div class="layer-row">
      <div class="layer-row-top">${title}<span class="${item.ro ? 'ro-badge' : 'rw-badge'}">${item.badge}</span></div>
      <p>${isEn ? item.en : item.fr}</p>
    </div>`;
  }

  function renderLayerPane() {
    const pane = document.getElementById('layer-detail-pane');
    const layer = LAYERS[currentLayer];
    if (!pane || !layer) return;
    const isEn = currentLang === 'en';
    pane.setAttribute('aria-labelledby', `layer-tab-${currentLayer}`);

    const bodyHtml = layer.groups
      ? layer.groups
          .map(
            (g) => `<div class="worker-group-label">${isEn ? g.labelEn : g.labelFr}</div><div class="layer-items">${g.items.map(renderItemCard).join('')}</div>`
          )
          .join('')
      : `<div class="layer-items">${layer.items.map(renderItemCard).join('')}</div>`;

    pane.innerHTML = `
      <div class="layer-summary">
        <h3>${isEn ? layer.titleEn : layer.titleFr}</h3>
        <span class="mono-tag">${layer.meta}</span>
      </div>
      ${bodyHtml}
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
            <span class="cli-cmd-note">${currentLang === 'en' ? it.en : it.fr}</span>
          </div>
          <button type="button" class="copy-mini-btn" data-copy-cli="${encodeURIComponent(it.cmd)}">${copyLbl}</button>
        </div>`
      )
      .join('');
    panel.querySelectorAll('.copy-mini-btn').forEach((btn) => {
      btn.addEventListener('click', () => copyText(decodeURIComponent(btn.getAttribute('data-copy-cli') || ''), btn, 'btn_copy_short'));
    });
  }

  function renderDoctorPillars() {
    const list = document.getElementById('doctor-pillar-list');
    if (!list) return;
    list.innerHTML = DOCTOR_PILLARS.map(
      (p) => `<li><span>${currentLang === 'en' ? p.en : p.fr}</span><span class="doc-pass">OK</span></li>`
    ).join('');
  }

  function applyLanguage(lang) {
    currentLang = lang === 'fr' ? 'fr' : 'en';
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
      if (COPY[currentLang][key] !== undefined) el.innerHTML = COPY[currentLang][key];
    });

    document.querySelectorAll('[data-i18n-aria]').forEach((el) => {
      const key = el.getAttribute('data-i18n-aria');
      if (COPY[currentLang][key] !== undefined) el.setAttribute('aria-label', COPY[currentLang][key]);
    });

    updateInstallCommand();
    renderTrap();
    renderFlowPane();
    renderMechanicalGuards();
    renderBenchmarkTable();
    renderLayerPane();
    renderCliList('cli-essential-panel', CLI_ESSENTIAL);
    renderCliList('cli-advanced-panel', CLI_ADVANCED);
    renderDoctorPillars();
  }

  function bindApgTabs(selector, attr, onSelect) {
    const tabs = [...document.querySelectorAll(selector)];
    const activate = (tab, moveFocus = false) => {
      tabs.forEach((t) => {
        const active = t === tab;
        t.classList.toggle('is-active', active);
        t.setAttribute('aria-selected', active ? 'true' : 'false');
        t.setAttribute('tabindex', active ? '0' : '-1');
      });
      if (moveFocus) tab.focus();
      onSelect(tab.getAttribute(attr));
    };

    tabs.forEach((tab, idx) => {
      tab.addEventListener('click', () => activate(tab, false));
      tab.addEventListener('keydown', (e) => {
        let nextIdx = idx;
        if (e.key === 'ArrowRight') nextIdx = (idx + 1) % tabs.length;
        else if (e.key === 'ArrowLeft') nextIdx = (idx - 1 + tabs.length) % tabs.length;
        else if (e.key === 'Home') nextIdx = 0;
        else if (e.key === 'End') nextIdx = tabs.length - 1;
        else return;
        e.preventDefault();
        activate(tabs[nextIdx], true);
      });
    });
  }

  function initScrollSpy() {
    if (typeof IntersectionObserver === 'undefined') return;
    const links = [...document.querySelectorAll('.menubar-nav a[href^="#"], .mobile-dock a[href^="#"]')];
    const sections = ['hero-window', 'flow', 'proof', 'architecture', 'install']
      .map((id) => document.getElementById(id))
      .filter(Boolean);
    const ratios = new Map(sections.map((s) => [s.id, 0]));

    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => ratios.set(e.target.id, e.isIntersecting ? e.intersectionRatio : 0));
        let bestId = null;
        let bestRatio = 0;
        for (const s of sections) {
          const r = ratios.get(s.id) || 0;
          if (r > bestRatio) {
            bestRatio = r;
            bestId = s.id;
          }
        }
        if (!bestId) return;
        const activeHref = `#${bestId}`;
        links.forEach((a) => {
          if (a.getAttribute('href') === activeHref) a.setAttribute('aria-current', 'location');
          else a.removeAttribute('aria-current');
        });
      },
      { rootMargin: '-20% 0px -55% 0px', threshold: [0, 0.1, 0.25, 0.5, 0.75] }
    );
    sections.forEach((s) => obs.observe(s));
  }

  function detectInitialLang() {
    try {
      const q = new URLSearchParams(window.location.search).get('lang');
      if (q === 'en' || q === 'fr') return q;
      const saved = localStorage.getItem('san_harness_lang');
      if (saved === 'en' || saved === 'fr') return saved;
      if (Array.isArray(navigator.languages)) {
        const first = navigator.languages.find((l) => /^(en|fr)\b/i.test(l));
        if (first && /^fr\b/i.test(first)) return 'fr';
      }
    } catch {}
    return 'en';
  }

  document.addEventListener('DOMContentLoaded', () => {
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
    if (copyMainBtn) {
      copyMainBtn.addEventListener('click', () => {
        const outEl = document.getElementById('install-cmd-output');
        const text = outEl.getAttribute('data-raw-cmd') || outEl.textContent.replace(/\s+/g, ' ').trim();
        copyText(text, copyMainBtn, 'btn_copy_npx');
      });
    }

    const trapInput = document.getElementById('trap-command-input');
    const presetButtons = [...document.querySelectorAll('[data-preset]')];
    presetButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        presetButtons.forEach((b) => {
          b.classList.remove('is-selected');
          b.setAttribute('aria-pressed', 'false');
        });
        btn.classList.add('is-selected');
        btn.setAttribute('aria-pressed', 'true');
        if (trapInput) trapInput.value = PRESETS[btn.getAttribute('data-preset')] || '';
        renderTrap();
      });
    });

    if (trapInput) {
      trapInput.addEventListener('input', () => {
        presetButtons.forEach((b) => {
          b.classList.remove('is-selected');
          b.setAttribute('aria-pressed', 'false');
        });
        renderTrap();
      });
      trapInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
          e.preventDefault();
          renderTrap();
        }
      });
    }

    const trapRunBtn = document.getElementById('trap-run-btn');
    if (trapRunBtn) trapRunBtn.addEventListener('click', renderTrap);

    document.querySelectorAll('[data-bench-filter]').forEach((btn) => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('[data-bench-filter]').forEach((b) => {
          b.classList.remove('is-active');
          b.setAttribute('aria-pressed', 'false');
        });
        btn.classList.add('is-active');
        btn.setAttribute('aria-pressed', 'true');
        currentBenchFilter = btn.getAttribute('data-bench-filter') || 'all';
        renderBenchmarkTable();
      });
    });

    document.querySelectorAll('.inline-copy-btn').forEach((btn) => {
      btn.addEventListener('click', () => copyText(btn.getAttribute('data-copy-text') || 'npm run bench', btn, 'copy_bench'));
    });

    bindApgTabs('[data-flow]', 'data-flow', (id) => {
      currentFlow = id || 'init';
      renderFlowPane();
    });

    bindApgTabs('[data-layer]', 'data-layer', (id) => {
      currentLayer = id || 'layer1';
      renderLayerPane();
    });

    initScrollSpy();
    applyLanguage(detectInitialLang());
  });
})();

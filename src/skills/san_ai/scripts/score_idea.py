#!/usr/bin/env python3
"""
Deterministic 40-point option scoring calculator for san_ai plan.
Evaluates 4 weighted pillars with profile-aware veto thresholds.
"""

import argparse
import json
import sys

DOCS_URL = "https://github.com/alexsan-dev/san_ai_harness/blob/main/docs/TROUBLESHOOTING.md#err-script-usage"

PROFILE_ALIASES = {
    "emerging_market": "low_bandwidth_offline",
    "emerging_market_3g": "low_bandwidth_offline",
}

VALID_PROFILES = [
    "global_saas",
    "cli_devtools",
    "api_platform",
    "mobile_consumer",
    "low_bandwidth_offline",
]

PROFILE_FIT_META = {
    "low_bandwidth_offline": (
        "Low-Bandwidth & Offline Resilience",
        "Low-Bandwidth Fit",
        "FIT VETO TRIGGERED: score {val:.1f}/10 is below minimum threshold (4.0) for low-bandwidth/offline reliability.",
        "Reduce payload size, add offline resilience, or simplify async network dependencies before retrying.",
    ),
    "global_saas": (
        "Workflow Fit & Adoption Friction",
        "Workflow Fit",
        "FIT VETO TRIGGERED: score {val:.1f}/10 is below minimum threshold (4.0) for user adoption and workflow fit.",
        "Cut onboarding friction, remove unnecessary dependencies, and align with existing developer/user workflows.",
    ),
    "cli_devtools": (
        "Developer Experience & Zero-Friction Adoption",
        "DX & Adoption",
        "FIT VETO TRIGGERED: score {val:.1f}/10 is below minimum threshold (4.0) for CLI/developer experience.",
        "Simplify flags, reduce startup overhead, and eliminate redundant runtime dependencies before proceeding.",
    ),
    "api_platform": (
        "Contract Ergonomics & Operational Reliability",
        "API & Ops Fit",
        "FIT VETO TRIGGERED: score {val:.1f}/10 is below minimum threshold (4.0) for API ergonomics and reliability.",
        "Lock clear OpenAPI/Zod contracts, idempotency, and safe rollback paths before implementation.",
    ),
    "mobile_consumer": (
        "Mobile UX, Battery & Store Readiness",
        "Mobile UX Fit",
        "FIT VETO TRIGGERED: score {val:.1f}/10 is below minimum threshold (4.0) for mobile ergonomics and resilience.",
        "Optimize touch ergonomics, cold-start weight, and offline state recovery before proceeding.",
    ),
}


def calculate_score(impact: float, effort: float, fit: float, risk: float, profile: str = "global_saas"):
    resolved_profile = PROFILE_ALIASES.get(profile, profile)
    if resolved_profile not in VALID_PROFILES:
        raise ValueError(
            f"Unknown profile '{profile}'. Valid profiles: {', '.join(VALID_PROFILES)}"
        )

    fit_label, fit_short, veto_tpl, veto_action = PROFILE_FIT_META[resolved_profile]

    for name, val in [
        ("Impact", impact),
        ("Feasibility/Effort", effort),
        (fit_short, fit),
        ("Risk Control", risk),
    ]:
        if not (1.0 <= val <= 10.0):
            raise ValueError(f"Score '{name}' ({val}) must be between 1.0 and 10.0.")

    weighted_impact = impact * 1.0
    weighted_effort = effort * 1.0
    weighted_fit = fit * 1.2
    weighted_risk = risk * 0.8
    total_score = weighted_impact + weighted_effort + weighted_fit + weighted_risk
    percentage = (total_score / 40.0) * 100.0

    exclusions = []
    if fit < 4.0:
        exclusions.append(veto_tpl.format(val=fit))
    if risk < 3.0:
        exclusions.append(
            f"RISK VETO TRIGGERED: score {risk:.1f}/10 is below minimum threshold (3.0) for security/legal/operational risk."
        )

    if exclusions:
        verdict = "REJECTED (HARD VETO)"
        status = "NO_GO_VETO"
        action = veto_action
    elif total_score >= 32.0:
        verdict = "GO_PRIORITY (RECOMMENDED)"
        status = "GO_PRIORITY"
        action = "Compile an executable Prompt-Roadmap under roadmaps/ and validate it with validate_prompt_roadmap.mjs."
    elif total_score >= 28.0:
        verdict = "GO_CONDITIONAL (ITERATE SCOPE)"
        status = "GO_CONDITIONAL"
        action = "Trim scope or mitigate identified risks before committing to full execution."
    else:
        verdict = "REJECTED (SCORE < 28/40)"
        status = "REJECT_LOW_SCORE"
        action = "Do not proceed as scoped; cost and risk outweigh expected return."

    return {
        "profile": resolved_profile,
        "requested_profile": profile,
        "fit_pillar_name": fit_label,
        "impact": round(impact, 2),
        "effort": round(effort, 2),
        "fit": round(fit, 2),
        "risk": round(risk, 2),
        "weighted_impact": round(weighted_impact, 2),
        "weighted_effort": round(weighted_effort, 2),
        "weighted_fit": round(weighted_fit, 2),
        "weighted_risk": round(weighted_risk, 2),
        "total_score": round(total_score, 2),
        "percentage": round(percentage, 1),
        "status": status,
        "verdict": verdict,
        "exclusions": exclusions,
        "action": action,
    }


def main():
    parser = argparse.ArgumentParser(
        description="Deterministic 40-point scoring matrix for san_ai plan (SAN AI Harness v4.0)."
    )
    parser.add_argument(
        "--profile",
        type=str,
        default="global_saas",
        choices=VALID_PROFILES + list(PROFILE_ALIASES.keys()),
        help="Project context profile (default: global_saas).",
    )
    parser.add_argument("--impact", type=float, required=True, help="User/business impact (1.0–10.0)")
    parser.add_argument("--effort", type=float, required=True, help="Feasibility & simplicity, inverted (1.0=heavy, 10.0=fast)")
    parser.add_argument("--fit", "--terrain", "--workflow", "--adoption", dest="fit", type=float, required=True, help="Workflow/environment fit (1.0–10.0)")
    parser.add_argument("--risk", "--risques", dest="risk", type=float, required=True, help="Risk & dependency control, inverted (1.0=risky, 10.0=safe)")
    parser.add_argument("--json", action="store_true", help="Emit structured JSON output")
    args = parser.parse_args()

    try:
        res = calculate_score(args.impact, args.effort, args.fit, args.risk, profile=args.profile)
        if args.json:
            print(json.dumps(res, indent=2))
            sys.exit(0 if not res["exclusions"] and res["total_score"] >= 28.0 else 1)

        print("=" * 72)
        print(" SAN AI HARNESS — DETERMINISTIC OPTION SCORE (san_ai plan)")
        print(f" Active profile : {res['profile']}")
        print("=" * 72)
        print(f"1. Impact (/10)                : {res['impact']:>4.1f}  (weight 1.0 -> {res['weighted_impact']:>5.2f} pts)")
        print(f"2. Feasibility & Effort (/10)  : {res['effort']:>4.1f}  (weight 1.0 -> {res['weighted_effort']:>5.2f} pts)")
        print(f"3. {res['fit_pillar_name'][:27]:<27} : {res['fit']:>4.1f}  (weight 1.2 -> {res['weighted_fit']:>5.2f} pts)")
        print(f"4. Risk Control (/10)          : {res['risk']:>4.1f}  (weight 0.8 -> {res['weighted_risk']:>5.2f} pts)")
        print("-" * 72)
        print(f"TOTAL SCORE                    : {res['total_score']:>4.2f} / 40.00 ({res['percentage']} %)")
        print(f"VERDICT                        : {res['verdict']}")
        print(f"NEXT ACTION                    : {res['action']}")
        if res["exclusions"]:
            print("-" * 72)
            print("HARD VETO ALERTS:")
            for alert in res["exclusions"]:
                print(f" [!] {alert}")
        print("=" * 72)

        sys.exit(0 if not res["exclusions"] and res["total_score"] >= 28.0 else 1)
    except ValueError as e:
        print(f"[ERR_SCRIPT_USAGE] Validation error: {e}", file=sys.stderr)
        print("-> Fix: Verify --profile and keep all scores within 1.0–10.0.", file=sys.stderr)
        print(f"-> Docs: {DOCS_URL}", file=sys.stderr)
        sys.exit(2)
    except Exception as e:
        print(f"[ERR_SCRIPT_USAGE] Unexpected error: {e}", file=sys.stderr)
        print("-> Fix: Re-run with --help to inspect required flags.", file=sys.stderr)
        print(f"-> Docs: {DOCS_URL}", file=sys.stderr)
        sys.exit(3)


if __name__ == "__main__":
    main()

---
trigger: model_decision
description: "Consult when scoping features, prioritizing tradeoffs, auditing UX, or drafting Prompt-Roadmaps with /san_ai plan."
---
# PRODUCT CONTEXT & CONSTRAINTS (`PRODUCT.md`)

> Capture durable product truth so planning, building, and auditing align on real user value instead of generic assumptions.

## 1. Core Purpose & Users
* **Product:** `[Name & 1-sentence purpose]`
* **Primary Users:** `[Who uses it, device/network context, main job-to-be-done]`
* **Secondary Users:** `[Operators, admins, API consumers, reviewers]`

## 2. Non-Negotiable Business Invariants
* `[e.g., Every mutating payment endpoint is idempotent and transactional]`
* `[e.g., Public documentation is English-first]`
* `[e.g., Zero placeholder/fake metrics in production UI]`

## 3. Scope Boundaries & Anti-Goals
* **In scope:** `[Current phase deliverables]`
* **Out of scope / Anti-goals:** `[Features or patterns explicitly excluded]`

## 4. Real-World Constraints
* **Compliance & Privacy:** `[e.g., GDPR, store account deletion rules, secret handling]`
* **Performance / Connectivity:** `[e.g., bundle budget, mobile latency, offline fallback]`

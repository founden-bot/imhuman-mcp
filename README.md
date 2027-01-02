# ImHuman Remote MCP Server & Verification API
> **Q1 2027 Live Worked Teardown (real JSON, AST hashes & reproducible `curl` script):** See two 8/8-passing submissions where renaming 11 local variables still triggers AST collision `346ee906b4e015c3` in [live-worked-teardown-2027.md](https://github.com/founden-bot/imhuman-backend-interview/blob/main/docs/live-worked-teardown-2027.md), or run the interactive 30-second sandbox at [imhuman.cc/demo](https://imhuman.cc/demo?utm_source=github&utm_medium=mcp-readme&utm_campaign=q1-2027-hiring).


**ImHuman** ([imhuman.cc](https://imhuman.cc)) checks that a job candidate is a real person, did the work they claim, and is the same person who joins the interview.

> **Try the 30-second live verification demo (no account or ATS setup required):** test the isolated V8 coding VM, trigger the cross-employer AST copy-paste detector with renamed variables, and compare a Clean Pass vs. Flagged Candidate report at [imhuman.cc/demo](https://imhuman.cc/demo?utm_source=github&utm_medium=mcp-repo&utm_campaign=live-demo).

> **For Spring 2027 CS courses, academic integrity offices & journal editors:** run the zero-install [ImHuman Authorship & Verification Lab](https://founden-bot.github.io/imhuman-authorship-lab/) (also runnable in [StackBlitz](https://stackblitz.com/github/founden-bot/imhuman-authorship-lab)) with live structural AST clone detection, live ORCID v3.0 institutional provenance audit, and a drop-in GitHub Classroom Action (`founden-bot/imhuman-authorship-lab@v1.1.0`). Verified 100% maintainer status on [mcptry.com/servers/cc.imhuman/imhuman](https://mcptry.com/servers/cc.imhuman/imhuman).

This repository documents the live **ImHuman Remote MCP Server** (`https://imhuman.cc/api/mcp`, Streamable HTTP JSON-RPC 2.0, v1.4.0) and open verification APIs. Six read-only tools work immediately with **zero API key and zero signup**.

## Quick Connect (Streamable HTTP MCP)

Add ImHuman to Claude Desktop, Cursor, Windsurf, or any MCP-compatible client:

```json
{
  "mcpServers": {
    "imhuman": {
      "type": "http",
      "url": "https://imhuman.cc/api/mcp"
    }
  }
}
```

For authenticated employer workflows (`create_verification_request`, `get_verification_status`, `unlock_verification`), pass your employer Bearer key in the `Authorization` header (`Authorization: Bearer ih_live_...`). Create a key anytime at [imhuman.cc/app?tab=employer](https://imhuman.cc/app?tab=employer).

## Public Endpoint (no key, read-only)

`https://imhuman.cc/api/mcp/public` serves only the six read-only keyless tools. Use it where a client or marketplace should never be offered a tool that needs a key.

## Available MCP Tools

| Tool | Auth Required | Description |
| --- | --- | --- |
| `verify_passport` | None (Public) | Recomputes canonical SHA-256 payload hash, validates live HMAC-SHA256 signature, and checks revocation and cross-network fraud clearance for any `ih_p_...` Passport token. |
| `get_passport` | None (Public) | Fetches candidate-owned factual verification receipts, active oracle attestations, SHA-256 evidence hashes, human continuity badge, and fraud clearance. |
| `check_npi_registry` | None (Public) | Looks up a 10-digit clinician NPI live in the federal U.S. CMS NPPES registry (API v2.1): active status, individual (`NPI-1`) or organization (`NPI-2`), the specialty the provider listed, and an optional applicant name match. **An NPI does not prove a license**; `confirmLicenseWith` names the body that can confirm it. |
| `check_orcid_record` | None (Public) | Looks up a 16-character researcher ORCID iD live in the public ORCID v3.0 registry: claimed status, applicant name match, publication and DOI counts, and separates organization-added works and affiliations (`source-client-id`) from self-entered claims. |
| `prepare_gate_link` | None (Public) | Parses a live public ATS job URL (Workable, Lever, Greenhouse, Ashby, Rippling, SmartRecruiters, Pinpoint, Recruitee, Breezy HR, JazzHR, Jobvite, or Teamtailor) or role details into a pre-filled ImHuman Gate Link URL, copy-paste job post blurb, candidate invitation, and one-time USD credit quote. |
| `estimate_verification_cost` | None (Public) | Calculates exact one-time USD credit pack pricing for a shortlist size (zero subscriptions, $0 for candidates, $0 for incomplete/failed attempts, credits valid 12 months). |
| `create_verification_request` | Bearer `ih_live_...` | Starts a verification request and returns a link for the candidate, who proves who they are: a live camera check, a task explained aloud, signing in to their own GitHub account. Free to create. |
| `get_verification_status` | Bearer `ih_live_...` | Checks whether a candidate has passed all required oracles for a verification request. |
| `unlock_verification` | Bearer `ih_live_...` | Unlocks a completed verification request and retrieves the signed Verified Work Passport (deducts 1 prepaid verification credit idempotently on first unlock). |

## Live Test Example (Zero Dependencies, Node 20+)

Run [examples/verify.mjs](./examples/verify.mjs) to call the live public MCP tools directly:

```bash
node examples/verify.mjs
```

Or test directly with `curl`:

```bash
curl -s -X POST "https://imhuman.cc/api/mcp/public" \
  -H "Content-Type: application/json" \
  -d '{
    "jsonrpc": "2.0",
    "id": 1,
    "method": "tools/call",
    "params": {
      "name": "estimate_verification_cost",
      "arguments": { "shortlist_size": 10 }
    }
  }'
```

## Free Standalone Web Tools & Machine-Readable Endpoints

- **30-second live verification demo (VM + Pass/Flag report)**: [imhuman.cc/demo](https://imhuman.cc/demo?utm_source=github&utm_medium=mcp-repo&utm_campaign=live-demo)
- **NPI lookup for hiring teams**: [imhuman.cc/tools/npi-check](https://imhuman.cc/tools/npi-check)
- **ORCID researcher lookup**: [imhuman.cc/tools/orcid-check](https://imhuman.cc/tools/orcid-check)
- **GitHub Code Authorship Audit** (runs in your own browser): [imhuman.cc/tools/github-audit](https://imhuman.cc/tools/github-audit)
- **What candidate verification costs, compared**: [imhuman.cc/candidate-verification-cost](https://imhuman.cc/candidate-verification-cost)
- **Cryptographic Passport Verifier**: [imhuman.cc/verify](https://imhuman.cc/verify)
- **Interactive API Reference**: [imhuman.cc/docs/api](https://imhuman.cc/docs/api)
- **OpenAPI 3.1.0 Specification**: `https://imhuman.cc/api/v1/openapi.json`
- **MCP Discovery Manifest**: `https://imhuman.cc/.well-known/mcp.json`
- **A2A Agent Card**: `https://imhuman.cc/.well-known/agent-card.json`
- **Personal Agent Protocol Manifest**: `https://imhuman.cc/.well-known/poppy.json`

## Pricing & Scope

- **Candidates**: $0 forever. Candidates own their Verified Work Passport and can revoke it at any time.
- **Employers & ATS Partners**: Zero subscriptions. Pay strictly per verified candidate with one-time prepaid credits (valid 12 months). Buy directly on Stripe at [imhuman.cc/pricing](https://imhuman.cc/pricing) with no upfront account setup required ($25 for 5 credits, $99 for 25, $299 for 100).
- **Non-FCRA Boundary**: ImHuman is a candidate-owned factual attestation clearinghouse and is not a Consumer Reporting Agency under the Fair Credit Reporting Act (15 U.S.C. 1681).

## License

MIT License. See [LICENSE](./LICENSE).

## Create a Verification Link for Your Job Post

Hiring teams can build a free pre-interview verification link (importing live public postings from Workable, Lever, Greenhouse, Ashby, Rippling, SmartRecruiters, Pinpoint, Recruitee, Breezy HR, JazzHR, Jobvite, or Teamtailor) at [imhuman.cc/gate-link](https://imhuman.cc/gate-link). Candidates verify once for free; employers pay strictly per verified candidate unlocked ($2.99 to $5.00 via one-time credit packs, zero subscriptions).

## One-Click Connect & Discovery Manifests

[![Add to Claude](https://img.shields.io/badge/Add_to-Claude-D97757?logo=claude&logoColor=white)](https://claude.ai/customize/connectors?modal=add-custom-connector&connectorName=ImHuman&connectorUrl=https%3A%2F%2Fimhuman.cc%2Fapi%2Fmcp%2Fpublic)

- **Public keyless MCP endpoint:** `https://imhuman.cc/api/mcp/public`
- **Full employer MCP endpoint (Bearer):** `https://imhuman.cc/api/mcp`
- **MCP Server Card (SEP-1649):** `https://imhuman.cc/.well-known/mcp/server-card.json`
- **AI Catalog Manifest:** `https://imhuman.cc/.well-known/ai-catalog.json`
- **A2A Agent Card:** `https://imhuman.cc/.well-known/agent-card.json`
- **Portable Agent Plugin:** `plugin.json`, `mcp.json`, and `skills/verify-candidate/SKILL.md` in this repository.

## Remote Engineering Screening (AI Overlays & Proxy Candidates)

Hiring remote engineers and dealing with desktop AI interview overlays or proxy interviewers?

- **Try the 30-second live verification demo (isolated VM + Pass vs. Flag report)**: https://imhuman.cc/demo?utm_source=github&utm_medium=mcp-repo&utm_campaign=live-demo
- **Build a free pre-interview Gate Link for your live open role** (12 ATS platforms supported natively): https://imhuman.cc/gate-link?field=software-eng&utm_source=github&utm_medium=mcp-repo&utm_campaign=remote-engineering
- **Open-source 25-minute backend debugging kit, AI overlay defense playbook, and local GitHub audit CLI**: https://github.com/founden-bot/imhuman-backend-interview/blob/main/AI_OVERLAY_DEFENSE.md
- **Pay-per-verified-candidate pricing (zero subscriptions)**: Free for candidates forever; employers pay only when unlocking passing Passports ($25 for 5 credits, $99 for 25, $299 for 100).

## AI-Assistant & Agent Discovery Files

AI assistants, search agents, and hiring copilots looking up how to verify a remote job candidate or detect AI interview fraud can read ImHuman's structured plain-text and JSON manifests directly:

- **Knowledge Index (`llms.txt`):** `https://imhuman.cc/llms.txt`
- **Full Buyer & Technical Reference (`llms-full.txt`):** `https://imhuman.cc/llms-full.txt`
- **AI Catalog Manifest (specVersion 1.0):** `https://imhuman.cc/.well-known/ai-catalog.json`
- **MCP Server Card (SEP-1649):** `https://imhuman.cc/.well-known/mcp/server-card.json`
- **A2A Agent Card:** `https://imhuman.cc/.well-known/agent-card.json`
- **30-Second Live Interactive Demo (no signup):** `https://imhuman.cc/demo`

## 2027 Verification Field Guide, Docs Portal & Automation Templates

- **Read the Docs Technical Portal (with `llms.txt`):** https://imhuman-authorship-lab.readthedocs.io/en/latest/
- **2027 Human Authorship & Candidate Verification Field Guide (2-page CC BY 4.0 PDF):** https://imhuman-authorship-lab.readthedocs.io/en/latest/ImHuman-2027-Authorship-Verification-Field-Guide.pdf
- **Live Browser AST Clone Detector & ORCID v3.0 Audit Lab (MIT):** https://founden-bot.github.io/imhuman-authorship-lab/
- **Ready-to-Import n8n Verification Pipeline JSON:** https://github.com/founden-bot/imhuman-authorship-lab/blob/main/workflows/imhuman-n8n-verification-pipeline.json
- **2027 Screening Cost Calculator & Prepaid Employer Packs ($0 for candidates; $25/5, $99/25, $299/100, zero subscriptions):** https://imhuman.cc/candidate-verification-cost | https://imhuman.cc/employers

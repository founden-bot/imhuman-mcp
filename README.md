# ImHuman Remote MCP Server & Verification API

**ImHuman** ([imhuman.cc](https://imhuman.cc)) checks that a job candidate is a real person, did the work they claim, and is the same person who joins the interview.

This repository documents the live **ImHuman Remote MCP Server** (`https://imhuman.cc/api/mcp`, Streamable HTTP JSON-RPC 2.0) and open verification APIs. Four read-only verification tools work immediately with **zero API key and zero signup**.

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

`https://imhuman.cc/api/mcp/public` serves only the four read-only tools. Use it where a client or marketplace should never be offered a tool that needs a key.

## Available MCP Tools

| Tool | Auth Required | Description |
| --- | --- | --- |
| `verify_passport` | None (Public) | Recomputes canonical SHA-256 payload hash, validates live HMAC-SHA256 signature, and checks revocation and cross-network fraud clearance for any `ih_p_...` Passport token. |
| `get_passport` | None (Public) | Fetches candidate-owned factual verification receipts, active oracle attestations, SHA-256 evidence hashes, human continuity badge, and fraud clearance. |
| `check_npi_registry` | None (Public) | Looks up a 10-digit clinician NPI live in the federal U.S. CMS NPPES registry (API v2.1): active status, individual (`NPI-1`) or organization (`NPI-2`), the specialty the provider listed, and an optional applicant name match. **An NPI does not prove a license**; `confirmLicenseWith` names the body that can confirm it. |
| `audit_github_authorship` | None (Public) | Audits a public GitHub profile live via GitHub REST API v3: account age, original non-forked repositories, multi-month authored commit spread, verified GPG/SSH signed commits, and fresh-account or fork-only flags. |
| `create_verification_request` | Bearer `ih_live_...` | Initiates a pre-interview candidate verification request and returns a shareable candidate verification URL. Free to create. |
| `get_verification_status` | Bearer `ih_live_...` | Checks whether a candidate has passed all required oracles for a verification request. |
| `unlock_verification` | Bearer `ih_live_...` | Unlocks a completed verification request and retrieves the signed Verified Work Passport (deducts 1 prepaid verification credit idempotently on first unlock). |

## Live Test Example (Zero Dependencies, Node 20+)

Run [examples/verify.mjs](./examples/verify.mjs) to call the live public MCP tools directly:

```bash
node examples/verify.mjs
```

Or test directly with `curl`:

```bash
curl -s -X POST "https://imhuman.cc/api/mcp" \
  -H "Content-Type: application/json" \
  -d '{
    "jsonrpc": "2.0",
    "id": 1,
    "method": "tools/call",
    "params": {
      "name": "audit_github_authorship",
      "arguments": { "handle": "octocat" }
    }
  }'
```

## Free Standalone Web Tools & Machine-Readable Endpoints

- **NPI lookup for hiring teams**: [imhuman.cc/tools/npi-check](https://imhuman.cc/tools/npi-check)
- **GitHub Code Authorship Audit**: [imhuman.cc/tools/github-audit](https://imhuman.cc/tools/github-audit)
- **Cryptographic Passport Verifier**: [imhuman.cc/verify](https://imhuman.cc/verify)
- **Interactive API Reference**: [imhuman.cc/docs/api](https://imhuman.cc/docs/api)
- **OpenAPI 3.1.0 Specification**: `https://imhuman.cc/api/v1/openapi.json`
- **MCP Discovery Manifest**: `https://imhuman.cc/.well-known/mcp.json`
- **A2A Agent Card**: `https://imhuman.cc/.well-known/agent-card.json`
- **Personal Agent Protocol Manifest**: `https://imhuman.cc/.well-known/poppy.json`

## Pricing & Scope

- **Candidates**: $0 forever. Candidates own their Verified Work Passport and can revoke it at any time.
- **Employers & ATS Partners**: Zero subscriptions. Pay strictly per verified candidate with prepaid credits (valid 12 months). See [imhuman.cc/pricing](https://imhuman.cc/pricing).
- **Non-FCRA Boundary**: ImHuman is a candidate-owned factual attestation clearinghouse and is not a Consumer Reporting Agency under the Fair Credit Reporting Act (15 U.S.C. 1681).

## License

MIT License. See [LICENSE](./LICENSE).

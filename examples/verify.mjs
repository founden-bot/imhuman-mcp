// Zero-dependency live test against the public ImHuman Remote MCP Server (v1.4.0)
const MCP_URL = "https://imhuman.cc/api/mcp/public";

async function callMcp(method, params = {}, id = 1) {
  const res = await fetch(MCP_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ jsonrpc: "2.0", id, method, params }),
  });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return res.json();
}

const init = await callMcp("initialize", { protocolVersion: "2025-11-25" }, 1);
console.log("Connected:", init.result.serverInfo);

const list = await callMcp("tools/list", {}, 2);
console.log("Public tools:", list.result.tools.map((t) => t.name).join(", "));

const npi = await callMcp(
  "tools/call",
  { name: "check_npi_registry", arguments: { npi: "1245319599", candidate_name: "Laura Sample" } },
  3,
);
console.log("CMS NPPES Check (1245319599):", npi.result.structuredContent?.record?.providerName, npi.result.structuredContent?.record?.nameMatch);

const orcid = await callMcp(
  "tools/call",
  { name: "check_orcid_record", arguments: { orcid: "0000-0002-1825-0097", candidate_name: "Josiah Carberry" } },
  4,
);
console.log("ORCID Check (0000-0002-1825-0097):", orcid.result.structuredContent?.record?.researcherName, "works:", orcid.result.structuredContent?.record?.worksCount);

const gate = await callMcp(
  "tools/call",
  { name: "prepare_gate_link", arguments: { company: "Acme Engineering", role: "Senior Backend Engineer", shortlist_size: 10 } },
  5,
);
console.log("Gate Link Builder URL:", gate.result.structuredContent?.gate_builder_url);

const quote = await callMcp(
  "tools/call",
  { name: "estimate_verification_cost", arguments: { shortlist_size: 25 } },
  6,
);
console.log("Cost Estimate (25 verified candidates):", quote.result.structuredContent?.total_usd, "|", quote.result.structuredContent?.plan_summary);

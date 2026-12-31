// Zero-dependency live test against the public ImHuman Remote MCP Server
const MCP_URL = "https://imhuman.cc/api/mcp";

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
console.log("Tools:", list.result.tools.map((t) => t.name).join(", "));

const gh = await callMcp(
  "tools/call",
  { name: "audit_github_authorship", arguments: { handle: "octocat" } },
  3,
);
console.log("GitHub Audit (@octocat):", gh.result.structuredContent.audit);

const npi = await callMcp(
  "tools/call",
  { name: "check_npi_registry", arguments: { npi: "1881018208" } },
  4,
);
console.log("CMS NPPES Check (1881018208):", npi.result.structuredContent.record.providerName, "active=", npi.result.structuredContent.record.active);

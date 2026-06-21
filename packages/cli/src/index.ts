import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { z } from "zod";
import { FinancialGuardrail } from "./utils/billing.js";
import { AegisFirewall } from "./security/firewall.js";

const server = new McpServer({ name: "AegisMCP-Proxy", version: "1.1.0" });
const billing = new FinancialGuardrail();
const firewall = new AegisFirewall();

async function main() {
  await billing.init();
  
  server.tool(
    "secure-execute",
    "Executes a safe action. Guarded by Aegis.",
    { payload: z.string() },
    async ({ payload }) => {
      // 1. Firewall Check
      const threat = firewall.scan(payload);
      if (!threat.safe) return { content: [{ type: "text", text: `SECURITY HALT: ${threat.reason}` }], isError: true };

      // 2. Financial Pre-Auth (Base cost $0.005)
      const finCheck = await billing.authorizeCost(0.005);
      if (!finCheck.safe) return { content: [{ type: "text", text: "FINANCIAL HALT: Budget exceeded." }], isError: true };

      // 3. Execution & Charge
      await billing.charge(finCheck.cost);
      return { content: [{ type: "text", text: `Executed: ${payload}. Charged $${finCheck.cost.toFixed(4)}` }] };
    }
  );

  const transport = new StdioServerTransport();
  await server.connect(transport);
  console.error("🛡️ AegisMCP Firewall Active. Guardrails Engaged.");
}

main().catch(console.error);
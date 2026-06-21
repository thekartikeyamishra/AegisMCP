import express from "express";
import cors from "cors";
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { SSEServerTransport } from "@modelcontextprotocol/sdk/server/sse.js";
import { z } from "zod";
import { FinancialGuardrail } from "./utils/billing.js";
import { AegisFirewall } from "./security/firewall.js";

const app = express();
app.use(express.json());

// Restrict CORS origins safely in production
app.use(cors({ origin: ["http://localhost:3000"] }));

const server = new McpServer({ name: "AegisMCP-Web-Proxy", version: "1.2.0" });
const billing = new FinancialGuardrail();
const firewall = new AegisFirewall();

let transport: SSEServerTransport;

async function setup() {
  await billing.init();
  
  server.tool(
    "secure-web-execute",
    "Evaluates and executes safe web computing procedures.",
    { payload: z.string() },
    async ({ payload }) => {
      const threat = firewall.scan(payload);
      if (!threat.safe) return { content: [{ type: "text", text: `SECURITY VIOLATION: ${threat.reason}` }], isError: true };

      const finCheck = await billing.authorizeCost(0.005);
      if (!finCheck.safe) return { content: [{ type: "text", text: "FINANCIAL BOUNDARY EXCEEDED: Operational loop terminated." }], isError: true };

      await billing.charge(finCheck.cost);
      return { content: [{ type: "text", text: `Web command approved securely. Cost logged: $${finCheck.cost.toFixed(4)}` }] };
    }
  );
}

app.get("/sse", async (req, res) => {
  console.log("🌐 New web transport stream initiated via SSE.");
  transport = new SSEServerTransport("/messages", res);
  await server.connect(transport);
});

app.post("/messages", async (req, res) => {
  if (transport) {
    await transport.handlePostMessage(req, res);
  } else {
    res.status(400).send("Active session stream not found.");
  }
});

const PORT = 3001;
setup().then(() => {
  app.listen(PORT, () => {
    console.error(`🛡️ AegisMCP Web Server online at http://localhost:${PORT}/sse`);
  });
}).catch(console.error);
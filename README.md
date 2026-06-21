# 🛡️ AegisMCP: Zero-Trust Security & Cost Firewall for AI Agents

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg)](http://makeapullrequest.com)
[![Model Context Protocol](https://img.shields.io/badge/MCP-Ready-blue.svg)](https://modelcontextprotocol.io)

**AegisMCP** is a local-first security gateway and visual dashboard that sits between your filesystem and your AI coding agents (Claude Desktop, Cursor, Copilot). It strictly protects your infrastructure from destructive commands and heavily defends your API unit economics from runaway token costs.

<div align="center">
  <img src="./AegisMCP.PNG" alt="AegisMCP Dashboard showing Firewall Active and 30% Profit Margin Guarantee" width="800"/>
</div>

---

### 🚨 The Problem
Giving AI agents raw, unmonitored access to the Model Context Protocol (MCP) or your local terminal is a massive risk. A hallucination or infinite loop can wipe out a database, expose your `.env` files, or rack up thousands of dollars in API bills overnight, destroying your project's profit margins.

### ✨ How AegisMCP Solves It
AegisMCP acts as an impenetrable, zero-trust proxy:
* **Financial Guardrails (Guaranteed Margins):** Hard-caps daily API spend and enforces a strict structural markup (e.g., 30%) calculation *before* execution to guarantee positive unit economics.
* **Semantic Threat Interception:** Blocks prompt injections and malicious commands (`chmod 777`, `DROP TABLE`) instantly.
* **Real-Time Visual Dashboard:** A Next.js hub that lets you monitor agent activity and requires explicit approval for dangerous actions.
* **Zero-Latency Local Compute:** The interceptor runs locally alongside your agent, meaning zero cloud latency and no third-party data tracking.

---

### 🚀 Seamless Setup & Connection Guide

AegisMCP is designed for frictionless integration. You can boot the entire firewall in under 60 seconds.

#### 1. Install & Boot the Firewall
Initialize the monorepo locally without complex configurations:
```bash
git clone [https://github.com/thekartikeyamishra/AegisMCP.git](https://github.com/thekartikeyamishra/AegisMCP.git)
cd AegisMCP
npm install
npm run dev

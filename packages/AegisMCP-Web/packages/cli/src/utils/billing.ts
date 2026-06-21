import * as fs from "fs/promises";
import * as path from "path";

export class FinancialGuardrail {
  private state = { budget: 10.00, spent: 0.0, markup: 1.30, lastReset: Date.now() };
  private filePath = path.resolve(process.cwd(), "../../.aegis-web-ledger.json");

  async init() {
    try {
      const data = await fs.readFile(this.filePath, "utf-8");
      this.state = JSON.parse(data);
    } catch { await this.save(); }
  }

  async authorizeCost(baseCost: number) {
    const finalCost = baseCost * this.state.markup;
    if (this.state.spent + finalCost > this.state.budget) return { safe: false, cost: finalCost };
    return { safe: true, cost: finalCost };
  }

  async charge(amount: number) {
    this.state.spent += amount;
    await this.save();
  }

  private async save() {
    await fs.writeFile(this.filePath, JSON.stringify(this.state, null, 2));
  }
}
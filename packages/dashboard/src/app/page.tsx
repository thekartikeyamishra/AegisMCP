"use client";
import { motion } from "framer-motion";

export default function Home() {
  return (
    <main className="min-h-screen p-12 max-w-4xl mx-auto font-sans">
      <header className="border-b border-neutral-800 pb-6 mb-8 flex justify-between items-end">
        <div>
          <h1 className="text-4xl font-bold">Aegis<span className="text-emerald-500">MCP</span></h1>
          <p className="text-neutral-500 mt-2">Zero-Trust AI Interceptor</p>
        </div>
        <div className="text-right">
          <p className="text-xs text-neutral-500 uppercase tracking-widest">Platform Net Profit Margin</p>
          <p className="text-xl font-mono text-emerald-400">Guaranteed 30%</p>
        </div>
      </header>

      <motion.div 
        initial={{ opacity: 0, y: 10 }} 
        animate={{ opacity: 1, y: 0 }}
        className="bg-neutral-900 border border-neutral-800 rounded-xl p-6"
      >
        <h2 className="text-lg font-semibold mb-4 text-emerald-400">● Firewall Active</h2>
        <p className="text-sm text-neutral-400 font-mono">
          Waiting for Claude Desktop or Cursor to initiate tool calls...
        </p>
      </motion.div>
    </main>
  );
}
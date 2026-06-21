"use client";
import { motion } from "framer-motion";

export default function WebControlRoom() {
  return (
    <main className="min-h-screen p-8 max-w-5xl mx-auto selection:bg-emerald-500/20">
      <header className="border-b border-neutral-800 pb-6 mb-10 flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight text-white">Aegis<span className="text-emerald-500">MCP</span> Web</h1>
          <p className="text-sm text-neutral-500 mt-1">Unified Server-Sent Events Network Gateway</p>
        </div>
        <div className="bg-neutral-900 border border-neutral-800 px-4 py-2 rounded-lg text-right">
          <p className="text-[10px] text-neutral-500 font-semibold uppercase tracking-wider">Unit Economics Status</p>
          <p className="text-lg font-mono text-emerald-400 font-bold">30% Net Profit Margin Locked</p>
        </div>
      </header>

      <div className="grid gap-6">
        <motion.div 
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-gradient-to-br from-neutral-900 to-neutral-950 border border-neutral-800 p-6 rounded-xl"
        >
          <div className="flex items-center space-x-3 mb-4">
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-500 animate-pulse" />
            <h2 className="text-sm font-semibold uppercase tracking-wider text-neutral-300">HTTP/SSE Connection Bridge</h2>
          </div>
          <p className="text-xs font-mono text-neutral-500">Listening securely on: <span className="text-neutral-300">http://localhost:3001/sse</span></p>
        </motion.div>
      </div>
    </main>
  );
}
"use client";

import Link from "next/link";
import { useState } from "react";

const PARTS = [
  { id: "1", name: "Street Wheels", type: "Wheels", price: 0.05, boost: "+3 Handling", color: "#636e72" },
  { id: "2", name: "Sport Wheels", type: "Wheels", price: 0.12, boost: "+8 Handling", color: "#2d3436" },
  { id: "3", name: "Turbo Kit I", type: "Engine", price: 0.18, boost: "+12 Acceleration", color: "#e17055" },
  { id: "4", name: "Turbo Kit II", type: "Engine", price: 0.35, boost: "+22 Acceleration", color: "#d63031" },
  { id: "5", name: "Carbon Spoiler", type: "Body", price: 0.09, boost: "+5 Top Speed", color: "#2d3436" },
  { id: "6", name: "Apex Livery", type: "Livery", price: 0.07, boost: "Cosmetic", color: "#6c5ce7" },
  { id: "7", name: "Flame Livery", type: "Livery", price: 0.07, boost: "Cosmetic", color: "#e17055" },
  { id: "8", name: "Nitrous Stage 1", type: "Boost", price: 0.25, boost: "Nitro charges", color: "#00cec9" },
];

const FILTERS = ["All", "Wheels", "Engine", "Body", "Livery", "Boost"];

export default function ShopPage() {
  const [filter, setFilter] = useState("All");
  const filtered = filter === "All" ? PARTS : PARTS.filter((p) => p.type === filter);

  return (
    <div className="min-h-screen bg-black text-white">
      <div className="fixed inset-0 bg-gradient-to-b from-zinc-950 via-black to-zinc-950" />
      
      <nav className="relative z-10 flex items-center justify-between px-6 py-5 max-w-7xl mx-auto border-b border-zinc-900">
        <Link href="/garage" className="flex items-center gap-2 text-zinc-400 hover:text-white transition">
          ← Garage
        </Link>
        <h1 className="font-bold text-lg">Parts Shop</h1>
        <div className="text-sm text-zinc-500">Balance: 2.45 AVAX</div>
      </nav>

      <main className="relative z-10 max-w-7xl mx-auto px-6 py-10">
        <div className="flex flex-wrap gap-2 mb-8">
          {FILTERS.map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition ${
                filter === f
                  ? "bg-orange-500 text-black"
                  : "bg-zinc-900 text-zinc-400 hover:text-white border border-zinc-800"
              }`}
            >
              {f}
            </button>
          ))}
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {filtered.map((part) => (
            <div
              key={part.id}
              className="bg-zinc-900/50 border border-zinc-800 rounded-2xl p-5 hover:border-orange-500/40 transition"
            >
              <div
                className="w-full h-28 rounded-xl mb-4 flex items-center justify-center text-4xl"
                style={{ backgroundColor: `${part.color}22` }}
              >
                {part.type === "Wheels" ? "🛞" : part.type === "Engine" ? "⚙️" : part.type === "Livery" ? "🎨" : "🚀"}
              </div>
              <div className="text-xs text-zinc-500 uppercase mb-1">{part.type}</div>
              <h3 className="font-semibold mb-1">{part.name}</h3>
              <p className="text-sm text-orange-400 mb-4">{part.boost}</p>
              <button className="w-full py-2.5 bg-zinc-800 hover:bg-orange-500 hover:text-black rounded-lg text-sm font-medium transition">
                Buy · {part.price} AVAX
              </button>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}

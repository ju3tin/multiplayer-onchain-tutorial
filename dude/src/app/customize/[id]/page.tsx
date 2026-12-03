"use client";

import Link from "next/link";
import { useParams } from "next/navigation";

const SLOTS = [
  { slot: "Wheels", equipped: "Stock Wheels", icon: "🛞" },
  { slot: "Engine", equipped: "Stock Engine", icon: "⚙️" },
  { slot: "Body Kit", equipped: "None", icon: "🛠️" },
  { slot: "Livery", equipped: "Default", icon: "🎨" },
  { slot: "Boost", equipped: "None", icon: "🚀" },
];

export default function CustomizePage() {
  const params = useParams();
  const carId = params.id;

  return (
    <div className="min-h-screen bg-black text-white">
      <div className="fixed inset-0 bg-gradient-to-b from-zinc-950 via-black to-zinc-950" />

      <nav className="relative z-10 flex items-center justify-between px-6 py-5 max-w-7xl mx-auto border-b border-zinc-900">
        <Link href="/garage" className="text-zinc-400 hover:text-white transition">← Garage</Link>
        <h1 className="font-bold text-lg">Customize</h1>
        <Link href="/shop" className="text-sm text-orange-400 hover:text-orange-300">Buy Parts →</Link>
      </nav>

      <main className="relative z-10 max-w-7xl mx-auto px-6 py-10">
        <div className="grid lg:grid-cols-2 gap-10">
          <div className="bg-zinc-900/40 border border-zinc-800 rounded-2xl p-10 flex items-center justify-center min-h-[320px]">
            <div className="text-8xl">🏎️</div>
          </div>

          <div className="space-y-3">
            <h2 className="text-sm text-zinc-500 uppercase tracking-wider mb-4">Equipment</h2>
            {SLOTS.map((item) => (
              <div
                key={item.slot}
                className="flex items-center justify-between p-4 bg-zinc-900/50 border border-zinc-800 rounded-xl"
              >
                <div className="flex items-center gap-4">
                  <span className="text-2xl">{item.icon}</span>
                  <div>
                    <div className="text-sm text-zinc-500">{item.slot}</div>
                    <div className="font-medium">{item.equipped}</div>
                  </div>
                </div>
                <button className="px-4 py-2 text-sm bg-zinc-800 hover:bg-zinc-700 rounded-lg transition">
                  Change
                </button>
              </div>
            ))}

            <button className="w-full mt-6 py-3.5 bg-orange-500 hover:bg-orange-400 text-black font-bold rounded-xl transition">
              Save Loadout
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}

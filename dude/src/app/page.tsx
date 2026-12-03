"use client";

import Link from "next/link";
import ConnectWallet from "@/components/ConnectWallet";

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-black text-white overflow-hidden">
      <div className="fixed inset-0 bg-gradient-to-b from-zinc-950 via-black to-zinc-950" />
      <div className="fixed inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:48px_48px]" />

      <nav className="relative z-10 flex items-center justify-between px-6 py-5 max-w-7xl mx-auto">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-orange-500 flex items-center justify-center font-bold text-black">A</div>
          <span className="text-xl font-bold tracking-tight">Apex Circuit</span>
        </div>
        <div className="flex items-center gap-4">
          <Link href="/tournaments" className="text-sm text-zinc-400 hover:text-white hidden sm:block">Tournaments</Link>
          <Link href="/leaderboard" className="text-sm text-zinc-400 hover:text-white hidden sm:block">Leaderboard</Link>
          <Link href="/mint" className="text-sm text-zinc-400 hover:text-white hidden sm:block">Mint</Link>
          <Link href="/stages" className="text-sm text-zinc-400 hover:text-white hidden sm:block">Stages</Link>
          <ConnectWallet />
        </div>
      </nav>

      <section className="relative z-10 max-w-7xl mx-auto px-6 pt-20 pb-24">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-500/10 border border-orange-500/20 text-orange-400 text-sm mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-orange-500 animate-pulse" />
            Avalanche Fuji
          </div>
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight leading-[1.1] mb-6">
            Race. Own.<br /><span className="text-orange-500">Dominate.</span>
          </h1>
          <p className="text-lg md:text-xl text-zinc-400 max-w-xl mb-10">
            On-chain racing on Avalanche. Mint NFT cars, pick a stage, go head-to-head, and record wins on Fuji.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Link href="/login" className="px-8 py-4 bg-orange-500 hover:bg-orange-400 text-black font-bold rounded-xl text-lg transition text-center">
              Login & Play →
            </Link>
            <Link href="/mint" className="px-8 py-4 bg-zinc-900 hover:bg-zinc-800 border border-zinc-700 rounded-xl text-lg font-medium transition text-center">
              Mint Car
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-20 max-w-3xl">
          {[
            { step: "1", label: "Login", href: "/login" },
            { step: "2", label: "Mint Car", href: "/mint" },
            { step: "3", label: "Select Stage", href: "/stages" },
            { step: "4", label: "VS Race", href: "/vs" },
          ].map((s) => (
            <Link key={s.step} href={s.href} className="bg-zinc-900/50 border border-zinc-800 hover:border-orange-500/40 rounded-xl p-4 transition">
              <div className="text-orange-500 font-bold text-sm mb-1">Step {s.step}</div>
              <div className="font-semibold">{s.label}</div>
            </Link>
          ))}
        </div>
      </section>

      <section className="relative z-10 max-w-7xl mx-auto px-6 py-16 border-t border-zinc-900">
        <div className="grid md:grid-cols-3 gap-6">
          {[
            { title: "NFT Cars", desc: "MicroCarNFT on Fuji — color, speed, handling on-chain.", icon: "🏎️" },
            { title: "3D Races", desc: "Three.js + physics. Time trial or multiplayer VS.", icon: "🏁" },
            { title: "On-chain Results", desc: "RaceRegistry records winners and AVAX prizes.", icon: "❄️" },
          ].map((f) => (
            <div key={f.title} className="bg-zinc-900/40 border border-zinc-800 rounded-2xl p-6">
              <div className="text-3xl mb-3">{f.icon}</div>
              <h3 className="font-semibold mb-1">{f.title}</h3>
              <p className="text-sm text-zinc-400">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <footer className="relative z-10 border-t border-zinc-900 py-8">
        <div className="max-w-7xl mx-auto px-6 flex justify-between text-sm text-zinc-500">
          <span>Apex Circuit</span>
          <span>Avalanche Fuji</span>
        </div>
      </footer>
    </div>
  );
}

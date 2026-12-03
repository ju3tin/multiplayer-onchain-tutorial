"use client";

import Link from "next/link";
import { useAccount } from "wagmi";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import ConnectWallet from "@/components/ConnectWallet";

export default function LoginPage() {
  const { isConnected, address } = useAccount();
  const router = useRouter();

  useEffect(() => {
    if (isConnected) {
      // small delay so user sees connected state
      const t = setTimeout(() => router.push("/stages"), 600);
      return () => clearTimeout(t);
    }
  }, [isConnected, router]);

  return (
    <div className="min-h-screen bg-black text-white flex items-center justify-center relative overflow-hidden">
      <div className="fixed inset-0 bg-gradient-to-b from-zinc-950 via-black to-zinc-950" />
      <div className="fixed inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:48px_48px]" />

      <div className="relative z-10 w-full max-w-md px-6">
        <div className="text-center mb-10">
          <div className="inline-flex w-14 h-14 rounded-2xl bg-orange-500 items-center justify-center font-bold text-black text-2xl mb-4">
            A
          </div>
          <h1 className="text-3xl font-bold tracking-tight">Apex Circuit</h1>
          <p className="text-zinc-400 mt-2">Sign in to race on Avalanche Fuji</p>
        </div>

        <div className="bg-zinc-900/60 border border-zinc-800 rounded-2xl p-8 space-y-6">
          <div>
            <h2 className="text-lg font-semibold mb-1">Connect Wallet</h2>
            <p className="text-sm text-zinc-500">
              Use MetaMask or Core. Network: Fuji (43113).
            </p>
          </div>

          <div className="flex justify-center">
            <ConnectWallet className="w-full justify-center py-3 text-base" />
          </div>

          {isConnected && address && (
            <div className="text-center text-sm text-green-400">
              Connected {address.slice(0, 6)}…{address.slice(-4)}
              <br />
              <span className="text-zinc-500">Redirecting to stages…</span>
            </div>
          )}

          <div className="border-t border-zinc-800 pt-4">
            <p className="text-xs text-zinc-600 text-center mb-3">or continue without wallet</p>
            <Link
              href="/stages"
              className="block w-full py-3 text-center bg-zinc-800 hover:bg-zinc-700 rounded-xl text-sm font-medium transition"
            >
              Play as Guest
            </Link>
          </div>
        </div>

        <p className="text-center text-xs text-zinc-600 mt-6">
          <Link href="/" className="hover:text-zinc-400 transition">
            ← Back to home
          </Link>
        </p>
      </div>
    </div>
  );
}

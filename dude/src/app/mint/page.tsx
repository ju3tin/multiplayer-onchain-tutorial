"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { useAccount } from "wagmi";
import ConnectWallet from "@/components/ConnectWallet";
import { useMintCar, useTotalSupply, formatCar } from "@/hooks/useCars";
import { COLOR_MAP, COLOR_HEX, MICRO_CAR_NFT_ADDRESS, microCarNFTConfig } from "@/lib/contracts";
import { useReadContract } from "wagmi";

export default function MintPage() {
  const { address, isConnected } = useAccount();
  const [selectedColor, setSelectedColor] = useState(0);
  const { mint, isPending, isConfirming, isSuccess, error, hash } = useMintCar();
  const { data: totalSupply, refetch } = useTotalSupply();

  const total = totalSupply ? Number(totalSupply) : 0;

  useEffect(() => {
    if (isSuccess) refetch();
  }, [isSuccess, refetch]);

  const handleMint = () => {
    if (!isConnected) return;
    mint(selectedColor);
  };

  return (
    <div className="min-h-screen bg-black text-white">
      <div className="fixed inset-0 bg-gradient-to-b from-zinc-950 via-black to-zinc-950" />
      <div className="fixed inset-0 bg-[linear-gradient(to_right,#80808008_1px,transparent_1px),linear-gradient(to_bottom,#80808008_1px,transparent_1px)] bg-[size:48px_48px]" />

      <nav className="relative z-10 flex items-center justify-between px-6 py-5 max-w-3xl mx-auto border-b border-zinc-900">
        <Link href="/login" className="text-zinc-400 hover:text-white transition text-sm">
          ← Login
        </Link>
        <h1 className="font-bold text-lg">Mint Car</h1>
        <ConnectWallet />
      </nav>

      <main className="relative z-10 max-w-3xl mx-auto px-6 py-12">
        <div className="text-center mb-10">
          <p className="text-zinc-500 text-sm uppercase tracking-widest mb-2">Avalanche Fuji</p>
          <h2 className="text-3xl font-bold mb-2">Mint Your NFT Car</h2>
          <p className="text-zinc-400">
            On-chain stats · {total} cars minted
          </p>
        </div>

        {MICRO_CAR_NFT_ADDRESS === "0x0000000000000000000000000000000000000000" && (
          <div className="mb-8 p-4 rounded-xl bg-yellow-500/10 border border-yellow-500/30 text-yellow-200 text-sm">
            Set <code className="text-yellow-100">NEXT_PUBLIC_MICRO_CAR_NFT_ADDRESS</code> in{" "}
            <code>.env.local</code> after deploying MicroCarNFT to Fuji.
          </div>
        )}

        <div className="bg-zinc-900/60 border border-zinc-800 rounded-2xl p-8 mb-8">
          {/* Preview */}
          <div className="flex justify-center mb-8">
            <div
              className="w-40 h-28 rounded-2xl flex items-center justify-center text-6xl shadow-2xl"
              style={{
                background: `linear-gradient(135deg, ${COLOR_HEX[selectedColor]}44, ${COLOR_HEX[selectedColor]}11)`,
                boxShadow: `0 20px 50px ${COLOR_HEX[selectedColor]}33`,
              }}
            >
              🏎️
            </div>
          </div>

          <p className="text-center text-sm text-zinc-500 mb-4">Select color</p>
          <div className="flex justify-center gap-3 mb-8">
            {COLOR_MAP.map((name, id) => (
              <button
                key={id}
                onClick={() => setSelectedColor(id)}
                className={`w-14 h-14 rounded-xl border-2 transition ${
                  selectedColor === id ? "border-white scale-110" : "border-transparent opacity-70 hover:opacity-100"
                }`}
                style={{ backgroundColor: COLOR_HEX[id] }}
                title={name}
              />
            ))}
          </div>

          <p className="text-center text-zinc-400 text-sm mb-6">
            {COLOR_MAP[selectedColor]} · Stats rolled on-chain (topSpeed + handling)
          </p>

          <button
            onClick={handleMint}
            disabled={!isConnected || isPending || isConfirming}
            className="w-full py-4 bg-orange-500 hover:bg-orange-400 disabled:opacity-50 text-black font-bold rounded-xl text-lg transition"
          >
            {!isConnected
              ? "Connect Wallet to Mint"
              : isPending || isConfirming
              ? "Minting on Fuji…"
              : `Mint ${COLOR_MAP[selectedColor]} Car`}
          </button>

          {error && (
            <p className="mt-4 text-sm text-red-400 text-center break-all">
              {error.message?.slice(0, 140)}
            </p>
          )}

          {isSuccess && (
            <div className="mt-4 text-center space-y-2">
              <p className="text-green-400 font-medium">Car minted on Fuji</p>
              {hash && (
                <a
                  href={`https://testnet.snowtrace.io/tx/${hash}`}
                  target="_blank"
                  rel="noreferrer"
                  className="text-sm text-blue-400 hover:underline break-all"
                >
                  View on Snowtrace →
                </a>
              )}
            </div>
          )}
        </div>

        {/* Recent mints */}
        <div>
          <h3 className="text-sm font-medium text-zinc-500 uppercase tracking-wider mb-4">
            Recent cars
          </h3>
          <div className="space-y-2">
            {total === 0 && (
              <p className="text-zinc-600 text-sm">No cars yet — mint the first one.</p>
            )}
            {Array.from({ length: Math.min(total, 5) }, (_, i) => total - 1 - i)
              .filter((id) => id >= 0)
              .map((tokenId) => (
                <RecentCar key={tokenId} tokenId={tokenId} />
              ))}
          </div>
        </div>

        <div className="mt-10 flex flex-col sm:flex-row gap-3 justify-center">
          <Link
            href="/stages"
            className="px-8 py-3 bg-orange-500 hover:bg-orange-400 text-black font-bold rounded-xl text-center transition"
          >
            Select Stage →
          </Link>
          <Link
            href="/garage"
            className="px-8 py-3 bg-zinc-800 hover:bg-zinc-700 rounded-xl text-center font-medium transition"
          >
            Garage
          </Link>
        </div>
      </main>
    </div>
  );
}

function RecentCar({ tokenId }: { tokenId: number }) {
  const { data } = useReadContract({
    ...microCarNFTConfig,
    functionName: "getStats",
    args: [BigInt(tokenId)],
  });

  const stats = data as { topSpeed: number; handling: number; colorId: number } | undefined;
  if (!stats) {
    return <div className="h-14 rounded-xl bg-zinc-900/40 border border-zinc-800 animate-pulse" />;
  }

  const car = formatCar(tokenId, stats);

  return (
    <div className="flex items-center gap-3 p-3 rounded-xl bg-zinc-900/40 border border-zinc-800">
      <div
        className="w-10 h-10 rounded-lg flex items-center justify-center text-lg"
        style={{ backgroundColor: `${car.color}33` }}
      >
        🏎️
      </div>
      <div className="flex-1 min-w-0">
        <div className="text-sm font-medium truncate">{car.name}</div>
        <div className="text-xs text-zinc-500">
          SPD {stats.topSpeed}/10 · HDL {stats.handling}/10
        </div>
      </div>
      <span className="text-xs text-zinc-600">#{tokenId}</span>
    </div>
  );
}

"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { useAccount, useReadContract } from "wagmi";
import ConnectWallet from "@/components/ConnectWallet";
import PackOpening from "@/components/PackOpening";
import { useMintCar, useTotalSupply, formatCar } from "@/hooks/useCars";
import { usePlayerWins, usePlayerRacesPlayed } from "@/hooks/useRaceRegistry";
import { COLOR_MAP, COLOR_HEX, MICRO_CAR_NFT_ADDRESS, microCarNFTConfig } from "@/lib/contracts";

export default function GaragePage() {
  const { address, isConnected } = useAccount();
  const [showPack, setShowPack] = useState(false);
  const [selectedColor, setSelectedColor] = useState(0);
  const [selectedTokenId, setSelectedTokenId] = useState<number | null>(null);

  const { mint, isPending, isConfirming, isSuccess, error } = useMintCar();
  const { data: totalSupply } = useTotalSupply();
  const { data: wins } = usePlayerWins(address);
  const { data: racesPlayed } = usePlayerRacesPlayed(address);

  useEffect(() => {
    if (isSuccess) {
      const hasOpened = localStorage.getItem("apex_starter_opened");
      if (!hasOpened) setShowPack(true);
    }
  }, [isSuccess]);

  const total = totalSupply ? Number(totalSupply) : 0;
  const recentIds = Array.from({ length: Math.min(total, 8) }, (_, i) => total - 1 - i).filter((id) => id >= 0);

  const handleMint = () => {
    if (!isConnected) return;
    mint(selectedColor);
  };

  const handlePackComplete = () => {
    localStorage.setItem("apex_starter_opened", "true");
    setShowPack(false);
  };

  return (
    <>
      {showPack && (
        <PackOpening
          carName={`${COLOR_MAP[selectedColor]} Racer`}
          rarity="Common"
          color={COLOR_HEX[selectedColor]}
          onComplete={handlePackComplete}
        />
      )}

      <div className="min-h-screen bg-black text-white">
        <div className="fixed inset-0 bg-gradient-to-b from-zinc-950 via-black to-zinc-950" />

        <nav className="relative z-10 flex items-center justify-between px-6 py-5 max-w-7xl mx-auto border-b border-zinc-900">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-orange-500 flex items-center justify-center font-bold text-black">A</div>
            <span className="text-xl font-bold tracking-tight">Apex Circuit</span>
          </Link>
          <div className="flex items-center gap-3">
            <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-lg bg-zinc-900 border border-zinc-800 text-sm text-zinc-400">
              <span className="w-2 h-2 rounded-full bg-green-500" />
              Fuji Testnet
            </div>
            <ConnectWallet />
          </div>
        </nav>

        <main className="relative z-10 max-w-7xl mx-auto px-6 py-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <h1 className="text-3xl md:text-4xl font-bold mb-2">Garage</h1>
              <p className="text-zinc-400">
                {isConnected
                  ? `${Number(wins || 0)} wins · ${Number(racesPlayed || 0)} races · ${total} cars minted`
                  : "Connect wallet to mint and race"}
              </p>
            </div>
            <div className="flex gap-3">
              <Link href="/shop" className="px-5 py-2.5 bg-zinc-900 hover:bg-zinc-800 border border-zinc-700 rounded-lg text-sm font-medium transition">Buy Parts</Link>
              <Link href="/tracks" className="px-5 py-2.5 bg-zinc-900 hover:bg-zinc-800 border border-zinc-700 rounded-lg text-sm font-medium transition">Tracks</Link>
            </div>
          </div>

          {MICRO_CAR_NFT_ADDRESS === "0x0000000000000000000000000000000000000000" && (
            <div className="mb-8 p-4 rounded-xl bg-yellow-500/10 border border-yellow-500/30 text-yellow-200 text-sm">
              Contracts not configured. Deploy to Fuji and set NEXT_PUBLIC_MICRO_CAR_NFT_ADDRESS and NEXT_PUBLIC_RACE_REGISTRY_ADDRESS in .env.local
            </div>
          )}

          <div className="grid lg:grid-cols-3 gap-8">
            <div className="space-y-4">
              <h2 className="text-sm font-medium text-zinc-500 uppercase tracking-wider">Mint a Car</h2>
              <div className="bg-zinc-900/50 border border-zinc-800 rounded-2xl p-5">
                <p className="text-sm text-zinc-400 mb-4">Choose color (stats randomized on-chain)</p>
                <div className="grid grid-cols-4 gap-2 mb-5">
                  {COLOR_MAP.map((name, id) => (
                    <button
                      key={id}
                      onClick={() => setSelectedColor(id)}
                      className={`aspect-square rounded-xl border-2 transition ${selectedColor === id ? "border-white scale-105" : "border-transparent opacity-70 hover:opacity-100"}`}
                      style={{ backgroundColor: COLOR_HEX[id] }}
                      title={name}
                    />
                  ))}
                </div>
                <button
                  onClick={handleMint}
                  disabled={!isConnected || isPending || isConfirming}
                  className="w-full py-3 bg-orange-500 hover:bg-orange-400 disabled:opacity-50 text-black font-bold rounded-xl transition"
                >
                  {!isConnected ? "Connect Wallet" : isPending || isConfirming ? "Minting..." : `Mint ${COLOR_MAP[selectedColor]} Car`}
                </button>
                {error && <p className="mt-3 text-sm text-red-400 break-all">{error.message?.slice(0, 120)}</p>}
                {isSuccess && <p className="mt-3 text-sm text-green-400">Car minted on Fuji!</p>}
              </div>
            </div>

            <div>
              <h2 className="text-sm font-medium text-zinc-500 uppercase tracking-wider mb-4">Recent Cars ({total})</h2>
              <div className="space-y-3">
                {recentIds.length === 0 && <p className="text-zinc-500 text-sm">No cars minted yet.</p>}
                {recentIds.map((tokenId) => (
                  <CarCard key={tokenId} tokenId={tokenId} selected={selectedTokenId === tokenId} onSelect={() => setSelectedTokenId(tokenId)} />
                ))}
              </div>
            </div>

            <div className="space-y-4">
              <h2 className="text-sm font-medium text-zinc-500 uppercase tracking-wider">Race</h2>
              <Link href={`/race/time-trial?car=${selectedTokenId ?? 0}`} className="block p-6 rounded-2xl border border-zinc-800 bg-zinc-900/40 hover:border-orange-500/40 transition">
                <div className="text-2xl mb-2">⏱️</div>
                <h3 className="text-lg font-semibold">Time Trial</h3>
                <p className="text-sm text-zinc-500 mt-1">Solo runs and leaderboards.</p>
              </Link>
              <Link href={`/race/multiplayer?car=${selectedTokenId ?? 0}`} className="block p-6 rounded-2xl border border-zinc-800 bg-zinc-900/40 hover:border-blue-500/40 transition">
                <div className="text-2xl mb-2">🏁</div>
                <h3 className="text-lg font-semibold">Multiplayer</h3>
                <p className="text-sm text-zinc-500 mt-1">Race players. Winner takes AVAX.</p>
              </Link>
            </div>
          </div>
        </main>
      </div>
    </>
  );
}

function CarCard({ tokenId, selected, onSelect }: { tokenId: number; selected: boolean; onSelect: () => void }) {
  const { data } = useReadContract({
    ...microCarNFTConfig,
    functionName: "getStats",
    args: [BigInt(tokenId)],
  });

  const stats = data as { topSpeed: number; handling: number; colorId: number } | undefined;
  if (!stats) return <div className="p-4 rounded-xl border border-zinc-800 bg-zinc-900/30 animate-pulse h-20" />;

  const car = formatCar(tokenId, stats);

  return (
    <button
      onClick={onSelect}
      className={`w-full text-left p-4 rounded-xl border transition ${selected ? "bg-orange-500/10 border-orange-500/50" : "bg-zinc-900/50 border-zinc-800 hover:border-zinc-700"}`}
    >
      <div className="flex items-center gap-4">
        <div className="w-12 h-12 rounded-lg flex items-center justify-center text-xl" style={{ backgroundColor: `${car.color}33` }}>🏎️</div>
        <div className="flex-1 min-w-0">
          <div className="font-semibold truncate text-sm">{car.name}</div>
          <div className="text-xs text-zinc-500">SPD {stats.topSpeed}/10 · HDL {stats.handling}/10 · {car.rarity}</div>
        </div>
      </div>
    </button>
  );
}

"use client";

import { useAccount, useReadContract, useWriteContract, useWaitForTransactionReceipt } from "wagmi";
import { microCarNFTConfig, COLOR_MAP, COLOR_HEX, type CarStats } from "@/lib/contracts";
import { useMemo } from "react";

export function useTotalSupply() {
  return useReadContract({
    ...microCarNFTConfig,
    functionName: "totalSupply",
  });
}

export function useCarStats(tokenId: number | undefined) {
  return useReadContract({
    ...microCarNFTConfig,
    functionName: "getStats",
    args: tokenId !== undefined ? [BigInt(tokenId)] : undefined,
    query: { enabled: tokenId !== undefined },
  });
}

export function useCarBalance(address?: `0x${string}`) {
  return useReadContract({
    ...microCarNFTConfig,
    functionName: "balanceOf",
    args: address ? [address] : undefined,
    query: { enabled: !!address },
  });
}

export function useMintCar() {
  const { address } = useAccount();
  const { writeContract, data: hash, isPending, error } = useWriteContract();
  const { isLoading: isConfirming, isSuccess } = useWaitForTransactionReceipt({ hash });

  const mint = (colorId: number) => {
    if (!address) return;
    writeContract({
      ...microCarNFTConfig,
      functionName: "mint",
      args: [address, colorId],
    });
  };

  return {
    mint,
    hash,
    isPending,
    isConfirming,
    isSuccess,
    error,
  };
}

export function formatCar(tokenId: number, stats: CarStats) {
  return {
    id: String(tokenId),
    name: `${COLOR_MAP[stats.colorId] || "Unknown"} Racer #${tokenId}`,
    rarity: stats.topSpeed + stats.handling >= 16 ? "Epic" : stats.topSpeed + stats.handling >= 12 ? "Rare" : "Common",
    topSpeed: stats.topSpeed * 25, // scale 1-10 → display km/h-ish
    acceleration: stats.topSpeed * 8 + 20,
    handling: stats.handling * 10,
    color: COLOR_HEX[stats.colorId] || "#e17055",
    colorId: stats.colorId,
    raw: stats,
  };
}

export function usePlayerCars() {
  const { address } = useAccount();
  const { data: balance } = useCarBalance(address);
  const { data: totalSupply } = useTotalSupply();

  // Simple approach: scan tokenIds 0..totalSupply-1 and check ownership client-side
  // For production you'd use events / indexer. Fine for Fuji MVP.
  const count = totalSupply ? Number(totalSupply) : 0;

  return {
    address,
    balance: balance ? Number(balance) : 0,
    totalMinted: count,
  };
}

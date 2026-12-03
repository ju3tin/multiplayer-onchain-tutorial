"use client";

import { useWriteContract, useWaitForTransactionReceipt, useReadContract } from "wagmi";
import { raceRegistryConfig } from "@/lib/contracts";
import { parseEther } from "viem";

export function useSubmitRace() {
  const { writeContract, data: hash, isPending, error } = useWriteContract();
  const { isLoading: isConfirming, isSuccess } = useWaitForTransactionReceipt({ hash });

  const submitRace = (
    players: `0x${string}`[],
    winner: `0x${string}`,
    prizeAvax?: string // e.g. "0.01"
  ) => {
    writeContract({
      ...raceRegistryConfig,
      functionName: "submitRace",
      args: [players, winner],
      value: prizeAvax ? parseEther(prizeAvax) : undefined,
    });
  };

  return {
    submitRace,
    hash,
    isPending,
    isConfirming,
    isSuccess,
    error,
  };
}

export function usePlayerWins(address?: `0x${string}`) {
  return useReadContract({
    ...raceRegistryConfig,
    functionName: "getWins",
    args: address ? [address] : undefined,
    query: { enabled: !!address },
  });
}

export function usePlayerRacesPlayed(address?: `0x${string}`) {
  return useReadContract({
    ...raceRegistryConfig,
    functionName: "getRacesPlayed",
    args: address ? [address] : undefined,
    query: { enabled: !!address },
  });
}

export function useTotalRaces() {
  return useReadContract({
    ...raceRegistryConfig,
    functionName: "totalRaces",
  });
}

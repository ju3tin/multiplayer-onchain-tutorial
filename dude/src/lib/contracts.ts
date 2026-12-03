import { type Address } from "viem";
import microCarAbi from "@/abi/MicroCarNFT.json";
import raceAbi from "@/abi/RaceRegistry.json";
import trackAbi from "@/abi/TrackRegistry.json";
import tournamentAbi from "@/abi/TournamentRegistry.json";
import badgeAbi from "@/abi/BadgeRegistry.json";

export const MICRO_CAR_NFT_ADDRESS = (process.env.NEXT_PUBLIC_MICRO_CAR_NFT_ADDRESS ||
  "0x0000000000000000000000000000000000000000") as Address;
export const RACE_REGISTRY_ADDRESS = (process.env.NEXT_PUBLIC_RACE_REGISTRY_ADDRESS ||
  "0x0000000000000000000000000000000000000000") as Address;
export const TRACK_REGISTRY_ADDRESS = (process.env.NEXT_PUBLIC_TRACK_REGISTRY_ADDRESS ||
  "0x0000000000000000000000000000000000000000") as Address;
export const TOURNAMENT_REGISTRY_ADDRESS = (process.env.NEXT_PUBLIC_TOURNAMENT_REGISTRY_ADDRESS ||
  "0x0000000000000000000000000000000000000000") as Address;
export const BADGE_REGISTRY_ADDRESS = (process.env.NEXT_PUBLIC_BADGE_REGISTRY_ADDRESS ||
  "0x0000000000000000000000000000000000000000") as Address;

export const microCarNFTConfig = {
  address: MICRO_CAR_NFT_ADDRESS,
  abi: microCarAbi,
} as const;

export const raceRegistryConfig = {
  address: RACE_REGISTRY_ADDRESS,
  abi: raceAbi,
} as const;

export const trackRegistryConfig = {
  address: TRACK_REGISTRY_ADDRESS,
  abi: trackAbi,
} as const;

export const tournamentRegistryConfig = {
  address: TOURNAMENT_REGISTRY_ADDRESS,
  abi: tournamentAbi,
} as const;

export const badgeRegistryConfig = {
  address: BADGE_REGISTRY_ADDRESS,
  abi: badgeAbi,
} as const;

export const COLOR_MAP = ["Red", "Blue", "Green", "Yellow"] as const;
export const COLOR_HEX = ["#e74c3c", "#3498db", "#2ecc71", "#f1c40f"] as const;

export function formatCar(
  tokenId: number,
  stats: { topSpeed: number; handling: number; colorId: number }
) {
  const color = COLOR_HEX[stats.colorId] ?? COLOR_HEX[0];
  const name = `${COLOR_MAP[stats.colorId] ?? "Car"} #${tokenId}`;
  return { name, color, ...stats, tokenId };
}

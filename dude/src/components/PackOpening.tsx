"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

type PackOpeningProps = {
  carName?: string;
  rarity?: string;
  color?: string;
  onComplete?: () => void;
};

export default function PackOpening({
  carName = "Volt Rider",
  rarity = "Common",
  color = "#e17055",
  onComplete,
}: PackOpeningProps) {
  const [stage, setStage] = useState<"idle" | "ripping" | "reveal" | "done">("idle");
  const router = useRouter();

  const handleRip = () => {
    if (stage !== "idle") return;
    setStage("ripping");
    setTimeout(() => setStage("reveal"), 900);
  };

  const handleContinue = () => {
    setStage("done");
    onComplete?.();
    router.push("/garage");
  };

  if (stage === "done") return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-sm">
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:40px_40px]" />

      <div className="relative z-10 w-full max-w-md px-6">
        {stage === "idle" && (
          <div className="flex flex-col items-center">
            <p className="text-zinc-400 text-sm mb-6 tracking-widest uppercase">
              Your first car
            </p>

            <button
              onClick={handleRip}
              className="group relative w-64 h-80 cursor-pointer focus:outline-none"
            >
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-zinc-800 to-zinc-900 border-2 border-zinc-600 shadow-2xl overflow-hidden transition-transform group-hover:scale-105 duration-300">
                <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/5 to-transparent" />
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <div className="w-20 h-20 rounded-full bg-orange-500/20 border border-orange-500/40 flex items-center justify-center mb-4">
                    <span className="text-3xl">🏎️</span>
                  </div>
                  <span className="text-orange-400 font-bold tracking-widest text-sm">
                    APEX PACK
                  </span>
                  <span className="text-zinc-500 text-xs mt-1">STARTER SERIES</span>
                </div>
                <div className="absolute top-1/2 left-0 right-0 h-px bg-zinc-600/50" />
              </div>
              <div className="absolute -inset-4 rounded-3xl bg-orange-500/0 group-hover:bg-orange-500/10 blur-xl transition duration-500" />
            </button>

            <p className="mt-8 text-zinc-500 text-sm animate-pulse">
              Click the pack to rip it open
            </p>
          </div>
        )}

        {stage === "ripping" && (
          <div className="flex flex-col items-center">
            <div className="relative w-64 h-80">
              <div className="absolute inset-y-0 left-0 w-1/2 origin-right animate-[ripLeft_0.8s_ease-in_forwards]">
                <div className="h-full rounded-l-2xl bg-gradient-to-br from-zinc-800 to-zinc-900 border-2 border-r-0 border-zinc-600" />
              </div>
              <div className="absolute inset-y-0 right-0 w-1/2 origin-left animate-[ripRight_0.8s_ease-in_forwards]">
                <div className="h-full rounded-r-2xl bg-gradient-to-bl from-zinc-800 to-zinc-900 border-2 border-l-0 border-zinc-600" />
              </div>
              <div className="absolute inset-0 bg-white animate-[flash_0.4s_ease-out_forwards]" />
            </div>
          </div>
        )}

        {stage === "reveal" && (
          <div className="flex flex-col items-center">
            <div
              className="absolute w-72 h-72 rounded-full blur-3xl opacity-40"
              style={{ backgroundColor: color }}
            />

            <div className="relative w-72 rounded-2xl border border-zinc-700 bg-zinc-900/90 overflow-hidden shadow-2xl">
              <div className="h-1.5 w-full" style={{ backgroundColor: color }} />

              <div className="p-8 flex flex-col items-center">
                <div
                  className="w-40 h-24 rounded-xl flex items-center justify-center text-6xl mb-6"
                  style={{
                    background: `linear-gradient(135deg, ${color}33, ${color}11)`,
                    boxShadow: `0 0 40px ${color}44`,
                  }}
                >
                  🏎️
                </div>

                <p className="text-xs tracking-widest text-zinc-500 uppercase mb-1">
                  {rarity}
                </p>
                <h2 className="text-2xl font-bold mb-6">{carName}</h2>

                <div className="w-full grid grid-cols-3 gap-3 text-center text-sm">
                  <div className="bg-zinc-800/80 rounded-lg py-2">
                    <div className="text-zinc-500 text-xs">Speed</div>
                    <div className="font-semibold">182</div>
                  </div>
                  <div className="bg-zinc-800/80 rounded-lg py-2">
                    <div className="text-zinc-500 text-xs">Accel</div>
                    <div className="font-semibold">74</div>
                  </div>
                  <div className="bg-zinc-800/80 rounded-lg py-2">
                    <div className="text-zinc-500 text-xs">Handle</div>
                    <div className="font-semibold">68</div>
                  </div>
                </div>
              </div>
            </div>

            <button
              onClick={handleContinue}
              className="mt-10 px-8 py-3.5 bg-orange-500 hover:bg-orange-400 text-black font-bold rounded-xl transition"
            >
              Enter Garage
            </button>
          </div>
        )}
      </div>

      <style jsx>{`
        @keyframes ripLeft {
          0% { transform: rotate(0deg) translateX(0); opacity: 1; }
          100% { transform: rotate(-25deg) translateX(-80px); opacity: 0; }
        }
        @keyframes ripRight {
          0% { transform: rotate(0deg) translateX(0); opacity: 1; }
          100% { transform: rotate(25deg) translateX(80px); opacity: 0; }
        }
        @keyframes flash {
          0% { opacity: 0.9; }
          100% { opacity: 0; }
        }
      `}</style>
    </div>
  );
}

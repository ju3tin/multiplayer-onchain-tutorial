"use client";

import { useAccount, useConnect, useDisconnect, useSwitchChain } from "wagmi";
import { avalancheFuji } from "wagmi/chains";

export default function ConnectWallet({ className = "" }: { className?: string }) {
  const { address, isConnected, chainId } = useAccount();
  const { connect, connectors, isPending } = useConnect();
  const { disconnect } = useDisconnect();
  const { switchChain } = useSwitchChain();

  const short = address ? `${address.slice(0, 6)}...${address.slice(-4)}` : "";

  if (isConnected && address) {
    const wrongNetwork = chainId !== avalancheFuji.id;

    return (
      <div className={`flex items-center gap-2 ${className}`}>
        {wrongNetwork && (
          <button
            onClick={() => switchChain({ chainId: avalancheFuji.id })}
            className="px-3 py-2 bg-red-500/20 text-red-400 border border-red-500/40 rounded-lg text-sm font-medium hover:bg-red-500/30 transition"
          >
            Switch to Fuji
          </button>
        )}
        <button
          onClick={() => disconnect()}
          className="px-4 py-2 bg-zinc-900 hover:bg-zinc-800 border border-zinc-700 rounded-lg text-sm font-medium transition"
        >
          {short}
        </button>
      </div>
    );
  }

  return (
    <button
      onClick={() => connect({ connector: connectors[0] })}
      disabled={isPending}
      className={`px-5 py-2.5 bg-orange-500 hover:bg-orange-400 disabled:opacity-50 text-black font-semibold rounded-lg transition ${className}`}
    >
      {isPending ? "Connecting..." : "Connect Wallet"}
    </button>
  );
}

import { http, createConfig } from "wagmi";
import { avalancheFuji } from "wagmi/chains";
import { injected } from "@wagmi/connectors";

export const config = createConfig({
  chains: [avalancheFuji],
  connectors: [
    injected({
      shimDisconnect: true,
    }),
  ],
  transports: {
    [avalancheFuji.id]: http("https://api.avax-test.network/ext/bc/C/rpc"),
  },
  ssr: true,
});

declare module "wagmi" {
  interface Register {
    config: typeof config;
  }
}

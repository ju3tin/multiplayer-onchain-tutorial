import type { NextConfig } from "next";
import path from "path";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  // Silence multi-lockfile warning when a parent folder also has package-lock.json
  outputFileTracingRoot: path.join(__dirname),
  webpack: (config) => {
    config.resolve = config.resolve || {};
    config.resolve.alias = {
      ...config.resolve.alias,
      // Optional peers pulled by unused wallet connectors
      "@react-native-async-storage/async-storage": false,
      "pino-pretty": false,
      "@coinbase/cdp-sdk": false,
      "@base-org/account": false,
      "@coinbase/wallet-sdk": false,
      "@x402/evm/upto/client": false,
      "@x402/evm/exact/client": false,
      "@x402/core/client": false,
    };
    return config;
  },
};

export default nextConfig;

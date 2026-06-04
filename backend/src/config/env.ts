import dotenv from "dotenv";

dotenv.config();

function boolFromEnv(value: string | undefined, fallback: boolean): boolean {
  if (value === undefined) {
    return fallback;
  }

  return value.toLowerCase() === "true";
}

export const env = {
  port: Number(process.env.PORT ?? 3000),
  nodeEnv: process.env.NODE_ENV ?? "development",
  rpcHttpUrl:
    process.env.RPC_HTTP_URL ?? "https://ethereum-sepolia-rpc.publicnode.com",
  rpcWsUrl:
    process.env.RPC_WS_URL ?? "wss://ethereum-sepolia-rpc.publicnode.com",
  watchErc20Address:
    process.env.WATCH_ERC20_ADDRESS ?? "0x0000000000000000000000000000000000000000",
  watchErc20Decimals: Number(process.env.WATCH_ERC20_DECIMALS ?? 18),
  corsOrigin: process.env.CORS_ORIGIN ?? "http://localhost:5173",
  enableMockEvents: boolFromEnv(process.env.ENABLE_MOCK_EVENTS, true)
};

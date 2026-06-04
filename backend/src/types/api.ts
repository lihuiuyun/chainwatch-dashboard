export type NetworkInfo = {
  name: string;
  chainId: number;
  latestBlock: number;
};

export type WalletOverview = {
  address: string;
  isValid: boolean;
  balanceEth: string | null;
  network: {
    name: string;
    chainId: number;
  } | null;
  latestBlock: number | null;
  queriedAt: string;
};

export type TransactionStatusValue = "pending" | "success" | "failed" | "not_found";

export type TransactionStatus = {
  hash: string;
  status: TransactionStatusValue;
  blockNumber?: number;
  gasUsed?: string;
  from?: string;
  to?: string | null;
  valueEth?: string;
  queriedAt: string;
};

export type TransferEvent = {
  from: string;
  to: string;
  amount: string;
  transactionHash: string;
  blockNumber: number;
  logIndex: number;
  eventTime: string;
};

export type ErrorLogEntry = {
  id: string;
  message: string;
  code: string;
  createdAt: string;
};

export type HealthStatus = {
  backend: "ok";
  rpc: {
    connected: boolean;
    network: string;
    chainId: number;
    latestBlock: number;
  };
  websocket: {
    connected: boolean;
  };
  listener: {
    mode: "mock" | "rpc";
    running: boolean;
  };
  lastSyncAt: string;
  uptime: number;
  errorSummary: {
    count: number;
    latest?: string;
  };
};

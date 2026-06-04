# ChainWatch Architecture

## Overview
ChainWatch Dashboard is a front-end/back-end monorepo. The backend owns all blockchain RPC access, while the frontend consumes REST and Socket.IO APIs.

```text
Vue3 Dashboard
  | REST API
  v
Express API
  | Ethers.js JsonRpcProvider
  v
Sepolia HTTP RPC

Vue3 Dashboard
  ^ Socket.IO
  |
Express + Socket.IO
  ^ Ethers.js WebSocketProvider
  |
Sepolia WSS RPC / ERC20 Transfer Listener
```

## Backend
The backend exposes five API surfaces:
- Health status.
- Wallet overview.
- Transaction status.
- Recent transfer events.
- Recent error logs.

The service layer is split by responsibility:
- `chain.service.ts`: provider creation and network lookup.
- `wallet.service.ts`: address validation and balance lookup.
- `transaction.service.ts`: transaction and receipt lookup.
- `event-store.service.ts`: in-memory event cache and de-duplication.
- `event-listener.service.ts`: real or mock transfer event producer.
- `health.service.ts`: RPC, listener, uptime, and error summary.

## Frontend
The dashboard uses Vue3 and Pinia:
- `wallet.store.ts`: wallet lookup state.
- `transaction.store.ts`: transaction lookup state.
- `event.store.ts`: recent transfer event state.
- `health.store.ts`: backend/RPC/socket status and errors.

The page is a compact operational dashboard, not a landing page.

## Read-Only Boundary
V1 is intentionally read-only:
- No transaction sending.
- No wallet signatures.
- No private key handling.
- No seed phrase handling.
- No custody or asset management.

This keeps the security boundary clear while still demonstrating Web3 backend integration.

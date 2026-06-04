# ChainWatch Dashboard

ChainWatch Dashboard is a read-only Web3 data monitoring platform built with Vue3, Node.js, TypeScript, and Ethers.js. It targets Sepolia and demonstrates wallet lookup, transaction status lookup, ERC20 `Transfer` event monitoring, Socket.IO live updates, and backend health checks.

This is an independent portfolio project designed to show full-stack Web3 integration skills.

## Preview
![ChainWatch desktop dashboard](docs/screenshots/dashboard-desktop.png)

![ChainWatch mobile dashboard](docs/screenshots/dashboard-mobile.png)

## Features
- Wallet overview: validate an Ethereum address, query ETH balance, network, latest block, and query time.
- Transaction lookup: inspect transaction status, block number, gas used, sender, recipient, and value.
- ERC20 event monitoring: track recent `Transfer` events with de-duplication by transaction hash and log index.
- Live updates: push transfer and health updates from the backend to the dashboard with Socket.IO.
- Health monitoring: display backend, RPC, listener, socket, latest block, sync time, and error summary.
- Read-only security boundary: no private keys, no signing requests, no custody, and no transaction sending.

## Tech Stack
- Frontend: Vue3, TypeScript, Vite, Pinia, Socket.IO client, lucide-vue-next.
- Backend: Node.js, Express, TypeScript, Ethers.js v6, Socket.IO.
- Tests: Vitest and Supertest.
- Network: Sepolia.

## Project Structure
```text
backend/   Node.js REST API, Ethers.js services, Socket.IO server
frontend/  Vue3 dashboard and Pinia stores
docs/      Architecture and API documentation
```

## Setup
Install dependencies:

```bash
npm install
npm run install:all
```

Create backend environment file:

```bash
cp backend/.env.example backend/.env
```

The default `.env.example` uses public Sepolia RPC endpoints and mock event mode:

```env
ENABLE_MOCK_EVENTS=true
```

Mock mode emits demo transfer events every few seconds. To listen to a real ERC20 contract, set `ENABLE_MOCK_EVENTS=false`, provide HTTP/WSS RPC URLs, and configure `WATCH_ERC20_ADDRESS`.

## Development
Start backend and frontend together:

```bash
npm run dev
```

Backend: `http://localhost:3000`  
Frontend: `http://localhost:5173`

Run tests:

```bash
npm test
```

Build both apps:

```bash
npm run build
```

## API
- `GET /api/health`
- `GET /api/wallet/:address`
- `GET /api/transactions/:hash`
- `GET /api/events/transfers`
- `GET /api/logs/errors`

See [docs/api.md](docs/api.md) for response examples.

## Security Notes
- RPC URLs are read from backend environment variables and are not exposed through frontend code.
- Wallet addresses are validated with Ethers.js before chain queries.
- Transaction hashes are validated as `0x` plus 64 hex characters.
- The event cache prevents duplicate logs by `transactionHash + logIndex`.
- V1 never accepts, stores, or displays private keys.

## Resume Description
**ChainWatch Dashboard | Vue3 + Node.js + Ethers.js Web3 Data Monitoring Platform**

- Built a full-stack Web3 dashboard with Vue3, TypeScript, Vite, and Pinia to display wallet balances, transaction statuses, ERC20 Transfer events, and system health.
- Designed Node.js, Express, and TypeScript REST APIs that wrap Ethers.js services for Sepolia wallet validation, balance lookup, transaction receipt lookup, and network status checks.
- Implemented smart contract event monitoring with Ethers.js WebSocketProvider and pushed live chain events to the dashboard through Socket.IO.
- Added standardized error handling, RPC configuration management, address/hash validation, duplicate event prevention, and read-only security boundaries.

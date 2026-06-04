# ChainWatch API

Base URL: `http://localhost:3000/api`

## `GET /health`
Returns backend, RPC, listener, socket, uptime, and error summary.

```json
{
  "backend": "ok",
  "rpc": {
    "connected": true,
    "network": "sepolia",
    "chainId": 11155111,
    "latestBlock": 10986488
  },
  "websocket": {
    "connected": true
  },
  "listener": {
    "mode": "mock",
    "running": true
  },
  "lastSyncAt": "2026-06-04T10:12:00.000Z",
  "uptime": 42,
  "errorSummary": {
    "count": 0
  }
}
```

## `GET /wallet/:address`
Returns address validity, balance, network, latest block, and query time.

```json
{
  "address": "0x742d35Cc6634C0532925a3b844Bc454e4438f44e",
  "isValid": true,
  "balanceEth": "1.25",
  "network": {
    "name": "sepolia",
    "chainId": 11155111
  },
  "latestBlock": 10986488,
  "queriedAt": "2026-06-04T10:12:00.000Z"
}
```

## `GET /transactions/:hash`
Returns transaction state.

```json
{
  "hash": "0xaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa",
  "status": "success",
  "blockNumber": 123,
  "gasUsed": "21000",
  "from": "0x1111111111111111111111111111111111111111",
  "to": "0x2222222222222222222222222222222222222222",
  "valueEth": "2.0",
  "queriedAt": "2026-06-04T10:12:00.000Z"
}
```

Statuses:
- `pending`: transaction exists and receipt is missing.
- `success`: receipt status is `1`.
- `failed`: receipt status is `0`.
- `not_found`: transaction and receipt are both missing.

Malformed hashes return:

```json
{
  "error": {
    "code": "BAD_REQUEST",
    "message": "Invalid transaction hash"
  }
}
```

## `GET /events/transfers`
Returns recent ERC20 Transfer events.

```json
[
  {
    "from": "0x1111111111111111111111111111111111111111",
    "to": "0x2222222222222222222222222222222222222222",
    "amount": "10.0",
    "transactionHash": "0xbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb",
    "blockNumber": 99,
    "logIndex": 3,
    "eventTime": "2026-06-04T10:12:00.000Z"
  }
]
```

## `GET /logs/errors`
Returns recent backend errors.

```json
[
  {
    "id": "err_1",
    "code": "RPC_ERROR",
    "message": "RPC request failed",
    "createdAt": "2026-06-04T10:12:00.000Z"
  }
]
```

## Socket.IO Events
Backend emits:
- `transfer:new`
- `health:updated`
- `error:new`

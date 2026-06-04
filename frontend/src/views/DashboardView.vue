<template>
  <main class="dashboard-shell">
    <header class="topbar">
      <div>
        <p class="eyebrow">Sepolia Monitor</p>
        <h1>ChainWatch Dashboard</h1>
      </div>
      <div class="topbar-status">
        <span :class="['dot', healthStore.status?.rpc.connected ? 'dot-ok' : 'dot-warn']"></span>
        <span>{{ healthStore.status?.rpc.network ?? "sepolia" }}</span>
        <strong>#{{ formatNumber(healthStore.status?.rpc.latestBlock) }}</strong>
      </div>
    </header>

    <section class="summary-strip" aria-label="System summary">
      <div>
        <span>Backend</span>
        <strong>{{ healthStore.status?.backend ?? "ok" }}</strong>
      </div>
      <div>
        <span>RPC</span>
        <strong>{{ healthStore.status?.rpc.connected ? "connected" : "offline" }}</strong>
      </div>
      <div>
        <span>Socket</span>
        <strong>{{ healthStore.socketConnected ? "connected" : "waiting" }}</strong>
      </div>
      <div>
        <span>Events</span>
        <strong>{{ eventStore.transfers.length }}</strong>
      </div>
    </section>

    <div class="dashboard-grid">
      <WalletOverviewCard />
      <TransactionQueryCard />
      <TransferEventTable />
      <HealthStatusPanel />
      <ErrorLogPanel />
    </div>
  </main>
</template>

<script setup lang="ts">
import { onMounted, onUnmounted } from "vue";
import ErrorLogPanel from "../components/ErrorLogPanel.vue";
import HealthStatusPanel from "../components/HealthStatusPanel.vue";
import TransactionQueryCard from "../components/TransactionQueryCard.vue";
import TransferEventTable from "../components/TransferEventTable.vue";
import WalletOverviewCard from "../components/WalletOverviewCard.vue";
import { connectDashboardSocket } from "../sockets/socket";
import { useEventStore } from "../stores/event.store";
import { useHealthStore } from "../stores/health.store";
import { useWalletStore } from "../stores/wallet.store";
import { formatNumber } from "../utils/format";

const eventStore = useEventStore();
const healthStore = useHealthStore();
const walletStore = useWalletStore();

let healthTimer: number | undefined;

onMounted(async () => {
  connectDashboardSocket();
  await Promise.all([
    healthStore.loadHealth(),
    eventStore.loadTransfers(),
    walletStore.lookupWallet()
  ]);

  healthTimer = window.setInterval(() => {
    healthStore.loadHealth();
  }, 15000);
});

onUnmounted(() => {
  if (healthTimer) {
    window.clearInterval(healthTimer);
  }
});
</script>

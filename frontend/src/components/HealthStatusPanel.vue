<template>
  <section class="panel">
    <div class="panel-header">
      <div>
        <p class="eyebrow">System</p>
        <h2>Health Status</h2>
      </div>
      <Activity class="panel-icon" :size="22" />
    </div>

    <div class="status-stack">
      <div class="status-line">
        <span>Backend</span>
        <strong class="status-pill success">{{ healthStore.status?.backend ?? "unknown" }}</strong>
      </div>
      <div class="status-line">
        <span>RPC</span>
        <strong :class="['status-pill', healthStore.status?.rpc.connected ? 'success' : 'danger']">
          {{ healthStore.status?.rpc.connected ? "connected" : "offline" }}
        </strong>
      </div>
      <div class="status-line">
        <span>Socket</span>
        <strong :class="['status-pill', healthStore.socketConnected ? 'success' : 'warning']">
          {{ healthStore.socketConnected ? "connected" : "waiting" }}
        </strong>
      </div>
      <div class="status-line">
        <span>Listener</span>
        <strong class="status-pill neutral">{{ healthStore.status?.listener.mode ?? "mock" }}</strong>
      </div>
    </div>

    <div class="detail-grid single">
      <div>
        <span>Network</span>
        <strong>{{ healthStore.status?.rpc.network ?? "-" }}</strong>
      </div>
      <div>
        <span>Chain ID</span>
        <strong>{{ healthStore.status?.rpc.chainId ?? "-" }}</strong>
      </div>
      <div>
        <span>Latest Block</span>
        <strong>{{ formatNumber(healthStore.status?.rpc.latestBlock) }}</strong>
      </div>
      <div>
        <span>Last Sync</span>
        <strong>{{ formatDateTime(healthStore.status?.lastSyncAt) }}</strong>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { Activity } from "lucide-vue-next";
import { useHealthStore } from "../stores/health.store";
import { formatDateTime, formatNumber } from "../utils/format";

const healthStore = useHealthStore();
</script>

<template>
  <section class="panel">
    <div class="panel-header">
      <div>
        <p class="eyebrow">Errors</p>
        <h2>Recent Logs</h2>
      </div>
      <ShieldAlert class="panel-icon" :size="22" />
    </div>

    <ul class="error-list">
      <li v-for="entry in healthStore.errors" :key="entry.id">
        <span class="status-pill danger">{{ entry.code }}</span>
        <div>
          <strong>{{ entry.message }}</strong>
          <small>{{ formatDateTime(entry.createdAt) }}</small>
        </div>
      </li>
      <li v-if="healthStore.errors.length === 0" class="empty-log">
        <span class="status-pill success">clean</span>
        <div>
          <strong>No recent errors</strong>
          <small>Current session</small>
        </div>
      </li>
    </ul>
  </section>
</template>

<script setup lang="ts">
import { ShieldAlert } from "lucide-vue-next";
import { useHealthStore } from "../stores/health.store";
import { formatDateTime } from "../utils/format";

const healthStore = useHealthStore();
</script>

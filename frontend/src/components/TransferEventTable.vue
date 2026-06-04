<template>
  <section class="panel panel-wide">
    <div class="panel-header">
      <div>
        <p class="eyebrow">ERC20 Transfer</p>
        <h2>Live Contract Events</h2>
      </div>
      <RadioTower class="panel-icon" :size="22" />
    </div>

    <div class="table-wrap">
      <table>
        <thead>
          <tr>
            <th>From</th>
            <th>To</th>
            <th>Amount</th>
            <th>Tx Hash</th>
            <th>Block</th>
            <th>Time</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="event in eventStore.transfers" :key="`${event.transactionHash}:${event.logIndex}`">
            <td>{{ shortAddress(event.from) }}</td>
            <td>{{ shortAddress(event.to) }}</td>
            <td class="amount">{{ event.amount }}</td>
            <td>{{ shortAddress(event.transactionHash) }}</td>
            <td>{{ formatNumber(event.blockNumber) }}</td>
            <td>{{ formatDateTime(event.eventTime) }}</td>
          </tr>
          <tr v-if="eventStore.transfers.length === 0">
            <td colspan="6" class="empty-cell">No transfer events</td>
          </tr>
        </tbody>
      </table>
    </div>
  </section>
</template>

<script setup lang="ts">
import { RadioTower } from "lucide-vue-next";
import { useEventStore } from "../stores/event.store";
import { formatDateTime, formatNumber, shortAddress } from "../utils/format";

const eventStore = useEventStore();
</script>

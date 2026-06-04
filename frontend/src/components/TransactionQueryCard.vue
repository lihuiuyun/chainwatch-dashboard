<template>
  <section class="panel">
    <div class="panel-header">
      <div>
        <p class="eyebrow">Transaction</p>
        <h2>Status Lookup</h2>
      </div>
      <ReceiptText class="panel-icon" :size="22" />
    </div>

    <form class="query-row" @submit.prevent="transactionStore.lookupTransaction">
      <input
        v-model="transactionStore.hash"
        class="input"
        autocomplete="off"
        spellcheck="false"
        placeholder="0x..."
        aria-label="Transaction hash"
      />
      <button class="button" type="submit" :disabled="transactionStore.loading">
        <Search :size="17" />
        <span>{{ transactionStore.loading ? "Checking" : "Query" }}</span>
      </button>
    </form>

    <p v-if="transactionStore.error" class="error-text">{{ transactionStore.error }}</p>

    <div class="status-line">
      <span>Status</span>
      <strong :class="['status-pill', statusClass]">
        {{ transactionStore.result?.status ?? "none" }}
      </strong>
    </div>

    <div class="detail-grid">
      <div>
        <span>Block</span>
        <strong>{{ formatNumber(transactionStore.result?.blockNumber) }}</strong>
      </div>
      <div>
        <span>Gas Used</span>
        <strong>{{ transactionStore.result?.gasUsed ?? "-" }}</strong>
      </div>
      <div>
        <span>From</span>
        <strong>{{ shortAddress(transactionStore.result?.from) }}</strong>
      </div>
      <div>
        <span>To</span>
        <strong>{{ shortAddress(transactionStore.result?.to) }}</strong>
      </div>
      <div>
        <span>Value</span>
        <strong>{{ transactionStore.result?.valueEth ?? "-" }}</strong>
      </div>
      <div>
        <span>Queried</span>
        <strong>{{ formatDateTime(transactionStore.result?.queriedAt) }}</strong>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { computed } from "vue";
import { ReceiptText, Search } from "lucide-vue-next";
import { useTransactionStore } from "../stores/transaction.store";
import { formatDateTime, formatNumber, shortAddress } from "../utils/format";

const transactionStore = useTransactionStore();

const statusClass = computed(() => {
  if (transactionStore.result?.status === "success") return "success";
  if (transactionStore.result?.status === "failed") return "danger";
  if (transactionStore.result?.status === "pending") return "warning";
  return "neutral";
});
</script>

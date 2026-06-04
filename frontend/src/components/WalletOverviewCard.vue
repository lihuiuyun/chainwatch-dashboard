<template>
  <section class="panel">
    <div class="panel-header">
      <div>
        <p class="eyebrow">Wallet</p>
        <h2>Address Overview</h2>
      </div>
      <Wallet class="panel-icon" :size="22" />
    </div>

    <form class="query-row" @submit.prevent="walletStore.lookupWallet">
      <input
        v-model="walletStore.address"
        class="input"
        autocomplete="off"
        spellcheck="false"
        aria-label="Wallet address"
      />
      <button class="button" type="submit" :disabled="walletStore.loading">
        <Search :size="17" />
        <span>{{ walletStore.loading ? "Checking" : "Query" }}</span>
      </button>
    </form>

    <p v-if="walletStore.error" class="error-text">{{ walletStore.error }}</p>

    <div class="metric-grid">
      <div class="metric">
        <span>Valid</span>
        <strong>{{ walletStore.result?.isValid ? "Yes" : "No" }}</strong>
      </div>
      <div class="metric">
        <span>ETH Balance</span>
        <strong>{{ walletStore.result?.balanceEth ?? "-" }}</strong>
      </div>
      <div class="metric">
        <span>Network</span>
        <strong>{{ walletStore.result?.network?.name ?? "-" }}</strong>
      </div>
      <div class="metric">
        <span>Latest Block</span>
        <strong>{{ formatNumber(walletStore.result?.latestBlock) }}</strong>
      </div>
    </div>

    <div class="detail-row">
      <span>Queried</span>
      <strong>{{ formatDateTime(walletStore.result?.queriedAt) }}</strong>
    </div>
  </section>
</template>

<script setup lang="ts">
import { Search, Wallet } from "lucide-vue-next";
import { useWalletStore } from "../stores/wallet.store";
import { formatDateTime, formatNumber } from "../utils/format";

const walletStore = useWalletStore();
</script>

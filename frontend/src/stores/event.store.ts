import { defineStore } from "pinia";
import { ref } from "vue";
import { fetchTransferEvents } from "../api/health.api";
import type { TransferEvent } from "../api/types";

export const useEventStore = defineStore("events", () => {
  const transfers = ref<TransferEvent[]>([]);
  const loading = ref(false);
  const error = ref("");

  async function loadTransfers() {
    loading.value = true;
    error.value = "";

    try {
      transfers.value = await fetchTransferEvents();
    } catch (caughtError) {
      error.value = caughtError instanceof Error ? caughtError.message : "Event load failed";
    } finally {
      loading.value = false;
    }
  }

  function addTransfer(event: TransferEvent) {
    const key = `${event.transactionHash}:${event.logIndex}`;
    const exists = transfers.value.some(
      (transfer) => `${transfer.transactionHash}:${transfer.logIndex}` === key
    );

    if (!exists) {
      transfers.value = [event, ...transfers.value].slice(0, 50);
    }
  }

  return {
    transfers,
    loading,
    error,
    loadTransfers,
    addTransfer
  };
});

import { defineStore } from "pinia";
import { ref } from "vue";
import { fetchTransactionStatus } from "../api/transaction.api";
import type { TransactionStatus } from "../api/types";

export const useTransactionStore = defineStore("transaction", () => {
  const hash = ref("");
  const result = ref<TransactionStatus | null>(null);
  const loading = ref(false);
  const error = ref("");

  async function lookupTransaction() {
    loading.value = true;
    error.value = "";

    try {
      result.value = await fetchTransactionStatus(hash.value);
    } catch (caughtError) {
      error.value =
        caughtError instanceof Error ? caughtError.message : "Transaction lookup failed";
    } finally {
      loading.value = false;
    }
  }

  return {
    hash,
    result,
    loading,
    error,
    lookupTransaction
  };
});

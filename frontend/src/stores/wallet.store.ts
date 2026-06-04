import { defineStore } from "pinia";
import { ref } from "vue";
import { fetchWalletOverview } from "../api/wallet.api";
import type { WalletOverview } from "../api/types";

export const useWalletStore = defineStore("wallet", () => {
  const address = ref("0x742d35Cc6634C0532925a3b844Bc454e4438f44e");
  const result = ref<WalletOverview | null>(null);
  const loading = ref(false);
  const error = ref("");

  async function lookupWallet() {
    loading.value = true;
    error.value = "";

    try {
      result.value = await fetchWalletOverview(address.value);
    } catch (caughtError) {
      error.value = caughtError instanceof Error ? caughtError.message : "Wallet lookup failed";
    } finally {
      loading.value = false;
    }
  }

  return {
    address,
    result,
    loading,
    error,
    lookupWallet
  };
});

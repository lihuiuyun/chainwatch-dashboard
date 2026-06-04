import { defineStore } from "pinia";
import { ref } from "vue";
import { fetchErrorLogs, fetchHealthStatus } from "../api/health.api";
import type { ErrorLogEntry, HealthStatus } from "../api/types";

export const useHealthStore = defineStore("health", () => {
  const status = ref<HealthStatus | null>(null);
  const errors = ref<ErrorLogEntry[]>([]);
  const socketConnected = ref(false);
  const loading = ref(false);
  const error = ref("");

  async function loadHealth() {
    loading.value = true;
    error.value = "";

    try {
      status.value = await fetchHealthStatus();
      errors.value = await fetchErrorLogs();
    } catch (caughtError) {
      error.value = caughtError instanceof Error ? caughtError.message : "Health check failed";
    } finally {
      loading.value = false;
    }
  }

  function setHealth(nextStatus: HealthStatus) {
    status.value = nextStatus;
  }

  function addError(entry: ErrorLogEntry) {
    errors.value = [entry, ...errors.value].slice(0, 25);
  }

  return {
    status,
    errors,
    socketConnected,
    loading,
    error,
    loadHealth,
    setHealth,
    addError
  };
});

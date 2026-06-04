export function normalizeAddressInput(address: string): string {
  return address.trim();
}

export function isTransactionHash(hash: string): boolean {
  return /^0x[A-Fa-f0-9]{64}$/.test(hash);
}

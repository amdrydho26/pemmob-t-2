// ============================================================
// services/networkService.ts
// Wrapper untuk @react-native-community/netinfo
// Menyediakan utilitas cek koneksi internet
// ============================================================

import NetInfo, { NetInfoState } from "@react-native-community/netinfo";

/**
 * Cek apakah perangkat saat ini terhubung ke internet.
 * Returns true jika connected dan reachable.
 */
export async function isConnected(): Promise<boolean> {
  try {
    const state = await NetInfo.fetch();
    return !!(state.isConnected && state.isInternetReachable !== false);
  } catch (error) {
    console.warn("[networkService] isConnected error:", error);
    return false;
  }
}

/**
 * Subscribe perubahan status koneksi.
 * Returns unsubscribe function.
 */
export function subscribeToNetworkChanges(
  callback: (isOnline: boolean) => void
): () => void {
  const unsubscribe = NetInfo.addEventListener((state: NetInfoState) => {
    const online = !!(
      state.isConnected && state.isInternetReachable !== false
    );
    callback(online);
  });

  return unsubscribe;
}

/**
 * Fetch current network state lengkap.
 */
export async function getNetworkState(): Promise<NetInfoState> {
  return NetInfo.fetch();
}

export default {
  isConnected,
  subscribeToNetworkChanges,
  getNetworkState,
};

import type { BrowserProvider, Network } from "ethers";

import networksJson from "@/lib/networks.json";

interface NetworkMetadata {
  name: string;
  nativeCurrency: {
    name: string;
    symbol: string;
  };
}

const Networks = networksJson as Record<string, NetworkMetadata>;

interface NetworkInfo {
  chainId: string;
  chainName: string;
  tokenName: string;
  tokenSymbol: string;
}

interface WalletState {
  isConnected: boolean;
  account: string;
  networkInfo: NetworkInfo | null;
  balance: string | null;
  clientHasWallet: boolean;
}

interface EthereumProvider {
  request(args: { method: string; params?: readonly unknown[] }): Promise<unknown>;
  on(event: string, listener: (...args: unknown[]) => void): void;
  removeListener(event: string, listener: (...args: unknown[]) => void): void;
}

declare global {
  interface Window {
    ethereum?: EthereumProvider;
  }
}

const state: WalletState = {
  isConnected: false,
  account: "",
  networkInfo: null,
  balance: null,
  clientHasWallet: true,
};

const listeners = new Set<() => void>();

const emit = (): void => {
  for (const listener of listeners) {
    listener();
  }
};

export const getWalletState = (): Readonly<WalletState> => state;

export const subscribeWallet = (listener: () => void): (() => void) => {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
};

let provider: BrowserProvider | null = null;
let listenersAttached = false;
// Counts account changes, network changes and disconnects. A setup that started before the latest
// one is out of date: its result and its error are ignored.
let walletChanges = 0;

// The wallet keeps giving this site access after "Disconnect". So the visitor's choice is
// remembered here, and the next page load does not connect again.
const DISCONNECTED_STORAGE_KEY = "walletDisconnected";

const setDisconnectedByVisitor = (disconnected: boolean): void => {
  try {
    if (disconnected) {
      localStorage.setItem(DISCONNECTED_STORAGE_KEY, "true");
    } else {
      localStorage.removeItem(DISCONNECTED_STORAGE_KEY);
    }
  } catch {
    // Storage can be unavailable (private mode); the button still works on this page.
  }
};

const isDisconnectedByVisitor = (): boolean => {
  try {
    return localStorage.getItem(DISCONNECTED_STORAGE_KEY) !== null;
  } catch {
    return false;
  }
};

const getNetworkInfo = (chain: Network): NetworkInfo => {
  const meta = Networks[String(chain.chainId)];
  return {
    chainId: String(chain.chainId),
    chainName: meta?.name ?? chain.name,
    tokenName: meta?.nativeCurrency.name ?? "unknown",
    tokenSymbol: meta?.nativeCurrency.symbol ?? "???",
  };
};

const handleAccountsChanged = async (accounts: unknown): Promise<void> => {
  if ((accounts as string[]).length === 0) {
    await resetWallet();
  } else {
    await refreshWallet();
  }
};

const refreshWallet = async (): Promise<void> => {
  walletChanges++;
  try {
    await setupProvider();
  } catch (error) {
    console.error("Error refreshing wallet:", error);
    await resetWallet();
  }
};

const attachListeners = (): void => {
  if (listenersAttached || !window.ethereum) return;
  window.ethereum.on("accountsChanged", handleAccountsChanged);
  window.ethereum.on("chainChanged", refreshWallet);
  listenersAttached = true;
};

const detachListeners = (): void => {
  if (!listenersAttached || !window.ethereum) return;
  window.ethereum.removeListener("accountsChanged", handleAccountsChanged);
  window.ethereum.removeListener("chainChanged", refreshWallet);
  listenersAttached = false;
};

const setupProvider = async (): Promise<void> => {
  if (!window.ethereum) return;
  const changesAtStart = walletChanges;
  try {
    // Loaded here so that visitors who never connect a wallet don't download ethers.
    const { BrowserProvider, formatEther } = await import("ethers");
    const newProvider = new BrowserProvider(window.ethereum);
    const accounts = (await newProvider.send("eth_requestAccounts", [])) as string[];
    const account = accounts[0] ?? "";
    const network = await newProvider.getNetwork();
    const balance = formatEther(await newProvider.getBalance(account));
    if (changesAtStart !== walletChanges) return;

    provider = newProvider;
    state.isConnected = true;
    state.account = account;
    state.networkInfo = getNetworkInfo(network);
    state.balance = balance;
  } catch (error) {
    if (changesAtStart !== walletChanges) return;
    throw error;
  }
  attachListeners();
  emit();
};

export const connectWallet = async (): Promise<boolean> => {
  if (window.ethereum) {
    state.clientHasWallet = true;
    try {
      await setupProvider();
      if (state.isConnected) setDisconnectedByVisitor(false);
      return state.isConnected;
    } catch (error) {
      console.error("Error connecting wallet:", error);
      return false;
    }
  }
  state.clientHasWallet = false;
  emit();
  return false;
};

const resetWallet = async (): Promise<void> => {
  walletChanges++;
  detachListeners();
  try {
    await provider?.destroy();
  } catch (error) {
    console.error("Error destroying provider:", error);
  }
  provider = null;
  state.isConnected = false;
  state.account = "";
  state.networkInfo = null;
  state.balance = null;
  emit();
};

export const disconnectWallet = async (): Promise<void> => {
  setDisconnectedByVisitor(true);
  await resetWallet();
};

export const checkConnection = async (): Promise<void> => {
  if (!window.ethereum || isDisconnectedByVisitor()) return;
  try {
    const accounts = (await window.ethereum.request({
      method: "eth_accounts",
    })) as string[];
    if (accounts.length > 0) {
      await setupProvider();
    }
  } catch (error) {
    console.error("Error checking connection:", error);
  }
};

export const shortenAddress = (address: string): string =>
  address ? `${address.slice(0, 6)}...${address.slice(-4)}` : "";

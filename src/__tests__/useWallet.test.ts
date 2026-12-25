import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const ALICE = "0xA11ce00000000000000000000000000000000001";
const BOB = "0xB0b0000000000000000000000000000000000002";

// The fake browser wallet. Each test changes what it answers.
const wallet = {
  accounts: [] as string[],
  chainId: 1n,
  getBalance: vi.fn<(account: string) => Promise<bigint>>(),
};

vi.mock("ethers", () => ({
  BrowserProvider: class {
    send = async () => wallet.accounts;
    getNetwork = async () => ({ chainId: wallet.chainId, name: "unlisted" });
    getBalance = (account: string) => wallet.getBalance(account);
    destroy = () => {};
  },
  formatEther: (wei: bigint) => String(Number(wei) / 1e18),
}));

const DISCONNECTED = { isConnected: false, account: "", networkInfo: null, balance: null };

describe("wallet", () => {
  let useWallet: typeof import("@/utils/useWallet");
  let events: Map<string, (...args: unknown[]) => unknown>;
  // What the visitor sees: the state at the last time the button was drawn.
  let shown: ReturnType<typeof useWallet.getWalletState>;

  // Returns the listener's promise, so a test fails when the listener rejects.
  const fire = async (event: string, ...args: unknown[]) => events.get(event)?.(...args);

  const connect = async () => {
    expect(await useWallet.connectWallet()).toBe(true);
    expect(shown).toMatchObject({ isConnected: true, account: ALICE, balance: "2" });
  };

  // Starts with a fresh module, like every page load. The browser's storage stays.
  const loadPage = async () => {
    vi.resetModules();
    useWallet = await import("@/utils/useWallet");
    const draw = () => {
      shown = { ...useWallet.getWalletState() };
    };
    draw();
    useWallet.subscribeWallet(draw);
  };

  beforeEach(async () => {
    wallet.accounts = [ALICE];
    wallet.chainId = 1n;
    wallet.getBalance.mockReset().mockResolvedValue(2n * 10n ** 18n);
    events = new Map();
    vi.stubGlobal("window", {
      ethereum: {
        request: async () => wallet.accounts,
        on: (event: string, listener: () => void) => events.set(event, listener),
        removeListener: (event: string) => events.delete(event),
      },
    });
    const stored = new Map<string, string>();
    vi.stubGlobal("localStorage", {
      getItem: (key: string) => stored.get(key) ?? null,
      setItem: (key: string, value: string) => stored.set(key, value),
      removeItem: (key: string) => stored.delete(key),
    });
    vi.spyOn(console, "error").mockImplementation(() => {});
    await loadPage();
  });

  afterEach(() => {
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
  });

  it("reports a browser without a wallet", async () => {
    vi.stubGlobal("window", {});
    expect(await useWallet.connectWallet()).toBe(false);
    expect(shown).toMatchObject({ ...DISCONNECTED, clientHasWallet: false });
  });

  it("shows the account, network and balance after connecting", async () => {
    await connect();
    expect(shown.networkInfo).toMatchObject({ chainId: "1", tokenSymbol: "ETH" });
  });

  it("connects on load only when the site already has access to an account", async () => {
    wallet.accounts = [];
    await useWallet.checkConnection();
    expect(useWallet.getWalletState()).toMatchObject(DISCONNECTED);

    wallet.accounts = [ALICE];
    await useWallet.checkConnection();
    expect(shown).toMatchObject({ isConnected: true, account: ALICE });
  });

  it("stays disconnected when the balance can't be read while connecting", async () => {
    wallet.getBalance.mockRejectedValue(new Error("RPC down"));
    expect(await useWallet.connectWallet()).toBe(false);
    expect(useWallet.getWalletState()).toMatchObject(DISCONNECTED);
  });

  it("connects when a second click fails while the first request is still open", async () => {
    const slow = Promise.withResolvers<bigint>();
    wallet.getBalance.mockReturnValueOnce(slow.promise);
    const firstClick = useWallet.connectWallet();
    await vi.waitFor(() => expect(wallet.getBalance).toHaveBeenCalledTimes(1));

    wallet.getBalance.mockRejectedValueOnce(new Error("request already pending"));
    expect(await useWallet.connectWallet()).toBe(false);
    slow.resolve(2n * 10n ** 18n);
    expect(await firstClick).toBe(true);
    expect(shown).toMatchObject({ isConnected: true, account: ALICE, balance: "2" });
  });

  it("shows the new account after an account change", async () => {
    await connect();
    wallet.accounts = [BOB];
    wallet.getBalance.mockResolvedValue(5n * 10n ** 18n);
    await fire("accountsChanged", [BOB]);
    expect(shown).toMatchObject({ isConnected: true, account: BOB, balance: "5" });
  });

  it("shows the new network after a network change", async () => {
    await connect();
    wallet.chainId = 137n;
    await fire("chainChanged", "0x89");
    expect(shown.networkInfo).toMatchObject({ chainId: "137" });
  });

  it.each([
    ["accountsChanged", [BOB]],
    ["chainChanged", "0x89"],
  ])("disconnects when the balance can't be read after %s", async (event, value) => {
    await connect();
    wallet.getBalance.mockRejectedValue(new Error("RPC down"));
    await fire(event, value);
    expect(shown).toMatchObject(DISCONNECTED);
    expect(events.size).toBe(0);
  });

  it("disconnects when the wallet removes the last account", async () => {
    await connect();
    await fire("accountsChanged", []);
    expect(shown).toMatchObject(DISCONNECTED);
  });

  it("clears everything and stops listening on disconnect", async () => {
    await connect();
    await useWallet.disconnectWallet();
    expect(shown).toMatchObject(DISCONNECTED);
    expect(events.size).toBe(0);
  });

  it("stays disconnected on the next page load after the visitor disconnects", async () => {
    await connect();
    await useWallet.disconnectWallet();

    await loadPage();
    await useWallet.checkConnection();
    expect(shown).toMatchObject(DISCONNECTED);
  });

  it("remembers the disconnect when an older click is answered after it", async () => {
    const slow = Promise.withResolvers<bigint>();
    wallet.getBalance.mockReturnValueOnce(slow.promise);
    const firstClick = useWallet.connectWallet();
    await vi.waitFor(() => expect(wallet.getBalance).toHaveBeenCalledTimes(1));
    await connect();
    await useWallet.disconnectWallet();
    slow.resolve(1n);
    expect(await firstClick).toBe(false);

    await loadPage();
    await useWallet.checkConnection();
    expect(shown).toMatchObject(DISCONNECTED);
  });

  it("connects on load again after the visitor connects again", async () => {
    await connect();
    await useWallet.disconnectWallet();
    await connect();

    await loadPage();
    await useWallet.checkConnection();
    expect(shown).toMatchObject({ isConnected: true, account: ALICE });
  });

  it("connects on load again after a failed refresh, which is not the visitor's choice", async () => {
    await connect();
    wallet.getBalance.mockRejectedValueOnce(new Error("RPC down"));
    await fire("chainChanged", "0x89");
    expect(shown).toMatchObject(DISCONNECTED);

    await loadPage();
    await useWallet.checkConnection();
    expect(shown).toMatchObject({ isConnected: true, account: ALICE });
  });

  it("connects and disconnects when the browser blocks storage", async () => {
    const blocked = () => {
      throw new Error("The operation is insecure.");
    };
    vi.stubGlobal("localStorage", { getItem: blocked, setItem: blocked, removeItem: blocked });
    await useWallet.checkConnection();
    expect(shown).toMatchObject({ isConnected: true, account: ALICE });
    await useWallet.disconnectWallet();
    expect(shown).toMatchObject(DISCONNECTED);
    await connect();
  });

  it("keeps the newest answer when the account and the network change together", async () => {
    await connect();
    const slow = Promise.withResolvers<bigint>();
    wallet.accounts = [BOB];
    wallet.getBalance.mockReturnValueOnce(slow.promise);
    const accountChange = fire("accountsChanged", [BOB]);
    await vi.waitFor(() => expect(wallet.getBalance).toHaveBeenCalledTimes(2));

    wallet.chainId = 137n;
    await fire("chainChanged", "0x89");
    slow.reject(new Error("network changed"));
    await accountChange;
    expect(shown).toMatchObject({
      isConnected: true,
      account: BOB,
      networkInfo: { chainId: "137" },
    });
  });

  it("stays disconnected when an older answer arrives after disconnect", async () => {
    await connect();
    const slow = Promise.withResolvers<bigint>();
    wallet.getBalance.mockReturnValueOnce(slow.promise);
    const networkChange = fire("chainChanged", "0x89");
    await vi.waitFor(() => expect(wallet.getBalance).toHaveBeenCalledTimes(2));

    await useWallet.disconnectWallet();
    slow.resolve(1n);
    await networkChange;
    expect(shown).toMatchObject(DISCONNECTED);
  });
});

describe("shortenAddress", () => {
  it("keeps the start and the end of an address", async () => {
    const { shortenAddress } = await import("@/utils/useWallet");
    expect(shortenAddress(ALICE)).toBe("0xA11c...0001");
    expect(shortenAddress("")).toBe("");
  });
});

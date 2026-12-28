import { useState, useEffect, useRef } from "react";
import { useDispatch } from "react-redux";
import { BrowserProvider } from "ethers";
import {
  createAppKit,
  useAppKit,
  useAppKitAccount,
  useAppKitProvider,
  useAppKitState,
  useDisconnect,
} from "@reown/appkit/react";
import { EthersAdapter } from "@reown/appkit-adapter-ethers";
import { bsc } from "@reown/appkit/networks";
import axiosInstance from "../../../services/api/axiosInstance";
import { setImpersonatedUser, loginAdmin } from "../store/authSlice";

const projectId = "b00311bb20f1d71b977b474eac2b7dcd";

// sirf ek baar, component ke bahar
createAppKit({
  adapters: [new EthersAdapter()],
  networks: [bsc],
  projectId,
  metadata: {
    name: "Kryvex",
    description: "Kryvex wallet login",
    url: window.location.origin,
    icons: [`${window.location.origin}/logo.png`],
  },
  // sirf wallets: email/social wallet ka signature backend verify nahi kar payega
  features: { email: false, socials: false, analytics: false },
});

const errorText = (e) => e?.response?.data?.message || e?.shortMessage || e?.message || "Wallet error";

// Reown modal kholo, wallet judte hi "action" chalao
function useWalletAction(action) {
  const { open } = useAppKit();
  const { open: modalOpen } = useAppKitState();
  const { address, isConnected } = useAppKitAccount();
  const { walletProvider } = useAppKitProvider("eip155");
  const { disconnect } = useDisconnect();

  const [pending, setPending] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const modalWasOpen = useRef(false);

  const start = async () => {
    setError("");
    setBusy(true);
    modalWasOpen.current = false;
    try {
      if (isConnected) await disconnect(); // har baar wallet chunne do
      setPending(true);
      await open({ view: "Connect" });
    } catch (e) {
      setError(errorText(e));
      setPending(false);
      setBusy(false);
    }
  };

  useEffect(() => {
    if (modalOpen) modalWasOpen.current = true;
    if (!pending) return;

    if (isConnected && address && walletProvider) {
      setPending(false);
      (async () => {
        try {
          const signer = await new BrowserProvider(walletProvider).getSigner();
          await action(signer, await signer.getAddress());
        } catch (e) {
          setError(errorText(e));
        } finally {
          setBusy(false);
        }
      })();
    } else if (!modalOpen && modalWasOpen.current && !isConnected) {
      // user ne bina connect kiye modal band kar diya
      setPending(false);
      setBusy(false);
    }
  }, [pending, modalOpen, isConnected, address, walletProvider]);

  return { start, busy, error };
}

// Registration page: wallet address bharne ke liye
export function ConnectWalletButton({ onAddress }) {
  const { start, busy, error } = useWalletAction(async (signer, address) => {
    await signer.signMessage(`Kryvex registration\nAddress: ${address}`);
    onAddress(address);
  });

  return (
    <button
      type="button"
      onClick={start}
      disabled={busy}
      title={error}
      className="shrink-0 text-xs font-bold cursor-pointer bg-transparent border-none disabled:opacity-50"
      style={{ color: error ? "#fda4af" : "var(--nw-accent-primary)" }}
    >
      {busy ? "Waiting..." : error ? "Retry" : "Connect"}
    </button>
  );
}

// Login page: wallet se login
export function WalletLoginButton() {
  const dispatch = useDispatch();

  const { start, busy, error } = useWalletAction(async (signer, address) => {
    const { data } = await axiosInstance.get(`/auth/wallet-nonce?address=${address}`);
    const signature = await signer.signMessage(data.message);
    const res = await axiosInstance.post("/auth/wallet-signin", { address, signature });
    localStorage.setItem("userToken", res.data.token);
    dispatch(setImpersonatedUser(res.data)); // login page khud dashboard par le jayega
  });

  return (
    <div className="mt-3">
      <button
        type="button"
        onClick={start}
        disabled={busy}
        className="w-full py-3.5 rounded-xl font-bold text-sm border cursor-pointer bg-transparent disabled:opacity-50"
        style={{ borderColor: "var(--nw-border-strong)", color: "var(--nw-text-primary)" }}
      >
        {busy ? "Waiting for wallet..." : "Login with Wallet"}
      </button>
      {error && <p className="text-rose-400 text-xs font-semibold mt-2 text-center">{error}</p>}
    </div>
  );
}

// Admin login page: wallet se login
export function AdminWalletLoginButton() {
  const dispatch = useDispatch();

  const { start, busy, error } = useWalletAction(async (signer, address) => {
    const time = Date.now();
    // ye message backend wale message se bilkul same hona chahiye
    const signature = await signer.signMessage(
      `Kryvex admin login\nAddress: ${address}\nTime: ${time}`,
    );
    await dispatch(loginAdmin({ address, signature, time }));
  });

  return (
    <div>
      <button
        type="button"
        onClick={start}
        disabled={busy}
        className="w-full py-3.5 rounded-xl font-bold text-sm border border-[#4fd8ff]/30 text-white cursor-pointer bg-transparent disabled:opacity-50"
      >
        {busy ? "Waiting for wallet..." : "Login with Wallet"}
      </button>
      {error && <p className="text-rose-400 text-xs font-semibold mt-2 text-center">{error}</p>}
    </div>
  );
}
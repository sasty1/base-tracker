import { useState } from "react";
import { Alchemy, Network } from "alchemy-sdk";

const settings = {
  apiKey: "NG8DT5hrvZVqCjLpOd3B4EUNklsLm7ch", // your Alchemy key
  network: Network.BASE_MAINNET, // using Base network
};

const alchemy = new Alchemy(settings);

function App() {
  const [input, setInput] = useState("");
  const [address, setAddress] = useState("");
  const [balance, setBalance] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const weiToEth = (wei) => (parseInt(wei) / 1e18).toFixed(4);

  const fetchBalance = async () => {
    if (!input) return alert("Please enter a wallet address or ENS name");
    setLoading(true);
    setError(null);
    setBalance(null);

    try {
      let resolvedAddress = input;

      // ✅ If input ends with .eth, try resolving it as an ENS name
      if (input.endsWith(".eth")) {
        const resolved = await alchemy.core.resolveName(input);
        if (!resolved) throw new Error("Could not resolve ENS name");
        resolvedAddress = resolved;
        setAddress(resolvedAddress);
      } else {
        setAddress(input);
      }

      // ✅ Get balance using resolved address
      const balanceInWei = await alchemy.core.getBalance(resolvedAddress);
      setBalance(balanceInWei.toString());
    } catch (err) {
      console.error("Error:", err);
      setError(err.message || "Failed to fetch balance");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        width: "100vw",
        margin: 0,
        padding: 0,
        background:
          "linear-gradient(180deg, #0a0f24 0%, #051a33 50%, #000d1f 100%)",
        color: "#e0e8ff",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        fontFamily: "Inter, sans-serif",
      }}
    >
      <h1 style={{ fontSize: "2rem", color: "#58a6ff", marginBottom: "20px" }}>
        Base Network Portfolio Tracker
      </h1>

      <div
        style={{
          background: "#0e1a34",
          padding: "30px",
          borderRadius: "16px",
          boxShadow: "0 0 25px rgba(0, 150, 255, 0.2)",
          textAlign: "center",
          width: "350px",
        }}
      >
        <input
          type="text"
          placeholder="Enter Base address or ENS name (e.g. sasty.base.eth)"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          style={{
            padding: "12px",
            width: "100%",
            borderRadius: "8px",
            border: "1px solid #1f3b73",
            backgroundColor: "#071328",
            color: "#e0e8ff",
            fontSize: "14px",
            marginBottom: "15px",
          }}
        />

        <button
          onClick={fetchBalance}
          disabled={loading}
          style={{
            padding: "12px 20px",
            backgroundColor: loading ? "#3a6fcf" : "#1f6feb",
            border: "none",
            borderRadius: "8px",
            color: "#fff",
            fontSize: "14px",
            fontWeight: "bold",
            cursor: "pointer",
            width: "100%",
            transition: "0.3s",
          }}
          onMouseOver={(e) => (e.target.style.backgroundColor = "#2b82f6")}
          onMouseOut={(e) => (e.target.style.backgroundColor = "#1f6feb")}
        >
          {loading ? "Checking..." : "Check Balance"}
        </button>

        <div style={{ marginTop: "20px" }}>
          {error && (
            <p style={{ color: "#ff4b4b", fontSize: "14px" }}>{error}</p>
          )}
          {balance && !error && (
            <p style={{ color: "#4fd1ff", fontSize: "16px" }}>
              <strong>Address:</strong> {address}
              <br />
              <strong>Balance:</strong> {weiToEth(balance)} ETH
            </p>
          )}
        </div>
      </div>

      <p
        style={{
          marginTop: "40px",
          fontSize: "13px",
          opacity: "0.6",
          color: "#7ea4ff",
        }}
      >
        Powered by sasty 💙 Base 💙 Alchemy
      </p>
    </div>
  );
}

export default App;

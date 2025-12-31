"use client";

import { useState } from "react";
import useWallet from "../hooks/useWallet";

export default function Home() {
  const { walletAddress, balance, connectWallet, sendEth } = useWallet();

  const [recipientAddress, setRecipientAddress] = useState("");
  const [amountEth, setAmountEth] = useState("");

  const handleSend = () => {
    if (!recipientAddress || !amountEth) {
      alert("Please enter a valid recipient address and amount.");
      return;
    }

    sendEth(recipientAddress, amountEth);
  };

  return (
    <div>
      <h1>Next.js + ethers.js</h1>

      {!walletAddress ? (
        <button
          onClick={connectWallet}
          style={{
            cursor: "pointer",
          }}
        >
          Connect MetaMask
        </button>
      ) : (
        <div>
          <p>Wallet Address: {walletAddress}</p>
          <p>Balance: {balance}</p>

          <h2>Send ETH</h2>
          <input
            type="text"
            placeholder="Recipient Address"
            value={recipientAddress}
            onChange={(e) => setRecipientAddress(e.target.value)}
          />
          <input
            type="number"
            placeholder="Amount (ETH)"
            value={amountEth}
            onChange={(e) => setAmountEth(e.target.value)}
          />
          <button
            onClick={handleSend}
            style={{
              cursor: "pointer",
            }}
          >
            Send ETH
          </button>
        </div>
      )}
    </div>
  );
}

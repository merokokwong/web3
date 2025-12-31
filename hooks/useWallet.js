import { useState } from "react";
import { ethers } from "ethers";

const useWallet = () => {
  const [walletAddress, setWalletAddress] = useState(null);
  const [balance, setBalance] = useState(null);

  const connectWallet = async () => {
    try {
      if (!window.ethereum) {
        alert("MetaMask is not installed. Please install it to use this app.");
        return;
      }

      const accounts = await window.ethereum.request({
        method: "eth_requestAccounts",
      });
      const account = accounts[0];
      setWalletAddress(account);

      const provider = new ethers.BrowserProvider(window.ethereum);
      const balanceWei = await provider.getBalance(account);
      const balanceInEth = ethers.formatEther(balanceWei);

      setBalance(balanceInEth);
    } catch (error) {
      console.log("Error connecting to MetaMask:", error);
    }
  };

  const sendEth = async (recipientAddress, amountEth) => {
    try {
      if (!window.ethereum) {
        alert(
          "MetaMask is not installed. Please install MetaMask to use this app."
        );
        return;
      }
      const provider = new ethers.BrowserProvider(window.ethereum);
      const signer = await provider.getSigner();

      const tx = await signer.sendTransaction({
        to: recipientAddress,
        value: ethers.parseEther(amountEth),
      });
      console.log("Transaction sent:", tx);

      const receipt = await tx.wait();
      console.log("Transaction mined:", receipt);

      alert(`Transaction successful! Hash: ${tx.hash}`);
    } catch (error) {
      console.log("Error connecting to MetaMask:", error);
    }
  };

  return { walletAddress, balance, connectWallet, sendEth };
};

export default useWallet;

require("dotenv").config();
const express = require("express");
const { ethers } = require("ethers");

const app = express();
app.use(express.json());

const provider = new ethers.JsonRpcProvider(process.env.RPC_URL);
const wallet = new ethers.Wallet(process.env.PRIVATE_KEY, provider);

const contractAddress = "YOUR_DEPLOYED_CONTRACT";
const abi = [
  "function executeLoop() public",
  "function getCounter() public view returns (uint)"
];

const contract = new ethers.Contract(contractAddress, abi, wallet);

app.get("/", (req, res) => {
  res.send("Betloop API running 🚀");
});

app.post("/run-loop", async (req, res) => {
  try {
    const tx = await contract.executeLoop();
    await tx.wait();

    res.json({ success: true, tx: tx.hash });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.get("/counter", async (req, res) => {
  try {
    const count = await contract.getCounter();
    res.json({ counter: count.toString() });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.listen(process.env.PORT || 3000, () => {
  console.log("Server running...");
});

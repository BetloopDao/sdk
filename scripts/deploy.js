const hre = require("hardhat");

async function main() {
  const Betloop = await hre.ethers.getContractFactory("Betloop");
  const betloop = await Betloop.deploy();

  await betloop.waitForDeployment();

  console.log("Betloop deployed to:", await betloop.getAddress());
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});

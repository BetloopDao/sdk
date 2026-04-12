const { expect } = require("chai");

describe("Betloop", function () {
  it("Should increment counter", async function () {
    const Betloop = await ethers.getContractFactory("Betloop");
    const betloop = await Betloop.deploy();

    await betloop.executeLoop();
    const counter = await betloop.getCounter();

    expect(counter).to.equal(1);
  });
});

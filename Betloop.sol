// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

contract Betloop {
    address public owner;
    uint public counter;

    event LoopExecuted(address indexed user, uint newCounter);

    constructor() {
        owner = msg.sender;
    }

    function executeLoop() public {
        counter += 1;
        emit LoopExecuted(msg.sender, counter);
    }

    function getCounter() public view returns (uint) {
        return counter;
    }
}

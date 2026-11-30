
const { calculateTotal, isValidOrder } = require("./order.js");
const assert = require("node:assert");

let passed = 0;
let failed = 0;

function runTest(name, testFunction) {
  try {
    testFunction();
    console.log(`PASS: ${name}`);
    passed++;
  } catch (error) {
    console.log(`FAIL: ${name}`);
    console.log(error.message);
    failed++;
  }
}

// Test 1: Calculate a single item
runTest("Single item total", () => {
  assert.strictEqual(calculateTotal([120]), 120);
});

// Test 2: Calculate multiple items
runTest("Multiple item total", () => {
  assert.strictEqual(calculateTotal([120, 250, 80]), 450);
});

// Test 3: Empty cart
runTest("Empty cart total", () => {
  assert.strictEqual(calculateTotal([]), 0);
});

// Test 4: Valid order
runTest("Valid order", () => {
  assert.strictEqual(isValidOrder(450), true);
});

// Test 5: Invalid empty order
runTest("Invalid empty order", () => {
  assert.strictEqual(isValidOrder(0), false);
});

console.log("\n--- Test Summary ---");
console.log(`Passed: ${passed}`);
console.log(`Failed: ${failed}`);

if (failed > 0) {
  process.exitCode = 1;
}

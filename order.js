
function calculateTotal(items) {
  return items.reduce((total, price) => total + price, 0);
}

function isValidOrder(total) {
  return total > 0;
}

// Allow both the website and automated tests to use these functions.
if (typeof module !== "undefined" && module.exports) {
  module.exports = { calculateTotal, isValidOrder };
}

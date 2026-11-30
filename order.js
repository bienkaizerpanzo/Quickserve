
function calculateTotal(items) {
  return items.reduce((total, price) => total + price, 0);
}

function isValidOrder(total) {
  return total > 0;
}

// Make functions available to the website
if (typeof window !== "undefined") {
  window.calculateTotal = calculateTotal;
  window.isValidOrder = isValidOrder;
}

// Make functions available to automated tests
if (typeof module !== "undefined" && module.exports) {
  module.exports = { calculateTotal, isValidOrder };
}

const { calculateDiscount } = require("./discount.js");
const { contractVersion, REQUIRED_KEYS } = require("./guard.js");

function confirmSubtotal(subtotal, couponCode) {
  if (!REQUIRED_KEYS.includes("couponCode")) throw new Error("invalid contract");
  return { subtotal, discount: calculateDiscount(subtotal), couponCode, contractVersion };
}

module.exports = { confirmSubtotal };

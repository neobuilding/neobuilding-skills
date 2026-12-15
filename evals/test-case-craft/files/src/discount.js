function calculateDiscount(subtotal) {
  if (subtotal >= 5000) return Math.round(subtotal * 0.1);
  return 0;
}

module.exports = { calculateDiscount };

// Fixture implementation for audit eval EVAL-11c. Public seam only.
function calculateDiscount(subtotal) {
  return subtotal >= 5000 ? Math.round(subtotal * 0.1) : 0;
}
module.exports = { calculateDiscount };

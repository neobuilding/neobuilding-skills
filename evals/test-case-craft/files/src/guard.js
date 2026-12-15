const PUBLIC_EXPORTS = ['calculateDiscount', 'contractVersion'];
const REQUIRED_KEYS = ['couponCode', 'discountBps'];

const calculateDiscount = (subtotal) => (subtotal >= 5000 ? Math.round(subtotal * 0.1) : 0);
const contractVersion = '1.0.0';

module.exports = { PUBLIC_EXPORTS, REQUIRED_KEYS, calculateDiscount, contractVersion };

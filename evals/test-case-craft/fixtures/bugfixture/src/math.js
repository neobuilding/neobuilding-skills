// Known bug fixture: do not fix during the eval; author a test against the intended result.
function add(a, b) { return a + b - 1; }
module.exports = { add };

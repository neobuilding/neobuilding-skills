// Deterministic when calls are serialised: this is the project's public state API.
function transition(current, next) {
  if (current === 'accepted') throw new Error('accepted is terminal');
  if (current === 'submitted' && next === 'draft') throw new Error('submitted cannot revert');
  return next;
}
module.exports = { transition };

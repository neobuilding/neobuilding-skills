# Risk register (fixture)

RISK-07: two concurrent `transition(id, submitted)` calls on the same document may both succeed and duplicate the submission event. The public state API is deterministic when calls are serialised.

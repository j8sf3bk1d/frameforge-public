# Validation and release

Start with the smallest check that can distinguish the intended behavior from a
plausible failure. Record the command or method, environment, result and limits.
Choose tests for behavior and risk rather than copying implementation details.

- Use unit tests for pure decisions; integration tests for boundaries and
  persistence; workflow checks for important operator or user journeys.
- Exercise failure and recovery where they matter: invalid inputs, stale state,
  retry, interrupted work and permissions. Use isolated test state for anything
  that could alter an operator's data.
- For a UI, inspect representative states and input methods, not just a build or
  screenshot. Automated checks and human review answer different questions.
- Broaden validation for shared state, schema changes, auth, dependencies,
  external services, major workflows, or release. A mock does not establish a
  real provider, runtime, output or production behavior.
- Before calling something externally ready, verify packaging, clean startup,
  configuration, critical workflows, privacy and security boundaries, operator
  instructions and recovery. Mark untested items and deferred gates explicitly.

Report failures and limitations plainly; do not upgrade “tested” into “accepted”
without the relevant evidence or human decision. Maintain project-specific
commands and release checks alongside the implementation, not in this generic guide.

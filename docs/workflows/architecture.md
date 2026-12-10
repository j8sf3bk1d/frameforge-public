# Feature and architecture design

Use when a change affects data ownership, interfaces, persistence, business
rules, system boundaries or other nontrivial behavior. Start from the desired
outcome and inspect the current implementation and authoritative decisions.

- Describe inputs, outputs, invariants, state ownership and failure behavior.
  Draw the path across components or trust boundaries if that improves clarity.
- Separate source data, derived data and user-approved state. State which actor
  can mutate each, when changes become durable, and how recovery or rollback works.
- Enumerate edge cases, concurrent operations, stale state and partial failure
  where relevant. Specify observability and error semantics alongside success.
- Compare a few credible options at the level needed to decide. Record a concise
  decision with context, choice, consequences and conditions for revisiting it.
- Name the smallest end-to-end slice that exercises the real boundary. Specify
  validation before implementation, and distinguish a simulated fixture from
  evidence that an external integration or user workflow works.

Prefer explicit, testable interfaces and simple mechanisms. Add abstractions
when repeated use supports them, not merely because a future use is imaginable.
Update system and operational documentation when implementation changes reality.

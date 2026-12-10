# Parallel work and handoffs

Use when concurrent workers, scarce resources or repeated handoffs make an
informal list unreliable. Small sequential work needs no board.

Before dispatch, split work by outcome and artifact ownership. Check for shared
files, runtime state, ports, external accounts, browser sessions and generated
outputs. Choose shared or isolated workspaces deliberately and identify an
integration owner; reserve scarce resources before use.

A simple task record can contain a stable ID, status, owner, dependencies,
resource, artifact, validation and next action. Only ready work with satisfied
dependencies and available capacity should be claimed. Record claims, release,
blocking reason and clearing event; don't treat speculative future tasks as
ready. Replan when new evidence changes the graph rather than silently expanding it.

A handoff should state what changed, where the artifact is, what validation
passed, known limitations, remaining gates and the next safe action. Shared
runtime or configuration changes need an explicit integration check. Review the
combined result before declaring parallel work complete.

If using a persistent board, keep its state synchronized with claims and
handoffs. A board is a coordination aid, not permission to act outside the
user's request or a substitute for actual validation.

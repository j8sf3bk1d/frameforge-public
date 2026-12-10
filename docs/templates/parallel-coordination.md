# Parallel coordination: [workstream]

Use only when multiple workers or constrained resources need coordination. For
small sequential work, a shared checklist may be enough.

## Work plan and isolation

- Outcome and integration owner: [deliverable / owner]
- Shared vs isolated workspaces: [paths and reason]
- Shared resources and actual capacity: [tool / slots / lease owner]
- Integration and review plan: [what happens after lanes finish]

## Task board

| ID | Status | Owner | Dependencies | Resource / workspace | Deliverable and validation |
|---|---|---|---|---|---|
| [stable ID] | [ready] | [unassigned] | [none] | [scope] | [artifact / check] |

Use explicit statuses such as proposed, ready, claimed, blocked, done and
superseded. Only ready tasks are claimable; a blocked task needs an owner and a
clearing event. Record claims and changes where all workers can see them.
Avoid parallel writes to the same files or shared mutable state without an
explicit integration plan.

## Handoff

- Task and result: [what changed, links, revision]
- Validation: [run / not run / results]
- Remaining risks or blockers: [who and clearing event]
- Next claimable task: [ID; dependencies satisfied]
- Resources released: [leases and workspaces]

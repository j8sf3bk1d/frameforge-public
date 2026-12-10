# Security and external resources

Use before changing authentication, authorization, secrets, dependencies,
configuration, remote integrations or untrusted inputs. Scope the boundary:
who or what provides input, what authority the system has, what can be exposed,
and the effects of misuse or failure.

1. Inventory the service, owner, purpose, required account, configuration names,
   minimal access, connection path, verification and recovery in a project-owned
   resource inventory. Create one if none exists. Never place credential values
   in documentation, logs, fixtures, screenshots or commands.
2. Review validation, authorization, data exposure, auditability, rate/cost
   limits, retries and abuse paths. Local services can still write valuable data;
   constrain paths and privileges rather than assuming local means harmless.
3. Treat dependency acquisition and install scripts as trust boundaries. Review
   manifest and lockfile together, assess source and advisories, and use isolated
   credentials and environments appropriate to the risk.
4. Test the smallest boundary first using synthetic data and no-network mocks
   where possible. A live request, spend, deployment or destructive action needs
   the authorization appropriate to the task; keep requests bounded and record
   only nonsecret evidence.
5. Update the resource inventory and operator instructions when reality changes.
   Escalate review when privileges or externally reachable surfaces expand.

Provision credentials through the chosen platform's approved secret store or
local secret mechanism, scoped to the minimum permissions and budget needed.
Document secret names and ownership, never values. Define how the owner rotates
and revokes access before use. If exposure is suspected, revoke or rotate the
credential promptly, assess affected logs and access, and follow the project's
incident process; do not copy the exposed value into the incident record.

A completed local test does not establish production security or provider
availability. Document accepted residual risks and who can resolve them.

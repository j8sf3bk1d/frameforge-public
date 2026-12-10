# Operational data and generated assets

Use for imports, exports, migrations, batch actions, generated media or other
work where source, outputs or external effects must remain auditable.

- Establish authority and rights for input material, intended destination,
  allowed scope, ownership, cost limits, and what requires an explicit decision.
- Preserve original inputs. Record provenance, versions or hashes where they
  help reconstruct which input and settings produced an output.
- Offer a dry run or preview when practical; validate scope and expected counts
  before applying changes. Make retries and partial failures explicit and avoid
  silently overwriting prior accepted evidence.
- Work with isolated fixtures for testing. For real operations, record what was
  attempted, what succeeded, what failed, and how to resume or reverse safely.
- Inspect the actual output against its intended use. Technical validity,
  human creative acceptance, rights clearance and publication are separate
  claims, each supported by the evidence appropriate to it.

Choose retention and backup practices to match the value and sensitivity of the
artifacts. A copy is not a verified backup until restoration has been checked.

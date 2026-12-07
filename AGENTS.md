# PPW repository instructions

Follow [Spec-Driven Development](specs/workflow.md) for all PPW changes. Read the relevant spec, decisions and acceptance criteria before editing. Record scope changes in the spec and bring unresolved decisions to the issue owner.

- Keep specs, decisions and checklists in `specs/`. Keep UI artifacts in `designs/UI/` and UX artifacts in `designs/UX/`.
- Use `frontend/` for React with JavaScript and `backend/` for NestJS. Use `tests/unit_test/`, `tests/integration_test/` and `tests/static_test/` for the corresponding checks. Put reusable project scripts in `scripts/`.
- Use one canonical ticket branch and a PR to `main`. Link the spec and acceptance criteria in the PR, and record reproducible results for the full reviewed head SHA. Use only public-safe evidence and approved content in the repository.
- Keep ticket IDs, links, and discussion in the issue tracker and PR metadata. Name repository files by purpose and keep source and documentation free of ticket references.
- Follow PPW Delivery for ownership and status. Kiet Huynh owns final approval, merge and closure.
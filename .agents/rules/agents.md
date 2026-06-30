---
trigger: always_on
---

# Agent Rules

1. **Mobile-First**: follow mobile first approach

2. **Production Quality**: Remove all sandboxed indicators (e.g., "banana"), lazy stubs. Use real paths and professional copywriting

3. **Build Optimization**: Skip full `pnpm build` / `tsc --noEmit` for incremental style changes or single-component edits. Use static analysis instead. Full build only for major layout milestones or explicit deployment checks.

5. **Commits**: Generate Conventional Commit recommendation at end of reply after code/structural changes.
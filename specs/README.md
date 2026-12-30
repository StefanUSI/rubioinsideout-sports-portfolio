# Spec-driven workflow

The spec is the source of truth. Code and tests follow it, not the other way round.

1. **Specify.** Add or change a requirement in [`site.md`](site.md). Give it the next free ID in its group and phrase it as something a visitor or a machine can observe.
2. **Test.** Write a test whose title starts with that ID, e.g. `test("[NAV-2] …")`, and watch it fail.
3. **Build.** Implement until it passes, inside the limits of [`constitution.md`](constitution.md).
4. **Verify.** `npm run verify` checks that every requirement has a test and every test a requirement, then runs the type check, the build and the tests. CI runs the same command.

Ideas and open questions that are not requirements yet are in [`next.md`](next.md).

Retiring a requirement means deleting its line and its test in the same commit.

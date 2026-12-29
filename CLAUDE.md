# calm-views

A Claude Code skill that generates a high-level view, a technical view and flow diagrams from one FINOS CALM JSON model.

This file is for working on the skill itself. `SKILL.md` holds the instructions Claude follows when someone uses it.

## Read first

- `CONTRIBUTING.md`: the principles a change must fit, and how to test it.
- `SKILL.md`: the steps and the `metadata` fields. The template and the checker both depend on them.

## How changes are made

- Never commit or push to `main`, even if Git allows it. The owner's pushes skip the branch rule without a clear warning.
- Put each change on its own branch and open a pull request. Without write access, do this from a fork.
- Ask before pushing or opening a pull request, and never merge one unless the owner asks.
- This folder may also be the installed skill, so switching branches changes what Claude uses in other projects. Switch back to `main` when you finish.

## Keep in step

- **New or renamed `metadata` field:** update the table in `SKILL.md`, the template and, if a missing value would leave a blank, `scripts/check-views.mjs`.
- **New file or view:** update the README.
- **New CALM CLI version:** test with it, then update the version in `SKILL.md` and `README.md`.

## Before finishing

Test the change as `CONTRIBUTING.md` describes, in a temporary folder outside this repository. Look at the drawn diagrams, not just the text. Say what you tested and what you didn't.

Never put real host names, secrets or details of a private system in an example, a test model or a pull request.

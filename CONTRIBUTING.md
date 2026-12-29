# Contributing

Ideas, bug reports and pull requests are all welcome. You don't need to write code to help: a diagram that came out wrong or a view you wish you had is useful to know about.

## Report a problem or suggest an idea

[Open an issue](https://github.com/Architecture-Squad/calm-views/issues). For a bug, include:

- What you expected, and what you got. A picture of the diagram helps.
- The smallest CALM model that shows it.
- Your versions of Node and the CALM CLI.

Issues are public. Remove host names, internal system names and anything else confidential from a model before you share it.

## Make a change

For anything bigger than a small fix, open an issue first so we can agree the approach.

1. Fork the repository and create a branch.
2. Make one change at a time, and keep it small enough to review easily.
3. Test it, as described below.
4. Open a pull request that says what changed, why, and how you tested it. If the diagrams look different, add before and after pictures.

## What to keep in mind

- **One JSON model is the only source of truth.** Every view is generated from it. Changes that need a second model or hand-edited diagrams don't fit.
- **The skill works for any project.** Keep names and details from your own project out of the template and the instructions.
- **Models must still pass strict CALM validation.** Extra detail goes in `metadata`, and new fields go in the table in `SKILL.md`.
- **The checker needs only Node.** Please don't add packages to it.
- **Existing models should keep working.** If a change would break them, say so in the pull request.

The README explains [how to add a view](README.md#adding-a-view).

## Test your change

There are no automated tests yet, so try your change on a real model, or a small made-up one:

1. Follow steps 3 to 5 in [`SKILL.md`](SKILL.md) to copy the template, run the checker, validate the model and generate the diagrams.
2. Look at both views and the flows. Text that looks right can still draw badly.
3. If you changed the checker, break a copy of the model on purpose and make sure the checker reports it.
4. If you changed `SKILL.md`, use the skill in Claude Code and check that Claude follows the new instructions.

## Licence

Contributions are accepted under the project's [Apache License 2.0](LICENSE). Only submit work that you have the right to share.

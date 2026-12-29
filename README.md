# calm-views

A Claude Code skill that generates architecture documentation from one [FINOS CALM](https://calm.finos.org) JSON model. It extends the standard `calm docify` output with a technical view.

- **High-level view:** the main parts and what they do for each other.
- **Technical view:** where each part runs, with network hops, protocols, ports, regions and access.
- **Flows:** a sequence diagram for each CALM flow.

The JSON is the only source of truth. The diagrams are generated, never drawn by hand.

## Install

Clone this repository into your personal skills folder. It needs Node, which the CALM tool also uses.

```
git clone https://github.com/Architecture-Squad/calm-views.git ~/.claude/skills/calm-views
```

In PowerShell, use `"$HOME\.claude\skills\calm-views"` as the folder. To update, run `git pull` there.

## Use

In a project with a CALM JSON file, type `/calm-views`, or ask for a technical architecture view.

## What's here

| File | Purpose |
|---|---|
| `SKILL.md` | The steps Claude follows, and the extra fields the views need |
| `assets/diagrams.template.hbs` | The docify template |
| `scripts/check-views.mjs` | Finds gaps that `calm validate` doesn't |

The extra `metadata` fields are this skill's own convention, not part of the CALM standard. Tested with CALM CLI 1.77.0.

## Adding a view

1. Add a section to the template, and any new fields to the table in `SKILL.md`.
2. If a missing field would leave a blank, add a check to `check-views.mjs`.
3. Try it on a real model and look at the rendered diagrams before committing.

## Licence

Copyright 2026 Humaam Rahman. Licensed under the [Apache License 2.0](LICENSE).

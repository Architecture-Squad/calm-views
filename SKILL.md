---
name: calm-views
description: Generates architecture documentation with both a high-level view and a technically detailed view (hosting, regions, network hops, protocols, ports, access) from one FINOS CALM JSON model, using calm docify and a custom template. Use it whenever a project has a CALM architecture file and the user wants diagrams, architecture docs, a deployment or network view, a more detailed or technical view, or says that standard docify output is too basic, and when changing a model or diagrams that this skill set up. Also use it to bring this documentation style to a new project.
---

# CALM views

One CALM JSON file is the only source of truth. Docify and a template generate one document from it, with:

1. **High-level view:** the main parts and what they do for each other.
2. **Technical view:** where each part runs, every network hop with its protocol and port, and tables of connections and parts.
3. **Flows:** one sequence diagram for each CALM flow.

Standard docify output doesn't include the technical view. The detail goes in the model, not in the generated file, because docify rewrites that file every time. Don't make a second model for the detail either: the two would drift apart.

If the project has the bundled `calm` skill, use it for general CALM modelling and schema rules. This skill covers only the views.

## Files

- `assets/diagrams.template.hbs`: the template to copy into the project. Keep the `.hbs` ending: as `.md`, GitHub tries to draw its unfinished diagram and shows an error.
- `scripts/check-views.mjs`: finds gaps that `calm validate` doesn't, because validation checks structure and not whether the views can be drawn. Needs only Node.

## Steps

### 1. Find out what is really there

Read the code, build files, hosting config and decision records before the model. A model can pass strict validation and still be wrong. For each connection, find the protocol, the port and how the caller proves who it is.

Look up platform behaviour, such as where TLS ends, in the vendor's docs. Tell the user which facts are assumed, and ask instead of writing a guess into the model. Never put passwords, keys, connection strings or private host names in the model. Say where a secret is kept, not what it is.

### 2. Put the detail in the model

These `metadata` keys are this skill's convention, not part of the CALM standard. CALM allows any metadata, so validation still passes.

| Where | What to add | Used for |
|---|---|---|
| Each node that runs or is called | `metadata.technology`, such as "Spring Boot on Java 25" | Second line of its box |
| A node that contains others | `metadata.region`, if it has one | Title of the surrounding box |
| Each interface | `protocol`, and `port` if known | Arrow labels and the connections table |
| Each `connects` relationship | One destination interface, and `metadata.access` | Protocol lookup and the access column |
| A relationship for one view only | `metadata.view`: `high-level` or `detailed` | Without it, the relationship is in both |

**Hosting:** use `deployed-in` relationships. For nested boxes, such as a container inside a cloud platform, put the inner relationship first in the file.

**Hidden hops:** a direct link such as "web app calls API" often passes through a CDN or gateway. Keep the direct link with the view `high-level`, because flows refer to it. Add the real hops with the view `detailed`:

```json
{
  "unique-id": "cdn-forwards-to-api",
  "description": "Forwards every request to",
  "metadata": { "view": "detailed", "access": "Passes on the cookie, which the API checks" },
  "relationship-type": {
    "connects": {
      "source": { "node": "cdn" },
      "destination": { "node": "api", "interfaces": ["api-http"] }
    }
  }
}
```

Word each relationship description so that "source, description, destination" reads as a sentence. The connections table shows them in that order.

### 3. Add the template

Copy `assets/diagrams.template.hbs` next to the model. If the project already has a template, merge the technical view into it and keep the project's own sections. Then replace:

- `MODEL_FILE` with the model's file name.
- `SYSTEM_NODE_ID` with the ID of the node that stands for the whole product, so that it isn't listed as one of its own parts. If there isn't one, leave it.

The checker fills in `HIGH_LEVEL_RELATIONSHIPS`.

### 4. Check, validate and generate

Run these from the project root. Use the CALM CLI version the project already uses. This was tested with 1.77.0.

```
node <this skill's folder>/scripts/check-views.mjs <model.json> <template.hbs> --fix
npx --yes @finos/calm-cli@1.77.0 validate -a <model.json> --strict -f pretty
npx --yes @finos/calm-cli@1.77.0 docify -a <model.json> --template <template.hbs> -o <diagrams.md>
```

`--fix` changes only the list of relationships in the template's high-level view. Without it, the checker changes nothing.

### 5. Look at the diagrams

Text that looks right can still draw badly. Render to a temporary folder outside the project, and look at both views:

```
npx --yes @finos/calm-cli@1.77.0 docify -a <model.json> --template <template.hbs> -o <temp>/diagrams.md --export-diagrams png --browser-path <path to Chrome or Edge>
```

Check that boxes nest correctly, labels are readable, every arrow has a protocol, and the high-level view is still simple.

### 6. Make it repeatable

Add the validate and docify commands to the project's README or CLAUDE.md, and say that the generated file must not be edited by hand.

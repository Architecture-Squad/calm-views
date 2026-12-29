# Architecture diagrams

Generated from `MODEL_FILE`. Don't edit this file by hand: change the model or the template, then run docify again.

- [High-level view](#high-level-view): the main parts and what they do for each other.
- [Technical view](#technical-view): hosting, network hops, protocols and access.
{{#if flows}}- Flows, step by step:{{#each flows}} {{{name}}}{{#unless @last}},{{/unless}}{{/each}}.
{{/if}}
## High-level view

{{!-- check-views.mjs --fix keeps this list in step with the model. --}}
{{block-architecture this include-containers="none" render-node-type-shapes=true focus-relationships="HIGH_LEVEL_RELATIONSHIPS"}}

## Technical view

Boxes show where each part runs. Arrows show each network connection, with its protocol and port.

```mermaid
flowchart TB
{{#each nodes}}{{#if metadata.technology}}    {{unique-id}}["<b>{{{name}}}</b><br/>{{{metadata.technology}}}"]
{{/if}}{{/each}}{{#each relationships}}{{#with this.relationship-type.deployed-in}}    subgraph {{container}}["{{#each @root.nodes}}{{#if (eq this.unique-id ../container)}}{{{name}}}{{#if metadata.region}} ({{{metadata.region}}}){{/if}}{{/if}}{{/each}}"]
{{#each nodes}}        {{this}}
{{/each}}    end
{{/with}}{{/each}}{{#each relationships}}{{#if this.relationship-type.connects}}{{#unless (eq metadata.view "high-level")}}    {{this.relationship-type.connects.source.node}} -->|"{{#each @root.nodes}}{{#if (eq this.unique-id ../this.relationship-type.connects.destination.node)}}{{#each interfaces}}{{#if (eq this.unique-id ../../this.relationship-type.connects.destination.interfaces.[0])}}{{{protocol}}}{{#if port}}<br/>port {{port}}{{/if}}{{/if}}{{/each}}{{/if}}{{/each}}"| {{this.relationship-type.connects.destination.node}}
{{/unless}}{{/if}}{{/each}}```

### Connections

| From | What it does | To | Protocol | Port | Access |
|---|---|---|---|---|---|
{{#each relationships}}{{#if this.relationship-type.connects}}{{#unless (eq metadata.view "high-level")}}| {{#each @root.nodes}}{{#if (eq this.unique-id ../this.relationship-type.connects.source.node)}}{{{name}}}{{/if}}{{/each}} | {{{description}}} | {{#each @root.nodes}}{{#if (eq this.unique-id ../this.relationship-type.connects.destination.node)}}{{{name}}}{{/if}}{{/each}} | {{#each @root.nodes}}{{#if (eq this.unique-id ../this.relationship-type.connects.destination.node)}}{{#each interfaces}}{{#if (eq this.unique-id ../../this.relationship-type.connects.destination.interfaces.[0])}}{{{protocol}}} | {{port}}{{/if}}{{/each}}{{/if}}{{/each}} | {{{metadata.access}}} |
{{/unless}}{{/if}}{{/each}}
### Parts

| Part | What it is |
|---|---|
{{#each nodes}}{{#unless (eq unique-id "SYSTEM_NODE_ID")}}| {{{name}}} | {{{description}}} |
{{/unless}}{{/each}}
{{#each flows}}
## {{{name}}}

{{{description}}}

{{flow-sequence @root flow-id=this.unique-id}}
{{/each}}

// Finds gaps that would leave blanks or wrong boxes in the views. Run "calm validate" as well: it checks the structure.
// Usage: node check-views.mjs <model.json> <template.hbs> [--fix]
import { readFileSync, writeFileSync } from 'node:fs'

const fix = process.argv.includes('--fix')
const [modelPath, templatePath] = process.argv.slice(2).filter((arg) => arg !== '--fix')
if (!modelPath || !templatePath) {
  console.error('Usage: node check-views.mjs <model.json> <template.hbs> [--fix]')
  process.exit(2)
}

const model = JSON.parse(readFileSync(modelPath, 'utf8'))
const nodes = new Map((model.nodes ?? []).map((node) => [node['unique-id'], node]))
const relationships = model.relationships ?? []
const problems = []
const type = (relationship) => relationship['relationship-type'] ?? {}
const view = (relationship) => relationship.metadata?.view

const hosting = relationships.map((relationship) => type(relationship)['deployed-in']).filter(Boolean)
const containers = new Set(hosting.map(({ container }) => container))
const drawn = new Set(hosting.flatMap((host) => host.nodes))

for (const relationship of relationships) {
  const id = relationship['unique-id']
  if (view(relationship) !== undefined && !['high-level', 'detailed'].includes(view(relationship))) {
    problems.push(`${id}: metadata.view is "${view(relationship)}". Use "high-level", "detailed" or leave it out`)
  }
  const { connects } = type(relationship)
  if (!connects || view(relationship) === 'high-level') continue
  drawn.add(connects.source.node).add(connects.destination.node)
  const wanted = connects.destination.interfaces ?? []
  const used = nodes.get(connects.destination.node)?.interfaces?.find((item) => item['unique-id'] === wanted[0])
  if (wanted.length !== 1) problems.push(`${id}: needs exactly one destination interface, and has ${wanted.length}`)
  else if (!used?.protocol) problems.push(`${id}: the interface "${wanted[0]}" has no protocol`)
  if (!relationship.metadata?.access) problems.push(`${id}: has no metadata.access`)
  if (!relationship.description) problems.push(`${id}: has no description`)
}

for (const id of drawn) {
  if (!containers.has(id) && !nodes.get(id)?.metadata?.technology) problems.push(`${id}: has no metadata.technology`)
}

// Mermaid nests a box correctly when the inner one is defined first.
hosting.forEach(({ container, nodes: inside }, position) => {
  for (const inner of inside) {
    if (hosting.findIndex((host) => host.container === inner) > position) {
      problems.push(`${inner}: put its deployed-in relationship before the one for ${container}`)
    }
  }
})

for (const item of [...nodes.values(), ...relationships]) {
  const interfaces = (item.interfaces ?? []).flatMap(({ protocol }) => [protocol])
  const shown = [item.name, item.description, item.metadata?.technology, item.metadata?.region, item.metadata?.access]
  if ([...shown, ...interfaces].some((text) => /[|"\n]/.test(text ?? ''))) {
    problems.push(`${item['unique-id']}: a double quote, | or line break in its text can break a diagram or table`)
  }
}

let template = readFileSync(templatePath, 'utf8')
const list = /focus-relationships="([^"]*)"/
const expected = relationships
  .filter((item) => (type(item).connects || type(item).interacts) && view(item) !== 'detailed')
  .map((item) => item['unique-id'])
const found = template.match(list)
if (!found) problems.push('The template has no focus-relationships list for the high-level view')
else {
  const listed = found[1].split(',').map((id) => id.trim())
  const same = listed.length === expected.length && expected.every((id) => listed.includes(id))
  if (!same && fix) {
    template = template.replace(list, () => `focus-relationships="${expected.join(',')}"`)
    writeFileSync(templatePath, template)
    console.log('Updated the list of relationships in the high-level view.')
  } else if (!same) problems.push('The high-level view is out of step with the model. Run again with --fix')
}
if (template.includes('MODEL_FILE')) problems.push('The template still says MODEL_FILE')

if (problems.length) {
  console.error(`${problems.length} to fix:\n- ${problems.join('\n- ')}`)
  process.exit(1)
}
console.log('Both views have what they need.')

// Refreshes the saved blueprint catalog that /blueprints falls back to when
// GitHub is unreachable. Run with: npm run sync:blueprints
import { writeFile } from 'node:fs/promises';
import { fetchRemoteCatalog } from '../src/lib/blueprints.ts';

const { blueprints, failures } = await fetchRemoteCatalog();

if (failures.length > 0) {
  console.error('Not saved. These blueprints failed to load:', failures);
  process.exit(1);
}

const target = new URL(
  '../src/content/blueprints/blueprints.jsonl',
  import.meta.url,
);

await writeFile(
  target,
  blueprints.map((blueprint) => `${JSON.stringify(blueprint)}\n`).join(''),
);
console.log(`Saved ${blueprints.length} blueprints.`);

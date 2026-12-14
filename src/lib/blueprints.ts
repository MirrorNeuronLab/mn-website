import fs from 'fs';
import path from 'path';
// The extension lets scripts/sync-blueprints.mjs load this file with plain Node.
import { siteConfig } from './site.ts';

const blueprintsPath = path.join(
  process.cwd(),
  'src/content/blueprints/blueprints.jsonl',
);

const blueprintRawUrl =
  'https://raw.githubusercontent.com/MirrorNeuronLab/mn-blueprints/main';

// Runtime demos exercise one feature each. They are the default category and are
// listed after complete workflows.
const demoCategory = 'Runtime';

export type Blueprint = {
  slug: string;
  name: string;
  summary: string;
  category: string;
  tags: string[];
  version: string;
  command: string;
  href: string;
  targetUsers: string;
  output: string;
  runtimeFeatures: string[];
};

type BlueprintManifest = {
  name?: string;
  tagline?: string;
  description?: string;
  version?: string;
};

// Product metadata is optional. Newer packages nest it under `product`; the
// runtime demos also repeat it at the top level under slightly different names.
type BlueprintProduct = {
  category?: string;
  output?: string;
  runtime_features?: string[];
  target_user?: string;
  product?: {
    output?: string;
    runtime_features?: string[];
    target_users?: string;
  };
};

type BlueprintCategoryCatalog = {
  categories?: { name?: string }[];
};

export type BlueprintCatalog = {
  blueprints: Blueprint[];
  categories: string[];
};

async function fetchCatalogJson<T>(filePath: string): Promise<T | null> {
  const response = await fetch(`${blueprintRawUrl}/${filePath}`, {
    next: {
      revalidate: 60 * 60,
      tags: ['blueprint-catalog'],
    },
  });

  if (response.status === 404) {
    return null;
  }

  if (!response.ok) {
    throw new Error(`${filePath} returned ${response.status}`);
  }

  return (await response.json()) as T;
}

function createTags(id: string, category: string, runtimeFeatures: string[]) {
  return Array.from(
    new Set(
      [category, ...id.split(/[_-]/), ...runtimeFeatures]
        .map((tag) => tag.trim().toLowerCase().replace(/\s+/g, '-'))
        .filter(Boolean),
    ),
  );
}

// `id` is the catalog ID, which is also the folder name. The ID inside a
// package manifest can differ, so links and commands are built from the catalog.
async function fetchBlueprint(id: string): Promise<Blueprint> {
  const [manifest, metadata] = await Promise.all([
    fetchCatalogJson<BlueprintManifest>(`${id}/manifest.json`),
    fetchCatalogJson<BlueprintProduct>(`${id}/extensions/product.json`),
  ]);

  if (!manifest?.name || !manifest.version) {
    throw new Error(`${id}/manifest.json is missing or incomplete`);
  }

  const product = metadata?.product;
  const category = metadata?.category ?? demoCategory;
  const runtimeFeatures =
    product?.runtime_features ?? metadata?.runtime_features ?? [];

  return {
    slug: id,
    name: manifest.name,
    summary: manifest.description ?? manifest.tagline ?? '',
    category,
    tags: createTags(id, category, runtimeFeatures),
    version: manifest.version,
    command: `mn blueprint run ${id}`,
    href: `${siteConfig.blueprintSourceUrl}/${id}`,
    targetUsers:
      product?.target_users ??
      metadata?.target_user ??
      'Teams building durable AI workflows.',
    output:
      product?.output ??
      metadata?.output ??
      'Reviewable workflow output and run artifacts.',
    runtimeFeatures,
  };
}

function readSnapshot(): Blueprint[] {
  if (!fs.existsSync(blueprintsPath)) {
    return [];
  }

  return fs
    .readFileSync(blueprintsPath, 'utf8')
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean)
    .map((line) => JSON.parse(line) as Blueprint);
}

function createCatalog(
  blueprints: Blueprint[],
  categoryOrder: string[],
): BlueprintCatalog {
  // Follow the remote category order, then categories it does not list yet,
  // then the runtime demos.
  const rank = (category: string) => {
    if (category === demoCategory) {
      return categoryOrder.length + 1;
    }

    const index = categoryOrder.indexOf(category);
    return index === -1 ? categoryOrder.length : index;
  };
  const sorted = [...blueprints].sort(
    (a, b) =>
      rank(a.category) - rank(b.category) ||
      a.category.localeCompare(b.category) ||
      a.name.localeCompare(b.name),
  );

  return {
    blueprints: sorted,
    categories: Array.from(new Set(sorted.map(({ category }) => category))),
  };
}

/** Loads the public catalog. `failures` lists blueprints that did not load. */
export async function fetchRemoteCatalog() {
  const [index, categoryCatalog] = await Promise.all([
    fetchCatalogJson<unknown>('index.json'),
    fetchCatalogJson<BlueprintCategoryCatalog>('category.json').catch(
      () => null,
    ),
  ]);

  const ids = Array.isArray(index)
    ? index.filter((id): id is string => typeof id === 'string')
    : [];

  if (ids.length === 0) {
    throw new Error('index.json does not list any blueprint IDs');
  }

  const results = await Promise.allSettled(ids.map(fetchBlueprint));
  const blueprints: Blueprint[] = [];
  const failures: { id: string; reason: unknown }[] = [];

  results.forEach((result, position) => {
    if (result.status === 'fulfilled') {
      blueprints.push(result.value);
    } else {
      failures.push({ id: ids[position], reason: result.reason });
    }
  });

  const categoryOrder = (categoryCatalog?.categories ?? [])
    .map(({ name }) => name?.trim())
    .filter((name): name is string => Boolean(name));

  return { blueprints, categoryOrder, failures };
}

export async function getBlueprintCatalog(): Promise<BlueprintCatalog> {
  try {
    const { blueprints, categoryOrder, failures } = await fetchRemoteCatalog();

    if (failures.length > 0) {
      console.warn('Using saved metadata for blueprints that failed to load', failures);
      const failedIds = new Set(failures.map(({ id }) => id));
      blueprints.push(
        ...readSnapshot().filter(({ slug }) => failedIds.has(slug)),
      );
    }

    if (blueprints.length === 0) {
      throw new Error('no blueprint metadata could be loaded');
    }

    return createCatalog(blueprints, categoryOrder);
  } catch (error) {
    console.error('Falling back to the saved blueprint catalog', error);
    return createCatalog(readSnapshot(), []);
  }
}

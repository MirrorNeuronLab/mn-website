import { Badge } from '@/components/ui/badge';

const attributes = [
  { key: 'bestFor', label: 'Choose it when' },
  { key: 'authoring', label: 'How you write work' },
  { key: 'infrastructure', label: 'What you operate' },
  { key: 'ai', label: 'For AI work' },
] as const;

const options = [
  {
    name: 'Apache Airflow',
    bestFor:
      'You run scheduled batch and data pipelines and want a large catalog of integrations.',
    authoring: 'Python DAGs made of tasks, usually run on a schedule.',
    infrastructure:
      'A scheduler, web interface, metadata database, and workers, or a managed service.',
    ai: 'You add model serving, agent state, and context handling around the tasks.',
  },
  {
    name: 'Temporal',
    bestFor:
      'You need durable execution across many application services and languages.',
    authoring:
      'Workflows and activities in an SDK. Workflow code must be deterministic.',
    infrastructure:
      'A Temporal Service with a database, or Temporal Cloud, plus your own workers.',
    ai: 'You connect models, sandboxes, and context through activities you write.',
  },
  {
    name: 'MirrorNeuron',
    bestFor:
      'You want long-running AI work to survive failures on machines you control.',
    authoring: 'Python functions with decorators, or a blueprint you adapt.',
    infrastructure:
      'One runtime, installed with one command. Add more machines when you need them.',
    ai: 'Model setup, context, human approval, and resource placement are part of the runtime.',
    featured: true,
  },
];

export function ComparisonSection() {
  return (
    <section aria-labelledby="comparison-heading" className="mt-24">
      <div className="mx-auto max-w-2xl text-center">
        <Badge variant="outline">How it compares</Badge>
        <h2
          id="comparison-heading"
          className="mt-5 font-display text-3xl font-normal leading-[1.12] tracking-[-0.025em] text-[#f4f2ed] sm:text-4xl md:text-5xl"
        >
          A simpler alternative to Temporal and Airflow for AI workflows.
        </h2>
        <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-mn-muted sm:text-base">
          Both are proven tools with a broader scope. MirrorNeuron covers less
          ground so that durable AI work is easier to start and run.
        </p>
      </div>

      <div className="mt-10 grid gap-4 lg:grid-cols-3">
        {options.map((option) => (
          <div
            key={option.name}
            className={`rounded-2xl border p-5 sm:p-6 ${
              option.featured
                ? 'border-[#56ccf2]/40 bg-[#56ccf2]/[0.06]'
                : 'border-white/[0.08] bg-[#11110f]'
            }`}
          >
            <h3 className="text-base font-medium text-[#f4f2ed]">
              {option.name}
            </h3>
            <dl className="mt-5 space-y-4">
              {attributes.map((attribute) => (
                <div
                  key={attribute.key}
                  className="border-t border-white/[0.08] pt-4"
                >
                  <dt className="font-mono text-[0.68rem] uppercase tracking-[0.14em] text-mn-muted">
                    {attribute.label}
                  </dt>
                  <dd className="mt-2 text-sm leading-6 text-[#aaa9a3]">
                    {option[attribute.key]}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        ))}
      </div>
    </section>
  );
}

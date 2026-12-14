import { ArrowUpRight } from 'lucide-react';
import TrackedLink from '@/components/TrackedLink';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { siteConfig } from '@/lib/site';

// Condensed from workflow.py in the demo_python_sdk_workflow blueprint.
const sample = `from mn_sdk import agent, workflow


class IncidentAgents:
    @agent.defn(name="normalize", type="map", runner="host_local", timeout_seconds=10)
    def normalize(self, incident):
        return {**incident, "severity": int(incident["severity"])}

    @agent.defn(name="summarize", type="reduce", runner="host_local", timeout_seconds=10)
    def summarize(self, incident):
        return {"status": "ready", "incident": incident}


@workflow.defn(name="incident_triage", recovery_mode="local_restart")
class IncidentTriage:
    def __init__(self):
        self.agents = IncidentAgents()

    @workflow.run
    def run(self):
        incident = self.agents.normalize({"service": "checkout", "severity": 2})
        return self.agents.summarize(incident)`;

export function CodeSection() {
  return (
    <section aria-labelledby="code-heading" className="mt-24">
      <div className="mx-auto max-w-2xl text-center">
        <Badge variant="outline">Normal code</Badge>
        <h2
          id="code-heading"
          className="mt-5 font-display text-3xl font-normal leading-[1.12] tracking-[-0.025em] text-[#f4f2ed] sm:text-4xl md:text-5xl"
        >
          Keep your functions. Add decorators.
        </h2>
        <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-mn-muted sm:text-base">
          Steps are Python methods, and the workflow is the code that calls
          them. Decorators tell MirrorNeuron what to run, where to run it, and
          how to recover.
        </p>
      </div>

      <div className="mx-auto mt-10 max-w-4xl overflow-hidden rounded-2xl border border-white/[0.08] bg-[#080807]">
        <div className="border-b border-white/[0.08] bg-[#11110f] px-4 py-2.5 font-mono text-[0.68rem] text-mn-muted sm:px-6">
          workflow.py
        </div>
        <pre
          tabIndex={0}
          aria-label="Example MirrorNeuron workflow in Python"
          className="overflow-x-auto p-4 font-mono text-xs leading-6 text-[#deddd8] sm:p-6"
        >
          <code>
            {sample.split('\n').map((line, index) => (
              <span
                key={index}
                className={
                  line.trimStart().startsWith('@') ? 'text-[#56ccf2]' : undefined
                }
              >
                {`${line}\n`}
              </span>
            ))}
          </code>
        </pre>
      </div>

      <div className="mt-6 text-center">
        <Button asChild variant="link" className="text-sm">
          <TrackedLink
            href={`${siteConfig.blueprintSourceUrl}/demo_python_sdk_workflow`}
            target="_blank"
            rel="noreferrer"
            eventName="open_featured_blueprint"
            eventParams={{
              location: 'why_code',
              blueprint: 'demo_python_sdk_workflow',
            }}
          >
            See the full blueprint
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </TrackedLink>
        </Button>
      </div>
    </section>
  );
}

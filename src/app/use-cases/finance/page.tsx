import UseCasePage from '@/components/use-cases/UseCasePage';
import { createMetadata, siteConfig } from '@/lib/site';

export const metadata = createMetadata({
  title: 'Finance AI Workflow Runtime',
  path: '/use-cases/finance',
  description:
    'Run durable AI workflows for financial document review and startup diligence near private data, with persisted state, sources, and human review.',
  keywords: [
    'self-hosted finance AI',
    'financial AI workflows',
    'AI due diligence workflow',
  ],
});

export default function FinanceUseCase() {
  return (
    <UseCasePage
      eventKey="finance"
      eyebrow="Finance"
      title="Financial AI workflows near sensitive data."
      description="Review document packets, research companies, and prepare diligence reports beside the files they depend on. Keep state through interruptions and results open to review."
      command={{
        value: siteConfig.quickstartCommand,
        label: 'Run finance blueprint',
        title: 'Start with a complete diligence workflow.',
        text: 'Run VC Assistant on its sample startup documents, inspect each stage, then point it at your own folder.',
      }}
      challengeTitle="Diligence is more than one model response."
      challenge={[
        'Documents arrive in mixed formats, public research fails or goes stale, and people need to check the evidence. A useful workflow must preserve its state across all of it.',
        'The runtime should keep private files close without making the team build custom recovery logic for every review process.',
      ]}
      capabilities={[
        {
          title: 'Work that outlives a request',
          text: 'Keep document extraction, research, scoring, and reporting running for as long as the batch needs.',
        },
        {
          title: 'State teams can inspect',
          text: 'Persist job state, events, and artifacts so a team can understand what ran and recover from a known point.',
        },
        {
          title: 'Deployment beside private systems',
          text: 'Run close to confidential documents and internal tools, then add trusted nodes without rewriting the workflow.',
        },
      ]}
      blueprintsTitle="Start from a finance workflow you can inspect."
      blueprints={[
        {
          title: 'VC Assistant',
          text: 'Turn mixed startup documents into company reports with screening scores, evidence, public sources, and missing information. Scores are not valuations or investment recommendations.',
          slug: 'vc_assistant',
        },
      ]}
      closingTitle="Keep execution close to the data."
      closingText="MirrorNeuron provides state, history, retries, and recovery in a runtime you can deploy inside your environment."
    />
  );
}

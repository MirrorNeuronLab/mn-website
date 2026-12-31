import { DownloadOtterDesk } from '@/components/home/DesktopAppSection';
import { Button } from '@/components/ui/button';
import { PageHeader, PageShell } from '@/components/ui/page-shell';
import { createMetadata } from '@/lib/site';

export const metadata = createMetadata({
  title: 'OtterDesk, the MirrorNeuron desktop app',
  path: '/desktop-app',
  description: 'Run AI workflows on your own computer with OtterDesk, the desktop app for MirrorNeuron. Download for macOS, Windows, or Ubuntu Linux.',
});

const steps = [
  ['Choose a co-worker', 'Open the catalog and hire a specialist for the job, such as a research assistant.'],
  ['Give it a task', 'Ask your assistant to compare two research papers. Follow the workflow as it runs and review any requests for approval.'],
  ['Review the findings', 'Read the comparison in the conversation and ask follow-up questions about the evidence.'],
];

export default function DesktopAppPage() {
  return (
    <PageShell>
      <PageHeader
        eyebrow="Desktop app"
        title="Run MirrorNeuron with OtterDesk"
        description="MirrorNeuron is the open-source foundation that runs your AI workflows and saves their progress. OtterDesk is its desktop app. You can assign work, see each step, and review results without writing code."
        actions={
          <>
            <DownloadOtterDesk />
            <Button asChild variant="secondary">
              <a href="https://otterdesk.app">Visit OtterDesk</a>
            </Button>
          </>
        }
      />
      <p className="mt-4 text-sm text-mn-muted">Available for macOS, Windows, and Ubuntu Linux</p>
      <section className="mt-16">
        <h2 className="text-3xl font-medium tracking-tight">Try a research task</h2>
        <ol className="mt-6 grid gap-5 md:grid-cols-3">
          {steps.map(([title, description]) => (
            <li key={title} className="rounded-2xl border border-white/10 bg-white/5 p-6">
              <h3 className="text-lg font-medium">{title}</h3>
              <p className="mt-3 leading-7 text-mn-muted">{description}</p>
            </li>
          ))}
        </ol>
      </section>
    </PageShell>
  );
}

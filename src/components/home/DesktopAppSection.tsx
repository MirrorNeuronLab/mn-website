import Image from 'next/image';
import Link from 'next/link';
import { Download } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Section } from '@/components/ui/section';
import workflow from '../../../public/otterdesk-workflow.webp';

export function DownloadOtterDesk() {
  return (
    <Button asChild>
      <a href="https://otterdesk.app/download">
        <Download className="size-4" aria-hidden="true" />
        Download OtterDesk
      </a>
    </Button>
  );
}

export function DesktopAppSection() {
  return (
    <Section id="desktop-app" className="border-t border-white/10">
      <div className="mn-container grid items-center gap-10 lg:grid-cols-2">
        <div>
          <h2 className="mn-section-title">Use MirrorNeuron on our desktop app</h2>
          <p className="mn-section-lede">
            Download OtterDesk, our desktop app for MirrorNeuron. Choose an AI
            co-worker, give it a task, and follow each step on your own machine.
          </p>
          <div className="mt-7 flex flex-wrap items-center gap-4">
            <DownloadOtterDesk />
            <Button asChild variant="secondary">
              <Link href="/desktop-app">Explore OtterDesk</Link>
            </Button>
          </div>
          <p className="mt-4 text-sm text-mn-muted">For macOS, Windows, and Ubuntu Linux</p>
        </div>
        <Image
          src={workflow}
          alt="OtterDesk showing completed, running, and upcoming steps in a procurement workflow"
          sizes="(min-width: 1024px) 560px, 100vw"
          className="rounded-xl border border-white/10"
        />
      </div>
    </Section>
  );
}

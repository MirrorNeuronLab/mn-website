import { ArrowRight } from 'lucide-react';
import TrackedLink from '@/components/TrackedLink';
import { WorkflowBackground } from './WorkflowBackground';
import { Button } from '@/components/ui/button';
import InstallCommand from '@/components/ui/install-command';
import { siteConfig } from '@/lib/site';

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-[#0c0c0b]">
      <WorkflowBackground />
      {/* Ambient top glow */}
      <div className="pointer-events-none absolute left-1/2 top-0 h-[420px] w-full max-w-6xl -translate-x-1/2 overflow-hidden" aria-hidden="true">
        <div className="absolute left-1/2 top-[-110px] h-[340px] w-[80%] max-w-4xl -translate-x-1/2 rounded-full bg-[#56ccf2]/[0.09] blur-[120px]" />
      </div>

      <div className="mn-container relative z-10 py-6 md:py-28 lg:py-32">
        {/* Centered Hero Header over workflow background */}
        <div className="relative mx-auto max-w-3xl rounded-[2rem] px-0 py-8 text-center sm:px-6 md:px-12 md:py-12">
          {/* 30% dark backdrop + bloom so copy/CTA stay legible over the full-bleed animation */}
          <div
            className="pointer-events-none absolute inset-0 rounded-[2rem] bg-black/30 shadow-[0_0_90px_24px_rgba(0,0,0,0.30)] backdrop-blur-[2px]"
            aria-hidden="true"
          />
          <div className="relative">
          <h1 className="mn-display-title mx-auto text-balance text-4xl sm:text-5xl lg:text-[3.25rem] font-medium tracking-[-0.03em] leading-[1.1] text-[#f4f2ed] [text-shadow:0_2px_28px_rgba(0,0,0,0.85),0_0_2px_rgba(0,0,0,0.6)]">
            <span className="sm:whitespace-nowrap">Run dependable AI workflows</span>
            <br className="hidden sm:block" />{' '}
            <span className="sm:whitespace-nowrap">on your machines</span>
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-sm leading-7 text-[#e2e1db] sm:text-base sm:leading-8 [text-shadow:0_1px_18px_rgba(0,0,0,0.85)]">
            The simplest way to run durable AI workflows. Write normal code;
            MirrorNeuron handles retries, checkpoints, and recovery, without the
            overhead of Airflow or Temporal.
          </p>

          <InstallCommand
            label="Install"
            location="hero"
            variant="compact"
            className="mx-auto mt-8 max-w-xl text-left"
          />

          <div className="mt-5 flex flex-col items-center justify-center gap-3 sm:flex-row [filter:drop-shadow(0_4px_16px_rgba(0,0,0,0.6))]">
            <Button
              asChild
              className="h-11 w-48 max-w-full px-6 text-sm shadow-[0_12px_32px_rgba(0,0,0,0.5)] transition-all hover:scale-[1.02]"
            >
              <TrackedLink
                href="/#quickstart"
                eventName="click_get_started"
                eventParams={{ location: 'hero' }}
              >
                Run a blueprint
              </TrackedLink>
            </Button>

            <Button
              asChild
              variant="secondary"
              className="h-11 w-48 max-w-full rounded-full border-white/20 bg-[#0c0c0b]/60 px-6 text-sm text-[#f4f2ed] shadow-[0_8px_24px_rgba(0,0,0,0.45)] backdrop-blur-md transition-all hover:border-white/30 hover:bg-[#0c0c0b]/80"
            >
              <TrackedLink
                href={siteConfig.repoUrl}
                eventName="open_github"
                eventParams={{ location: 'hero' }}
                target="_blank"
                rel="noreferrer"
              >
                View on GitHub
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </TrackedLink>
            </Button>
          </div>

          <div className="mt-7 flex flex-wrap items-center justify-center gap-x-2.5 gap-y-2 text-xs text-[#c9c8c2] [text-shadow:0_1px_14px_rgba(0,0,0,0.85)]">
            <TrackedLink
              href={siteConfig.changelogUrl}
              target="_blank"
              rel="noreferrer"
              eventName="open_releases"
              eventParams={{ location: 'hero', version: siteConfig.version }}
              className="rounded-full border border-[#56ccf2]/35 bg-[#56ccf2]/10 px-2.5 py-0.5 font-mono text-[0.7rem] text-[#9be1fa] backdrop-blur-sm transition-colors hover:border-[#56ccf2]/55 hover:text-white"
            >
              {siteConfig.version}
            </TrackedLink>
            <span aria-hidden="true" className="hidden sm:inline">·</span>
            <span className="rounded-full border border-white/15 bg-white/[0.05] px-2.5 py-0.5 font-mono text-[0.7rem] text-[#f4f2ed] backdrop-blur-sm">
              macOS · Linux · Windows
            </span>
            <span aria-hidden="true" className="hidden sm:inline">·</span>
            <span className="font-mono">MIT licensed</span>
          </div>

          </div>
        </div>
      </div>
    </section>
  );
}

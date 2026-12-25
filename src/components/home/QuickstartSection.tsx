'use client';

import { ArrowRight, ArrowUpRight, ChevronDown } from 'lucide-react';
import TrackedLink from '@/components/TrackedLink';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import InstallCommand, {
  InstallPlatformTabs,
} from '@/components/ui/install-command';
import { Separator } from '@/components/ui/separator';
import ShellCommand from '@/components/ui/shell-command';
import { Section } from '@/components/ui/section';
import {
  getInstallPlatformMeta,
  useInstallPlatform,
} from '@/lib/install-platform';
import { siteConfig } from '@/lib/site';

export function QuickstartSection() {
  const [platform] = useInstallPlatform();
  const meta = getInstallPlatformMeta(platform);
  const isWindows = platform === 'windows';

  return (
    <Section id="quickstart" className="border-t border-white/[0.08]">
      <div className="mn-container">
        <div className="mn-section-head">
          <Badge variant="outline">Quickstart</Badge>
          <h2 className="mn-section-title">
            Run your first workflow.
          </h2>
          <p className="mn-section-lede">
            Start from a working blueprint on macOS, Linux, or Windows, inspect
            the execution, then replace the example logic with your own code.
          </p>
        </div>

        {/* Terminal frame */}
        <div className="mx-auto mt-12 max-w-3xl overflow-hidden rounded-2xl border border-white/[0.08] bg-[#080807] shadow-[0_20px_60px_rgba(0,0,0,0.5)]">
          <div className="flex min-h-10 flex-wrap items-center justify-between gap-2 border-b border-white/[0.08] bg-[#11110f] px-4 py-1.5">
            <div className="flex items-center gap-2.5">
              <div className="flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-white/[0.12]" />
                <span className="h-2.5 w-2.5 rounded-full bg-white/[0.12]" />
                <span className="h-2.5 w-2.5 rounded-full bg-white/[0.12]" />
              </div>
              <span className="font-mono text-[0.68rem] text-mn-muted">
                {meta.shell} — mirrorneuron {siteConfig.version}
              </span>
            </div>
            <InstallPlatformTabs location="quickstart" />
          </div>

          <div className="grid gap-4 p-4 sm:p-6">
            <InstallCommand
              label="1. Install MirrorNeuron"
              location="quickstart"
              copyControl="icon"
              variant="bare"
              showPlatformTabs={false}
            />
            <Separator className="bg-white/[0.08]" />
            <ShellCommand
              command={siteConfig.quickstartCommand}
              prompt={meta.prompt}
              label="2. Run a working blueprint"
              eventName="copy_quickstart_example_command"
              eventParams={{ location: 'quickstart', platform: meta.id }}
              copyControl="icon"
              variant="bare"
            />
          </div>
        </div>

        <div className="mx-auto mt-6 max-w-2xl space-y-3 text-center text-sm leading-7 text-[#888781]">
          <p hidden={isWindows}>
            If your shell can&apos;t find <code className="font-mono text-[#deddd8]">mn</code>{' '}
            after installing, open a new terminal.
          </p>
          <p hidden={!isWindows}>
            Run in PowerShell on Windows 11 (sets up WSL2, Podman, and the local
            runtime). Open a new terminal if <code className="font-mono text-[#deddd8]">mn</code>{' '}
            isn&apos;t found yet; after a Windows restart, run{' '}
            <code className="font-mono text-[#deddd8]">mn runtime start</code>.
          </p>
          <p>
            VC Assistant reads the sample startup documents it ships with and
            writes a report for each company, plus an index of the batch.
          </p>
        </div>

        <details className="group mx-auto mt-6 max-w-3xl rounded-2xl border border-white/[0.08] bg-[#11110f]/60">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-3 rounded-2xl px-5 py-3.5 text-sm text-[#aaa9a3] transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-[#56ccf2] [&::-webkit-details-marker]:hidden">
            Uninstall MirrorNeuron
            <ChevronDown
              className="h-4 w-4 transition-transform group-open:rotate-180"
              aria-hidden="true"
            />
          </summary>
          <div className="border-t border-white/[0.08] p-4 sm:p-5">
            <ShellCommand
              command={meta.uninstallCommand}
              prompt={meta.prompt}
              label={`Uninstall (${meta.label})`}
              eventName="copy_uninstall_command"
              eventParams={{ location: 'quickstart', platform: meta.id }}
              copyControl="icon"
              variant="bare"
              headerAccessory={<InstallPlatformTabs location="uninstall" />}
            />
            <p className="mt-3 text-xs leading-6 text-mn-muted">
              The uninstaller asks for confirmation before removing anything.
              {isWindows ? ' WSL, Podman, and llama.cpp stay installed.' : ''}
            </p>
          </div>
        </details>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-x-8 gap-y-3">
          <Button asChild variant="link" className="text-sm text-[#56ccf2] hover:text-[#9be1fa]">
            <TrackedLink
              href={`${siteConfig.docsUrl}/docs/quickstart`}
              target="_blank"
              rel="noreferrer"
              eventName="click_quickstart_docs"
              eventParams={{ location: 'quickstart_footer' }}
            >
              Follow the full quickstart
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </TrackedLink>
          </Button>
          <Button asChild variant="link" className="text-sm text-[#56ccf2] hover:text-[#9be1fa]">
            <TrackedLink
              href="/blueprints"
              eventName="click_quickstart_blueprints"
              eventParams={{ location: 'quickstart_footer' }}
            >
              Browse all blueprints
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </TrackedLink>
          </Button>
        </div>
      </div>
    </Section>
  );
}

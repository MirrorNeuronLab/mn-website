'use client';

import ShellCommand from '@/components/ui/shell-command';
import { trackEvent } from '@/lib/analytics';
import {
  getInstallPlatformMeta,
  INSTALL_PLATFORMS,
  useInstallPlatform,
  type InstallPlatform,
} from '@/lib/install-platform';

type InstallPlatformTabsProps = {
  location: string;
  className?: string;
};

export function InstallPlatformTabs({
  location,
  className = '',
}: InstallPlatformTabsProps) {
  const [platform, setPlatform] = useInstallPlatform();

  function selectPlatform(next: InstallPlatform) {
    if (next === platform) {
      return;
    }

    setPlatform(next);
    trackEvent('filter_install_platform', {
      platform: next,
      location,
    });
  }

  return (
    <div
      role="group"
      aria-label="Select operating system"
      className={`inline-flex items-center rounded-lg border border-white/10 bg-white/[0.03] p-0.5 ${className}`}
    >
      {INSTALL_PLATFORMS.map((item) => {
        const active = platform === item.id;

        return (
          <button
            key={item.id}
            type="button"
            aria-pressed={active}
            onClick={() => selectPlatform(item.id)}
            className={`rounded-md px-2.5 py-1.5 font-mono text-[0.7rem] leading-none transition-colors focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#56ccf2] ${
              active
                ? 'bg-[#56ccf2]/15 text-[#e4f1fc] shadow-[inset_0_0_0_1px_rgba(86,204,242,0.35)]'
                : 'text-mn-muted hover:text-[#deddd8]'
            }`}
          >
            {item.label}
          </button>
        );
      })}
    </div>
  );
}

type InstallCommandProps = {
  label: string;
  location: string;
  variant?: 'default' | 'compact' | 'bare';
  copyControl?: 'text' | 'icon';
  showPlatformTabs?: boolean;
  className?: string;
};

export default function InstallCommand({
  label,
  location,
  variant = 'compact',
  copyControl = 'icon',
  showPlatformTabs = true,
  className = '',
}: InstallCommandProps) {
  const [platform] = useInstallPlatform();
  const meta = getInstallPlatformMeta(platform);
  const resolvedLabel =
    meta.id === 'windows' ? `${label} (PowerShell)` : label;

  return (
    <ShellCommand
      command={meta.command}
      prompt={meta.prompt}
      label={resolvedLabel}
      eventName="copy_install_command"
      eventParams={{
        location,
        platform: meta.id,
        shell: meta.shell,
      }}
      variant={variant}
      copyControl={copyControl}
      headerAccessory={
        showPlatformTabs ? <InstallPlatformTabs location={location} /> : undefined
      }
      className={className}
    />
  );
}

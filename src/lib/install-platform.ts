'use client';

import { useSyncExternalStore } from 'react';
import { siteConfig } from '@/lib/site';

export type InstallPlatform = 'macos' | 'linux' | 'windows';

export type InstallPlatformMeta = {
  id: InstallPlatform;
  label: string;
  shell: string;
  prompt: string;
  command: string;
  uninstallCommand: string;
};

export const INSTALL_PLATFORMS: readonly InstallPlatformMeta[] = [
  {
    id: 'macos',
    label: 'macOS',
    shell: 'Terminal',
    prompt: '$',
    command: siteConfig.installCommand,
    uninstallCommand: siteConfig.uninstallCommand,
  },
  {
    id: 'linux',
    label: 'Linux',
    shell: 'bash',
    prompt: '$',
    command: siteConfig.installCommand,
    uninstallCommand: siteConfig.uninstallCommand,
  },
  {
    id: 'windows',
    label: 'Windows',
    shell: 'PowerShell',
    prompt: 'PS>',
    command: siteConfig.windowsInstallCommand,
    uninstallCommand: siteConfig.windowsUninstallCommand,
  },
];

export function getInstallPlatformMeta(
  platform: InstallPlatform,
): InstallPlatformMeta {
  return (
    INSTALL_PLATFORMS.find((item) => item.id === platform) ??
    INSTALL_PLATFORMS[0]
  );
}

let selectedPlatform: InstallPlatform | null = null;
const listeners = new Set<() => void>();

function detectDefaultPlatform(): InstallPlatform {
  const userAgent = navigator.userAgent;

  if (/\bWin(?:dows|64|32)\b/i.test(userAgent)) {
    return 'windows';
  }

  // Android reports "Linux" too, but cannot run the installer.
  if (/\bLinux\b/i.test(userAgent) && !/Android/i.test(userAgent)) {
    return 'linux';
  }

  return 'macos';
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

function getClientSnapshot(): InstallPlatform {
  if (selectedPlatform === null) {
    selectedPlatform = detectDefaultPlatform();
  }

  return selectedPlatform;
}

function getServerSnapshot(): InstallPlatform {
  return 'macos';
}

export function setInstallPlatform(platform: InstallPlatform) {
  if (selectedPlatform === platform) {
    return;
  }

  selectedPlatform = platform;
  listeners.forEach((listener) => listener());
}

export function useInstallPlatform() {
  const platform = useSyncExternalStore(
    subscribe,
    getClientSnapshot,
    getServerSnapshot,
  );

  return [platform, setInstallPlatform] as const;
}

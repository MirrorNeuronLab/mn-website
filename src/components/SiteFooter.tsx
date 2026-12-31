import TrackedLink from '@/components/TrackedLink';
import { siteConfig, useCaseLinks } from '@/lib/site';

type FooterLink = { label: string; href: string; external?: boolean };

const footerGroups: { title: string; links: FooterLink[] }[] = [
  {
    title: 'Explore',
    links: [
      { label: 'Why MirrorNeuron', href: '/why' },
      { label: 'Blueprints', href: '/blueprints' },
      { label: 'Blog', href: '/blog' },
      { label: 'Docs', href: siteConfig.docsUrl, external: true },
    ],
  },
  {
    title: 'Use cases',
    links: useCaseLinks.map(({ title, href }) => ({ label: title, href })),
  },
  {
    title: 'Community',
    links: [
      { label: 'GitHub', href: siteConfig.repoUrl, external: true },
      { label: 'Slack', href: siteConfig.slackUrl, external: true },
      { label: 'Discord', href: siteConfig.discordUrl, external: true },
      { label: 'Releases', href: siteConfig.changelogUrl, external: true },
    ],
  },
  {
    title: 'Legal',
    links: [
      { label: 'Privacy', href: '/privacy' },
      { label: 'Terms', href: '/terms' },
    ],
  },
];

export default function SiteFooter() {
  return (
    <footer className="border-t border-white/[0.08] bg-[#0c0c0b]">
      <div className="mx-auto grid w-full max-w-6xl gap-12 px-6 py-14 md:grid-cols-[1.5fr_2fr] md:py-18">
        <div>
          <div className="font-display text-xl font-medium tracking-[-0.01em] text-[#f4f2ed]">MirrorNeuron</div>
          <p className="mt-3 max-w-xs text-sm leading-6 text-mn-muted">
            Your AI on your machines.
          </p>
          <p className="mt-3 max-w-xs text-sm leading-6 text-mn-muted">
            MirrorNeuron is the foundation for{' '}
            <a
              href="https://otterdesk.app"
              target="_blank"
              rel="noreferrer"
              className="underline underline-offset-4 hover:text-white"
            >
              OtterDesk
            </a>
            , its desktop app.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-mn-muted">
            <span>© {new Date().getFullYear()} {siteConfig.legalName}</span>
            <span aria-hidden="true">·</span>
            <TrackedLink
              href={siteConfig.changelogUrl}
              target="_blank"
              rel="noreferrer"
              eventName="click_footer_link"
              eventParams={{
                label: siteConfig.version,
                destination: siteConfig.changelogUrl,
                external: true,
                cta_group: 'footer',
              }}
              className="font-mono text-[#aaa9a3] transition-colors hover:text-white"
            >
              {siteConfig.version}
            </TrackedLink>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-8 sm:grid-cols-4">
          {footerGroups.map((group) => (
            <div key={group.title}>
              <h2 className="font-sans text-[0.65rem] font-medium uppercase tracking-[0.18em] text-mn-muted">
                {group.title}
              </h2>
              <ul className="mt-4 space-y-3 text-sm text-[#aaa9a3]">
                {group.links.map((link) => (
                  <li key={link.label}>
                    <TrackedLink
                      href={link.href}
                      target={link.external ? '_blank' : undefined}
                      rel={link.external ? 'noreferrer' : undefined}
                      eventName="click_footer_link"
                      eventParams={{
                        label: link.label,
                        destination: link.href,
                        external: Boolean(link.external),
                        cta_group: 'footer',
                      }}
                      className="transition-colors hover:text-white"
                    >
                      {link.label}
                    </TrackedLink>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </footer>
  );
}

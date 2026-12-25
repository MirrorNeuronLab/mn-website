import InstallCommand from '@/components/ui/install-command';

export function ClosingSection() {
  return (
    <section aria-labelledby="close-heading" className="mt-24">
      <h2
        id="close-heading"
        className="text-center font-display text-3xl font-normal leading-[1.12] tracking-[-0.025em] text-[#f4f2ed] sm:text-4xl md:text-5xl"
      >
        Try it now
      </h2>
      <p className="mt-3 text-center font-mono text-xs text-mn-muted">
        macOS · Linux · Windows
      </p>
      <div className="mx-auto mt-6 max-w-xl">
        <InstallCommand
          label="Install MirrorNeuron"
          location="why_close"
          copyControl="icon"
          variant="compact"
        />
      </div>
    </section>
  );
}

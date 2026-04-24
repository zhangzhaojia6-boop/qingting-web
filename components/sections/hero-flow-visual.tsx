type HeroSignal = {
  id: string;
  label: string;
  value: string;
};

type HeroDevice = {
  id: string;
  label: string;
  focus: string;
};

type HeroFlowVisualProps = {
  signals: readonly HeroSignal[];
  devices: readonly HeroDevice[];
};

export function HeroFlowVisual({ signals, devices }: HeroFlowVisualProps) {
  return (
    <div className="hero-flow" aria-hidden="true">
      <img
        src="/reference/artboards/01.png"
        alt="module 01 reference"
        className="hero-flow__reference-image pointer-events-none absolute inset-4 h-[calc(100%-2rem)] w-[calc(100%-2rem)] rounded-[1.6rem]"
      />
      <div className="hero-flow__veil" />
      <div className="hero-flow__grid" />
      <div className="hero-flow__orb hero-flow__orb--north" />
      <div className="hero-flow__orb hero-flow__orb--south" />
      <div className="hero-flow__ring hero-flow__ring--outer" />
      <div className="hero-flow__ring hero-flow__ring--middle" />
      <div className="hero-flow__ring hero-flow__ring--inner" />
      <div className="hero-flow__beam hero-flow__beam--vertical" />
      <div className="hero-flow__beam hero-flow__beam--horizontal" />
      <div className="hero-flow__beam hero-flow__beam--diagonal" />
      <div className="hero-flow__plane hero-flow__plane--a" />
      <div className="hero-flow__plane hero-flow__plane--b" />
      <div className="hero-flow__cluster hero-flow__cluster--a">
        <span className="hero-flow__node" />
        <span className="hero-flow__node" />
        <span className="hero-flow__node" />
      </div>
      <div className="hero-flow__cluster hero-flow__cluster--b">
        <span className="hero-flow__node" />
        <span className="hero-flow__node" />
        <span className="hero-flow__node" />
      </div>
      <div className="hero-flow__cluster hero-flow__cluster--c">
        <span className="hero-flow__node" />
        <span className="hero-flow__node" />
        <span className="hero-flow__node" />
      </div>
      <div className="pointer-events-none absolute left-4 top-4 z-20 hidden gap-2 md:flex">
        {signals.map((signal) => (
          <div
            key={signal.id}
            className="rounded-full border border-[var(--portal-color-border-subtle)] bg-white/84 px-3 py-1.5 text-[11px] uppercase tracking-[0.18em] text-[var(--portal-color-text-primary)]"
          >
            <span className="text-[var(--portal-color-text-muted)]">{signal.label}</span>
            <span className="mx-1 text-[var(--portal-color-text-muted)]">/</span>
            <span>{signal.value}</span>
          </div>
        ))}
      </div>
      <div className="pointer-events-none absolute bottom-4 left-4 z-20 hidden grid-cols-3 gap-2 md:grid">
        {devices.map((device) => (
          <div key={device.id} className="rounded-xl border border-[var(--portal-color-border-subtle)] bg-white/88 px-3 py-2">
            <p className="text-[10px] uppercase tracking-[0.14em] text-[var(--portal-color-text-muted)]">{device.label}</p>
            <p className="mt-1 text-xs font-medium text-[var(--portal-color-text-primary)]">{device.focus}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

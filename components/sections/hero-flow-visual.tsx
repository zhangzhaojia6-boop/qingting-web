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
            className="rounded-full border border-white/20 bg-black/35 px-3 py-1.5 text-[11px] uppercase tracking-[0.18em] text-white/86"
          >
            <span className="text-white/56">{signal.label}</span>
            <span className="mx-1 text-white/40">/</span>
            <span>{signal.value}</span>
          </div>
        ))}
      </div>
      <div className="pointer-events-none absolute bottom-4 left-4 z-20 hidden grid-cols-3 gap-2 md:grid">
        {devices.map((device) => (
          <div key={device.id} className="rounded-xl border border-white/14 bg-black/40 px-3 py-2">
            <p className="text-[10px] uppercase tracking-[0.14em] text-white/58">{device.label}</p>
            <p className="mt-1 text-xs font-medium text-white/86">{device.focus}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

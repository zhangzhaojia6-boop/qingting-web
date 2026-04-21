export function HeroFlowVisual() {
  return (
    <div className="hero-flow" aria-hidden="true">
      <div className="hero-flow__grid" />
      <div className="hero-flow__orb hero-flow__orb--a" />
      <div className="hero-flow__orb hero-flow__orb--b" />
      <div className="hero-flow__arc hero-flow__arc--a" />
      <div className="hero-flow__arc hero-flow__arc--b" />
      <div className="hero-flow__arc hero-flow__arc--c" />
      <div className="hero-flow__node hero-flow__node--a" />
      <div className="hero-flow__node hero-flow__node--b" />
      <div className="hero-flow__node hero-flow__node--c" />
      <div className="hero-flow__panel hero-flow__panel--primary">
        <span className="hero-flow__eyebrow">Flow Snapshot</span>
        <strong>Lead → Qualify → Route → Follow Up</strong>
        <p>把销售线索判断、任务分发和跟进节奏收进同一条可治理流程。</p>
      </div>
      <div className="hero-flow__panel hero-flow__panel--secondary">
        <span className="hero-flow__eyebrow">Control Layer</span>
        <strong>Logs / Approval / Human Override</strong>
      </div>
    </div>
  );
}

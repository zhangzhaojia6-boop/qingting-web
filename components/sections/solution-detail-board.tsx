type SolutionDetailBoardProps = {
  problem: string;
  approach: string;
  outcomes: readonly string[];
  governance: readonly string[];
  integrations: readonly string[];
};

export function SolutionDetailBoard({
  problem,
  approach,
  outcomes,
  governance,
  integrations,
}: SolutionDetailBoardProps) {
  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <article className="solution-shell">
        <div className="solution-shell__top">
          <p className="solution-shell__eyebrow">Problem</p>
        </div>
        <h2 className="solution-shell__title">问题</h2>
        <p className="solution-shell__summary">{problem}</p>
      </article>

      <article className="solution-shell">
        <div className="solution-shell__top">
          <p className="solution-shell__eyebrow">Approach</p>
        </div>
        <h2 className="solution-shell__title">方案</h2>
        <p className="solution-shell__summary">{approach}</p>
      </article>

      <article className="solution-shell">
        <div className="solution-shell__top">
          <p className="solution-shell__eyebrow">Outcomes</p>
        </div>
        <h2 className="solution-shell__title">结果</h2>
        <ul className="solution-shell__list">
          {outcomes.map((item) => (
            <li key={item}>
              <span className="solution-shell__bullet" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </article>

      <article className="solution-shell">
        <div className="solution-shell__top">
          <p className="solution-shell__eyebrow">Governance</p>
        </div>
        <h2 className="solution-shell__title">治理</h2>
        <ul className="solution-shell__list">
          {governance.map((item) => (
            <li key={item}>
              <span className="solution-shell__bullet" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
        <div className="solution-shell__footer text-sm text-[var(--portal-color-text-muted)]">接入：{integrations.join(" / ")}</div>
      </article>
    </div>
  );
}

type CaseDetailBoardProps = {
  challenge: string;
  solution: string;
  results: readonly string[];
  governance: readonly string[];
};

export function CaseDetailBoard({
  challenge,
  solution,
  results,
  governance,
}: CaseDetailBoardProps) {
  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <article className="case-shell">
        <div className="case-shell__top">
          <p className="case-shell__eyebrow">Challenge</p>
        </div>
        <h2 className="case-shell__title">问题</h2>
        <p className="case-shell__summary">{challenge}</p>
      </article>

      <article className="case-shell">
        <div className="case-shell__top">
          <p className="case-shell__eyebrow">Solution</p>
        </div>
        <h2 className="case-shell__title">方案</h2>
        <p className="case-shell__summary">{solution}</p>
      </article>

      <article className="case-shell">
        <div className="case-shell__top">
          <p className="case-shell__eyebrow">Results</p>
        </div>
        <h2 className="case-shell__title">结果</h2>
        <ul className="case-shell__list">
          {results.map((item) => (
            <li key={item}>
              <span className="case-shell__bullet" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </article>

      <article className="case-shell">
        <div className="case-shell__top">
          <p className="case-shell__eyebrow">Governance</p>
        </div>
        <h2 className="case-shell__title">治理</h2>
        <ul className="case-shell__list">
          {governance.map((item) => (
            <li key={item}>
              <span className="case-shell__bullet" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </article>
    </div>
  );
}

function RulePanel({ result }) {
  return (
    <div className="rounded-[32px] border border-white/10 bg-slate-950/80 p-6 shadow-glass">
      <div className="flex items-center justify-between gap-4">
        <div>
          <p className="text-sm uppercase tracking-[0.3em] text-cyan-300/70">Fuzzy reasoning</p>
          <h3 className="mt-2 text-2xl font-semibold text-white">Rule explanation panel</h3>
        </div>
      </div>

      <div className="mt-6 space-y-6">
        {result ? (
          <>
            <div className="rounded-3xl border border-white/10 bg-slate-900/80 p-5">
              <p className="text-sm text-slate-400">Fuzzy score</p>
              <p className="mt-3 text-4xl font-semibold text-white">{result.fuzzy_score}</p>
              <p className="mt-2 text-sm text-slate-400">The centroid-driven score helps classify the final performance label.</p>
            </div>

            <div className="space-y-4">
              {result.rule_explanations.map((item, index) => (
                <div key={`${item.rule}-${index}`} className="rounded-3xl border border-white/10 bg-slate-900/80 p-5">
                  <div className="flex items-center justify-between gap-3">
                    <p className="text-sm font-semibold text-white">Rule {index + 1}</p>
                    <span className="rounded-full bg-cyan-500/10 px-3 py-1 text-xs text-cyan-200">{item.activation}%</span>
                  </div>
                  <p className="mt-3 text-slate-300">{item.rule}</p>
                  <p className="mt-2 text-sm text-slate-400">Outcome: {item.target}</p>
                </div>
              ))}
            </div>
          </>
        ) : (
          <p className="text-slate-400">Prediction results will populate here with rule-by-rule reasoning and activation strength.</p>
        )}
      </div>
    </div>
  );
}

export default RulePanel;

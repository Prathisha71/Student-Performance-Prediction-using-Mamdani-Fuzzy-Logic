import { motion } from "framer-motion";

function ResultCard({ result, loading }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="rounded-[32px] border border-white/10 bg-gradient-to-br from-slate-950 to-slate-900 p-6 shadow-glass"
    >
      <div className="flex items-center justify-between gap-4">
        <div>
          <p className="text-sm uppercase tracking-[0.3em] text-cyan-300/70">Prediction snapshot</p>
          <h2 className="mt-2 text-2xl font-semibold text-white">Result summary</h2>
        </div>
        <span className="rounded-3xl bg-white/5 px-4 py-2 text-xs uppercase tracking-[0.3em] text-cyan-200">AI powered</span>
      </div>

      <div className="mt-6 space-y-4">
        {result ? (
          <>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-3xl border border-white/10 bg-slate-950/80 p-5">
                <p className="text-sm text-slate-400">Predicted performance</p>
                <p className="mt-3 text-3xl font-semibold text-white">{result.predicted_performance}</p>
              </div>
              <div className="rounded-3xl border border-white/10 bg-slate-950/80 p-5">
                <p className="text-sm text-slate-400">Confidence score</p>
                <p className="mt-3 text-3xl font-semibold text-white">{result.confidence_score}%</p>
              </div>
            </div>
            <div className="rounded-3xl border border-white/10 bg-slate-950/80 p-5">
              <p className="text-sm text-slate-400">Improvement recommendations</p>
              <ul className="mt-4 space-y-3 text-slate-200">
                {result.recommendations.map((tip) => (
                  <li key={tip} className="rounded-3xl bg-slate-900/80 p-4 text-sm text-slate-200">{tip}</li>
                ))}
              </ul>
            </div>
          </>
        ) : (
          <div className="rounded-3xl border border-dashed border-white/10 bg-slate-900/70 p-6 text-slate-400">
            {loading ? "Preparing fuzzy analytics..." : "Enter your academic metrics and submit to see a prediction."}
          </div>
        )}
      </div>
    </motion.div>
  );
}

export default ResultCard;

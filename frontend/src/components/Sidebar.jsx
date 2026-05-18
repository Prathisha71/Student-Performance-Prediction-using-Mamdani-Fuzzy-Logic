import { motion } from "framer-motion";

const menu = [
  { id: "predict", label: "Predict" },
  { id: "results", label: "Results" },
  { id: "analytics", label: "Analytics" },
  { id: "history", label: "History" },
];

function Sidebar({ selected, onSelect, theme }) {
  return (
    <aside className="hidden w-72 shrink-0 rounded-[40px] border border-white/10 bg-slate-950/70 p-6 shadow-glass backdrop-blur-xl lg:block">
      <div className="space-y-5">
        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-cyan-300/70">Student AI System</p>
          <h2 className="mt-3 text-3xl font-semibold text-white">Mamdani Predictor</h2>
          <p className="mt-2 text-slate-400">A modern academic performance dashboard with fuzzy logic transparency.</p>
        </div>

        <div className="space-y-3">
          {menu.map((item) => (
            <motion.button
              key={item.id}
              whileHover={{ x: 6 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => onSelect(item.id)}
              className={`flex w-full items-center justify-between rounded-3xl border px-4 py-4 text-left transition ${
                selected === item.id
                  ? "border-cyan-400/40 bg-cyan-500/10 text-cyan-100 shadow-lg"
                  : "border-white/5 bg-slate-950 text-slate-300 hover:border-white/10 hover:bg-slate-900"
              }`}
            >
              <span>{item.label}</span>
              <span className="text-slate-400">→</span>
            </motion.button>
          ))}
        </div>

        <div className="rounded-[28px] bg-slate-900/90 p-4 text-slate-300">
          <p className="text-sm text-white">UI style</p>
          <p className="mt-2 text-xs text-slate-400">{theme === "dark" ? "Dark mode active" : "Light mode active"}</p>
        </div>
      </div>
    </aside>
  );
}

export default Sidebar;

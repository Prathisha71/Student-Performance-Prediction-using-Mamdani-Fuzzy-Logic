import { motion } from "framer-motion";

function Header({ theme, onToggleTheme, status }) {
  return (
    <div className="mb-6 flex flex-col gap-4 rounded-[28px] border border-white/10 bg-slate-950/80 p-6 shadow-glass sm:flex-row sm:items-center sm:justify-between">
      <div>
        <p className="text-sm uppercase tracking-[0.3em] text-cyan-300/70">Live Prediction Dashboard</p>
        <h1 className="mt-2 text-3xl font-semibold text-white">Student Performance Control Panel</h1>
        <p className="mt-3 max-w-2xl text-slate-400">Capture inputs, view fuzzy reasoning, and monitor student progress from one responsive interface.</p>
      </div>

      <div className="flex flex-col gap-3 sm:items-end">
        <motion.button
          whileTap={{ scale: 0.98 }}
          className="inline-flex items-center justify-center rounded-3xl bg-gradient-to-r from-cyan-500 to-sky-500 px-5 py-3 text-sm font-semibold text-slate-950 shadow-lg shadow-cyan-500/20"
          onClick={onToggleTheme}
        >
          Toggle {theme === "dark" ? "Light" : "Dark"}
        </motion.button>
        <div className="rounded-3xl border border-white/10 bg-slate-900/80 px-4 py-3 text-sm text-slate-300">
          <span className="font-medium text-slate-100">System status:</span> {status}
        </div>
      </div>
    </div>
  );
}

export default Header;

import { motion } from "framer-motion";
import { useState } from "react";

const initialState = {
  cgpa: "8.0",
  attendance: "85",
  internals: "24",
  cat1: "10",
  cat2: "11",
  fat: "32",
};

function InputForm({ onSubmit, loading }) {
  const [form, setForm] = useState(initialState);
  const [error, setError] = useState("");

  const updateField = (field, value) => {
    if (!/^[0-9.]*$/.test(value)) return;
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    setError("");
    const values = Object.fromEntries(Object.entries(form).map(([key, value]) => [key, parseFloat(value) || 0]));

    if (values.cgpa < 0 || values.cgpa > 10) return setError("CGPA must be between 0 and 10.");
    if (values.attendance < 0 || values.attendance > 100) return setError("Attendance must be between 0 and 100.");
    if (values.internals < 0 || values.internals > 30) return setError("Internals must be between 0 and 30.");
    if (values.cat1 < 0 || values.cat1 > 15) return setError("CAT 1 must be between 0 and 15.");
    if (values.cat2 < 0 || values.cat2 > 15) return setError("CAT 2 must be between 0 and 15.");
    if (values.fat < 0 || values.fat > 40) return setError("FAT must be between 0 and 40.");

    onSubmit(values);
  };

  const total = [form.internals, form.cat1, form.cat2, form.fat].reduce((sum, value) => sum + Number(value || 0), 0);

  return (
    <motion.form
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      onSubmit={handleSubmit}
      className="space-y-6 rounded-[32px] border border-white/10 bg-slate-950/80 p-6 shadow-glass"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        {[
          { name: "cgpa", label: "CGPA", max: 10, step: 0.1 },
          { name: "attendance", label: "Attendance (%)", max: 100, step: 1 },
          { name: "internals", label: "Internals (0-30)", max: 30, step: 1 },
          { name: "cat1", label: "CAT 1 (0-15)", max: 15, step: 1 },
          { name: "cat2", label: "CAT 2 (0-15)", max: 15, step: 1 },
          { name: "fat", label: "FAT (0-40)", max: 40, step: 1 },
        ].map((input) => (
          <label key={input.name} className="space-y-2 text-sm text-slate-300">
            <span className="font-semibold text-white">{input.label}</span>
            <input
              type="text"
              value={form[input.name]}
              onChange={(event) => updateField(input.name, event.target.value)}
              className="w-full rounded-3xl border border-white/10 bg-slate-900/80 px-4 py-3 text-white outline-none transition focus:border-cyan-400/70 focus:ring-2 focus:ring-cyan-500/20"
              placeholder={input.label}
            />
          </label>
        ))}
      </div>

      <div className="flex flex-col gap-4 rounded-[28px] border border-white/10 bg-slate-900/80 p-5 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-cyan-300/70">Automatic total</p>
          <p className="mt-2 text-3xl font-semibold text-white">{total}</p>
        </div>
        <button
          type="submit"
          disabled={loading}
          className="inline-flex items-center justify-center rounded-3xl bg-gradient-to-r from-cyan-500 to-sky-500 px-6 py-3 text-sm font-semibold text-slate-950 shadow-lg shadow-cyan-500/20 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {loading ? "Predicting..." : "Predict Performance"}
        </button>
      </div>

      {error ? <p className="text-sm text-rose-300">{error}</p> : null}
      <p className="text-sm text-slate-400">The fuzzy engine evaluates CGPA, attendance, internals, CATs and FAT to deliver an explainable prediction.</p>
    </motion.form>
  );
}

export default InputForm;

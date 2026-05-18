import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import Sidebar from "./components/Sidebar";
import Header from "./components/Header";
import InputForm from "./components/InputForm";
import ResultCard from "./components/ResultCard";
import ChartsPanel from "./components/ChartsPanel";
import RulePanel from "./components/RulePanel";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

function App() {
  const [theme, setTheme] = useState("dark");
  const [history, setHistory] = useState([]);
  const [result, setResult] = useState(null);
  const [status, setStatus] = useState("Ready to predict student performance.");
  const [loading, setLoading] = useState(false);
  const [selectedSection, setSelectedSection] = useState("predict");

  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");
    fetchHistory();
  }, [theme]);

  const fetchHistory = async () => {
    try {
      const response = await fetch(`${API_URL}/api/predictions`);
      const data = await response.json();
      if (response.ok) {
        setHistory(data.history || []);
      }
    } catch (error) {
      console.error(error);
    }
  };

  const handlePredict = async (payload) => {
    setLoading(true);
    setStatus("Evaluating fuzzy inference rules...");
    try {
      const response = await fetch(`${API_URL}/api/predict`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await response.json();
      if (!response.ok) {
        setStatus(data.error || "Prediction failed.");
        return;
      }
      setResult(data);
      setStatus("Prediction completed successfully.");
      fetchHistory();
      setSelectedSection("results");
    } catch (error) {
      setStatus("Unable to connect to backend API.");
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const cards = useMemo(() => {
    return [
      {
        title: "Predicted Level",
        value: result?.predicted_performance || "Awaiting input",
        accent: "from-sky-500 via-cyan-400 to-teal-400",
      },
      {
        title: "Total Marks",
        value: result?.total_marks ?? "0",
        accent: "from-fuchsia-500 via-pink-500 to-rose-500",
      },
      {
        title: "Confidence",
        value: result ? `${result.confidence_score}%` : "--",
        accent: "from-emerald-500 via-lime-400 to-yellow-300",
      },
    ];
  }, [result]);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <div className="relative mx-auto flex min-h-screen max-w-[1600px] gap-6 px-4 py-6 xl:px-8">
        <Sidebar selected={selectedSection} onSelect={setSelectedSection} theme={theme} />

        <main className="flex-1 rounded-[32px] border border-white/10 bg-slate-900/70 p-6 shadow-glass backdrop-blur-xl">
          <Header theme={theme} onToggleTheme={() => setTheme(theme === "dark" ? "light" : "dark")} status={status} />

          <section className="grid gap-6 xl:grid-cols-[1.2fr_0.8fr]">
            <div className="space-y-6">
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="space-y-4"
              >
                <div className="rounded-3xl border border-white/10 bg-slate-950/80 p-6 shadow-glass">
                  <h1 className="text-3xl font-semibold text-white">Student Performance Prediction</h1>
                  <p className="mt-3 max-w-2xl text-slate-400">
                    Use the Mamdani fuzzy inference engine to model academic performance and get focused improvement insights.
                  </p>
                </div>

                <InputForm onSubmit={handlePredict} loading={loading} />
              </motion.div>

              <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
                {cards.map((card) => (
                  <motion.div
                    key={card.title}
                    initial={{ opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    className={`rounded-[28px] border border-white/10 bg-gradient-to-br ${card.accent} p-5 shadow-glass`}
                  >
                    <p className="text-sm uppercase tracking-[0.25em] text-white/70">{card.title}</p>
                    <h2 className="mt-4 text-4xl font-semibold text-white">{card.value}</h2>
                  </motion.div>
                ))}
              </div>
            </div>

            <div className="space-y-6">
              <ResultCard result={result} loading={loading} />
              <ChartsPanel result={result} history={history} />
            </div>
          </section>

          <section className="mt-8 grid gap-6 xl:grid-cols-[1.2fr_0.8fr]">
            <RulePanel result={result} />
            <div className="rounded-[32px] border border-white/10 bg-slate-950/80 p-6 shadow-glass">
              <h3 className="text-xl font-semibold text-white">Recent Predictions</h3>
              <div className="mt-4 space-y-4 max-h-[420px] overflow-auto pr-2">
                {history.length === 0 ? (
                  <p className="text-slate-400">No prediction history available yet.</p>
                ) : (
                  history.map((item) => (
                    <div key={item.id} className="rounded-3xl border border-white/10 bg-slate-900/80 p-4">
                      <div className="flex items-center justify-between gap-3">
                        <p className="text-sm text-slate-400">{new Date(item.timestamp).toLocaleString()}</p>
                        <span className="rounded-full bg-emerald-500/15 px-3 py-1 text-xs text-emerald-200">{item.predicted_performance}</span>
                      </div>
                      <div className="mt-3 grid gap-2 text-slate-300 sm:grid-cols-2">
                        <span>CGPA: {item.cgpa}</span>
                        <span>Attendance: {item.attendance}%</span>
                        <span>Total: {item.total_marks}</span>
                        <span>Confidence: {item.confidence_score}%</span>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          </section>
        </main>
      </div>
    </div>
  );
}

export default App;

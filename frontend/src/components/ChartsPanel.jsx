import { ResponsiveContainer, Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Tooltip, LineChart, Line, CartesianGrid, XAxis, YAxis } from "recharts";

function ChartsPanel({ result, history }) {
  const radarData = result
    ? [
        { subject: "CGPA", value: Number(result.membership_contributions.cgpa.high || 0) * 100, fullMark: 100 },
        { subject: "Attendance", value: Number(result.membership_contributions.attendance.high || 0) * 100, fullMark: 100 },
        { subject: "Total", value: Number(result.membership_contributions.outputs.excellent || 0) * 100, fullMark: 100 },
      ]
    : [];

  const trendData = history.slice(0, 8).reverse().map((item, index) => ({
    name: `P${index + 1}`,
    total: item.total_marks,
    confidence: item.confidence_score,
  }));

  const membershipData = result
    ? Object.entries(result.membership_contributions.total).map(([label, value]) => ({
        name: label.replace(/_/g, " "),
        score: Number((value * 100).toFixed(1)),
      }))
    : [];

  return (
    <div className="rounded-[32px] border border-white/10 bg-slate-950/80 p-6 shadow-glass">
      <div className="flex items-center justify-between gap-3">
        <div>
          <p className="text-sm uppercase tracking-[0.3em] text-cyan-300/70">Visual analytics</p>
          <h3 className="mt-2 text-2xl font-semibold text-white">Fuzzy and trend graphs</h3>
        </div>
      </div>

      <div className="mt-6 space-y-8">
        <div className="grid gap-6 xl:grid-cols-2">
          <div className="rounded-3xl border border-white/10 bg-slate-900/80 p-5">
            <p className="text-sm text-slate-400">Academic membership impact</p>
            {result ? (
              <ResponsiveContainer width="100%" height={260}>
                <RadarChart cx="50%" cy="50%" outerRadius="80%" data={radarData}>
                  <PolarGrid stroke="#334155" />
                  <PolarAngleAxis dataKey="subject" tick={{ fill: "#cbd5e1", fontSize: 12 }} />
                  <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} />
                  <Radar name="scores" dataKey="value" stroke="#22d3ee" fill="#06b6d4" fillOpacity={0.3} />
                  <Tooltip wrapperStyle={{ background: "rgba(15, 23, 42, 0.95)", border: "1px solid #334155" }} />
                </RadarChart>
              </ResponsiveContainer>
            ) : (
              <p className="mt-4 text-sm text-slate-400">Chart will render once a prediction result is available.</p>
            )}
          </div>

          <div className="rounded-3xl border border-white/10 bg-slate-900/80 p-5">
            <p className="text-sm text-slate-400">Fuzzy membership contributions</p>
            {result ? (
              <div className="mt-5 space-y-3">
                {membershipData.map((entry) => (
                  <div key={entry.name} className="space-y-1">
                    <div className="flex items-center justify-between text-sm text-slate-300">
                      <span>{entry.name}</span>
                      <span>{entry.score}%</span>
                    </div>
                    <div className="h-2 overflow-hidden rounded-full bg-slate-800">
                      <div className="h-2 rounded-full bg-cyan-400" style={{ width: `${entry.score}%` }} />
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="mt-4 text-sm text-slate-400">Run a prediction to visualize membership contributions.</p>
            )}
          </div>
        </div>

        <div className="rounded-3xl border border-white/10 bg-slate-900/80 p-5">
          <p className="text-sm text-slate-400">Recent prediction analytics</p>
          {trendData.length > 0 ? (
            <ResponsiveContainer width="100%" height={260}>
              <LineChart data={trendData} margin={{ top: 20, right: 20, left: -10, bottom: 0 }}>
                <CartesianGrid stroke="#334155" vertical={false} />
                <XAxis dataKey="name" stroke="#cbd5e1" tickLine={false} axisLine={false} />
                <YAxis stroke="#cbd5e1" tickLine={false} axisLine={false} />
                <Tooltip wrapperStyle={{ background: "rgba(15, 23, 42, 0.95)", border: "1px solid #334155" }} />
                <Line type="monotone" dataKey="total" stroke="#38bdf8" strokeWidth={3} dot={{ r: 4 }} />
                <Line type="monotone" dataKey="confidence" stroke="#22c55e" strokeWidth={3} dot={{ r: 4 }} />
              </LineChart>
            </ResponsiveContainer>
          ) : (
            <p className="mt-4 text-sm text-slate-400">Historical trend will appear after at least one prediction entry.</p>
          )}
        </div>
      </div>
    </div>
  );
}

export default ChartsPanel;

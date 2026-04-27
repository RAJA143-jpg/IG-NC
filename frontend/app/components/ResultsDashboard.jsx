"use client";
import { BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid, ResponsiveContainer } from "recharts";

function MatchCard({ match }) {
  return (
    <div className="rounded-xl border bg-white p-4 shadow-sm">
      <div className="mb-2 flex items-center justify-between">
        <h3 className="text-lg font-semibold">{match.title}</h3>
        <span className="rounded-full bg-blue-100 px-3 py-1 text-sm font-medium text-blue-700">{match.match_score}/100</span>
      </div>
      <p className="text-sm text-slate-600">{match.why}</p>
      <p className="mt-2 text-sm"><strong>Competition:</strong> {match.competition} | <strong>Difficulty:</strong> {match.difficulty}</p>
      <p className="text-sm"><strong>Success Probability:</strong> {match.success_probability}</p>
      <p className="mt-2 text-sm"><strong>Skills:</strong> {match.required_skills.join(", ")}</p>
    </div>
  );
}

export default function ResultsDashboard({ result }) {
  const growth = (result.career_matches || []).map((item) => ({
    title: item.title,
    year1: Number(item.growth["1_year"].replace(/[^0-9.]/g, "").split("-")[0] || 0),
    year5: Number(item.growth["5_year"].replace(/[^0-9.]/g, "").split("-")[0] || 0),
  }));

  return (
    <div className="space-y-6">
      <section className="rounded-xl bg-white p-5 shadow-sm">
        <h2 className="text-xl font-bold">Profile Summary</h2>
        <p className="mt-2 text-slate-700">{result.summary}</p>
      </section>

      <section>
        <h2 className="mb-3 text-xl font-bold">Career Matches</h2>
        <div className="grid gap-4 md:grid-cols-3">
          {result.career_matches.map((match) => (
            <MatchCard key={match.title} match={match} />
          ))}
        </div>
      </section>

      <section className="rounded-xl bg-white p-5 shadow-sm">
        <h2 className="mb-3 text-xl font-bold">Roadmap Timeline</h2>
        <ol className="space-y-2">
          {result.roadmap.map((step) => (
            <li key={step.step} className="rounded border-l-4 border-blue-500 bg-slate-50 p-3">
              <p className="font-medium">Step {step.step}: {step.action}</p>
              <p className="text-sm text-slate-600">Timeline: {step.timeline}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="grid gap-4 md:grid-cols-2">
        <div className="rounded-xl bg-white p-5 shadow-sm">
          <h2 className="mb-3 text-xl font-bold">Growth Graph</h2>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={growth}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="title" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="year1" fill="#60a5fa" name="1Y (LPA min)" />
                <Bar dataKey="year5" fill="#1d4ed8" name="5Y (LPA min)" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="rounded-xl bg-white p-5 shadow-sm">
          <h2 className="mb-3 text-xl font-bold">Reality Check Panel</h2>
          <ul className="space-y-2 text-sm">
            {result.career_matches.map((item) => (
              <li key={item.title}>
                <strong>{item.title}:</strong> Competition {item.competition}, Difficulty {item.difficulty}, Approx success {item.success_probability}.
              </li>
            ))}
          </ul>
          <h3 className="mt-4 font-semibold">Backup Options</h3>
          <p className="text-sm text-slate-700">{result.backup_options.join(", ") || "No backup generated"}</p>
          <h3 className="mt-4 font-semibold">Side Opportunities</h3>
          <p className="text-sm text-slate-700">{result.side_opportunities.join(", ") || "No side opportunities generated"}</p>
        </div>
      </section>
    </div>
  );
}

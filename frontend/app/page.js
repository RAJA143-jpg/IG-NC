"use client";
import { useState } from "react";
import ProfileForm from "./components/ProfileForm";
import ResultsDashboard from "./components/ResultsDashboard";
import { fetchCareerPlan } from "../lib/api";

export default function HomePage() {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");

  const onSubmit = async (payload) => {
    try {
      setLoading(true);
      setError("");
      const data = await fetchCareerPlan(payload);
      setResult(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="mx-auto max-w-7xl space-y-6 p-6">
      <header>
        <h1 className="text-3xl font-bold">Career GPS</h1>
        <p className="text-slate-700">AI-powered career guidance for students and professionals in India.</p>
      </header>

      <ProfileForm onSubmit={onSubmit} loading={loading} />

      {error && <p className="rounded bg-red-100 p-3 text-red-700">{error}</p>}
      {result && <ResultsDashboard result={result} />}
    </main>
  );
}

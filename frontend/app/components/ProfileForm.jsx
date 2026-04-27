"use client";

const qualificationOptions = ["10th", "12th", "Diploma", "Graduate", "Postgraduate", "Other"];

export default function ProfileForm({ onSubmit, loading }) {
  const handleSubmit = (e) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);

    const data = {
      fullName: formData.get("fullName"),
      age: Number(formData.get("age")),
      currentQualification: formData.get("currentQualification"),
      stream: formData.get("stream"),
      skills: String(formData.get("skills") || "")
        .split(",")
        .map((item) => item.trim())
        .filter(Boolean),
      interests: String(formData.get("interests") || "")
        .split(",")
        .map((item) => item.trim())
        .filter(Boolean),
      experienceYears: Number(formData.get("experienceYears") || 0),
      experienceDescription: formData.get("experienceDescription") || "",
      preferredWorkType: formData.get("preferredWorkType"),
      riskAppetite: formData.get("riskAppetite"),
      financialCondition: formData.get("financialCondition"),
      location: formData.get("location") || "India",
    };

    onSubmit(data);
  };

  return (
    <form onSubmit={handleSubmit} className="grid grid-cols-1 gap-3 rounded-xl bg-white p-5 shadow-sm md:grid-cols-2">
      <input name="fullName" required placeholder="Full Name" className="rounded border p-2" />
      <input name="age" required type="number" min={13} max={70} placeholder="Age" className="rounded border p-2" />

      <select name="currentQualification" className="rounded border p-2">
        {qualificationOptions.map((item) => (
          <option key={item}>{item}</option>
        ))}
      </select>

      <select name="stream" className="rounded border p-2">
        <option>Science</option>
        <option>Commerce</option>
        <option>Arts</option>
        <option>Other</option>
      </select>

      <input name="skills" placeholder="Skills (comma separated)" className="rounded border p-2" />
      <input name="interests" placeholder="Interests (comma separated)" className="rounded border p-2" />
      <input name="experienceYears" type="number" min={0} max={40} placeholder="Experience (years)" className="rounded border p-2" />

      <input
        name="experienceDescription"
        placeholder="Experience description"
        className="rounded border p-2 md:col-span-2"
      />

      <select name="preferredWorkType" className="rounded border p-2">
        <option>Job</option>
        <option>Government Exam</option>
        <option>Freelancing</option>
        <option>Business</option>
      </select>

      <select name="riskAppetite" className="rounded border p-2">
        <option>Low</option>
        <option>Medium</option>
        <option>High</option>
      </select>

      <select name="financialCondition" className="rounded border p-2">
        <option>Needs immediate income</option>
        <option>Can invest time</option>
      </select>

      <input name="location" placeholder="Location (optional)" className="rounded border p-2" />

      <button
        type="submit"
        disabled={loading}
        className="rounded bg-blue-600 px-4 py-2 font-semibold text-white hover:bg-blue-700 md:col-span-2"
      >
        {loading ? "Generating..." : "Generate Career GPS Plan"}
      </button>
    </form>
  );
}

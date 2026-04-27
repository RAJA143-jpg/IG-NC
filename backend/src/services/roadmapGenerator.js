export function generateRoadmap(user, topCareer) {
  const plan = [];
  const skillList = (topCareer.required_skills || []).slice(0, 4).join(", ");

  plan.push({ step: 1, action: `Build foundations in: ${skillList}.`, timeline: "0-2 months" });
  plan.push({ step: 2, action: "Complete 2 guided projects and publish portfolio links.", timeline: "2-4 months" });

  if (topCareer.exams?.length) {
    plan.push({
      step: 3,
      action: `Prepare for key exam/certification: ${topCareer.exams[0]}.`,
      timeline: "3-6 months",
    });
  }

  plan.push({
    step: 4,
    action: user.preferredWorkType === "Freelancing"
      ? "Start with 3 paid freelance gigs (Upwork, LinkedIn, local referrals)."
      : "Apply to 30 targeted roles with tailored resume + mock interviews.",
    timeline: "4-8 months",
  });

  plan.push({
    step: 5,
    action: "Review progress monthly and upgrade one advanced skill every quarter.",
    timeline: "Ongoing",
  });

  return plan;
}

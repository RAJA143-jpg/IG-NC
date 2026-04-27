import { normalizeTextToTokens } from "./profileAnalyzer.js";

function scoreCareer(user, analysis, career) {
  let score = 0;

  const userSkills = new Set((user.skills || []).map((s) => s.toLowerCase()));
  const requiredSkills = (career.requiredSkills || []).map((s) => s.toLowerCase());
  const matchedSkills = requiredSkills.filter((skill) => userSkills.has(skill)).length;
  score += Math.min(40, matchedSkills * 8);

  if (user.stream === career.stream || user.stream === "Other") score += 15;
  if ((career.suitableWorkTypes || []).includes(user.preferredWorkType)) score += 20;

  const userInterestTokens = new Set([
    ...(user.interests || []).flatMap((i) => normalizeTextToTokens(i)),
    ...analysis.inferredInterests,
  ]);

  const careerInterests = (career.interests || []).flatMap((i) => normalizeTextToTokens(i));
  const interestMatches = careerInterests.filter((token) => userInterestTokens.has(token)).length;
  score += Math.min(15, interestMatches * 3);

  if (user.experienceYears >= 2) score += 5;
  if (user.financialCondition === "Needs immediate income" && user.preferredWorkType === "Job") score += 5;

  return Math.max(0, Math.min(100, score));
}

function formatSalary(range) {
  if (!range) return "NA";
  return `₹${(range.min / 100000).toFixed(1)}L - ₹${(range.max / 100000).toFixed(1)}L`;
}

function probabilityFromMatch(matchScore, competition) {
  const competitionPenalty = competition === "High" ? 20 : competition === "Medium" ? 10 : 5;
  return `${Math.max(10, Math.min(85, matchScore - competitionPenalty))}%`;
}

export function buildRecommendations(user, analysis, careers) {
  const ranked = careers
    .map((career) => {
      const matchScore = scoreCareer(user, analysis, career);
      return {
        title: career.title,
        match_score: matchScore,
        why: `Matches your ${analysis.intent.toLowerCase()} preference, skills (${analysis.strengths.join(", "
        )}), and interests.`,
        required_skills: career.requiredSkills || [],
        growth: {
          "1_year": formatSalary(career.salaryRangeINR?.year1),
          "3_year": formatSalary(career.salaryRangeINR?.year3),
          "5_year": formatSalary(career.salaryRangeINR?.year5),
        },
        competition: career.competition,
        difficulty: career.difficulty,
        success_probability: probabilityFromMatch(matchScore, career.competition),
        job_opportunities: career.entryRoles || [],
        exams: career.exams || [],
        side_opportunities: career.sideOpportunities || [],
      };
    })
    .sort((a, b) => b.match_score - a.match_score);

  return ranked.slice(0, 3);
}

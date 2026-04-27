import { CareerPath } from "../models/CareerPath.js";
import { UserProfile } from "../models/UserProfile.js";
import { careerSeeds } from "../data/careerSeeds.js";
import { analyzeProfile } from "../services/profileAnalyzer.js";
import { buildRecommendations } from "../services/matchingEngine.js";
import { generateRoadmap } from "../services/roadmapGenerator.js";
import { enrichSummaryWithAI } from "../services/openaiService.js";

function buildFallbackSummary(profile, bestMatch) {
  return `${profile.fullName}, your strongest current path is ${bestMatch?.title || "a skill-first job track"}. Focus on short-term employability, consistent project practice, and monthly review to improve outcomes.`;
}

export async function seedCareers(req, res) {
  const count = await CareerPath.countDocuments();
  if (count > 0) return res.json({ message: "Career data already seeded", count });

  await CareerPath.insertMany(careerSeeds);
  return res.json({ message: "Career seed data inserted", count: careerSeeds.length });
}

export async function generateCareerPlan(req, res) {
  try {
    const profileInput = req.body;
    const profile = await UserProfile.create(profileInput);

    let careers = await CareerPath.find().lean();
    if (!careers.length) careers = careerSeeds;

    const analysis = analyzeProfile(profileInput);
    const recommendations = buildRecommendations(profileInput, analysis, careers);
    const roadmap = generateRoadmap(profileInput, recommendations[0] || {});

    const backupOptions = recommendations.slice(1).map((item) => item.title);
    const sideOpportunities = Array.from(
      new Set(recommendations.flatMap((item) => item.side_opportunities || []))
    ).slice(0, 5);

    const aiSummary = await enrichSummaryWithAI({
      profile: profileInput,
      top_match: recommendations[0],
      backup_options: backupOptions,
    });

    const response = {
      career_matches: recommendations.map(({ side_opportunities, ...core }) => core),
      roadmap,
      backup_options: backupOptions,
      side_opportunities: sideOpportunities,
      summary: recommendations.length
        ? aiSummary
        : buildFallbackSummary(profileInput, recommendations[0]),
      profile_id: profile._id,
    };

    return res.status(200).json(response);
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
}

export async function getCareerCatalog(req, res) {
  const careers = await CareerPath.find().lean();
  return res.json(careers);
}

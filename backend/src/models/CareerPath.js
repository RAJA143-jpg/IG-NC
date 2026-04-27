import mongoose from "mongoose";

const careerPathSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, unique: true },
    stream: { type: String, required: true },
    requiredSkills: [{ type: String }],
    interests: [{ type: String }],
    suitableWorkTypes: [{ type: String }],
    exams: [{ type: String }],
    entryRoles: [{ type: String }],
    salaryRangeINR: {
      year1: { min: Number, max: Number },
      year3: { min: Number, max: Number },
      year5: { min: Number, max: Number },
    },
    competition: { type: String, enum: ["Low", "Medium", "High"] },
    difficulty: { type: String, enum: ["Low", "Medium", "High"] },
    sideOpportunities: [{ type: String }],
  },
  { timestamps: true }
);

export const CareerPath = mongoose.model("CareerPath", careerPathSchema);

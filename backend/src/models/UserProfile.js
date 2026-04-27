import mongoose from "mongoose";

const userProfileSchema = new mongoose.Schema(
  {
    fullName: { type: String, required: true },
    age: { type: Number, required: true, min: 13, max: 70 },
    currentQualification: { type: String, required: true },
    stream: {
      type: String,
      enum: ["Science", "Commerce", "Arts", "Other"],
      required: true,
    },
    skills: [{ type: String }],
    interests: [{ type: String }],
    experienceYears: { type: Number, default: 0 },
    experienceDescription: { type: String, default: "" },
    preferredWorkType: {
      type: String,
      enum: ["Job", "Government Exam", "Freelancing", "Business"],
      required: true,
    },
    riskAppetite: {
      type: String,
      enum: ["Low", "Medium", "High"],
      required: true,
    },
    financialCondition: {
      type: String,
      enum: ["Needs immediate income", "Can invest time"],
      required: true,
    },
    location: { type: String, default: "India" },
  },
  { timestamps: true }
);

export const UserProfile = mongoose.model("UserProfile", userProfileSchema);

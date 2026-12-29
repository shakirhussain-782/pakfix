import type { KarachiArea, ServiceSlug } from "@/types";

/**
 * Mongoose Provider model placeholder.
 * Replace with a real `mongoose.Schema` and `mongoose.model` once `mongoose` is installed.
 */

export interface IProvider {
  _id?: string;
  userId?: string;
  name: string;
  businessName: string;
  categorySlug: ServiceSlug;
  area: KarachiArea;
  areasCovered: KarachiArea[];
  hourlyRate: number;
  visitFee: number;
  rating: number;
  reviewCount: number;
  completedJobs: number;
  verified: boolean;
  availableToday: boolean;
  bio: string;
  skills: string[];
  createdAt?: Date;
  updatedAt?: Date;
}

export const ProviderSchemaDefinition = {
  name: { type: String, required: true, trim: true },
  businessName: { type: String, required: true, trim: true },
  categorySlug: { type: String, required: true, index: true },
  area: { type: String, required: true, index: true },
  areasCovered: { type: [String], default: [] },
  hourlyRate: { type: Number, required: true },
  visitFee: { type: Number, required: true, default: 500 },
  rating: { type: Number, default: 0, min: 0, max: 5 },
  reviewCount: { type: Number, default: 0 },
  completedJobs: { type: Number, default: 0 },
  verified: { type: Boolean, default: false },
  availableToday: { type: Boolean, default: true },
  bio: { type: String, default: "" },
  skills: { type: [String], default: [] },
} as const;

const ProviderModelPlaceholder = {
  modelName: "Provider",
  schema: ProviderSchemaDefinition,
};

export default ProviderModelPlaceholder;

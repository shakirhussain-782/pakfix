import type { KarachiArea } from "@/types";

/**
 * Mongoose User model placeholder.
 * Replace with a real `mongoose.Schema` and `mongoose.model` once `mongoose` is installed.
 */

export interface IUser {
  _id?: string;
  name: string;
  email: string;
  phone: string;
  role: "customer" | "provider" | "admin";
  defaultArea: KarachiArea;
  savedAddresses: string[];
  createdAt?: Date;
  updatedAt?: Date;
}

export const UserSchemaDefinition = {
  name: { type: String, required: true, trim: true },
  email: { type: String, required: true, unique: true, lowercase: true },
  phone: { type: String, required: true, trim: true },
  role: {
    type: String,
    enum: ["customer", "provider", "admin"],
    default: "customer",
  },
  defaultArea: { type: String, default: "Clifton" },
  savedAddresses: { type: [String], default: [] },
} as const;

const UserModelPlaceholder = {
  modelName: "User",
  schema: UserSchemaDefinition,
};

export default UserModelPlaceholder;

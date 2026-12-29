import type { BookingStatus, KarachiArea } from "@/types";

/**
 * Mongoose Booking model placeholder.
 * Replace with a real `mongoose.Schema` and `mongoose.model` once `mongoose` is installed.
 */

export interface IBooking {
  _id?: string;
  userId?: string;
  providerId: string;
  serviceTitle: string;
  area: KarachiArea;
  address: string;
  scheduledDate: string;
  scheduledSlot: string;
  customerName: string;
  customerPhone: string;
  notes?: string;
  estimatedTotal: number;
  status: BookingStatus;
  createdAt?: Date;
  updatedAt?: Date;
}

export const BookingSchemaDefinition = {
  providerId: { type: String, required: true, index: true },
  serviceTitle: { type: String, required: true },
  area: { type: String, required: true },
  address: { type: String, required: true },
  scheduledDate: { type: String, required: true },
  scheduledSlot: { type: String, required: true },
  customerName: { type: String, required: true },
  customerPhone: { type: String, required: true },
  notes: { type: String, default: "" },
  estimatedTotal: { type: Number, required: true },
  status: {
    type: String,
    enum: ["pending", "confirmed", "in-progress", "completed", "cancelled"],
    default: "pending",
  },
} as const;

const BookingModelPlaceholder = {
  modelName: "Booking",
  schema: BookingSchemaDefinition,
};

export default BookingModelPlaceholder;

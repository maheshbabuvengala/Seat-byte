import mongoose from 'mongoose';

const planSchema = new mongoose.Schema({
  name: { type: String, required: true },
  description: { type: String },
  monthlyPrice: { type: Number, required: true },
  yearlyPrice: { type: Number, required: true },
  trialDays: { type: Number, default: 14 },
  features: [{ type: String }],
  limits: {
    screens: { type: Number, required: true },
    staff: { type: Number, required: true },
    canteens: { type: Number, required: true },
    monthlyOrders: { type: Number, required: true }
  },
  status: { type: String, enum: ["ACTIVE", "INACTIVE"], default: "ACTIVE" }
}, { timestamps: true });

export const Plan = mongoose.model('Plan', planSchema);

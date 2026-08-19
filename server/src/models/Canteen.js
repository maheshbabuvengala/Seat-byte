import mongoose from 'mongoose';

const canteenSchema = new mongoose.Schema({
  theatreId: { type: mongoose.Schema.Types.ObjectId, ref: 'Theatre', required: true },
  name: { type: String, required: true },
  code: { type: String, required: true },
  description: { type: String },
  status: { type: String, enum: ["ACTIVE", "INACTIVE"], default: "ACTIVE" }
}, { timestamps: true });

canteenSchema.index({ theatreId: 1 });

export const Canteen = mongoose.model('Canteen', canteenSchema);

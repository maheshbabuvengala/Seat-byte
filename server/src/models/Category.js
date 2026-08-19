import mongoose from 'mongoose';

const categorySchema = new mongoose.Schema({
  theatreId: { type: mongoose.Schema.Types.ObjectId, ref: 'Theatre', required: true },
  canteenId: { type: mongoose.Schema.Types.ObjectId, ref: 'Canteen', required: true },
  name: { type: String, required: true },
  description: { type: String },
  imageUrl: { type: String },
  sortOrder: { type: Number, default: 0 },
  status: { type: String, enum: ["ACTIVE", "INACTIVE"], default: "ACTIVE" }
}, { timestamps: true });

categorySchema.index({ theatreId: 1, canteenId: 1 });

export const Category = mongoose.model('Category', categorySchema);

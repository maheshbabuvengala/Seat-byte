import mongoose from 'mongoose';

const screenSchema = new mongoose.Schema({
  theatreId: { type: mongoose.Schema.Types.ObjectId, ref: 'Theatre', required: true },
  name: { type: String, required: true },
  screenNumber: { type: Number, required: true },
  capacity: { type: Number, required: true },
  status: { type: String, enum: ["ACTIVE", "INACTIVE"], default: "ACTIVE" }
}, { timestamps: true });

screenSchema.index({ theatreId: 1, screenNumber: 1 }, { unique: true });

export const Screen = mongoose.model('Screen', screenSchema);

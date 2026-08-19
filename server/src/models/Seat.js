import mongoose from 'mongoose';

const seatSchema = new mongoose.Schema({
  theatreId: { type: mongoose.Schema.Types.ObjectId, ref: 'Theatre', required: true },
  screenId: { type: mongoose.Schema.Types.ObjectId, ref: 'Screen', required: true },
  row: { type: String, required: true },
  number: { type: String, required: true },
  displayName: { type: String, required: true },
  seatType: { type: String, enum: ["REGULAR", "PREMIUM", "VIP", "RECLINER"], default: "REGULAR" },
  status: { type: String, enum: ["ACTIVE", "DISABLED"], default: "ACTIVE" },
  qrCodeId: { type: mongoose.Schema.Types.ObjectId, ref: 'QRCode' }
}, { timestamps: true });

seatSchema.index({ screenId: 1, displayName: 1 }, { unique: true });
seatSchema.index({ theatreId: 1, screenId: 1 });

export const Seat = mongoose.model('Seat', seatSchema);

import mongoose from 'mongoose';

const qrCodeSchema = new mongoose.Schema({
  theatreId: { type: mongoose.Schema.Types.ObjectId, ref: 'Theatre', required: true },
  screenId: { type: mongoose.Schema.Types.ObjectId, ref: 'Screen', required: true },
  seatId: { type: mongoose.Schema.Types.ObjectId, ref: 'Seat', required: true },
  tokenHash: { type: String, required: true, unique: true },
  version: { type: Number, default: 1 },
  status: { type: String, enum: ["ACTIVE", "DISABLED"], default: "ACTIVE" },
  generatedAt: { type: Date, default: Date.now },
  regeneratedAt: { type: Date }
}, { timestamps: true });

qrCodeSchema.index({ theatreId: 1, seatId: 1 });

export const QRCode = mongoose.model('QRCode', qrCodeSchema);

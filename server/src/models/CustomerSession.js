import mongoose from 'mongoose';

const customerSessionSchema = new mongoose.Schema({
  sessionTokenHash: { type: String, required: true, unique: true },
  theatreId: { type: mongoose.Schema.Types.ObjectId, ref: 'Theatre', required: true },
  screenId: { type: mongoose.Schema.Types.ObjectId, ref: 'Screen', required: true },
  seatId: { type: mongoose.Schema.Types.ObjectId, ref: 'Seat', required: true },
  showId: { type: mongoose.Schema.Types.ObjectId, ref: 'Show' },
  status: { type: String, enum: ["ACTIVE", "EXPIRED"], default: "ACTIVE" },
  expiresAt: { type: Date, required: true }
}, { timestamps: true });

// TTL index to auto-delete expired sessions
customerSessionSchema.index({ expiresAt: 1 }, { expireAfterSeconds: 0 });

export const CustomerSession = mongoose.model('CustomerSession', customerSessionSchema);

import mongoose from 'mongoose';

const showSchema = new mongoose.Schema({
  theatreId: { type: mongoose.Schema.Types.ObjectId, ref: 'Theatre', required: true },
  screenId: { type: mongoose.Schema.Types.ObjectId, ref: 'Screen', required: true },
  movieName: { type: String, required: true },
  movieId: { type: String },
  startTime: { type: Date, required: true },
  endTime: { type: Date, required: true },
  orderingOpensAt: { type: Date, required: true },
  orderingClosesAt: { type: Date, required: true },
  status: { type: String, enum: ["SCHEDULED", "RUNNING", "COMPLETED", "CANCELLED"], default: "SCHEDULED" },
  createdBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true }
}, { timestamps: true });

showSchema.index({ theatreId: 1, screenId: 1, startTime: 1 });

export const Show = mongoose.model('Show', showSchema);

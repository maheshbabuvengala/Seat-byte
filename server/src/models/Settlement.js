import mongoose from 'mongoose';

const settlementSchema = new mongoose.Schema({
  theatreId: { type: mongoose.Schema.Types.ObjectId, ref: 'Theatre', required: true },
  periodStart: { type: Date, required: true },
  periodEnd: { type: Date, required: true },
  grossAmount: { type: Number, required: true },
  refunds: { type: Number, required: true },
  platformFee: { type: Number, required: true },
  paymentGatewayFee: { type: Number, required: true },
  netAmount: { type: Number, required: true },
  status: { type: String, enum: ["PENDING", "PROCESSING", "SETTLED", "FAILED"], default: "PENDING" },
  settlementReference: { type: String },
  settledAt: { type: Date }
}, { timestamps: true });

export const Settlement = mongoose.model('Settlement', settlementSchema);

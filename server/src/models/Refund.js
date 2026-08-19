import mongoose from 'mongoose';

const refundSchema = new mongoose.Schema({
  theatreId: { type: mongoose.Schema.Types.ObjectId, ref: 'Theatre', required: true },
  orderId: { type: mongoose.Schema.Types.ObjectId, ref: 'Order', required: true },
  paymentId: { type: mongoose.Schema.Types.ObjectId, ref: 'Payment', required: true },
  amount: { type: Number, required: true },
  reason: { type: String, required: true },
  providerRefundId: { type: String },
  status: { type: String, enum: ["PENDING", "PROCESSING", "SUCCESS", "FAILED"], default: "PENDING" },
  requestedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  processedAt: { type: Date }
}, { timestamps: true });

export const Refund = mongoose.model('Refund', refundSchema);

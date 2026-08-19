import mongoose from 'mongoose';

const paymentSchema = new mongoose.Schema({
  theatreId: { type: mongoose.Schema.Types.ObjectId, ref: 'Theatre', required: true },
  orderId: { type: mongoose.Schema.Types.ObjectId, ref: 'Order', required: true },
  provider: { type: String, required: true },
  providerOrderId: { type: String },
  providerPaymentId: { type: String },
  amount: { type: Number, required: true },
  currency: { type: String, default: "INR" },
  method: { type: String },
  status: {
    type: String,
    enum: ["CREATED", "PENDING", "SUCCESS", "FAILED", "REFUNDED", "PARTIALLY_REFUNDED"],
    default: "CREATED"
  },
  failureReason: { type: String },
  verified: { type: Boolean, default: false },
  paidAt: { type: Date }
}, { timestamps: true });

paymentSchema.index({ orderId: 1 });
paymentSchema.index({ theatreId: 1, createdAt: -1 });
paymentSchema.index({ providerPaymentId: 1 });

export const Payment = mongoose.model('Payment', paymentSchema);

import mongoose from 'mongoose';

const subscriptionPaymentSchema = new mongoose.Schema({
  theatreId: { type: mongoose.Schema.Types.ObjectId, ref: 'Theatre', required: true },
  subscriptionId: { type: mongoose.Schema.Types.ObjectId, ref: 'Subscription', required: true },
  planId: { type: mongoose.Schema.Types.ObjectId, ref: 'Plan', required: true },
  amount: { type: Number, required: true },
  currency: { type: String, default: "INR" },
  provider: { type: String, required: true },
  providerPaymentId: { type: String },
  providerOrderId: { type: String },
  status: { type: String, enum: ["PENDING", "SUCCESS", "FAILED", "REFUNDED"], default: "PENDING" },
  billingPeriodStart: { type: Date, required: true },
  billingPeriodEnd: { type: Date, required: true },
  paidAt: { type: Date }
}, { timestamps: true });

export const SubscriptionPayment = mongoose.model('SubscriptionPayment', subscriptionPaymentSchema);

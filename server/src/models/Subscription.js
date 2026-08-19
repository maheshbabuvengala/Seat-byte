import mongoose from 'mongoose';

const subscriptionSchema = new mongoose.Schema({
  theatreId: { type: mongoose.Schema.Types.ObjectId, ref: 'Theatre', required: true },
  planId: { type: mongoose.Schema.Types.ObjectId, ref: 'Plan', required: true },
  status: {
    type: String,
    enum: ["TRIAL", "ACTIVE", "PAST_DUE", "EXPIRED", "CANCELLED"],
    default: "TRIAL"
  },
  billingCycle: { type: String, enum: ["MONTHLY", "YEARLY"], required: true },
  startDate: { type: Date, required: true },
  trialEndsAt: { type: Date },
  currentPeriodStart: { type: Date, required: true },
  currentPeriodEnd: { type: Date, required: true },
  nextBillingDate: { type: Date },
  amount: { type: Number, required: true },
  autoRenew: { type: Boolean, default: true }
}, { timestamps: true });

export const Subscription = mongoose.model('Subscription', subscriptionSchema);

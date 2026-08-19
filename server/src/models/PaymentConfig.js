import mongoose from 'mongoose';

const paymentConfigSchema = new mongoose.Schema({
  theatreId: { type: mongoose.Schema.Types.ObjectId, ref: 'Theatre', required: true },
  provider: { type: String, enum: ["RAZORPAY", "CASHFREE", "STRIPE", "OTHER"], required: true },
  mode: { type: String, enum: ["TEST", "LIVE"], required: true },
  encryptedCredentials: {
    keyId: { type: String, required: true },
    secret: { type: String, required: true },
    webhookSecret: { type: String, required: true }
  },
  status: { type: String, enum: ["ACTIVE", "INACTIVE"], default: "ACTIVE" },
  createdBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true }
}, { timestamps: true });

export const PaymentConfig = mongoose.model('PaymentConfig', paymentConfigSchema);

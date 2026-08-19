import mongoose from 'mongoose';

const couponSchema = new mongoose.Schema({
  theatreId: { type: mongoose.Schema.Types.ObjectId, ref: 'Theatre', required: true },
  code: { type: String, required: true },
  discountType: { type: String, enum: ["PERCENTAGE", "FIXED"], required: true },
  discountValue: { type: Number, required: true },
  minimumOrderAmount: { type: Number },
  maximumDiscount: { type: Number },
  usageLimit: { type: Number },
  usedCount: { type: Number, default: 0 },
  validFrom: { type: Date, required: true },
  validUntil: { type: Date, required: true },
  status: { type: String, enum: ["ACTIVE", "INACTIVE", "EXPIRED"], default: "ACTIVE" }
}, { timestamps: true });

couponSchema.index({ theatreId: 1, code: 1 }, { unique: true });

export const Coupon = mongoose.model('Coupon', couponSchema);

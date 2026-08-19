import mongoose from 'mongoose';

const platformSettingsSchema = new mongoose.Schema({
  maintenanceMode: { type: Boolean, default: false },
  defaultTrialDays: { type: Number, default: 14 },
  defaultCurrency: { type: String, default: "INR" },
  supportEmail: { type: String, required: true },
  supportPhone: { type: String },
  allowedPaymentProviders: [{ type: String }],
  orderSettings: {
    maxItemsPerOrder: { type: Number, default: 10 },
    maxQuantityPerItem: { type: Number, default: 10 }
  }
}, { timestamps: true });

export const PlatformSettings = mongoose.model('PlatformSettings', platformSettingsSchema);

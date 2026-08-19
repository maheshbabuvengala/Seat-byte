import mongoose from 'mongoose';

const theatreSchema = new mongoose.Schema({
  name: { type: String, required: true },
  code: { type: String, required: true, unique: true },
  owner: {
    name: { type: String, required: true },
    email: { type: String, required: true },
    phone: { type: String, required: true }
  },
  contact: {
    email: { type: String, required: true },
    phone: { type: String, required: true },
    website: { type: String }
  },
  address: {
    line1: { type: String, required: true },
    line2: { type: String },
    city: { type: String, required: true },
    state: { type: String, required: true },
    postalCode: { type: String, required: true },
    country: { type: String, required: true }
  },
  gstNumber: { type: String },
  logoUrl: { type: String },
  branding: {
    primaryColor: { type: String },
    secondaryColor: { type: String }
  },
  operatingHours: {
    openingTime: { type: String, required: true },
    closingTime: { type: String, required: true }
  },
  orderingSettings: {
    enabled: { type: Boolean, default: false },
    allowCash: { type: Boolean, default: false },
    serviceFeeType: { type: String, enum: ["FIXED", "PERCENTAGE"], default: "FIXED" },
    serviceFeeValue: { type: Number, default: 0 },
    taxEnabled: { type: Boolean, default: false },
    defaultTaxPercentage: { type: Number, default: 0 }
  },
  status: {
    type: String,
    required: true,
    enum: ["TRIAL", "ACTIVE", "SUSPENDED", "EXPIRED", "CANCELLED"],
    default: "TRIAL"
  },
  subscriptionConfig: {
    type: { type: String, enum: ['PERCENTAGE', 'MONTHLY_PASS'], default: 'MONTHLY_PASS' },
    value: { type: Number, default: 0 }
  },
  subscriptionId: { type: mongoose.Schema.Types.ObjectId, ref: 'Subscription' },
  createdBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  deletedAt: { type: Date },
  deletedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' }
}, { timestamps: true });

theatreSchema.index({ code: 1 }, { unique: true });
theatreSchema.index({ status: 1 });
theatreSchema.index({ "address.city": 1 });

export const Theatre = mongoose.model('Theatre', theatreSchema);

import mongoose from 'mongoose';

const userSchema = new mongoose.Schema({
  theatreId: { type: mongoose.Schema.Types.ObjectId, ref: 'Theatre', default: null },
  canteenId: { type: mongoose.Schema.Types.ObjectId, ref: 'Canteen', default: null },
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  phone: { type: String },
  passwordHash: { type: String, required: true },
  role: {
    type: String,
    required: true,
    enum: ["SUPER_ADMIN", "THEATRE_ADMIN", "CANTEEN_MANAGER", "CANTEEN_STAFF", "DELIVERY_STAFF"]
  },
  permissions: [{ type: String }],
  status: {
    type: String,
    required: true,
    enum: ["ACTIVE", "INACTIVE", "SUSPENDED"],
    default: "ACTIVE"
  },
  lastLoginAt: { type: Date },
  createdBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' }
}, { timestamps: true });

userSchema.index({ email: 1 }, { unique: true });
userSchema.index({ theatreId: 1, role: 1 });
userSchema.index({ theatreId: 1, status: 1 });

export const User = mongoose.model('User', userSchema);

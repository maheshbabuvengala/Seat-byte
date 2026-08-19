import mongoose from 'mongoose';

const orderItemSchema = new mongoose.Schema({
  menuItemId: { type: mongoose.Schema.Types.ObjectId, ref: 'MenuItem', required: true },
  nameSnapshot: { type: String, required: true },
  priceSnapshot: { type: Number, required: true },
  quantity: { type: Number, required: true },
  taxPercentage: { type: Number, required: true },
  taxAmount: { type: Number, required: true },
  lineTotal: { type: Number, required: true }
}, { _id: false });

const orderSchema = new mongoose.Schema({
  orderNumber: { type: String, required: true, unique: true },
  theatreId: { type: mongoose.Schema.Types.ObjectId, ref: 'Theatre', required: true },
  canteenId: { type: mongoose.Schema.Types.ObjectId, ref: 'Canteen', required: true },
  screenId: { type: mongoose.Schema.Types.ObjectId, ref: 'Screen', required: true },
  seatId: { type: mongoose.Schema.Types.ObjectId, ref: 'Seat', required: true },
  showId: { type: mongoose.Schema.Types.ObjectId, ref: 'Show', required: true },
  customerSessionId: { type: mongoose.Schema.Types.ObjectId, ref: 'CustomerSession', required: true },
  items: [orderItemSchema],
  subtotal: { type: Number, required: true },
  taxAmount: { type: Number, required: true },
  serviceFee: { type: Number, required: true },
  discountAmount: { type: Number, default: 0 },
  totalAmount: { type: Number, required: true },
  currency: { type: String, default: "INR" },
  paymentMethod: { type: String, enum: ["ONLINE", "CASH"], required: true },
  paymentStatus: {
    type: String,
    enum: ["PENDING", "PAID", "FAILED", "REFUNDED", "PARTIALLY_REFUNDED"],
    default: "PENDING"
  },
  orderStatus: {
    type: String,
    enum: ["PAYMENT_PENDING", "PENDING", "ACCEPTED", "PREPARING", "READY", "OUT_FOR_DELIVERY", "DELIVERED", "REJECTED", "CANCELLED"],
    default: "PAYMENT_PENDING"
  },
  assignedDeliveryStaffId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  acceptedAt: { type: Date },
  preparationStartedAt: { type: Date },
  readyAt: { type: Date },
  pickedUpAt: { type: Date },
  deliveredAt: { type: Date },
  cancellation: {
    cancelledBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    reason: { type: String },
    cancelledAt: { type: Date }
  },
  rejection: {
    rejectedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    reason: { type: String },
    rejectedAt: { type: Date }
  }
}, { timestamps: true });

orderSchema.index({ orderNumber: 1 }, { unique: true });
orderSchema.index({ theatreId: 1, createdAt: -1 });
orderSchema.index({ theatreId: 1, orderStatus: 1, createdAt: -1 });
orderSchema.index({ canteenId: 1, orderStatus: 1, createdAt: -1 });
orderSchema.index({ customerSessionId: 1 });
orderSchema.index({ showId: 1 });

export const Order = mongoose.model('Order', orderSchema);

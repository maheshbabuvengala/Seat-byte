import mongoose from 'mongoose';

const orderEventSchema = new mongoose.Schema({
  theatreId: { type: mongoose.Schema.Types.ObjectId, ref: 'Theatre', required: true },
  orderId: { type: mongoose.Schema.Types.ObjectId, ref: 'Order', required: true },
  event: {
    type: String,
    required: true,
    enum: [
      "CREATED", "PAYMENT_SUCCESS", "PAYMENT_FAILED", "ACCEPTED", "REJECTED",
      "PREPARING", "READY", "ASSIGNED", "PICKED_UP", "DELIVERED", "CANCELLED", "REFUNDED"
    ]
  },
  performedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  previousStatus: { type: String },
  newStatus: { type: String },
  metadata: { type: mongoose.Schema.Types.Mixed },
}, { timestamps: { updatedAt: false } });

export const OrderEvent = mongoose.model('OrderEvent', orderEventSchema);

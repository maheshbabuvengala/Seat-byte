import mongoose from 'mongoose';

const dailyTheatreMetricSchema = new mongoose.Schema({
  theatreId: { type: mongoose.Schema.Types.ObjectId, ref: 'Theatre', required: true },
  date: { type: Date, required: true },
  orders: { type: Number, default: 0 },
  completedOrders: { type: Number, default: 0 },
  cancelledOrders: { type: Number, default: 0 },
  rejectedOrders: { type: Number, default: 0 },
  gmv: { type: Number, default: 0 },
  tax: { type: Number, default: 0 },
  serviceFees: { type: Number, default: 0 },
  averageOrderValue: { type: Number, default: 0 },
  averagePreparationSeconds: { type: Number, default: 0 },
  averageDeliverySeconds: { type: Number, default: 0 }
}, { timestamps: { updatedAt: false } });

dailyTheatreMetricSchema.index({ theatreId: 1, date: 1 }, { unique: true });

export const DailyTheatreMetric = mongoose.model('DailyTheatreMetric', dailyTheatreMetricSchema);

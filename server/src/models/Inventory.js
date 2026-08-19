import mongoose from 'mongoose';

const inventorySchema = new mongoose.Schema({
  theatreId: { type: mongoose.Schema.Types.ObjectId, ref: 'Theatre', required: true },
  canteenId: { type: mongoose.Schema.Types.ObjectId, ref: 'Canteen', required: true },
  menuItemId: { type: mongoose.Schema.Types.ObjectId, ref: 'MenuItem', required: true },
  quantity: { type: Number, required: true, default: 0 },
  lowStockThreshold: { type: Number, default: 10 },
  unit: { type: String, required: true },
  status: { type: String, enum: ["AVAILABLE", "LOW_STOCK", "OUT_OF_STOCK"], default: "AVAILABLE" }
}, { timestamps: true });

export const Inventory = mongoose.model('Inventory', inventorySchema);

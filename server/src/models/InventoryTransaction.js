import mongoose from 'mongoose';

const inventoryTransactionSchema = new mongoose.Schema({
  theatreId: { type: mongoose.Schema.Types.ObjectId, ref: 'Theatre', required: true },
  canteenId: { type: mongoose.Schema.Types.ObjectId, ref: 'Canteen', required: true },
  inventoryId: { type: mongoose.Schema.Types.ObjectId, ref: 'Inventory', required: true },
  type: { type: String, enum: ["PURCHASE", "SALE", "ADJUSTMENT", "WASTAGE", "RETURN"], required: true },
  quantity: { type: Number, required: true },
  referenceId: { type: mongoose.Schema.Types.ObjectId },
  reason: { type: String },
  createdBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true }
}, { timestamps: { updatedAt: false } });

export const InventoryTransaction = mongoose.model('InventoryTransaction', inventoryTransactionSchema);

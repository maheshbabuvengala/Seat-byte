import mongoose from 'mongoose';

const ticketMessageSchema = new mongoose.Schema({
  ticketId: { type: mongoose.Schema.Types.ObjectId, ref: 'SupportTicket', required: true },
  senderId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  message: { type: String, required: true },
  attachments: [{
    url: { type: String, required: true },
    name: { type: String, required: true },
    type: { type: String, required: true }
  }]
}, { timestamps: { updatedAt: false } });

export const TicketMessage = mongoose.model('TicketMessage', ticketMessageSchema);

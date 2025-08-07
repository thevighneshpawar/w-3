import mongoose from 'mongoose'

const MessageSchema = new mongoose.Schema({
  messageId: { type: String, unique: true },
  from: String,
  to: String,
  timestamp: String,
  text: String,
  status: String
})

export const Message = mongoose.model('Message', MessageSchema)

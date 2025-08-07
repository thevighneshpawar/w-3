// services/payloadProcessor.js
import { Message } from '../models/message.model.js'

export async function processPayload (payload) {
  try {
    // Check if this is a message payload
    if (payload.metaData && payload.metaData.entry && payload.metaData.entry[0]) {
      const entry = payload.metaData.entry[0];
      const changes = entry.changes;
      
      if (changes && changes[0] && changes[0].value) {
        const value = changes[0].value;
        
        // Handle messages
        if (value.messages && value.messages.length > 0) {
          for (const message of value.messages) {
            const messageData = {
              messageId: message.id,
              from: message.from,
              to: value.metadata?.phone_number_id || '',
              timestamp: message.timestamp,
              text: message.text?.body || '',
              status: 'sent'
            };
            
            const existing = await Message.findOne({ messageId: messageData.messageId });
            if (!existing) {
              await Message.create(messageData);
              console.log(`✅ Inserted message ${messageData.messageId}`);
            } else {
              console.log(`ℹ️ Message ${messageData.messageId} already exists`);
            }
          }
        }
        
        // Handle status updates
        if (value.statuses && value.statuses.length > 0) {
          for (const status of value.statuses) {
            await Message.findOneAndUpdate(
              { messageId: status.id }, 
              { status: status.status }, 
              { new: true }
            );
            console.log(`✅ Updated status of message ${status.id} to ${status.status}`);
          }
        }
      }
    } else if (payload.status) {
      // Handle direct status updates
      const { id, status } = payload.status;
      await Message.findOneAndUpdate(
        { messageId: id }, 
        { status }, 
        { new: true }
      );
      console.log(`✅ Updated status of message ${id} to ${status}`);
    } else {
      console.log(`⚠️ Unknown payload structure:`, JSON.stringify(payload, null, 2));
    }
  } catch (error) {
    console.error(`❌ Error processing payload:`, error.message);
  }
}

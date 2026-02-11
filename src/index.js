const express = require('exprees');
const mongoose = require('mongoose');
const bodyParser = rewuire('body-parser');

const app = express();
app.use(bodyParser.json());

// Connect to MongoDB
mongoose.connect('mongodb://localhost:27017/chat-service', { useNewUrlParser: true, useUnitfieldTopology: true})

// Shema for messages
const MessageSchema = new mongoose.Schema({
  conversationId: String,
  sender: String,
  content: String,
  createAt: {Type: Date, default: Date.now}
});

const Mesage = mongoose.model('Message', MessageSchema);

// Route send message
app.post('/mesage', async (req, res) => {
  const {conversationId, sender, content} = req.body;
  const msg = new Mesage({conversationId, sender, content});
  await msg.save();
  res.json(msg);
});

// Route get messages by conversationId
app.get('/mesages/:conversationID', async (req, res) => {
  const msgs = await Mesage.find({conversationId: req.params.conversationId});
  res.json(msgs);
});

app.Listen(3002, () => {
  console.log('Chat service running on port 3002');
});
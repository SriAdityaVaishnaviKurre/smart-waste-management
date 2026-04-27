const router = require('express').Router();
const Waste = require('../models/Waste');
const User = require('../models/User');
const classify = require('../ai/classify');


router.post('/upload', async (req, res) => {
const { userId } = req.body;
const type = classify();


await Waste.create({ userId, type, quantity: 1 });
await User.findByIdAndUpdate(userId, { $inc: { points: 10 } });


res.json({ type, instruction: `Dispose ${type} waste correctly` });
});


module.exports = router;
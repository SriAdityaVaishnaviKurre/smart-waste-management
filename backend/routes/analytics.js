const router = require('express').Router();
const Waste = require('../models/Waste');


router.get('/', async (req, res) => {
const data = await Waste.aggregate([
{ $group: { _id: '$type', count: { $sum: 1 } } }
]);
res.json(data);
});


module.exports = router;
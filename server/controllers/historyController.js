const ConversionHistory = require('../models/ConversionHistory');
const Rate = require('../models/Rate');

exports.convert = async (req, res, next) => {
  try {
    const { from, to, amount } = req.body;
    const rateDoc = await Rate.findOne({ base: from });
    if (!rateDoc || !rateDoc.rates.get(to)) {
      return res.status(404).json({ error: 'Rate not found' });
    }
    const rate = rateDoc.rates.get(to);
    const result = amount * rate;
    const history = new ConversionHistory({ from, to, amount, result, rate });
    await history.save();
    res.json({ from, to, amount, result, rate, updatedAt: rateDoc.updatedAt });
  } catch (err) {
    next(err);
  }
};

exports.getHistory = async (req, res, next) => {
  try {
    const limit = parseInt(req.query.limit, 10) || 20;
    const records = await ConversionHistory.find()
      .sort({ convertedAt: -1 })
      .limit(limit);
    res.json(records);
  } catch (err) {
    next(err);
  }
};

exports.clearHistory = async (req, res, next) => {
  try {
    await ConversionHistory.deleteMany({});
    res.json({ success: true });
  } catch (err) {
    next(err);
  }
};

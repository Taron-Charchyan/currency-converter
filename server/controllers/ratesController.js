const Rate = require('../models/Rate');

exports.getRates = async (req, res, next) => {
  try {
    const base = req.query.base;
    const rateDoc = await Rate.findOne({ base });
    if (!rateDoc) {
      return res.status(404).json({ error: 'Rates not found' });
    }
    res.json({ base: rateDoc.base, rates: rateDoc.rates, updatedAt: rateDoc.updatedAt });
  } catch (err) {
    next(err);
  }
};

exports.getPair = async (req, res, next) => {
  try {
    const { from, to } = req.query;
    const rateDoc = await Rate.findOne({ base: from });
    if (!rateDoc || !rateDoc.rates.get(to)) {
      return res.status(404).json({ error: 'Pair not found' });
    }
    const rate = rateDoc.rates.get(to);
    res.json({ from, to, rate });
  } catch (err) {
    next(err);
  }
};

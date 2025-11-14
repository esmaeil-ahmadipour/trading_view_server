const { Candle } = require("../models/candle");

class CandleService {
  constructor() {}

  generateSeed(count, startPrice) {
    const out = [];
    let t = new Date(Date.now() - count * 3600000);
    let price = startPrice;

    for (let i = 0; i < count; i++) {
      const open = price;
      const close = Math.max(0.01, open + (Math.random() - 0.45) * 4);
      const high = Math.max(open, close) + Math.random() * 3;
      const low = Math.min(open, close) - Math.random() * 3;
      const volume = 100 + Math.random() * 900;

      out.push(
        new Candle({ time: t, open, high, low, close, volume })
      );

      price = close;
      t = new Date(t.getTime() + 3600000);
    }

    return out;
  }

  updateLast(last) {
    const close = Math.max(0.01, last.close + (Math.random() - 0.5) * 2);
    const high = Math.max(last.high, close);
    const low = Math.min(last.low, close);
    
    return new Candle({
      time: last.time,
      open: last.open,
      high: high,
      low: low,
      close: close,
      volume: last.volume + Math.random() * 50
    });
  }

  newCandleFrom(last) {
    const time = new Date(new Date(last.time).getTime() + 3600000);
    const open = last.close;
    const close = Math.max(0.01, open + (Math.random() - 0.5) * 7);
    const high = Math.max(open, close) + Math.random() * 5;
    const low = Math.min(open, close) - Math.random() * 5;
    const volume = 40 + Math.random() * 1000;

    return new Candle({ time, open, high, low, close, volume });
  }
}

module.exports = { CandleService };

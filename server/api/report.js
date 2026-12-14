const { getSpins, total, persistent } = require("../lib/store");

// GET /api/report?limit=50 -> thống kê + lịch sử gần nhất
module.exports = async (req, res) => {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Cache-Control", "no-store");
  try {
    const limit = Math.min(Math.max(parseInt(req.query.limit) || 50, 1), 500);
    const spins = await getSpins(1000);
    const n = spins.length;
    const buckets = Array(10).fill(0); // 1-10, 11-20, ...
    let sum = 0, min = null, max = null;
    const byDevice = {};
    for (const s of spins) {
      sum += s.number;
      buckets[Math.min(Math.floor((s.number - 1) / 10), 9)]++;
      min = min === null ? s.number : Math.min(min, s.number);
      max = max === null ? s.number : Math.max(max, s.number);
      byDevice[s.device] = (byDevice[s.device] || 0) + 1;
    }
    res.status(200).json({
      persistent,
      total: await total(),
      sampled: n,
      average: n ? +(sum / n).toFixed(2) : 0,
      min, max, buckets,
      devices: Object.keys(byDevice).length,
      recent: spins.slice(0, limit),
    });
  } catch (e) {
    res.status(500).json({ error: "Không đọc được dữ liệu" });
  }
};

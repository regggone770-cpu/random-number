const crypto = require("crypto");
const { addSpin } = require("../lib/store");

// POST /api/spin  body: { "device": "abc" }  -> { number, at, id }
module.exports = async (req, res) => {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");
  if (req.method === "OPTIONS") return res.status(204).end();
  if (req.method !== "POST") return res.status(405).json({ error: "Dùng POST" });

  const device = String((req.body && req.body.device) || "unknown").slice(0, 64);
  const spin = {
    id: crypto.randomUUID(),
    number: crypto.randomInt(1, 101), // 1..100, server quyết định kết quả
    device,
    at: new Date().toISOString(),
  };
  try {
    await addSpin(spin);
    res.status(200).json(spin);
  } catch (e) {
    res.status(500).json({ error: "Không ghi được lịch sử" });
  }
};

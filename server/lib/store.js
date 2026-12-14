// Lưu lịch sử quay. Dùng Upstash Redis (Vercel Marketplace) nếu có env,
// nếu không thì dùng bộ nhớ tạm (chỉ để chạy thử local, sẽ mất khi server restart).
const URL_ = process.env.UPSTASH_REDIS_REST_URL || process.env.KV_REST_API_URL;
const TOKEN = process.env.UPSTASH_REDIS_REST_TOKEN || process.env.KV_REST_API_TOKEN;
const KEY = "spins";
const MAX = 10000;

const mem = globalThis.__mem || (globalThis.__mem = []);

async function redis(cmd) {
  const r = await fetch(URL_, {
    method: "POST",
    headers: { Authorization: `Bearer ${TOKEN}`, "Content-Type": "application/json" },
    body: JSON.stringify(cmd),
  });
  if (!r.ok) throw new Error(`Redis ${r.status}`);
  return (await r.json()).result;
}

const persistent = Boolean(URL_ && TOKEN);

async function addSpin(spin) {
  if (!persistent) {
    mem.unshift(spin);
    if (mem.length > MAX) mem.length = MAX;
    return;
  }
  await redis(["LPUSH", KEY, JSON.stringify(spin)]);
  await redis(["LTRIM", KEY, 0, MAX - 1]);
}

async function getSpins(limit = 1000) {
  if (!persistent) return mem.slice(0, limit);
  const rows = await redis(["LRANGE", KEY, 0, limit - 1]);
  return rows.map((x) => JSON.parse(x));
}

async function total() {
  return persistent ? redis(["LLEN", KEY]) : mem.length;
}

module.exports = { addSpin, getSpins, total, persistent };

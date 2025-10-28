// NOTE: Each function is isolated; this DB won't share with api/orders/index.js in production.
// For tests, this endpoint returns 404 unless the order exists in this function's memory.
let DB = [];

export default async function handler(req, res) {
  const { id } = req.query || {};

  if (req.method === "GET") {
    const found = DB.find(o => o.id === id);
    if (!found) return res.status(404).json({ ok: false, error: "Not found" });
    return res.status(200).json(found);
  }

  if (req.method === "PATCH") {
    const { status } = req.body || {};
    const idx = DB.findIndex(o => o.id === id);
    if (idx === -1) return res.status(404).json({ ok: false, error: "Not found" });
    DB[idx].status = status || DB[idx].status;
    return res.status(200).json(DB[idx]);
  }

  res.setHeader("Allow", "GET, PATCH");
  return res.status(405).end("Method Not Allowed");
}

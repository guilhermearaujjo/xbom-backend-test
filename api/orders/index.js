// Simple in-memory store (ephemeral across deployments/regions; for TESTS only)
let DB = [];

export default async function handler(req, res) {
  if (req.method === "POST") {
    const body = req.body || {};
    const id = String(Date.now());
    const autoApprove = "autoApprove" in (req.query || {});
    const order = {
      id,
      createdAt: new Date().toISOString(),
      status: autoApprove ? "approved" : "pending",
      ...body
    };
    DB.push(order);
    return res.status(201).json({ ok: true, pedido_id: id, status: order.status });
  }

  if (req.method === "GET") {
    return res.status(200).json({ ok: true, count: DB.length, items: DB });
  }

  res.setHeader("Allow", "GET, POST");
  return res.status(405).end("Method Not Allowed");
}

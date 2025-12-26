// api/location.js
let locations = []; // data sementara, hilang saat server restart

export default function handler(req, res) {
  if (req.method === "POST") {
    const { user, lat, lon, acc } = req.body;
    if (!user || !lat || !lon) return res.status(400).json({ error: "Missing data" });

    // simpan lokasi terbaru user
    const index = locations.findIndex(u => u.user === user);
    if(index >=0) locations[index] = { user, lat, lon, acc, time: Date.now() };
    else locations.push({ user, lat, lon, acc, time: Date.now() });

    res.status(200).json({ status: "ok" });
  } else if (req.method === "GET") {
    res.status(200).json(locations);
  } else {
    res.status(405).json({ error: "Method not allowed" });
  }
}
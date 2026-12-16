// Vercel serverless proxy: keeps the deployed MuleSoft origin out of browser code.
module.exports = async function handler(req, res) {
  if (req.method !== "GET") {
    res.setHeader("Allow", "GET");
    return res.status(405).json({ message: "Method not allowed" });
  }

  const currency = String(req.query.currency || "").trim().toUpperCase();
  if (!/^[A-Z]{3}$/.test(currency)) {
    return res.status(400).json({ message: "Currency must be a three-letter ISO-style code." });
  }

  const configuredBase = process.env.MULE_API_BASE_URL;
  if (!configuredBase) {
    return res.status(503).json({
      message: "MuleSoft backend is not configured. Set MULE_API_BASE_URL in the Vercel project and redeploy."
    });
  }

  let upstreamUrl;
  try {
    const base = new URL(configuredBase);
    if (base.protocol !== "https:" && base.hostname !== "localhost" && base.hostname !== "127.0.0.1") {
      throw new Error("The MuleSoft backend URL must use HTTPS.");
    }
    upstreamUrl = new URL(`/api/currencies/${currency}`, base).toString();
  } catch (error) {
    return res.status(503).json({ message: "MULE_API_BASE_URL is invalid or must use HTTPS." });
  }

  try {
    const upstream = await fetch(upstreamUrl, {
      method: "GET",
      headers: { Accept: "application/json" },
      signal: AbortSignal.timeout(12000)
    });
    const text = await upstream.text();
    let data;
    try {
      data = JSON.parse(text);
    } catch {
      return res.status(502).json({ message: "MuleSoft returned a non-JSON response." });
    }

    res.setHeader("Cache-Control", "s-maxage=30, stale-while-revalidate=120");
    return res.status(upstream.status).json(data);
  } catch (error) {
    return res.status(502).json({
      message: error && error.name === "TimeoutError"
        ? "MuleSoft API request timed out."
        : "Could not reach the MuleSoft backend."
    });
  }
};

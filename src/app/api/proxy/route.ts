import { NextResponse } from "next/server";

// Allowlist of hostnames we can proxy to. Keep this minimal to avoid abuse.
const ALLOWED_HOSTNAMES = new Set([
  "weather-bot-q8fl.onrender.com",
  "genpic-bot.onrender.com",
  "checklist-bot-tpib.onrender.com",
  "trainlivestatus-bot.onrender.com",
]);

export async function GET(req: Request) {
  try {
    const url = new URL(req.url);
    const target = url.searchParams.get("url");
    if (!target) {
      return NextResponse.json(
        { error: "Missing url parameter" },
        { status: 400 }
      );
    }

    const targetUrl = new URL(target);
    if (!ALLOWED_HOSTNAMES.has(targetUrl.hostname)) {
      return NextResponse.json({ error: "Host not allowed" }, { status: 403 });
    }

    const res = await fetch(target, { method: "GET" });
    const text = await res.text();

    const contentType = res.headers.get("content-type") || "text/plain";

    return new NextResponse(text, {
      status: res.status,
      headers: {
        "content-type": contentType,
      },
    });
  } catch (err) {
    return NextResponse.json({ error: String(err) }, { status: 500 });
  }
}

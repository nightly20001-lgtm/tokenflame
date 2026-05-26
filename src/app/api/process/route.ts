import { NextRequest, NextResponse } from "next/server";
export const runtime = "nodejs";

function decode(token: string) {
  const parts = token.split(".");
  if (parts.length !== 3) throw new Error("malformed JWT (expected 3 parts)");
  const [h, p] = parts;
  const decode64 = (s: string) => JSON.parse(Buffer.from(s.replace(/-/g, "+").replace(/_/g, "/"), "base64").toString("utf8"));
  return { header: decode64(h), payload: decode64(p) };
}

export async function POST(req: NextRequest) {
  try {
    const { input } = await req.json();
    const { header, payload } = decode((input as string).trim());
    const now = Math.floor(Date.now() / 1000);
    const expired = payload.exp ? payload.exp < now : null;
    const algo = header.alg;
    const claims = ["iss", "sub", "aud", "exp", "iat", "nbf", "jti"];
    const claimsPresent = claims.filter((k) => payload[k] != null);
    return NextResponse.json({
      input,
      processed: { header, payload, expired, algo, claimsPresent, claimsMissing: claims.filter((c) => !claimsPresent.includes(c)) },
    });
  } catch (err) {
    return NextResponse.json({ error: err instanceof Error ? err.message : "decode failed" }, { status: 400 });
  }
}

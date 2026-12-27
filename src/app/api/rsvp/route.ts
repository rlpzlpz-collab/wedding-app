import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const body = await req.json();

    const res = await fetch(process.env.RSVP_SCRIPT_URL!, {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify({
        guest: String(body.guest ?? "").slice(0, 100),
        pax: String(body.pax ?? "").slice(0, 2),
        name: String(body.name ?? "").slice(0, 100),
        attendance: body.attendance === "yes" ? "yes" : "no",
        dietaryRestrictions: String(body.dietaryRestrictions ?? "").slice(
          0,
          300,
        ),
        message: String(body.message ?? "").slice(0, 1000),
      }),
    });

    if (!res.ok) throw new Error("Error en el script");

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ ok: false }, { status: 500 });
  }
}

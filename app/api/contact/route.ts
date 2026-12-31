import { NextResponse } from "next/server";
import { getAdminBaseUrl } from "@/lib/admin-api";

type ContactPayload = {
  service?: unknown;
  name?: unknown;
  email?: unknown;
  phone?: unknown;
  message?: unknown;
};

function isValidEmail(value: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

export async function POST(request: Request) {
  let body: ContactPayload;

  try {
    body = (await request.json()) as ContactPayload;
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid request payload." },
      { status: 400 },
    );
  }

  const service = typeof body.service === "string" ? body.service.trim() : "";
  const name = typeof body.name === "string" ? body.name.trim() : "";
  const email = typeof body.email === "string" ? body.email.trim() : "";
  const phone = typeof body.phone === "string" ? body.phone.trim() : "";
  const message = typeof body.message === "string" ? body.message.trim() : "";

  if (service.length > 255) {
    return NextResponse.json(
      { ok: false, error: "Selected service must be 255 characters or fewer." },
      { status: 400 },
    );
  }

  if (!name || name.length > 255) {
    return NextResponse.json(
      { ok: false, error: "Please enter your name (up to 255 characters)." },
      { status: 400 },
    );
  }

  if (!email || email.length > 255 || !isValidEmail(email)) {
    return NextResponse.json(
      { ok: false, error: "Please enter a valid work email address." },
      { status: 400 },
    );
  }

  if (phone.length > 50 || (phone.length > 0 && !/^\d+$/.test(phone))) {
    return NextResponse.json(
      {
        ok: false,
        error: "Phone number must contain digits only (up to 50 digits).",
      },
      { status: 400 },
    );
  }

  if (!message || message.length > 5000) {
    return NextResponse.json(
      {
        ok: false,
        error: "Please enter your verification requirements (up to 5000 characters).",
      },
      { status: 400 },
    );
  }

  try {
    const response = await fetch(`${getAdminBaseUrl()}/api/contact`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({
        service: service || null,
        name,
        email,
        phone: phone || null,
        message,
      }),
      cache: "no-store",
      signal: AbortSignal.timeout(15000),
    });

    const data = (await response.json().catch(() => null)) as {
      ok?: boolean;
      message?: string;
      error?: string;
    } | null;

    if (!response.ok || !data?.ok) {
      return NextResponse.json(
        {
          ok: false,
          error:
            data?.error ||
            data?.message ||
            "Unable to send your enquiry right now. Please try again later.",
        },
        { status: response.status >= 400 ? response.status : 502 },
      );
    }

    return NextResponse.json({
      ok: true,
      message:
        data.message ||
        "Thank you for your message. Our team will get back to you shortly.",
    });
  } catch (error) {
    console.error("Failed to forward contact enquiry to Laravel API:", error);
    return NextResponse.json(
      {
        ok: false,
        error: "Unable to send your enquiry right now. Please try again later.",
      },
      { status: 502 },
    );
  }
}

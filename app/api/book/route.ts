import { NextResponse } from "next/server";

import { validateBookForm } from "@/lib/forms/validation";

export async function POST(request: Request) {
  const formData = await request.formData();
  const validation = validateBookForm({
    name: String(formData.get("name") ?? ""),
    email: String(formData.get("email") ?? ""),
    company: String(formData.get("company") ?? ""),
    teamSize: String(formData.get("teamSize") ?? ""),
    useCase: String(formData.get("useCase") ?? ""),
    utm_source: String(formData.get("utm_source") ?? ""),
    utm_medium: String(formData.get("utm_medium") ?? ""),
    utm_campaign: String(formData.get("utm_campaign") ?? ""),
    utm_term: String(formData.get("utm_term") ?? ""),
    utm_content: String(formData.get("utm_content") ?? ""),
  });

  if (!validation.success) {
    return NextResponse.json(
      {
        success: false,
        errors: validation.errors,
      },
      { status: 400 },
    );
  }

  return NextResponse.json({
    success: true,
    message: "预约需求已接收，后续可在这里接入日程与 CRM。",
  });
}


import { NextResponse } from "next/server";

import { validateContactForm } from "@/lib/forms/validation";

export async function POST(request: Request) {
  const formData = await request.formData();
  const validation = validateContactForm({
    name: String(formData.get("name") ?? ""),
    email: String(formData.get("email") ?? ""),
    company: String(formData.get("company") ?? ""),
    message: String(formData.get("message") ?? ""),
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
    message: "咨询信息已接收，后续可在这里接入 CRM 或通知服务。",
  });
}


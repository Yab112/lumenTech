// app/api/contact/route.ts
import { NextResponse } from "next/server";

const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_URL || "https://lumenlabbackend.onrender.com";

export async function POST(req: Request) {
  try {
    const formData = await req.json();

    // Log for debugging (visible in server logs, not client)
    console.log("Received form data:", formData);

    // Proxy the request to the actual backend
    const response = await fetch(`${API_BASE_URL}/contact`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(formData),
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(
        errorData.message || `Backend error: ${response.statusText}`
      );
    }

    const data = await response.json();
    console.log("Backend response:", data);

    return NextResponse.json(
      { message: data.message || "Email sent successfully" },
      { status: 200 }
    );
  } catch (error: any) {
    console.error("Error in contact route:", error);
    return NextResponse.json(
      {
        message:
          error.message || "Failed to send email. Please try again later.",
      },
      { status: 500 }
    );
  }
}

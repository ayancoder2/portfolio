import { NextResponse } from "next/server";
import { Resend } from "resend";

export async function POST(req: Request) {
  try {
    const resend = new Resend(process.env.RESEND_API_KEY || "re_dummy");
    const { name, email, message, source } = await req.json();

    if (!email || !message) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }

    const { data, error } = await resend.emails.send({
      from: "Portfolio Notifications <onboarding@resend.dev>",
      to: "ayancoder8@gmail.com", // Assuming this is the owner's email
      subject: `New Lead via ${source.toUpperCase()}: ${name || "Anonymous"}`,
      html: `
        <h2>New Message from your Portfolio</h2>
        <p><strong>Source:</strong> ${source}</p>
        <p><strong>Name:</strong> ${name || "Anonymous"}</p>
        <p><strong>Email:</strong> ${email}</p>
        <hr />
        <h3>Message:</h3>
        <p style="white-space: pre-wrap;">${message}</p>
      `,
    });

    if (error) {
      console.error("Resend API error:", error);
      return NextResponse.json({ error }, { status: 400 });
    }

    return NextResponse.json({ data });
  } catch (error) {
    console.error("Internal API error:", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}

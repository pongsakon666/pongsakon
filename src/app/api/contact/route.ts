import { NextResponse } from "next/server";

export async function POST(request: Request) {
    try {
        const body = await request.json();
        console.log("Contact Form Submission:", body);

        // Here you would typically send an email using a service like Resend, Nodemailer, etc.
        // For now, we'll just simulate a successful save.

        return NextResponse.json({ message: "Success" }, { status: 200 });
    } catch (error) {
        return NextResponse.json({ error: "Failed to process request" }, { status: 500 });
    }
}

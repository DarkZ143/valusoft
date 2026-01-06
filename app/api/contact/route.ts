import { NextResponse } from 'next/server';
import nodemailer from 'nodemailer';

export async function POST(req: Request) {
    try {
        const { name, email, subject, message } = await req.json();

        // 1. Setup Transporter (Use your email provider credentials)
        const transporter = nodemailer.createTransport({
            service: 'gmail', // or 'outlook', 'yahoo', etc.
            auth: {
                user: process.env.EMAIL_USER,     // Your email (e.g., valusoft.admin@gmail.com)
                pass: process.env.EMAIL_PASS,     // App Password (NOT your normal password)
            },
        });

        // 2. Email to Admin (YOU)
        const mailToAdmin = {
            from: process.env.EMAIL_USER,
            to: process.env.EMAIL_USER, // Send to yourself
            subject: `New Contact: ${subject}`,
            html: `
        <h3>New Inquiry from ValuSoft Website</h3>
        <p><strong>Name:</strong> ${name}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Subject:</strong> ${subject}</p>
        <br/>
        <p><strong>Message:</strong></p>
        <p>${message}</p>
      `,
        };

        // 3. Auto-Reply Email to User
        const mailToUser = {
            from: `"ValuSoft Team" <${process.env.EMAIL_USER}>`,
            to: email,
            subject: "We received your message - ValuSoft Technologies",
            html: `
        <div style="font-family: Arial, sans-serif; color: #333;">
          <h2 style="color: #2563eb;">Hello ${name},</h2>
          <p>Thank you for reaching out to <strong>ValuSoft Technologies</strong>.</p>
          <p>This is an automated confirmation that we have received your inquiry regarding "<strong>${subject}</strong>".</p>
          <p>Our team is reviewing your request and will get back to you within 24 hours.</p>
          <br/>
          <p>Best Regards,</p>
          <p><strong>The ValuSoft Team</strong></p>
          <p style="font-size: 12px; color: #888;">Note: This is a no-reply address.</p>
        </div>
      `,
        };

        // Send both emails
        await transporter.sendMail(mailToAdmin);
        await transporter.sendMail(mailToUser);

        return NextResponse.json({ success: true, message: "Emails sent successfully" });
    } catch (error) {
        console.error("Email Error:", error);
        return NextResponse.json({ success: false, message: "Failed to send email" }, { status: 500 });
    }
}
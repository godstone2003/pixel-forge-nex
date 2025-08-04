import type React from "react"

interface EmailOptions {
  to: string
  subject: string
  html?: string
  react?: React.ReactElement
}

export async function sendEmail({ to, subject, html, react }: EmailOptions): Promise<boolean> {
  const nodemailer = (await import("nodemailer")).default;
  let emailHtml = html;
  if (react) {
    const { renderToStaticMarkup } = await import("react-dom/server");
    emailHtml = renderToStaticMarkup(react);
  }
  const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST || "smtp.gmail.com",
    port: Number(process.env.SMTP_PORT) || 587,
    secure: false,
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS,
    },
  });
  try {
    const info = await transporter.sendMail({
      from: process.env.SMTP_FROM || process.env.SMTP_USER,
      to,
      subject,
      html: emailHtml,
    });
    //console.log("✅ Email sent via nodemailer! Message ID:", info.messageId);
    return true;
  } catch (error) {
    console.error("❌ Email sending failed:", error);
    return false;
  }
}

export async function sendOTPEmail(email: string, username: string, otp: string): Promise<{ success: boolean; message: string }> {
  const nodemailer = (await import("nodemailer")).default;
  const { default: VerificationEmail } = await import("@/emails/VerificationEmail");
  const { renderToStaticMarkup } = await import("react-dom/server");
  const html = renderToStaticMarkup(VerificationEmail({ username, otp }));
  const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST || "smtp.gmail.com",
    port: Number(process.env.SMTP_PORT) || 587,
    secure: false,
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS,
    },
  });
  try {
    const info = await transporter.sendMail({
      from: process.env.SMTP_FROM || process.env.SMTP_USER,
      to: email,
      subject: "PixelForge Nexus - Login Verification Code",
      html,
    });
    //console.log("✅ OTP email sent via nodemailer! Message ID:", info.messageId);
    return { success: true, message: "Verification email sent successfully" };
  } catch (error) {
    console.error("❌ Error sending OTP email:", error);
    return { success: false, message: "Failed to send verification email" };
  }
}

export function generateOTPEmailHTML(otp: string, userName = "User"): string {
  return `<p>Your OTP is: ${otp}</p>`
}

export async function testEmailConfiguration(): Promise<{
  success: boolean
  message: string
  details?: any
}> {
  try {
    if (!process.env.SMTP_USER || !process.env.SMTP_PASS) {
      return {
        success: false,
        message: "SMTP credentials not configured",
        details: {
          hasCredentials: false,
          instructions: "Set SMTP_USER and SMTP_PASS environment variables",
        },
      }
    }
    // Send test email
    const result = await sendOTPEmail(process.env.SMTP_USER, "Test User", "123456")
    if (result.success) {
      return {
        success: true,
        message: "SMTP configuration is working correctly!",
        details: {
          service: "nodemailer",
          testEmailSent: true,
        },
      }
    } else {
      return {
        success: false,
        message: "Email test failed",
        details: { error: result.message },
      }
    }
  } catch (error) {
    console.error("Email test failed:", error)
    return {
      success: false,
      message: `Email configuration test failed: ${error instanceof Error ? error.message : "Unknown error"}`,
      details: {
        error: error instanceof Error ? error.message : "Unknown error",
      },
    }
  }
}

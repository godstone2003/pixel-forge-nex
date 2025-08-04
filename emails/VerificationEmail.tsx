import { Html, Head, Font, Preview, Heading, Section, Text, Container, Body } from "@react-email/components"

interface VerificationEmailProps {
  username: string
  otp: string
}

export default function VerificationEmail({ username, otp }: VerificationEmailProps) {
  return (
    <Html lang="en" dir="ltr">
      <Head>
        <title>PixelForge Nexus - Login Verification</title>
        <Font
          fontFamily="Inter"
          fallbackFontFamily="Arial"
          webFont={{
            url: "https://fonts.gstatic.com/s/inter/v12/UcCO3FwrK3iLTeHuS_fvQtMwCp50KnMw2boKoduKmMEVuLyfAZ9hiJ-Ek-_EeA.woff2",
            format: "woff2",
          }}
          fontWeight={400}
          fontStyle="normal"
        />
      </Head>
      <Preview>Your PixelForge Nexus login verification code: {otp}</Preview>
      <Body style={{ backgroundColor: "#f8fafc", fontFamily: "Inter, Arial, sans-serif" }}>
        <Container style={{ maxWidth: "600px", margin: "0 auto", padding: "20px" }}>
          <Section
            style={{
              backgroundColor: "#ffffff",
              borderRadius: "12px",
              boxShadow: "0 4px 6px rgba(0, 0, 0, 0.1)",
              overflow: "hidden",
            }}
          >
            {/* Header */}
            <Section
              style={{
                background: "linear-gradient(135deg, #2563eb 0%, #1d4ed8 100%)",
                color: "#ffffff",
                padding: "40px 30px",
                textAlign: "center",
              }}
            >
              <Text style={{ fontSize: "32px", margin: "0 0 10px 0" }}>🎨</Text>
              <Heading
                as="h1"
                style={{
                  fontSize: "28px",
                  fontWeight: "700",
                  margin: "0 0 8px 0",
                  color: "#ffffff",
                }}
              >
                PixelForge Nexus
              </Heading>
              <Text style={{ fontSize: "16px", margin: "0", opacity: "0.9" }}>Login Verification Code</Text>
            </Section>

            {/* Content */}
            <Section style={{ padding: "40px 30px" }}>
              <Text
                style={{
                  fontSize: "18px",
                  fontWeight: "600",
                  marginBottom: "20px",
                  color: "#1f2937",
                }}
              >
                Hello {username},
              </Text>

              <Text
                style={{
                  fontSize: "16px",
                  color: "#4b5563",
                  marginBottom: "30px",
                  lineHeight: "1.6",
                }}
              >
                You're attempting to sign in to your PixelForge Nexus account. To complete your login securely, please
                enter the following verification code:
              </Text>

              {/* OTP Code */}
              <Section style={{ textAlign: "center", margin: "30px 0" }}>
                <Section
                  style={{
                    background: "#f8fafc",
                    border: "3px solid #e5e7eb",
                    borderRadius: "12px",
                    padding: "25px",
                    display: "inline-block",
                  }}
                >
                  <Text
                    style={{
                      fontSize: "36px",
                      fontWeight: "700",
                      fontFamily: "'Courier New', monospace",
                      color: "#2563eb",
                      letterSpacing: "8px",
                      margin: "0",
                    }}
                  >
                    {otp}
                  </Text>
                  <Text
                    style={{
                      margin: "10px 0 0 0",
                      color: "#64748b",
                      fontSize: "14px",
                    }}
                  >
                    Enter this code in your browser
                  </Text>
                </Section>
              </Section>

              {/* Warning */}
              <Section
                style={{
                  background: "#fef3c7",
                  border: "1px solid #f59e0b",
                  borderRadius: "8px",
                  padding: "20px",
                  margin: "30px 0",
                }}
              >
                <Text
                  style={{
                    color: "#92400e",
                    fontWeight: "700",
                    margin: "0 0 10px 0",
                  }}
                >
                  ⏰ Important Information
                </Text>
                <Text style={{ color: "#92400e", margin: "0", fontSize: "14px" }}>
                  • This code will expire in <strong>10 minutes</strong>
                  <br />• Use this code only once to complete your login
                  <br />• If you didn't request this, please ignore this email
                </Text>
              </Section>

              <Text
                style={{
                  fontSize: "16px",
                  color: "#4b5563",
                  marginBottom: "30px",
                  lineHeight: "1.6",
                }}
              >
                If you're having trouble signing in, you can request a new verification code or contact our support team
                for assistance.
              </Text>

              {/* Security Notice */}
              <Section
                style={{
                  background: "#fee2e2",
                  border: "1px solid #f87171",
                  borderRadius: "8px",
                  padding: "20px",
                  margin: "30px 0",
                }}
              >
                <Text
                  style={{
                    color: "#dc2626",
                    fontWeight: "700",
                    margin: "0 0 10px 0",
                  }}
                >
                  🔒 Security Notice
                </Text>
                <Text style={{ color: "#7f1d1d", margin: "0", fontSize: "14px" }}>
                  Never share this verification code with anyone. PixelForge Nexus support will never ask for your
                  verification code via email, phone, or any other method.
                </Text>
              </Section>
            </Section>

            {/* Footer */}
            <Section
              style={{
                background: "#f9fafb",
                borderTop: "1px solid #e5e7eb",
                padding: "30px",
                textAlign: "center",
                color: "#6b7280",
                fontSize: "14px",
              }}
            >
              <Text style={{ margin: "5px 0", fontWeight: "600" }}>PixelForge Nexus - Project Management Platform</Text>
              <Text style={{ margin: "5px 0" }}>
                This is an automated security message. Please do not reply to this email.
              </Text>
              <Text style={{ margin: "5px 0" }}>
                © {new Date().getFullYear()} PixelForge Nexus. All rights reserved.
              </Text>
            </Section>
          </Section>
        </Container>
      </Body>
    </Html>
  )
}

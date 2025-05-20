import * as React from "react";

interface ApplyEmailProps {
  firstName: string;
  email: string;
  message: string;
}

export const ApplyEmail: React.FC<Readonly<ApplyEmailProps>> = ({
  firstName,
  email,
  message,
}) => (
  <div
    style={{
      fontFamily: "Arial, sans-serif",
      padding: "20px",
      backgroundColor: "#f9fafb",
      color: "#1f2937",
      lineHeight: "1.6",
    }}
  >
    <div
      style={{
        maxWidth: "600px",
        margin: "0 auto",
        backgroundColor: "#ffffff",
        borderRadius: "8px",
        boxShadow: "0 4px 10px rgba(0,0,0,0.05)",
        padding: "30px",
      }}
    >
      <h2 style={{ color: "#00d38d" }}>
        🎓 Tech Vision Coding Bootcamp Application
      </h2>

      <p>Hello Team,</p>

      <p>
        A new application has been submitted for the <strong>Online Coding
        Bootcamp</strong> (Instructor-Led).
      </p>

      <hr style={{ margin: "20px 0" }} />

      <p>
        <strong>Applicant Name:</strong> {firstName}
      </p>
      <p>
        <strong>Email Address:</strong> {email}
      </p>

      <p>
        <strong>Message:</strong>
        <br />
        {message}
      </p>

      <hr style={{ margin: "20px 0" }} />

      <p style={{ fontSize: "14px", color: "#6b7280" }}>
        Please review and follow up with the applicant as needed.
      </p>

      <p style={{ fontWeight: "bold", marginTop: "30px" }}>— Tech Vision Team</p>
    </div>
  </div>
);

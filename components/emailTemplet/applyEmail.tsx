import * as React from "react";

interface ApplyEmailProps {
  firstName: string;
  email: string;
  message: string;
}

export const ApplyEmail: React.FC<Readonly<ApplyEmailProps>> = ({
  firstName,
  
}) => (
  <div
    style={{
      fontFamily: "Arial, sans-serif",
      padding: "20px",
      backgroundColor: "#f3f4f6",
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
      
      <h2 style={{ color: "#00d38d", marginBottom: "20px" }}>
        Confirm Your Spot / ቦትካም ቦታዎን ያረጋግጡ
      </h2>

      <p style={{ fontSize: "16px" }}>
        Hi <strong>{firstName}</strong>,
      </p>

      <p style={{ fontSize: "16px" }}>
        Thanks for applying to <strong>Tech Vision Coding Bootcamp</strong>!
        <br />
        To confirm your spot, please send <strong>1000 Birr</strong> via <strong>Telebirr</strong> to <strong>0936977299</strong>.
        <br />
        After payment, send a screenshot of the transfer to our Telegram account:{" "}
        <a
          href="https://t.me/TechVisioncode"
          target="_blank"
          rel="noopener noreferrer"
          style={{ color: "#00bfa6", textDecoration: "none", fontWeight: "bold" }}
        >
          @TechVisioncode
        </a>.
      </p>

      <hr style={{ margin: "20px 0" }} />

      <p style={{ fontSize: "16px" }}>
        ሰላም <strong>{firstName}</strong>,
      </p>

      <p style={{ fontSize: "16px" }}>
        ወደ <strong>Tech Vision Coding Bootcamp</strong> ስለመመዝገብዎ እናመሰግናለን።
        <br />
        ቦታዎን ለማረጋገጥ እባክዎ በ <strong>Telebirr</strong> ወደ <strong>0936977299</strong> <strong>1000 ብር</strong> ይተላለፉ።
        <br />
        ክፍያውን ከከፈሉ በኋላ የክፍያ ማስረጃ ስክሪንሹን ወደ ቴሌግራም አካውንታችን{" "}
        <a
          href="https://t.me/TechVisioncode"
          target="_blank"
          rel="noopener noreferrer"
          style={{ color: "#00bfa6", textDecoration: "none", fontWeight: "bold" }}
        >
          @TechVisioncode
        </a>{" "}
        ያላኩ።
      </p>

      <hr style={{ marginTop: "30px", borderColor: "#d1fae5" }} />

      <p style={{ fontSize: "16px" }}>
        Once we get your payment, we’ll finalize your enrollment.
      </p>
      <p style={{ fontSize: "16px" }}>
        ክፍያዎን ከተቀበልን በኋላ ምዝገባዎን እናጠናቀቃለን።
      </p>

      <p
        style={{
          fontWeight: "bold",
          marginTop: "30px",
          color: "#00d38d",
        }}
      >
        — Tech Vision Team
      </p>
    </div>
  </div>
);

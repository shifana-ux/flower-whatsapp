import React from "react";

function App() {
  const phoneNumber = ""; 
  // Leave empty → user selects contact
  // Or put number like: "919876543210"

  const message = "Here is a flower for you 💐";

  const whatsappLink = phoneNumber
    ? `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`
    : `https://wa.me/?text=${encodeURIComponent(message)}`;

  return (
    <div style={{
      display: "flex",
      height: "100vh",
      justifyContent: "center",
      alignItems: "center",
      flexDirection: "column",
      fontFamily: "Arial"
    }}>
      <h2>Send a Flower 💐</h2>

      <a href={whatsappLink} target="_blank" rel="noopener noreferrer">
        <button style={{
          padding: "12px 25px",
          backgroundColor: "#25D366",
          color: "white",
          border: "none",
          borderRadius: "6px",
          fontSize: "16px",
          cursor: "pointer"
        }}>
          Open WhatsApp
        </button>
      </a>
    </div>
  );
}

export default App;

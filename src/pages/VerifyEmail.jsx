import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { verifyRegistrationToken } from "../../features/Login/Frontend/src/api/auth";

export default function VerifyEmail() {
  const { token } = useParams();
  const navigate = useNavigate();
  const [status, setStatus] = useState("verifying"); // "verifying" | "success" | "error"
  const [message, setMessage] = useState("Verifying your email...");

  useEffect(() => {
    if (!token) {
      setStatus("error");
      setMessage("No verification token found.");
      return;
    }

    const verify = async () => {
      try {
        const response = await verifyRegistrationToken(token);
        if (response && response.success) {
          setStatus("success");
          setMessage("Email verified successfully! You can now log in.");
          // Redirect them to home after a few seconds where they can click sign in
          setTimeout(() => navigate("/"), 3000);
        } else {
          setStatus("error");
          setMessage(response?.message || "Verification failed.");
        }
      } catch (err) {
        setStatus("error");
        setMessage(err?.message || "An error occurred during verification.");
      }
    };

    verify();
  }, [token, navigate]);

  return (
    <div style={{ textAlign: "center", padding: "100px 20px", color: "white", minHeight: "60vh" }}>
      <h2>Email Verification</h2>
      
      {status === "verifying" && (
        <div style={{ marginTop: "20px" }}>
          <p>{message}</p>
          <div className="spinner" style={{ margin: "20px auto", border: "4px solid rgba(255,255,255,0.3)", borderRadius: "50%", borderTop: "4px solid #10b981", width: "40px", height: "40px", animation: "spin 1s linear infinite" }}></div>
          <style>{`@keyframes spin { 0% { transform: rotate(0deg); } 100% { transform: rotate(360deg); } }`}</style>
        </div>
      )}

      {status === "success" && (
        <div style={{ marginTop: "20px", background: "rgba(16, 185, 129, 0.1)", padding: "20px", borderRadius: "10px", border: "1px solid rgba(16, 185, 129, 0.3)" }}>
          <p style={{ color: "#10b981", fontWeight: "bold", fontSize: "18px" }}>✅ {message}</p>
          <button 
            onClick={() => navigate("/")}
            style={{ marginTop: "15px", padding: "10px 20px", background: "#10b981", color: "white", border: "none", borderRadius: "20px", cursor: "pointer", fontWeight: "bold" }}
          >
            Go to Home to Login
          </button>
        </div>
      )}

      {status === "error" && (
        <div style={{ marginTop: "20px", background: "rgba(244, 63, 94, 0.1)", padding: "20px", borderRadius: "10px", border: "1px solid rgba(244, 63, 94, 0.3)" }}>
          <p style={{ color: "#f43f5e", fontWeight: "bold", fontSize: "18px" }}>❌ {message}</p>
          <button 
            onClick={() => navigate("/")}
            style={{ marginTop: "15px", padding: "10px 20px", background: "#334155", color: "white", border: "none", borderRadius: "20px", cursor: "pointer", fontWeight: "bold" }}
          >
            Go to Home
          </button>
        </div>
      )}
    </div>
  );
}

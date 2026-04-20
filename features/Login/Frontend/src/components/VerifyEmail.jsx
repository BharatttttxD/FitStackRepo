import { useEffect, useState } from "react";
import { verifyRegistrationToken } from "../api/auth";
import "./VerifyEmail.css";

export default function VerifyEmail({ token, onDone }) {
  const [status, setStatus] = useState({ phase: "loading", message: "" });

  useEffect(() => {
    if (!token) {
      setStatus({ phase: "error", message: "Invalid verification link." });
      return;
    }

    let cancelled = false;
    (async () => {
      try {
        const data = await verifyRegistrationToken(token);
        if (cancelled) return;
        setStatus({ phase: "success", message: data?.message || "Email verified successfully." });
        window.history.replaceState({}, "", "/");
        onDone?.();
      } catch (err) {
        if (cancelled) return;
        setStatus({ phase: "error", message: err?.message || "Verification failed." });
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [token, onDone]);

  return (
    <div className="verifyEmail">
      <div className="verifyEmail__card">
        <h1 className="verifyEmail__title">Email verification</h1>
        {status.phase === "loading" && <p className="verifyEmail__muted">Verifying your email…</p>}
        {status.phase === "success" && (
          <p className="verifyEmail__ok">{status.message}</p>
        )}
        {status.phase === "error" && <p className="verifyEmail__err">{status.message}</p>}
        <a className="verifyEmail__home" href="/">
          Back to home
        </a>
      </div>
    </div>
  );
}

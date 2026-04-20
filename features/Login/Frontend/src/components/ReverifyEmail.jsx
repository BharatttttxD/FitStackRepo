import { useEffect, useRef, useState } from "react";
import { sendVerificationOtp } from "../api/auth";
import { getEmailQueryParam } from "../utils/reverifyPath";
import "./ReverifyEmail.css";

export default function ReverifyEmail({ onDone }) {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState({ type: "", message: "" });
  const [loading, setLoading] = useState(false);
  const autoAttempted = useRef(false);

  useEffect(() => {
    const q = getEmailQueryParam();
    if (q) setEmail(q);
  }, []);

  useEffect(() => {
    const q = getEmailQueryParam();
    if (!q || autoAttempted.current) return;
    autoAttempted.current = true;
    const key = `reverify_autosent_${q}`;
    if (sessionStorage.getItem(key)) {
      setStatus({ type: "success", message: "A verification email was already sent — check your inbox or resend below." });
      return;
    }

    let cancelled = false;
    (async () => {
      setLoading(true);
      setStatus({ type: "", message: "" });
      try {
        await sendVerificationOtp({ email: q });
        if (cancelled) return;
        sessionStorage.setItem(key, "1");
        setStatus({
          type: "success",
          message: "Verification email sent! Check your inbox and click the link.",
        });
      } catch (err) {
        if (cancelled) return;
        sessionStorage.removeItem(key);
        autoAttempted.current = false;
        setStatus({ type: "error", message: err?.message || "Could not send email." });
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();

    return () => {
      cancelled = true;
    };
  }, []);

  const handleResend = async (e) => {
    e?.preventDefault();
    if (!email.trim()) {
      setStatus({ type: "error", message: "Enter your email address." });
      return;
    }
    setLoading(true);
    setStatus({ type: "", message: "" });
    try {
      await sendVerificationOtp({ email: email.trim() });
      sessionStorage.setItem(`reverify_autosent_${email.trim()}`, "1");
      setStatus({
        type: "success",
        message: "Verification email sent! Check your inbox (and spam) and click the link.",
      });
    } catch (err) {
      setStatus({ type: "error", message: err?.message || "Could not send email." });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="reverify">
      <div className="reverify__card">
        <h1 className="reverify__title">Verify your email</h1>
        <p className="reverify__subtitle">
          Enter your account email and we'll resend you the verification link.
        </p>

        {status.message && (
          <div className={`reverify__alert ${status.type === "success" ? "success" : "error"}`}>
            {status.message}
          </div>
        )}

        <form className="reverify__form" onSubmit={handleResend}>
          <label className="reverify__field">
            <span>Email</span>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              autoComplete="email"
              required
            />
          </label>

          <button className="reverify__btn reverify__btn--primary" type="submit" disabled={loading}>
            {loading ? "Please wait…" : "Resend verification email"}
          </button>
        </form>

        <a className="reverify__home" href="/">
          ← Back to home
        </a>
      </div>
    </div>
  );
}

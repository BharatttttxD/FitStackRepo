import { useEffect, useMemo, useState } from "react";
import ReactDOM from "react-dom";
import "./AuthModal.css";
import { changePassword, forgotPassword, loginUser, registerUser, verifyOtp } from "../../api/auth";

export default function AuthModal({ open, initialMode = "login", onClose, onAuthSuccess }) {
  const [mode, setMode] = useState(initialMode); // "login" | "register" | "forgot" | "reset"
  const [status, setStatus] = useState({ type: "", message: "" }); // type: "success" | "error"
  const [loading, setLoading] = useState(false);

  const [loginForm, setLoginForm] = useState({ email: "", password: "" });
  const [registerForm, setRegisterForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
  });
  const [forgotEmail, setForgotEmail] = useState("");
  const [resetForm, setResetForm] = useState({
    email: "",
    otp: "",
    newPassword: "",
    confirmPassword: "",
  });

  const [show, setShow] = useState({
    loginPassword: false,
    registerPassword: false,
    newPassword: false,
    confirmPassword: false,
  });
  /** Backend may return this in development when email is not configured */
  const [devVerifyLink, setDevVerifyLink] = useState("");

  useEffect(() => {
    if (!open) return;
    setMode(initialMode);
    setStatus({ type: "", message: "" });
    setDevVerifyLink("");
    setLoading(false);
  }, [open, initialMode]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") onClose?.();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);

  const title = useMemo(() => {
    if (mode === "login") return "Sign in";
    if (mode === "register") return "Create account";
    if (mode === "forgot") return "Forgot password";
    return "Reset password";
  }, [mode]);

  if (!open) return null;

  const submit = async (e) => {
    e.preventDefault();
    setStatus({ type: "", message: "" });
    setLoading(true);
    try {
      // if (mode === "login") {
      //   const data = await loginUser(loginForm);
      //   const accessToken = data?.accessToken;
      //   if (accessToken) localStorage.setItem("fitstack_access_token", accessToken);
      //   setStatus({ type: "success", message: data?.message || "Login successful" });
      //   onAuthSuccess?.(data);
      //   setTimeout(() => onClose?.(), 600);
      // }


      // changes made for tyagi leaderboard
      if (mode === "login") {
        const data = await loginUser(loginForm);
        const accessToken = data?.accessToken;

        if (accessToken) {
          localStorage.setItem("fitstack_access_token", accessToken);


          // --- TYAGI'S LEADERBOARD TRIGGER START ---
          // Replace the old localhost line with your IP address
          fetch('http://localhost:5000/api/leaderboard/add-points', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              username: data?.user?.firstName || "User",
              email: loginForm.email,
              points: 100
            }),
          })
            .then(() => console.log("Leaderboard: Points added!"))
            .catch((err) => console.warn("Leaderboard unreachable, login continuing...", err));
          // --- TYAGI'S LEADERBOARD TRIGGER END ---
        }

        setStatus({ type: "success", message: data?.message || "Login successful" });
        onAuthSuccess?.(data);
        setTimeout(() => onClose?.(), 600);
      }
      else if (mode === "register") {
        const data = await registerUser(registerForm);
        setDevVerifyLink(typeof data?.devVerificationLink === "string" ? data.devVerificationLink : "");
        setStatus({
          type: data?.emailSent === false ? "error" : "success",
          message:
            data?.message ||
            "Registered. Please verify your email, then sign in.",
        });
      } else if (mode === "forgot") {
        const data = await forgotPassword({ email: forgotEmail });
        setStatus({ type: "success", message: data?.message || "OTP sent to email successfully" });
        setResetForm((s) => ({ ...s, email: forgotEmail }));
        setMode("reset");
      } else if (mode === "reset") {
        await verifyOtp({ email: resetForm.email, otp: resetForm.otp });
        const data = await changePassword({
          email: resetForm.email,
          newPassword: resetForm.newPassword,
          confirmPassword: resetForm.confirmPassword,
        });
        setStatus({ type: "success", message: data?.message || "Password changed successfully" });
        setMode("login");
        setLoginForm((s) => ({ ...s, email: resetForm.email }));
        setResetForm({ email: resetForm.email, otp: "", newPassword: "", confirmPassword: "" });
      }
    } catch (err) {
      setStatus({ type: "error", message: err?.message || "Something went wrong" });
    } finally {
      setLoading(false);
    }
  };

  return ReactDOM.createPortal(
    <div className="authModal__overlay" onMouseDown={(e) => e.target === e.currentTarget && onClose?.()}>
      <div className="authModal__card" role="dialog" aria-modal="true" aria-label={title}>
        <div className="authModal__header">
          <div>
            <h2 className="authModal__title">{title}</h2>
            <p className="authModal__subtitle">
              {mode === "login" && "Use your E‑Store account credentials."}
              {mode === "register" && "Register in E‑Store backend, then verify email."}
              {mode === "forgot" && "Enter your email to receive an OTP."}
              {mode === "reset" && "Enter OTP and set a new password."}
            </p>
          </div>
          <button className="authModal__close" onClick={() => onClose?.()} aria-label="Close">
            ✕
          </button>
        </div>

        <div className="authModal__tabs" aria-label="Authentication tabs">
          <button
            className={`authModal__tab ${mode === "login" ? "active" : ""}`}
            onClick={() => setMode("login")}
            type="button"
          >
            Sign in
          </button>
          <button
            className={`authModal__tab ${mode === "register" ? "active" : ""}`}
            onClick={() => setMode("register")}
            type="button"
          >
            Sign up
          </button>
        </div>

        {status.message && (
          <div className={`authModal__alert ${status.type === "success" ? "success" : "error"}`}>
            {status.message}
          </div>
        )}

        {devVerifyLink && (
          <div className="authModal__alert success">
            <p style={{ marginBottom: 8, fontSize: 12 }}>
              Dev only: email may be misconfigured — open this link to verify:
            </p>
            <a className="authModal__link" href={devVerifyLink} target="_blank" rel="noreferrer">
              Open verification link
            </a>
          </div>
        )}

        <form className="authModal__form" onSubmit={submit}>
          {mode === "register" && (
            <div className="authModal__grid2">
              <label className="authModal__field">
                <span>First name</span>
                <input
                  value={registerForm.firstName}
                  onChange={(e) => setRegisterForm((s) => ({ ...s, firstName: e.target.value }))}
                  placeholder="First name"
                  autoComplete="given-name"
                  required
                />
              </label>
              <label className="authModal__field">
                <span>Last name</span>
                <input
                  value={registerForm.lastName}
                  onChange={(e) => setRegisterForm((s) => ({ ...s, lastName: e.target.value }))}
                  placeholder="Last name"
                  autoComplete="family-name"
                  required
                />
              </label>
            </div>
          )}

          {(mode === "login" || mode === "register") && (
            <label className="authModal__field">
              <span>Email</span>
              <input
                type="email"
                value={mode === "login" ? loginForm.email : registerForm.email}
                onChange={(e) =>
                  mode === "login"
                    ? setLoginForm((s) => ({ ...s, email: e.target.value }))
                    : setRegisterForm((s) => ({ ...s, email: e.target.value }))
                }
                placeholder="you@example.com"
                autoComplete="email"
                required
              />
            </label>
          )}

          {(mode === "login" || mode === "register") && (
            <label className="authModal__field">
              <span>Password</span>
              <div className="authModal__passwordRow">
                <input
                  type={
                    mode === "login"
                      ? show.loginPassword
                        ? "text"
                        : "password"
                      : show.registerPassword
                        ? "text"
                        : "password"
                  }
                  value={mode === "login" ? loginForm.password : registerForm.password}
                  onChange={(e) =>
                    mode === "login"
                      ? setLoginForm((s) => ({ ...s, password: e.target.value }))
                      : setRegisterForm((s) => ({ ...s, password: e.target.value }))
                  }
                  placeholder="••••••••"
                  autoComplete={mode === "login" ? "current-password" : "new-password"}
                  minLength={6}
                  required
                />
                <button
                  className="authModal__toggle"
                  type="button"
                  onClick={() =>
                    mode === "login"
                      ? setShow((s) => ({ ...s, loginPassword: !s.loginPassword }))
                      : setShow((s) => ({ ...s, registerPassword: !s.registerPassword }))
                  }
                >
                  {mode === "login" ? (show.loginPassword ? "Hide" : "Show") : (show.registerPassword ? "Hide" : "Show")}
                </button>
              </div>
            </label>
          )}

          {mode === "login" && (
            <button className="authModal__link" type="button" onClick={() => { setStatus({ type: "", message: "" }); setForgotEmail(loginForm.email || ""); setMode("forgot"); }}>
              Forgot password?
            </button>
          )}

          {mode === "forgot" && (
            <>
              <label className="authModal__field">
                <span>Email</span>
                <input
                  type="email"
                  value={forgotEmail}
                  onChange={(e) => setForgotEmail(e.target.value)}
                  placeholder="you@example.com"
                  autoComplete="email"
                  required
                />
              </label>
              <div className="authModal__rowBetween">
                <button className="authModal__link" type="button" onClick={() => setMode("login")}>
                  Back to sign in
                </button>
              </div>
            </>
          )}

          {mode === "reset" && (
            <>
              <label className="authModal__field">
                <span>Email</span>
                <input
                  type="email"
                  value={resetForm.email}
                  onChange={(e) => setResetForm((s) => ({ ...s, email: e.target.value }))}
                  placeholder="you@example.com"
                  autoComplete="email"
                  required
                />
              </label>

              <label className="authModal__field">
                <span>OTP</span>
                <input
                  value={resetForm.otp}
                  onChange={(e) => setResetForm((s) => ({ ...s, otp: e.target.value }))}
                  placeholder="6-digit OTP"
                  inputMode="numeric"
                  required
                />
              </label>

              <label className="authModal__field">
                <span>New password</span>
                <div className="authModal__passwordRow">
                  <input
                    type={show.newPassword ? "text" : "password"}
                    value={resetForm.newPassword}
                    onChange={(e) => setResetForm((s) => ({ ...s, newPassword: e.target.value }))}
                    placeholder="••••••••"
                    autoComplete="new-password"
                    minLength={6}
                    required
                  />
                  <button
                    className="authModal__toggle"
                    type="button"
                    onClick={() => setShow((s) => ({ ...s, newPassword: !s.newPassword }))}
                  >
                    {show.newPassword ? "Hide" : "Show"}
                  </button>
                </div>
              </label>

              <label className="authModal__field">
                <span>Confirm password</span>
                <div className="authModal__passwordRow">
                  <input
                    type={show.confirmPassword ? "text" : "password"}
                    value={resetForm.confirmPassword}
                    onChange={(e) => setResetForm((s) => ({ ...s, confirmPassword: e.target.value }))}
                    placeholder="••••••••"
                    autoComplete="new-password"
                    minLength={6}
                    required
                  />
                  <button
                    className="authModal__toggle"
                    type="button"
                    onClick={() => setShow((s) => ({ ...s, confirmPassword: !s.confirmPassword }))}
                  >
                    {show.confirmPassword ? "Hide" : "Show"}
                  </button>
                </div>
              </label>

              <div className="authModal__rowBetween">
                <button className="authModal__link" type="button" onClick={() => setMode("login")}>
                  Back to sign in
                </button>
              </div>
            </>
          )}

          <button className="authModal__submit" type="submit" disabled={loading}>
            {loading
              ? "Please wait..."
              : mode === "login"
                ? "Sign in"
                : mode === "register"
                  ? "Create account"
                  : mode === "forgot"
                    ? "Send OTP"
                    : "Reset password"}
          </button>
        </form>
      </div>
    </div>,
    document.body
  );
}


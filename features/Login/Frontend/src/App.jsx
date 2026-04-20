import Navbar from "./components/Navbar";
import { useCallback, useState } from "react";
import AuthModal from "./components/Auth/AuthModal";
import VerifyEmail from "./components/VerifyEmail";
import ReverifyEmail from "./components/ReverifyEmail";
import { getVerifyTokenFromPath } from "./utils/verifyPath";
import { isReverifyRoute } from "./utils/reverifyPath";

export default function App() {
  const [authOpen, setAuthOpen] = useState(false);
  const [authMode, setAuthMode] = useState("login");
  const [verifyToken, setVerifyToken] = useState(() => {
    try {
      return getVerifyTokenFromPath();
    } catch {
      return null;
    }
  });
  const [showReverify, setShowReverify] = useState(() => {
    try {
      return !getVerifyTokenFromPath() && isReverifyRoute();
    } catch {
      return false;
    }
  });

  const onVerifyDone = useCallback(() => {
    setVerifyToken(null);
  }, []);

  const onReverifyDone = useCallback(() => {
    setShowReverify(false);
  }, []);

  if (verifyToken) {
    return <VerifyEmail token={verifyToken} onDone={onVerifyDone} />;
  }

  if (showReverify) {
    return <ReverifyEmail onDone={onReverifyDone} />;
  }

  return (
    <>
      <Navbar
        onOpenAuth={(mode = "login") => {
          setAuthMode(mode);
          setAuthOpen(true);
        }}
      />
      <main style={{ minHeight: '80vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <div style={{ textAlign: 'center' }}>
          <h1>Welcome to the Authentication App</h1>
          <p>Please click "Sign in" to access your account.</p>
        </div>
      </main>
      <AuthModal
        open={authOpen}
        initialMode={authMode}
        onClose={() => setAuthOpen(false)}
      />
    </>
  );
}

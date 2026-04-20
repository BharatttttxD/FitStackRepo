import { apiFetch } from "./http";

// API 
export async function loginUser({ email, password }) {
  return apiFetch("/api/v1/user/login", {
    method: "POST",
    body: JSON.stringify({ email, password }),
  });
}

export async function logoutUser(token) {
  return apiFetch("/api/v1/user/logout", {
    method: "POST",
    headers: { Authorization: `Bearer ${token}` },
    body: JSON.stringify({}),
  });
}

//
export async function registerUser({ firstName, lastName, email, password }) {
  return apiFetch("/api/v1/user/register", {
    method: "POST",
    body: JSON.stringify({ firstName, lastName, email, password }),
  });
}

export async function forgotPassword({ email }) {
  return apiFetch("/api/v1/user/forgot-password", {
    method: "POST",
    body: JSON.stringify({ email }),
  });
}

export async function verifyOtp({ email, otp }) {
  return apiFetch(`/api/v1/user/verify-otp/${encodeURIComponent(email)}`, {
    method: "POST",
    body: JSON.stringify({ otp }),
  });
}

export async function changePassword({ email, newPassword, confirmPassword }) {
  return apiFetch(`/api/v1/user/change-password/${encodeURIComponent(email)}`, {
    method: "POST",
    body: JSON.stringify({ newPassword, confirmPassword }),
  });
}

/** Registration email verification (Bearer token from mail link). */
export async function verifyRegistrationToken(token) {
  return apiFetch("/api/v1/user/verify", {
    method: "POST",
    headers: { Authorization: `Bearer ${token}` },
    body: JSON.stringify({}),
  });
}

/** Resend verification email link (maps to /reverify backend route). */
export async function sendVerificationOtp({ email }) {
  return apiFetch("/api/v1/user/reverify", {
    method: "POST",
    body: JSON.stringify({ email }),
  });
}

/** Complete email verification using OTP from sendVerificationOtp.
 *  NOTE: Backend verifies via email link (Bearer token), not OTP.
 *  This endpoint is kept for compatibility but the primary flow uses verifyRegistrationToken. */
export async function verifyEmailWithOtp({ email, otp }) {
  return apiFetch(`/api/v1/user/verify-otp/${encodeURIComponent(email)}`, {
    method: "POST",
    body: JSON.stringify({ otp }),
  });
}


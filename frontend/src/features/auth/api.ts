import type { Role, RegisterInput, LoginInput } from "./validation";
import type { Session } from "./session";

// Base URL of the auth service (backend/auth). Override with NEXT_PUBLIC_AUTH_API_URL.
// TODO: <owner> - confirm the deployed URL with the team.
const AUTH_API_URL = process.env.NEXT_PUBLIC_AUTH_API_URL ?? "http://localhost:8001";

async function postJson(path: string, body: unknown): Promise<Session> {
  const response = await fetch(`${AUTH_API_URL}${path}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  const data: unknown = await response.json().catch(() => ({}));
  if (!response.ok) {
    const detail = (data as { detail?: unknown }).detail;
    throw new Error(typeof detail === "string" ? detail : "Request failed. Please try again.");
  }
  return data as Session;
}

export function registerUser(input: RegisterInput & { role: Role }): Promise<Session> {
  return postJson("/auth/register", {
    name: input.name.trim(),
    email: input.email.trim(),
    password: input.password,
    role: input.role,
  });
}

export function loginUser(input: LoginInput): Promise<Session> {
  return postJson("/auth/login", {
    email: input.email.trim(),
    password: input.password,
  });
}

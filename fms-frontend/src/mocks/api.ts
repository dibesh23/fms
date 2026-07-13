import { User } from "@/types/auth";
import { SEEDED_PASSWORD, SEEDED_USER } from "./users";

export async function fakeLogin(
  email: string,
  password: string,
): Promise<{ token: string; user: User }> {
  await new Promise((r) => setTimeout(r, 500));

  if (email === SEEDED_USER.email && password === SEEDED_PASSWORD) {
    return { token: "fake-jwt-token", user: SEEDED_USER };
  }

  throw new Error("Invalid credentials");
}

export async function fakeLogout(): Promise<void> {
  await new Promise((r) => setTimeout(r, 200));
}

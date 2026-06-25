// Step 5 — API utility
// src/lib/api.ts
// src/lib/api.ts
import { LoginRequest, LoginResponse } from "@/types/auth";

export const loginApi = async (
  payload: LoginRequest
): Promise<LoginResponse> => {
  const response = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}/login`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
    }
  );

  if (!response.ok) {
    throw new Error("Login failed");
  }

  return response.json();
};
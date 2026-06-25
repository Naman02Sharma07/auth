// Step 4 — Cookie utility (native JS)
// No js-cookie here — just document.cookie. Three small helpers cover set, get, and remove.

// src/lib/cookie.ts
export const setCookie = (
  name: string,
  value: string,
  days = 1
) => {
  const date = new Date();

  date.setTime(
    date.getTime() + days * 24 * 60 * 60 * 1000
  );

  document.cookie =
    `${name}=${value};expires=${date.toUTCString()};path=/`;
};

export const getCookie = (
  name: string
): string | null => {
  const cookieName = `${name}=`;

  const cookies = document.cookie.split(";");

  for (let cookie of cookies) {
    cookie = cookie.trim();

    if (cookie.startsWith(cookieName)) {
      return cookie.substring(cookieName.length);
    }
  }

  return null;
};

export const removeCookie = (
  name: string
) => {
  document.cookie =
    `${name}=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;`;
};
// The login page
// src/app/login/page.tsx
// src/app/login/page.tsx
import LoginForm from "@/components/LoginForm";

export default function LoginPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-gray-100">
      <div className="w-full max-w-md rounded bg-white p-8 shadow">
        <h1 className="mb-6 text-center text-2xl font-bold">
          Login
        </h1>

        <LoginForm />
      </div>
    </main>
  );
}
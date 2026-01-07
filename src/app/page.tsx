import { LoginForm } from "@/components/auth/login-form";
import { BloombergLogo } from "@/components/core/bloomberg-logo";

export default function LoginPage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-black p-8">
      <div className="w-full max-w-md space-y-8">
        <BloombergLogo className="mx-auto h-24 w-24" />
        <LoginForm />
      </div>
    </main>
  );
}

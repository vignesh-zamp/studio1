"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { otpCodes, getCurrentOTPIndex } from "@/lib/otp";
import { useToast } from "@/hooks/use-toast";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Phone, UserPlus } from "lucide-react";
import Link from "next/link";

export function LoginForm() {
  const router = useRouter();
  const { toast } = useToast();
  const [loginName, setLoginName] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // The user asked to remove the OTP from the UI, but we'll keep the logic.
    // We'll simulate a correct OTP for the demo.
    const expectedOtp = otpCodes[getCurrentOTPIndex()].toString();

    if (
      loginName.toLowerCase() === "vignesh@boa.com" &&
      password === "demo123"
    ) {
      router.push("/home");
    } else {
      const errorMessage = "Error: Invalid Login Name or Password.";
      toast({
        variant: "destructive",
        title: "Login Failed",
        description: errorMessage,
      });
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4 max-w-sm">
      <div className="space-y-2">
         <label
          htmlFor="loginName"
          className="text-sm text-neutral-400"
        >
          Login Name
        </label>
        <Input
          id="loginName"
          type="text"
          value={loginName}
          onChange={(e) => setLoginName(e.target.value)}
          className="bg-primary border-none text-black placeholder:text-neutral-800 focus:ring-0 focus:ring-offset-0 rounded-none h-8"
          autoFocus
        />
      </div>
      <div className="space-y-2">
         <label
          htmlFor="password"
          className="text-sm text-neutral-400"
        >
          Password
        </label>
        <Input
          id="password"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="bg-primary border-none text-black placeholder:text-neutral-800 focus:ring-0 focus:ring-offset-0 rounded-none h-8"
        />
      </div>

      <Button
        type="submit"
        className="w-28 bg-neutral-600 text-neutral-300 hover:bg-neutral-500 transition-all rounded-none"
      >
        Login
      </Button>

      <div className="pt-8 space-y-4 text-sm">
        <Link href="#" className="block text-cyan-400 hover:underline">
            Forgot Login Name or Password?
        </Link>
        <Link href="#" className="flex items-center gap-2 text-cyan-400 hover:underline">
            <Phone size={16} />
            Contact Us
        </Link>
        <Link href="#" className="flex items-center gap-2 text-cyan-400 hover:underline">
            <UserPlus size={16} />
            Create a New Login
        </Link>
      </div>

    </form>
  );
}

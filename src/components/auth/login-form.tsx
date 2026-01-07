"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { otpCodes, getCurrentOTPIndex } from "@/lib/otp";
import { useToast } from "@/hooks/use-toast";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export function LoginForm() {
  const router = useRouter();
  const { toast } = useToast();
  const [email, setEmail] = useState("vignesh@boa.com");
  const [password, setPassword] = useState("");
  const [otp, setOtp] = useState("");
  const [error, setError] = useState("");
  
  const [currentOtpIndex, setCurrentOtpIndex] = useState(0);

  useEffect(() => {
    setCurrentOtpIndex(getCurrentOTPIndex());
    const timer = setInterval(() => {
      setCurrentOtpIndex(getCurrentOTPIndex());
    }, 60000);
    return () => clearInterval(timer);
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    const expectedOtp = otpCodes[getCurrentOTPIndex()].toString();

    if (
      email.toLowerCase() === "vignesh@boa.com" &&
      password === "demo123" &&
      otp === expectedOtp
    ) {
      router.push("/home");
    } else {
      const errorMessage = "ERROR: INVALID CREDENTIALS OR OTP";
      setError(errorMessage);
      toast({
        variant: "destructive",
        title: "AUTHENTICATION FAILED",
        description: errorMessage,
      });
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid grid-cols-[100px_1fr] items-center gap-4">
        <label
          htmlFor="email"
          className="text-terminal-green text-right"
        >
          EMAIL:
        </label>
        <Input
          id="email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="bg-black border-primary text-foreground placeholder:text-gray-600 focus:ring-primary focus:ring-offset-0"
          placeholder="vignesh@boa.com"
          required
        />
      </div>
      <div className="grid grid-cols-[100px_1fr] items-center gap-4">
        <label
          htmlFor="password"
          className="text-terminal-green text-right"
        >
          PASSWORD:
        </label>
        <Input
          id="password"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="bg-black border-primary text-foreground placeholder:text-gray-600 focus:ring-primary focus:ring-offset-0"
          placeholder="••••••••"
          required
        />
      </div>
      <div className="grid grid-cols-[100px_1fr] items-center gap-4">
        <label
          htmlFor="otp"
          className="text-terminal-green text-right"
        >
          OTP:
        </label>
        <Input
          id="otp"
          type="text"
          maxLength={4}
          value={otp}
          onChange={(e) => setOtp(e.target.value)}
          className="bg-black border-primary text-foreground placeholder:text-gray-600 focus:ring-primary focus:ring-offset-0"
          required
        />
      </div>

      <div className="text-center text-xs text-gray-500">
        <p>CURRENT DEMO OTP: <span className="text-alert-yellow font-bold tracking-widest">{otpCodes[currentOtpIndex]}</span></p>
        <p>OTP refreshes every minute</p>
      </div>

      {error && (
        <div className="border border-terminal-red p-3 text-center text-terminal-red">
          {error}
        </div>
      )}

      <Button
        type="submit"
        className="w-full bg-primary text-primary-foreground hover:brightness-125 transition-all"
      >
        LOGIN
      </Button>
    </form>
  );
}

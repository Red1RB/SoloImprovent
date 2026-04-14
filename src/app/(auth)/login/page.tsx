"use client";

import { useState } from "react";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import Link from "next/link";
import { Mail, Lock, Eye, EyeOff, Zap } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setIsLoading(true);

    try {
      const result = await signIn("credentials", {
        email,
        password,
        redirect: false,
      });

      if (result?.error) {
        setError("Invalid email or password");
      } else {
        router.push("/");
        router.refresh();
      }
    } catch (err) {
      setError("Something went wrong. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-dvh flex flex-col items-center justify-center px-5">
      {/* Background elements */}
      <div
        className="fixed inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at 50% 30%, rgba(121,32,255,0.15) 0%, transparent 60%)",
        }}
      />

      <motion.div
        className="w-full max-w-sm"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
      >
        {/* Logo */}
        <div className="text-center mb-8">
          <motion.div
            className="inline-flex items-center justify-center w-16 h-16 rounded-2xl mb-4"
            style={{
              background: "linear-gradient(135deg, rgba(121,32,255,0.4), rgba(0,212,255,0.2))",
              boxShadow: "0 0 40px rgba(121,32,255,0.4)",
              border: "1.5px solid rgba(121,32,255,0.5)",
            }}
            animate={{
              boxShadow: [
                "0 0 20px rgba(121,32,255,0.3)",
                "0 0 40px rgba(121,32,255,0.6)",
                "0 0 20px rgba(121,32,255,0.3)",
              ],
            }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          >
            <Zap size={28} className="text-void-300" />
          </motion.div>

          <h1 className="text-2xl font-display font-black text-white">
            SoloImprovent
          </h1>
          <p className="text-sm text-gray-500 mt-1 font-mono">
            Rise from the ashes, Hunter.
          </p>
        </div>

        {/* Card */}
        <div
          className="rounded-2xl border border-white/10 p-6"
          style={{
            background: "rgba(17, 17, 40, 0.8)",
            backdropFilter: "blur(20px)",
            boxShadow: "0 20px 60px rgba(0,0,0,0.4)",
          }}
        >
          <h2 className="text-lg font-bold text-white mb-5">Welcome Back</h2>

          <form onSubmit={handleSubmit} className="space-y-4">
            <Input
              label="Email"
              type="email"
              placeholder="hunter@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              leftIcon={<Mail size={15} />}
              required
            />

            <Input
              label="Password"
              type={showPassword ? "text" : "password"}
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              leftIcon={<Lock size={15} />}
              rightIcon={
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="text-gray-500 hover:text-gray-300 transition-colors"
                >
                  {showPassword ? <EyeOff size={15} /> : <Eye size={15} />}
                </button>
              }
              required
            />

            {error && (
              <motion.p
                initial={{ opacity: 0, y: -6 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-xs text-red-400 bg-red-500/10 border border-red-500/20 rounded-lg px-3 py-2"
              >
                {error}
              </motion.p>
            )}

            <Button
              type="submit"
              fullWidth
              size="lg"
              loading={isLoading}
            >
              Enter the Gate
            </Button>
          </form>

          {/* Demo account */}
          <div className="mt-4 p-3 rounded-xl bg-void-950/60 border border-void-800/30">
            <p className="text-[11px] text-gray-500 font-mono mb-1">Demo account:</p>
            <p className="text-xs font-mono text-void-300">hunter@soloimprovent.com</p>
            <p className="text-xs font-mono text-void-300">password123</p>
            <Button
              variant="ghost"
              size="sm"
              fullWidth
              className="mt-2"
              onClick={() => {
                setEmail("hunter@soloimprovent.com");
                setPassword("password123");
              }}
            >
              Use Demo Account
            </Button>
          </div>
        </div>

        <p className="text-center text-sm text-gray-500 mt-5">
          New Hunter?{" "}
          <Link
            href="/register"
            className="text-void-400 hover:text-void-300 transition-colors font-medium"
          >
            Create account
          </Link>
        </p>
      </motion.div>
    </div>
  );
}

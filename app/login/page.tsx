"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { ArrowRight, Lock, Mail, ShieldCheck, Sparkles } from "lucide-react";
import { CareerosLogo } from "@/components/brand/CareerosLogo";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input, Label } from "@/components/ui/input";
import {
  enterDemoModeAction,
  signInAction,
  signUpAction,
} from "@/actions/auth";

const loginSchema = z.object({
  email: z.string().trim().email("Enter a valid email address"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});

type LoginValues = z.infer<typeof loginSchema>;

export default function LoginPage() {
  const router = useRouter();
  const [mode, setMode] = React.useState<"signin" | "signup">("signin");
  const [serverError, setServerError] = React.useState<string | null>(null);
  const [serverInfo, setServerInfo] = React.useState<string | null>(null);
  const [submitting, setSubmitting] = React.useState(false);

  const form = useForm<LoginValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: "", password: "" },
  });

  const onSubmit = async (values: LoginValues) => {
    setServerError(null);
    setServerInfo(null);
    setSubmitting(true);
    try {
      const result =
        mode === "signin"
          ? await signInAction(values)
          : await signUpAction(values);

      if (!result.ok) {
        setServerError(result.error ?? "Authentication failed.");
        return;
      }

      if (result.info) {
        setServerInfo(result.info);
        return;
      }

      router.push("/dashboard");
      router.refresh();
    } catch {
      setServerError("Unable to reach authentication service. Try Demo Mode below.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#050814] bg-careeros-radial flex flex-col justify-center px-4 py-12 sm:px-6 lg:px-8">
      <div className="mx-auto w-full max-w-md space-y-6">
        <div className="flex flex-col items-center text-center space-y-2">
          <Link href="/">
            <CareerosLogo size="lg" showSubtitle />
          </Link>
          <p className="text-xs text-slate-400">
            From career confusion to career clarity.
          </p>
        </div>

        <Card className="border-slate-800/90">
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle>
                {mode === "signin" ? "Sign in to CareerOS" : "Create your CareerOS"}
              </CardTitle>
              <Badge variant="cyan">Supabase Auth</Badge>
            </div>
            <CardDescription>
              Access your connected Career Profile, roadmap, projects, and AI Career Agent.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-5">
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
              <div className="space-y-1.5">
                <Label htmlFor="email">Email</Label>
                <div className="relative">
                  <Mail className="absolute left-3 top-3 h-4 w-4 text-slate-500" aria-hidden="true" />
                  <Input
                    id="email"
                    type="email"
                    className="pl-9"
                    placeholder="student@college.edu"
                    {...form.register("email")}
                  />
                </div>
                {form.formState.errors.email && (
                  <p className="text-xs text-rose-400">
                    {form.formState.errors.email.message}
                  </p>
                )}
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="password">Password</Label>
                <div className="relative">
                  <Lock className="absolute left-3 top-3 h-4 w-4 text-slate-500" aria-hidden="true" />
                  <Input
                    id="password"
                    type="password"
                    className="pl-9"
                    placeholder="••••••••"
                    {...form.register("password")}
                  />
                </div>
                {form.formState.errors.password && (
                  <p className="text-xs text-rose-400">
                    {form.formState.errors.password.message}
                  </p>
                )}
              </div>

              {serverError && (
                <div className="rounded-xl border border-rose-500/30 bg-rose-500/10 p-3 text-xs text-rose-200">
                  {serverError}
                </div>
              )}

              {serverInfo && (
                <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-3 text-xs text-emerald-200">
                  {serverInfo}
                </div>
              )}

              <Button type="submit" className="w-full" disabled={submitting}>
                {submitting
                  ? "Authenticating..."
                  : mode === "signin"
                  ? "Sign In"
                  : "Create Account"}
                <ArrowRight className="h-4 w-4" />
              </Button>
            </form>

            <div className="flex items-center justify-between text-xs text-slate-400">
              <span>
                {mode === "signin" ? "New to CareerOS?" : "Already have an account?"}
              </span>
              <button
                type="button"
                onClick={() => {
                  setMode((m) => (m === "signin" ? "signup" : "signin"));
                  setServerError(null);
                  setServerInfo(null);
                }}
                className="font-medium text-cyan-300 hover:text-cyan-200 cursor-pointer"
              >
                {mode === "signin" ? "Create an account" : "Sign in instead"}
              </button>
            </div>

            <div className="relative py-1">
              <div className="absolute inset-0 flex items-center">
                <span className="w-full border-t border-slate-800" />
              </div>
              <div className="relative flex justify-center text-[10px] uppercase tracking-wider">
                <span className="bg-[#0b1020] px-2 text-slate-500">
                  Hackathon &amp; Demo Access
                </span>
              </div>
            </div>

            <form action={enterDemoModeAction}>
              <Button type="submit" variant="cyan" className="w-full">
                <Sparkles className="h-4 w-4" />
                Enter Demo Mode (Bhavya Sri)
              </Button>
            </form>

            <div className="flex items-center justify-center gap-2 text-[11px] text-slate-500">
              <ShieldCheck className="h-3.5 w-3.5 text-indigo-400" aria-hidden="true" />
              <span>Protected with Supabase Auth &amp; Row Level Security</span>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

"use client";

import { useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { AlertCircle, CheckCircle, FileText } from "lucide-react";
import { supabase } from "@/lib/supabase";

export default function AuthCallbackPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [error, setError] = useState("");

  useEffect(() => {
    const confirmEmail = async () => {
      const code = searchParams.get("code");

      if (!code) {
        setError("This confirmation link is missing a code. Please request a new email.");
        return;
      }

      const { error: exchangeError } = await supabase.auth.exchangeCodeForSession(code);

      if (exchangeError) {
        setError(exchangeError.message);
        return;
      }

      router.replace("/dashboard");
    };

    confirmEmail();
  }, [router, searchParams]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 p-6">
      <div className="w-full max-w-sm rounded-2xl border border-gray-200 bg-white p-6 text-center shadow-xl">
        <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-orange-400 to-rose-500 text-white shadow-lg">
          {error ? <AlertCircle className="h-6 w-6" /> : <FileText className="h-6 w-6" />}
        </div>
        <h1 className="text-xl font-extrabold text-gray-900">
          {error ? "Confirmation failed" : "Confirming your email"}
        </h1>
        <p className="mt-2 text-sm leading-relaxed text-gray-500">
          {error || "Hang tight while we finish setting up your ContentFlow account."}
        </p>
        {!error && (
          <div className="mt-4 flex items-center justify-center gap-2 text-xs font-semibold text-emerald-600">
            <CheckCircle className="h-4 w-4" />
            Secure confirmation in progress
          </div>
        )}
      </div>
    </div>
  );
}

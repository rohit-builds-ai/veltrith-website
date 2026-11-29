"use client";

import { useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { ModeToggle } from "@/components/mode-toggle";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

function readToken(body: unknown) {
  if (typeof body !== "object" || body === null || !("csrfToken" in body)) return "";
  return typeof body.csrfToken === "string" ? body.csrfToken : "";
}

export default function LoginPage() {
  const router = useRouter();
  const [password, setPassword] = useState("");
  const [status, setStatus] = useState("");
  const [error, setError] = useState(false);
  const [pending, setPending] = useState(false);

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(false);
    setStatus("Checking access...");
    setPending(true);

    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 10_000);

    try {
      const csrfResponse = await fetch("/api/csrf", { signal: controller.signal });
      const csrfToken = readToken(await csrfResponse.json().catch(() => null));

      if (!csrfResponse.ok || !csrfToken) {
        throw new Error("Secure session unavailable.");
      }

      const response = await fetch("/api/auth/login", {
        method: "POST",
        headers: {
          "content-type": "application/json",
          "x-csrf-token": csrfToken
        },
        body: JSON.stringify({ password }),
        signal: controller.signal
      });

      if (!response.ok) {
        throw new Error("Sign-in failed.");
      }

      setStatus("Access granted. Redirecting...");
      router.replace("/console");
      router.refresh();
    } catch {
      setError(true);
      setStatus("Sign-in failed. Retry.");
      setPending(false);
    } finally {
      clearTimeout(timeout);
    }
  }

  return (
    <main className="retro-shell flex flex-1 items-center justify-center">
      <form onSubmit={submit} className="retro-panel w-full max-w-md p-6 sm:p-8" aria-labelledby="login-title">
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-3">
            <span data-login-brand-logo className="relative block size-10 shrink-0">
              <Image
                src="/icon-light.svg"
                alt=""
                width={40}
                height={40}
                priority
                className="dark:hidden"
              />
              <Image
                src="/icon-dark.svg"
                alt=""
                width={40}
                height={40}
                priority
                className="hidden dark:block"
              />
            </span>
            <span>
              <span data-login-brand-name className="retro-title block text-lg">Veltrith Console</span>
              <span className="retro-muted mt-1 block">Secure console access</span>
            </span>
          </div>
          <ModeToggle />
        </div>

        <div className="mt-8 border-t border-border pt-6">
          <h1 id="login-title" className="retro-title text-2xl">Admin Access</h1>
        </div>

        <div className="mt-6 grid gap-2">
          <Label htmlFor="password">Admin password</Label>
          <Input
            id="password"
            type="password"
            autoComplete="current-password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            aria-describedby="login-status"
            aria-invalid={error}
            className="h-10"
            required
            disabled={pending}
          />
        </div>

        <Button type="submit" className="retro-button mt-6 h-11 w-full" disabled={pending}>
          {pending ? "Checking access..." : "Sign in"}
        </Button>

        {status ? (
          <p
            id="login-status"
            role={error ? "alert" : "status"}
            aria-live={error ? "assertive" : "polite"}
            aria-atomic="true"
            className={`mt-4 text-sm ${error ? "text-destructive" : "text-muted-foreground"}`}
          >
            {status}
          </p>
        ) : null}
      </form>
    </main>
  );
}

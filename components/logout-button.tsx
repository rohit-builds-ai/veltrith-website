"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { LogOut } from "lucide-react";

export function LogoutButton() {
  const router = useRouter();
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");

  async function logout() {
    setPending(true);
    setError("");
    let timeout: ReturnType<typeof setTimeout> | undefined;

    try {
      const controller = new AbortController();
      timeout = setTimeout(() => controller.abort(), 10_000);
      const csrfResponse = await fetch("/api/csrf", { signal: controller.signal });
      const csrfBody: unknown = await csrfResponse.json();
      const token =
        typeof csrfBody === "object" &&
        csrfBody !== null &&
        "csrfToken" in csrfBody &&
        typeof csrfBody.csrfToken === "string"
          ? csrfBody.csrfToken
          : "";

      if (!csrfResponse.ok || !token) {
        throw new Error("Could not get a security token.");
      }

      const response = await fetch("/api/auth/logout", {
        method: "POST",
        headers: { "x-csrf-token": token },
        signal: controller.signal
      });

      if (!response.ok) {
        throw new Error("Logout failed.");
      }

      router.replace("/console/login");
      router.refresh();
    } catch (logoutError) {
      setError(logoutError instanceof Error ? logoutError.message : "Logout failed.");
      setPending(false);
    } finally {
      if (timeout) clearTimeout(timeout);
    }
  }

  return (
    <div className="flex flex-col items-end gap-2">
      <button
        type="button"
        className="retro-button inline-flex items-center gap-2 px-4 py-2"
        aria-label={pending ? "Logging out..." : "Logout"}
        disabled={pending}
        onClick={logout}
      >
        <LogOut className="size-4" />
        {pending ? "Logging out..." : "Logout"}
      </button>
      {error ? <p className="text-xs text-destructive" role="alert">{error}</p> : null}
    </div>
  );
}

"use client";
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { isAuthenticated } from "@/app/utils/auth";

export function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const router = useRouter();

  useEffect(() => {
    async function check() {
      const ok = await isAuthenticated();
      if (!ok) router.push("/login");
    }
    check();
  }, []);

  return <>{children}</>;
}

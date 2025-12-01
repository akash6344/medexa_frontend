// utils/domain.ts

// export function getSubdomainFromHostname(hostname: string): string | null {
//   if (!hostname) return null;

//   // Ignore localhost
//   if (hostname.includes("localhost")) return null;

//   const parts = hostname.split(".");
//   if (parts.length < 3) return null; // e.g., medexa.com

//   return parts[0] || ''; // e.g., tenant.medexa.com → "tenant"
// }

export function getSubdomainFromHostname(hostname: string): string | null {
  if (!hostname) return null;

  // Handle localhost subdomains: tenant.localhost or tenant.localhost:3000
  if (hostname.includes("localhost")) {
    const parts = hostname.split(".");
    return parts.length > 1 ? parts[0] || "" : null;
  }

  // Real production domains: tenant.domain.com
  const parts = hostname.split(".");
  return parts.length >= 3 ? parts[0] || "" : null;
}


// Client-side only fallback
export function getSubdomainClient(): string | null {
  if (typeof window === "undefined") return null;
  return getSubdomainFromHostname(window.location.hostname);
}

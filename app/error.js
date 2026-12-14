"use client";

import { useEffect } from "react";
import { site } from "@/lib/site";

// Error boundary: if anything fails to render, visitors can still reach the shop.
export default function Error({ error, reset }) {
  useEffect(() => {
    console.error("[app/error] Landing page render failed:", error?.message, error?.digest);
  }, [error]);

  return (
    <main className="section center">
      <h1>Something went wrong.</h1>
      <p>You can still visit {site.distributorName}&apos;s shop directly.</p>
      <p><a className="btn btn-primary" href={site.shopUrl} target="_blank" rel="noopener noreferrer">Open the shop</a></p>
      <p><button className="btn btn-ghost" onClick={() => reset()}>Try again</button></p>
    </main>
  );
}

"use client";
import { site } from "@/lib/site";

/** Shown only if the layout itself fails, so it can't rely on the site's styles or fonts. */
export default function GlobalError({ reset }: { error: Error; reset: () => void }) {
  return (
    <html lang="en">
      <body style={{ margin: 0, minHeight: "100vh", display: "grid", placeItems: "center", background: "#0a0a0a", color: "#f5f5f3", fontFamily: "system-ui, sans-serif" }}>
        <title>Something went wrong | LACED Reno</title>
        <main style={{ padding: "2rem", maxWidth: "34rem" }}>
          <h1>This page didn&apos;t load.</h1>
          <p>
            Try again, <a href={site.links.booking} style={{ color: "#c6d0cd" }}>book online</a>, or call{" "}
            <a href={site.phone.href} style={{ color: "#c6d0cd" }}>{site.phone.display}</a>.
          </p>
          <button type="button" onClick={reset} style={{ padding: "0.9rem 1.6rem", border: 0, background: "#c6d0cd", color: "#0a0a0a", font: "inherit", fontWeight: 700, cursor: "pointer" }}>
            Try again
          </button>
        </main>
      </body>
    </html>
  );
}

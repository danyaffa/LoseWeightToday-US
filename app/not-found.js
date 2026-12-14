import { site } from "@/lib/site";

export default function NotFound() {
  return (
    <main className="section center">
      <h1>Page not found</h1>
      <p><a className="btn btn-primary" href="/">Back to home</a></p>
      <p><a href={site.shopUrl} target="_blank" rel="noopener noreferrer">Or visit {site.distributorName}&apos;s shop →</a></p>
    </main>
  );
}

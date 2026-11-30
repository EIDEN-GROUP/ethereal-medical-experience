// Vercel Routing Middleware — maintenance mode.
// Every page request gets the maintenance page with HTTP 503 (temporary, SEO-safe).
// To turn the site back on: set the env var MAINTENANCE_MODE=off in Vercel and
// redeploy, or delete this file.

export const config = {
  // Let static brand assets through so the maintenance page can show the logo/favicon.
  matcher: ["/((?!favicon\\.|logo-mark\\.png|robots\\.txt).*)"],
};

const html = `<!doctype html>
<html lang="fr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex">
<title>Medical Bay — Maintenance</title>
<link rel="icon" type="image/jpeg" href="/favicon.jpg">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@1,500&family=DM+Sans:wght@400;500&display=swap">
<style>
  :root { --teal: #4bbdbd; --ink: #2f3437; --muted: #66707a; --bg: #f7fbfb; }
  * { box-sizing: border-box; margin: 0; }
  body {
    min-height: 100vh; display: grid; place-items: center; padding: 24px;
    background: radial-gradient(ellipse at top, #e6f5f5, var(--bg) 60%);
    color: var(--ink); font-family: "DM Sans", system-ui, sans-serif; line-height: 1.6;
  }
  main { max-width: 560px; text-align: center; }
  .logo { width: 64px; height: 64px; object-fit: contain; margin: 0 auto 28px; display: block; }
  .brand { font-size: 13px; font-weight: 500; letter-spacing: .18em; text-transform: uppercase; color: var(--teal); }
  h1, h2 { font-family: "Cormorant Garamond", Georgia, serif; font-style: italic; font-weight: 500; }
  h1 { font-size: clamp(36px, 7vw, 52px); line-height: 1.1; margin: 14px 0 16px; }
  h2 { font-size: 28px; margin-bottom: 10px; }
  p { color: var(--muted); font-size: 16px; }
  hr { border: 0; border-top: 1px solid #d9e8e8; width: 64px; margin: 36px auto; }
</style>
</head>
<body>
<main>
  <img class="logo" src="/logo-mark.png" alt="" onerror="this.remove()">
  <div class="brand">Medical Bay · Agadir</div>
  <h1>Site en maintenance</h1>
  <p>Nous améliorons actuellement notre site. Merci de votre patience, nous serons de retour très bientôt.</p>
  <hr>
  <section lang="en">
    <h2>Under maintenance</h2>
    <p>We're currently improving our website. Thank you for your patience. We'll be back very soon.</p>
  </section>
</main>
</body>
</html>`;

export default function middleware() {
  if (process.env.MAINTENANCE_MODE === "off") return; // continue to the real site
  return new Response(html, {
    status: 503,
    headers: {
      "content-type": "text/html; charset=utf-8",
      "retry-after": "86400",
      "cache-control": "no-store",
    },
  });
}

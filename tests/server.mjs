/**
 * Serves dist the way Netlify does: extensionless addresses, _headers,
 * _redirects and 404.html. Tests therefore exercise the real hosting rules.
 */
import { createReadStream, existsSync, readFileSync, statSync } from "node:fs";
import { createServer } from "node:http";
import { extname, join, normalize } from "node:path";
import { createGzip, gzipSync } from "node:zlib";

const PORT = Number(process.env.PORT ?? 4321);
const TYPES = { ".html": "text/html; charset=utf-8", ".js": "text/javascript", ".css": "text/css", ".json": "application/json", ".xml": "application/xml", ".txt": "text/plain", ".svg": "image/svg+xml", ".png": "image/png", ".jpg": "image/jpeg", ".webp": "image/webp", ".avif": "image/avif", ".woff2": "font/woff2", ".mp4": "video/mp4" };
const toPattern = (path) => new RegExp(`^${path.replace(/\*/g, ".*")}$`);

const redirects = readFileSync("dist/_redirects", "utf8").split("\n").filter((l) => l.trim() && !l.startsWith("#"))
  .map((l) => l.trim().split(/\s+/)).map(([from, to, status]) => ({ from: toPattern(from), to, status: Number(status) }))
  // Netlify drops rules that match their own target, to avoid endless loops.
  .filter(({ from, to }) => !from.test(to) && !from.test(`${to}/`));
const headerRules = readFileSync("dist/_headers", "utf8").split(/\n(?=\/)/).map((block) => {
  const [path, ...lines] = block.trim().split("\n");
  return { path: toPattern(path), headers: lines.map((l) => l.trim().match(/^([\w-]+):\s*(.+)$/)).filter(Boolean).map((m) => [m[1], m[2]]) };
});

createServer((request, response) => {
  const path = decodeURIComponent(new URL(request.url, "http://localhost").pathname);
  for (const rule of headerRules) if (rule.path.test(path)) for (const [name, value] of rule.headers) response.setHeader(name, value);
  if (request.method === "POST") return response.writeHead(200).end();

  const base = join("dist", normalize(path));
  const file = [base, `${base}.html`, join(base, "index.html")].find((f) => existsSync(f) && statSync(f).isFile());
  if (!file) {
    const redirect = redirects.find((r) => r.from.test(path));
    if (redirect) return response.writeHead(redirect.status, { Location: redirect.to }).end();
    return response.writeHead(404, { "Content-Type": TYPES[".html"] }).end(readFileSync("dist/404.html"));
  }

  const type = TYPES[extname(file)] ?? "application/octet-stream";
  response.setHeader("Content-Type", type);
  const { size } = statSync(file);
  const range = request.headers.range?.match(/bytes=(\d+)-(\d*)/);
  if (range) {
    const start = Number(range[1]);
    const end = range[2] ? Number(range[2]) : size - 1;
    response.writeHead(206, { "Content-Range": `bytes ${start}-${end}/${size}`, "Content-Length": end - start + 1, "Accept-Ranges": "bytes" });
    return createReadStream(file, { start, end }).pipe(response);
  }
  if (type.startsWith("text/html")) {
    // Netlify removes its form markers when it publishes a page.
    const page = readFileSync(file, "utf8").replace(/ (data-netlify|netlify-honeypot)="[^"]*"/g, "");
    return response.setHeader("Content-Encoding", "gzip").end(gzipSync(page));
  }
  if (/text|javascript|json|xml|svg/.test(type)) {
    response.setHeader("Content-Encoding", "gzip");
    return createReadStream(file).pipe(createGzip()).pipe(response);
  }
  response.setHeader("Content-Length", size);
  createReadStream(file).pipe(response);
}).listen(PORT, () => console.log(`http://localhost:${PORT}`));

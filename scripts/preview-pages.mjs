// Serves ./out under the GitHub Pages base path, e.g. http://localhost:4173/ShahBaz-DashBoard/
import { createReadStream, existsSync, statSync } from "node:fs";
import { createServer } from "node:http";
import { extname, join, normalize } from "node:path";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "/ShahBaz-DashBoard";
const port = Number(process.env.PORT ?? 4173);
const root = join(process.cwd(), "out");
const types = { ".html": "text/html; charset=utf-8", ".js": "text/javascript", ".css": "text/css", ".json": "application/json", ".svg": "image/svg+xml", ".png": "image/png", ".ico": "image/x-icon", ".woff2": "font/woff2", ".woff": "font/woff", ".txt": "text/plain; charset=utf-8", ".xml": "application/xml" };

createServer((req, res) => {
  const url = decodeURIComponent((req.url ?? "/").split("?")[0]);
  if (!url.startsWith(basePath)) {
    res.writeHead(302, { Location: `${basePath}/` }).end();
    return;
  }
  let file = normalize(join(root, url.slice(basePath.length)));
  if (!file.startsWith(root)) return void res.writeHead(403).end();
  if (existsSync(file) && statSync(file).isDirectory()) file = join(file, "index.html");
  const status = existsSync(file) ? 200 : 404;
  if (status === 404) file = join(root, "404.html");
  res.writeHead(status, { "Content-Type": types[extname(file)] ?? "application/octet-stream" });
  createReadStream(file).pipe(res);
}).listen(port, () => console.log(`Preview: http://localhost:${port}${basePath}/`));

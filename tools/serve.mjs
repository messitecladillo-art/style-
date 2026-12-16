/* 零依赖静态服务器 —— 只需要 Node 18+，不需要 npm install。
   用法：node tools/serve.mjs [--port=8765] [--host=127.0.0.1] [--dir=.]
   也可以用环境变量：PORT=3000 npm run serve
   只监听本机回环地址，避免把开发服务器暴露到局域网。 */

import { createServer } from "node:http";
import { createReadStream, statSync, existsSync } from "node:fs";
import { join, normalize, extname, resolve, sep } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = resolve(fileURLToPath(new URL("..", import.meta.url)));

const args = Object.fromEntries(
  process.argv.slice(2).map((a) => {
    const m = a.match(/^--([^=]+)=?(.*)$/);
    return m ? [m[1], m[2] || "1"] : [a, "1"];
  })
);

const PORT = Number(args.port || process.env.PORT || 8765);
const HOST = args.host || process.env.HOST || "127.0.0.1";
const BASE = resolve(ROOT, args.dir || ".");

const MIME = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".mjs": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".png": "image/png",
  ".webp": "image/webp",
  ".gif": "image/gif",
  ".ico": "image/x-icon",
  ".woff2": "font/woff2",
  ".woff": "font/woff",
  ".txt": "text/plain; charset=utf-8",
  ".md": "text/markdown; charset=utf-8",
  ".map": "application/json; charset=utf-8"
};

/* 路径穿越防护：解析后的路径必须落在 BASE 内 */
function safePath(urlPath) {
  let p;
  try {
    p = decodeURIComponent(urlPath);
  } catch {
    return null;
  }
  const full = normalize(join(BASE, p));
  if (full !== BASE && !full.startsWith(BASE + sep)) return null;
  return full;
}

function notFound(res) {
  res.writeHead(404, { "Content-Type": "text/html; charset=utf-8" });
  res.end(
    "<!doctype html><meta charset=utf-8><title>404</title>" +
      "<body style=\"font:16px/1.6 system-ui;padding:48px;max-width:36em\">" +
      "<h1 style=\"font-size:20px\">404</h1><p>找不到这个路径。</p>" +
      "<p><a href=\"/\">回到首页</a></p>"
  );
}

const server = createServer((req, res) => {
  if (req.method !== "GET" && req.method !== "HEAD") {
    res.writeHead(405, { Allow: "GET, HEAD" });
    res.end();
    return;
  }

  const url = new URL(req.url, "http://localhost");
  let file = safePath(url.pathname);
  if (!file) {
    res.writeHead(403);
    res.end("Forbidden");
    return;
  }

  /* 目录 → 索引文件 */
  if (existsSync(file) && statSync(file).isDirectory()) {
    file = join(file, "index.html");
    if (!existsSync(file)) {
      notFound(res);
      return;
    }
  }
  if (!existsSync(file)) {
    notFound(res);
    return;
  }

  const stat = statSync(file);
  if (!stat.isFile()) {
    notFound(res);
    return;
  }

  const type = MIME[extname(file).toLowerCase()] || "application/octet-stream";
  const headers = {
    "Content-Type": type,
    "Accept-Ranges": "bytes",
    "Cache-Control": "no-cache",
    "X-Content-Type-Options": "nosniff"
  };

  /* Range 请求：图片较大时支持断点续传与分段加载 */
  const range = req.headers.range;
  if (range) {
    const m = /^bytes=(\d*)-(\d*)$/.exec(range);
    if (m && (m[1] || m[2])) {
      const start = m[1] ? Number(m[1]) : Math.max(0, stat.size - Number(m[2]));
      const end = m[1] && m[2] ? Math.min(Number(m[2]), stat.size - 1) : stat.size - 1;
      if (start <= end && start < stat.size) {
        res.writeHead(206, {
          ...headers,
          "Content-Range": `bytes ${start}-${end}/${stat.size}`,
          "Content-Length": end - start + 1
        });
        if (req.method === "HEAD") { res.end(); return; }
        createReadStream(file, { start, end }).pipe(res);
        return;
      }
      res.writeHead(416, { "Content-Range": `bytes */${stat.size}` });
      res.end();
      return;
    }
  }

  res.writeHead(200, { ...headers, "Content-Length": stat.size });
  if (req.method === "HEAD") { res.end(); return; }
  createReadStream(file).pipe(res);
});

server.on("error", (e) => {
  if (e.code === "EADDRINUSE") {
    console.error(`端口 ${PORT} 已被占用。换一个：npm run serve -- --port=8766`);
  } else {
    console.error("服务器启动失败：" + e.message);
  }
  process.exit(1);
});

server.listen(PORT, HOST, () => {
  console.log("");
  console.log("  艺格 · 世界艺术风格图谱");
  console.log("  " + "─".repeat(40));
  console.log("  本地访问   http://" + (HOST === "0.0.0.0" ? "localhost" : HOST) + ":" + PORT + "/");
  console.log("  目录       " + BASE);
  console.log("  停止       Ctrl + C");
  console.log("");
  console.log("  提示：也可以直接双击 index.html（支持 file://），服务器只是可选。");
  console.log("");
});

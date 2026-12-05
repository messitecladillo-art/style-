/* 临时排查工具：列出 Openverse 候选与许可。 */
const q = process.argv[2];
const url = "https://api.openverse.org/v1/images/?" + new URLSearchParams({ q, license: "cc0,pdm", page_size: "8" });
const res = await fetch(url, { headers: { "User-Agent": "ArtAtlas/0.2" } });
if (!res.ok) { console.log("HTTP", res.status); process.exit(1); }
const d = await res.json();
for (const r of d.results || []) {
  console.log(String(r.width).padStart(5) + "x" + String(r.height).padEnd(5), (r.license || "").padEnd(4), (r.title || "").slice(0, 60));
}

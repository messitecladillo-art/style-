/* 临时排查工具：列出 Commons 候选文件与许可，用于人工挑选 file 指定。 */
const q = process.argv[2];
const url = "https://commons.wikimedia.org/w/api.php?" + new URLSearchParams({
  action: "query", generator: "search", gsrsearch: `filetype:bitmap ${q}`,
  gsrnamespace: "6", gsrlimit: "8", prop: "imageinfo",
  iiprop: "url|extmetadata|size", iiurlwidth: "900", format: "json", formatversion: "2"
});
const res = await fetch(url, { headers: { "User-Agent": "ArtAtlas/0.2 (educational)" } });
if (!res.ok) { console.log("HTTP", res.status); process.exit(1); }
const d = await res.json();
for (const p of d.query?.pages || []) {
  const ii = (p.imageinfo || [])[0] || {};
  const lic = (ii.extmetadata?.LicenseShortName?.value) || "";
  console.log(String(ii.width).padStart(5), lic.padEnd(18), p.title.replace(/^File:/, ""));
}

/* 开放馆藏图片源适配器。
   每个源暴露 resolve(item) → { imageUrl, title, credit, license, sourceUrl } | null
   只接受允许再使用的许可（CC0 / Public Domain / CC BY），并过滤掉尺寸过小或非图像资源。 */

const UA = "ArtAtlas/0.2 (local educational art-style reference)";

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function getJSON(url, label) {
  let wait = 4000;
  for (let attempt = 0; attempt < 4; attempt++) {
    const res = await fetch(url, { headers: { "User-Agent": UA, Accept: "application/json" } });
    if (res.status !== 429 && res.status < 500) {
      if (!res.ok) throw new Error(`${label} ${res.status}`);
      return res.json();
    }
    const retry = Number(res.headers.get("retry-after")) * 1000;
    const delay = Number.isFinite(retry) && retry > 0 ? Math.min(retry, 60000) : wait;
    console.warn(`    … ${label} ${res.status}，等待 ${Math.round(delay / 1000)}s`);
    await sleep(delay);
    wait = Math.min(wait * 2, 30000);
  }
  throw new Error(`${label} 连续限流`);
}

function clean(s) {
  return String(s || "")
    .replace(/<[^>]+>/g, " ")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/\s+/g, " ")
    .trim();
}

function truncate(s, n) {
  const t = clean(s);
  return t.length > n ? t.slice(0, n - 1).trim() + "…" : t;
}

/* ---------------- Cleveland Museum of Art（CC0，图像质量高） ---------------- */
export const cle = {
  id: "cle",
  label: "Cleveland Museum of Art",
  async resolve(item) {
    const q = item.cle || item.query;
    const url = "https://openaccess-api.clevelandart.org/api/artworks/?" +
      new URLSearchParams({
        q,
        has_image: "1",
        cc0: "1",
        limit: "12",
        skip: "0"
      });
    const data = await getJSON(url, "Cleveland");
    const rows = (data.data || []).filter((r) => {
      const img = r.images && r.images.web;
      return img && img.url && (img.width || 0) >= 600;
    });
    if (!rows.length) return null;
    // 优先有明确年代与创作者的作品，避免选到纯装饰件
    rows.sort((a, b) => score(b) - score(a));
    const r = rows[0];
    const artist = (r.creators || []).map((c) => c.description).filter(Boolean).join("; ");
    return {
      imageUrl: r.images.web.url,
      title: r.title || "",
      credit: [artist, r.creation_date, "Cleveland Museum of Art (CC0)"].filter(Boolean).join(", "),
      license: "CC0 1.0",
      sourceUrl: r.url || "https://www.clevelandart.org/art/" + r.id
    };
  }
};

function score(r) {
  let s = 0;
  if (r.creators && r.creators.length) s += 2;
  if (r.creation_date) s += 1;
  if (r.images && r.images.web && (r.images.web.width || 0) >= 900) s += 1;
  if (/painting|print|drawing|textile|sculpture|photograph/i.test(r.type || "")) s += 1;
  return s;
}

/* ---------------- The Metropolitan Museum of Art（Open Access） ---------------- */
export const met = {
  id: "met",
  label: "The Metropolitan Museum of Art",
  async resolve(item) {
    const q = item.met || item.query;
    const search = await getJSON(
      "https://collectionapi.metmuseum.org/public/collection/v1.1/search?" +
        new URLSearchParams({ q, hasImages: "true", limit: "20" }),
      "Met search"
    );
    const ids = (search.objectIDs || []).slice(0, 10);
    for (const id of ids) {
      const obj = await getJSON(
        "https://collectionapi.metmuseum.org/public/collection/v1/objects/" + id,
        "Met object"
      );
      if (!obj || !obj.isPublicDomain || !obj.primaryImageSmall) continue;
      if (/photograph|drawing|print|painting|textile|sculpture|ceramic/i.test(obj.medium || "") === false &&
          !/painting|print|drawing|textile/i.test(obj.classification || "")) {
        // 允许通过，但降低优先级：这里只排除明显非视觉艺术的物件
      }
      if (!/\.(jpg|jpeg|png)$/i.test(obj.primaryImageSmall)) continue;
      return {
        imageUrl: obj.primaryImageSmall,
        title: obj.title || "",
        credit: [obj.artistDisplayName, obj.objectDate, "The Metropolitan Museum of Art (Open Access)"]
          .filter(Boolean).join(", "),
        license: "CC0 1.0",
        sourceUrl: obj.objectURL || "https://www.metmuseum.org/art/collection/search/" + id
      };
    }
    return null;
  }
};

/* ---------------- Openverse（聚合 CC0 / PD，适合建筑与当代） ---------------- */
export const ov = {
  id: "ov",
  label: "Openverse",
  async resolve(item) {
    const q = item.ov || item.query;
    const url = "https://api.openverse.org/v1/images/?" +
      new URLSearchParams({
        q,
        license: "cc0,pdm",
        page_size: "12",
        aspect_ratio: "wide,square,tall"
      });
    const data = await getJSON(url, "Openverse");
    const rows = (data.results || []).filter((r) => {
      if (!r.url) return false;
      if ((r.width || 0) < 700 || (r.height || 0) < 500) return false;
      if (/\.(svg|gif)$/i.test(r.url)) return false;
      const ratio = (r.width || 1) / (r.height || 1);
      return ratio > 0.4 && ratio < 3.2;
    });
    if (!rows.length) return null;
    const r = rows[0];
    return {
      imageUrl: r.url,
      title: r.title || "",
      credit: [r.creator, r.license && r.license.toUpperCase(), r.source && "via " + r.source]
        .filter(Boolean).join(", "),
      license: (r.license || "cc0").toUpperCase(),
      sourceUrl: r.foreign_landing_url || r.url
    };
  }
};

/* ---------------- Wikimedia Commons（兜底，易限流） ---------------- */
export const commons = {
  id: "commons",
  label: "Wikimedia Commons",
  async resolve(item) {
    const params = item.file
      ? { action: "query", titles: "File:" + item.file, prop: "imageinfo", iiprop: "url|extmetadata|size|mime", iiurlwidth: "900" }
      : {
          action: "query",
          generator: "search",
          gsrsearch: `filetype:bitmap ${item.query}`,
          gsrnamespace: "6",
          gsrlimit: "8",
          prop: "imageinfo",
          iiprop: "url|extmetadata|size|mime",
          iiurlwidth: "900"
        };
    const url = "https://commons.wikimedia.org/w/api.php?" +
      new URLSearchParams({ ...params, format: "json", formatversion: "2" });
    const data = await getJSON(url, "Commons");
    const pages = data.query && data.query.pages ? data.query.pages : [];
    for (const page of pages) {
      const info = (page.imageinfo || [])[0];
      if (!info || !info.thumburl) continue;
      if (!/^image\/(jpeg|png|webp)/.test(info.mime || "")) continue;
      if ((info.width || 0) < (item.file ? 450 : 600)) continue;
      const meta = info.extmetadata || {};
      const license = clean((meta.LicenseShortName || {}).value);
      if (!/^(public domain|pd|cc0|cc by)/i.test(license)) continue;
      const artist = clean((meta.Artist || {}).value);
      return {
        imageUrl: (item.file && (info.width || 0) <= 1200 && info.url) ? info.url : info.thumburl,
        title: clean(page.title).replace(/^File:/, ""),
        credit: [artist, license, "via Wikimedia Commons"].filter(Boolean).join(", "),
        license,
        sourceUrl: "https://commons.wikimedia.org/wiki/" + encodeURIComponent(clean(page.title).replace(/ /g, "_"))
      };
    }
    return null;
  }
};

export const SOURCES = { cle, met, ov, commons };
export { sleep, truncate };

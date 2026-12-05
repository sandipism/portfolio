import fs from "fs";
import path from "path";

// Returns an 800px-wide thumbnail for a /images/blog/* image when one exists
// (generated into public/images/blog/thumbs/), otherwise the original.
export function thumbFor(src) {
  if (!src || !src.startsWith("/images/blog/")) return src;
  const base = path.basename(src).replace(/\.[^.]+$/, ".jpg");
  const thumb = `/images/blog/thumbs/${base}`;
  return fs.existsSync(path.join(process.cwd(), "public", thumb)) ? thumb : src;
}

// Pixel size of a public image (JPEG/PNG) for width/height attributes.
export function imageSize(src) {
  try {
    const buf = fs.readFileSync(path.join(process.cwd(), "public", src));
    if (buf[0] === 0x89) return { width: buf.readUInt32BE(16), height: buf.readUInt32BE(20) };
    let i = 2;
    while (i < buf.length) {
      const marker = buf[i + 1];
      const len = buf.readUInt16BE(i + 2);
      if (marker >= 0xc0 && marker <= 0xc3) {
        return { height: buf.readUInt16BE(i + 5), width: buf.readUInt16BE(i + 7) };
      }
      i += 2 + len;
    }
  } catch {
    /* fall through */
  }
  return { width: 800, height: 533 };
}

// Article-width (≤1400px) version of a /images/blog/* image when one exists
// (public/images/blog/large/), otherwise the original.
export function largeFor(src) {
  if (!src || !src.startsWith("/images/blog/")) return src;
  const base = path.basename(src).replace(/\.[^.]+$/, ".jpg");
  const large = `/images/blog/large/${base}`;
  return fs.existsSync(path.join(process.cwd(), "public", large)) ? large : src;
}

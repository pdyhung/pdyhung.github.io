/* Minimal ZIP reader/writer for .docx files (no library).
 * read: list entries, inflate one entry. write: copy entries as they are, replace some with new content (stored). */

const td = new TextDecoder();
const te = new TextEncoder();

export function listZip(buf) {
  const dv = new DataView(buf);
  let eocd = -1;
  for (let i = buf.byteLength - 22; i >= Math.max(0, buf.byteLength - 65557); i--) {
    if (dv.getUint32(i, true) === 0x06054b50) { eocd = i; break; }
  }
  if (eocd < 0) throw new Error("Không đọc được file nén (.docx hỏng?)");
  const count = dv.getUint16(eocd + 10, true);
  let p = dv.getUint32(eocd + 16, true);
  const entries = [];
  for (let n = 0; n < count; n++) {
    if (dv.getUint32(p, true) !== 0x02014b50) throw new Error("Mục lục file nén bị hỏng");
    const e = {
      versionMade: dv.getUint16(p + 4, true),
      version: dv.getUint16(p + 6, true),
      flags: dv.getUint16(p + 8, true),
      method: dv.getUint16(p + 10, true),
      time: dv.getUint16(p + 12, true),
      date: dv.getUint16(p + 14, true),
      crc: dv.getUint32(p + 16, true),
      csize: dv.getUint32(p + 20, true),
      size: dv.getUint32(p + 24, true),
      local: dv.getUint32(p + 42, true),
    };
    const nl = dv.getUint16(p + 28, true), xl = dv.getUint16(p + 30, true), cl = dv.getUint16(p + 32, true);
    e.nameBytes = new Uint8Array(buf, p + 46, nl);
    e.name = td.decode(e.nameBytes);
    const lnl = dv.getUint16(e.local + 26, true), lxl = dv.getUint16(e.local + 28, true);
    e.dataStart = e.local + 30 + lnl + lxl;
    entries.push(e);
    p += 46 + nl + xl + cl;
  }
  return entries;
}

export async function readEntry(buf, entry) {
  const raw = new Uint8Array(buf, entry.dataStart, entry.csize);
  if (entry.method === 0) return raw.slice();
  if (entry.method !== 8) throw new Error("Kiểu nén chưa hỗ trợ: " + entry.method);
  const ds = new DecompressionStream("deflate-raw");
  const out = new Response(new Blob([raw]).stream().pipeThrough(ds));
  return new Uint8Array(await out.arrayBuffer());
}

export async function readText(buf, entries, name) {
  const e = entries.find((x) => x.name === name);
  return e ? td.decode(await readEntry(buf, e)) : null;
}

let CRC_TABLE;
function crc32(bytes) {
  if (!CRC_TABLE) {
    CRC_TABLE = new Uint32Array(256);
    for (let i = 0; i < 256; i++) {
      let c = i;
      for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
      CRC_TABLE[i] = c >>> 0;
    }
  }
  let c = 0xffffffff;
  for (let i = 0; i < bytes.length; i++) c = CRC_TABLE[(c ^ bytes[i]) & 0xff] ^ (c >>> 8);
  return (c ^ 0xffffffff) >>> 0;
}

/** New zip: every entry copied as it is, except names in `replace` (string content, stored uncompressed). */
export function rewriteZip(buf, entries, replace) {
  const parts = [];
  const central = [];
  let offset = 0;
  for (const e of entries) {
    let data, method, crc, csize, size;
    if (e.name in replace) {
      data = te.encode(replace[e.name]);
      method = 0; crc = crc32(data); csize = size = data.length;
    } else {
      data = new Uint8Array(buf, e.dataStart, e.csize);
      method = e.method; crc = e.crc; csize = e.csize; size = e.size;
    }
    const flags = e.flags & ~0x0008; // sizes are in the header now
    const lh = new DataView(new ArrayBuffer(30));
    lh.setUint32(0, 0x04034b50, true);
    lh.setUint16(4, 20, true);
    lh.setUint16(6, flags, true);
    lh.setUint16(8, method, true);
    lh.setUint16(10, e.time, true);
    lh.setUint16(12, e.date, true);
    lh.setUint32(14, crc, true);
    lh.setUint32(18, csize, true);
    lh.setUint32(22, size, true);
    lh.setUint16(26, e.nameBytes.length, true);
    lh.setUint16(28, 0, true);
    parts.push(lh.buffer, e.nameBytes, data);
    const ch = new DataView(new ArrayBuffer(46));
    ch.setUint32(0, 0x02014b50, true);
    ch.setUint16(4, 20, true);
    ch.setUint16(6, 20, true);
    ch.setUint16(8, flags, true);
    ch.setUint16(10, method, true);
    ch.setUint16(12, e.time, true);
    ch.setUint16(14, e.date, true);
    ch.setUint32(16, crc, true);
    ch.setUint32(20, csize, true);
    ch.setUint32(24, size, true);
    ch.setUint16(28, e.nameBytes.length, true);
    ch.setUint32(42, offset, true);
    central.push(ch.buffer, e.nameBytes);
    offset += 30 + e.nameBytes.length + data.length;
  }
  const cdSize = central.reduce((s, x) => s + x.byteLength, 0);
  const end = new DataView(new ArrayBuffer(22));
  end.setUint32(0, 0x06054b50, true);
  end.setUint16(8, entries.length, true);
  end.setUint16(10, entries.length, true);
  end.setUint32(12, cdSize, true);
  end.setUint32(16, offset, true);
  return new Blob([...parts, ...central, end.buffer]).arrayBuffer();
}

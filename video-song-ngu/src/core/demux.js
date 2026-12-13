/* Find the audio track of a video file (MP4 / MOV / M4A, also fragmented MP4; WebM / MKV) and list its
 * encoded audio packets WITHOUT loading the whole file into memory: every read goes through
 * source.read(offset, length). The packets are decoded with WebCodecs (src/core/audio-stream.js).
 * Pure parsing, no browser APIs (tested in Node). */

const CHUNK = 4 << 20; // bytes per read

/** A source over a Blob / File: { size, read(offset, length) -> Uint8Array }. */
export function blobSource(blob) {
  return {
    size: blob.size,
    read: async (offset, length) => new Uint8Array(await blob.slice(offset, Math.min(blob.size, offset + length)).arrayBuffer())
  };
}

/** Reads through a window of CHUNK bytes, so many small reads cost one real read. */
class Reader {
  constructor(src, chunk) {
    this.src = src;
    this.chunk = chunk || CHUNK;
    this.buf = new Uint8Array(0);
    this.start = 0;
  }
  async bytes(offset, length) {
    const a = offset - this.start;
    if (a >= 0 && a + length <= this.buf.length) return this.buf.subarray(a, a + length);
    this.buf = await this.src.read(offset, Math.max(length, this.chunk));
    this.start = offset;
    if (this.buf.length < length) throw new Error("File bị cắt cụt (đọc quá cuối file).");
    return this.buf.subarray(0, length);
  }
}

export class UnsupportedMedia extends Error {}

const ascii = (u8, at, n) => String.fromCharCode(...u8.subarray(at, at + n));
const u16 = (u8, at) => (u8[at] << 8) | u8[at + 1];
const u32 = (u8, at) => ((u8[at] << 24) >>> 0) + (u8[at + 1] << 16) + (u8[at + 2] << 8) + u8[at + 3];
const u64 = (u8, at) => u32(u8, at) * 4294967296 + u32(u8, at + 4);

/**
 * Open the first audio track. Returns
 * { container, codec, sampleRate, numberOfChannels, description?, durationMs, packets() } where packets() is an
 * async generator of { data: Uint8Array, timestampUs }. Throws UnsupportedMedia when the file or codec is not handled.
 */
export async function openAudioTrack(src) {
  if (!src || src.size < 16) throw new UnsupportedMedia("File quá nhỏ.");
  const head = await src.read(0, 16);
  if (u32(head, 0) === 0x1a45dfa3) return openMatroska(src);
  if (["ftyp", "moov", "mdat", "free", "wide", "skip", "pnot"].includes(ascii(head, 4, 4))) return openMp4(src);
  throw new UnsupportedMedia("Không phải file MP4/MOV/WebM/MKV.");
}

// ------------------------------------------------------------------ MP4 / MOV
const PCM_FORMATS = new Set(["lpcm", "sowt", "twos", "in24", "in32", "fl32", "fl64", "raw "]);
const MP4_CONTAINERS = new Set(["moov", "trak", "mdia", "minf", "stbl", "mvex", "moof", "traf", "edts", "dinf", "wave"]);

/** Child boxes of u8[start..end): [{ type, start (content), end }]. */
function boxes(u8, start, end) {
  const out = [];
  let p = start;
  while (p + 8 <= end) {
    let size = u32(u8, p);
    const type = ascii(u8, p + 4, 4);
    let header = 8;
    if (size === 1) {
      size = u64(u8, p + 8);
      header = 16;
    } else if (size === 0) size = end - p;
    if (size < header || p + size > end) break;
    out.push({ type: type, start: p + header, end: p + size });
    p += size;
  }
  return out;
}

const child = (u8, box, type) => boxes(u8, box.start, box.end).find((b) => b.type === type);

/** Path lookup: find(u8, box, "mdia", "minf", "stbl"). */
function find(u8, box, ...path) {
  let b = box;
  for (const t of path) {
    b = b && child(u8, b, t);
    if (!b) return null;
  }
  return b;
}

/** Top-level boxes of the file, from 16-byte headers only. */
async function topLevel(src) {
  const out = [];
  let p = 0;
  while (p + 8 <= src.size) {
    const h = await src.read(p, 16);
    let size = u32(h, 0);
    let header = 8;
    if (size === 1) {
      size = u64(h, 8);
      header = 16;
    } else if (size === 0) size = src.size - p;
    if (size < header) break;
    out.push({ type: ascii(h, 4, 4), offset: p, header: header, size: size });
    p += size;
  }
  return out;
}

/** MPEG-4 descriptor length (1-4 bytes, 7 bits each). */
function descLen(u8, p) {
  let len = 0;
  let n = 0;
  while (n < 4) {
    const b = u8[p + n];
    len = (len << 7) | (b & 0x7f);
    n++;
    if (!(b & 0x80)) break;
  }
  return { len: len, size: n };
}

/** esds content -> { oti, asc } */
function parseEsds(u8, start, end) {
  let p = start + 4; // version + flags
  let oti = 0;
  let asc = null;
  while (p < end) {
    const tag = u8[p];
    const l = descLen(u8, p + 1);
    const body = p + 1 + l.size;
    if (tag === 0x03) {
      const flags = u8[body + 2];
      let q = body + 3;
      if (flags & 0x80) q += 2;
      if (flags & 0x40) q += 1 + u8[q];
      if (flags & 0x20) q += 2;
      p = q;
      continue;
    }
    if (tag === 0x04) {
      oti = u8[body];
      p = body + 13;
      continue;
    }
    if (tag === 0x05) {
      asc = u8.slice(body, body + l.len);
      break;
    }
    p = body + l.len;
  }
  return { oti: oti, asc: asc };
}

/** AAC codec string from an AudioSpecificConfig: "mp4a.40.<audio object type>". */
export function aacCodec(asc) {
  if (!asc || !asc.length) return "mp4a.40.2";
  let aot = asc[0] >> 3;
  if (aot === 31 && asc.length > 1) aot = 32 + (((asc[0] & 7) << 3) | (asc[1] >> 5));
  return "mp4a.40." + aot;
}

/** Find a box anywhere below u8[start..end) (sample entries keep esds directly or inside "wave"). */
function deepFind(u8, start, end, type) {
  for (const b of boxes(u8, start, end)) {
    if (b.type === type) return b;
    if (MP4_CONTAINERS.has(b.type)) {
      const r = deepFind(u8, b.start, b.end, type);
      if (r) return r;
    }
  }
  return null;
}

function audioEntry(u8, stsd) {
  const entry = boxes(u8, stsd.start + 8, stsd.end)[0];
  if (!entry) return null;
  const version = u16(u8, entry.start + 8); // QuickTime sound description version
  const channels = u16(u8, entry.start + 16);
  const rate = u32(u8, entry.start + 24) / 65536;
  const childStart = entry.start + 28 + (version === 1 ? 16 : version === 2 ? 36 : 0);
  const fmt = entry.type;
  if (fmt === "mp4a") {
    const esds = deepFind(u8, childStart, entry.end, "esds");
    const info = esds ? parseEsds(u8, esds.start, esds.end) : { oti: 0x40, asc: null };
    if (info.oti === 0x6b || info.oti === 0x69) return { codec: "mp3", sampleRate: rate, numberOfChannels: channels };
    if (info.oti !== 0x40 && info.oti !== 0x66 && info.oti !== 0x67) throw new UnsupportedMedia("Âm thanh MP4 loại 0x" + info.oti.toString(16) + " chưa hỗ trợ.");
    return { codec: aacCodec(info.asc), sampleRate: rate, numberOfChannels: channels, description: info.asc || undefined };
  }
  if (fmt === ".mp3") return { codec: "mp3", sampleRate: rate, numberOfChannels: channels };
  if (PCM_FORMATS.has(fmt)) {
    // Uncompressed audio (MOV from cameras / screen recorders): no decoder needed.
    let bits = u16(u8, entry.start + 18);
    let sampleRate = rate;
    let ch = channels;
    let isFloat = fmt === "fl32" || fmt === "fl64";
    let bigEndian = fmt !== "sowt";
    if (version === 2) {
      sampleRate = new DataView(u8.buffer, u8.byteOffset + entry.start + 32, 8).getFloat64(0);
      ch = u32(u8, entry.start + 40);
      bits = u32(u8, entry.start + 48);
      const flags = u32(u8, entry.start + 52);
      isFloat = !!(flags & 1);
      bigEndian = !!(flags & 2);
    } else {
      if (fmt === "in24") bits = 24;
      if (fmt === "in32" || fmt === "fl32") bits = 32;
      if (fmt === "fl64") bits = 64;
      if (fmt === "raw ") bits = 8;
      const enda = deepFind(u8, childStart, entry.end, "enda");
      if (enda && u16(u8, enda.start) === 1) bigEndian = false;
    }
    if (![8, 16, 24, 32, 64].includes(bits) || (isFloat && bits < 32)) throw new UnsupportedMedia("Âm thanh PCM " + bits + " bit chưa hỗ trợ.");
    return { codec: "pcm", sampleRate: sampleRate, numberOfChannels: ch, pcm: { bits: bits, float: isFloat, bigEndian: bigEndian, unsigned: fmt === "raw ", frameBytes: (bits / 8) * ch } };
  }
  if (fmt === "Opus") {
    const dops = deepFind(u8, childStart, entry.end, "dOps");
    if (!dops) throw new UnsupportedMedia("Thiếu cấu hình Opus.");
    // dOps -> OpusHead (little-endian fields)
    const d = u8.subarray(dops.start, dops.end);
    const head = new Uint8Array(19 + (d[10] ? 2 + d[1] : 0));
    head.set([0x4f, 0x70, 0x75, 0x73, 0x48, 0x65, 0x61, 0x64, 1, d[1], d[3], d[2], d[7], d[6], d[5], d[4], d[9], d[8], d[10]]);
    if (d[10]) head.set(d.subarray(11, 13 + d[1]), 19);
    return { codec: "opus", sampleRate: 48000, numberOfChannels: d[1], description: head };
  }
  throw new UnsupportedMedia("Định dạng âm thanh “" + fmt + "” trong file MP4 chưa hỗ trợ.");
}

/** PCM: one packet per chunk (a "sample" is one frame, far too many to list one by one). */
function pcmChunks(u8, stbl, frameBytes) {
  const stsc = child(u8, stbl, "stsc");
  const stco = child(u8, stbl, "stco") || child(u8, stbl, "co64");
  const stsz = child(u8, stbl, "stsz");
  if (!stsc || !stco || !stsz) return null;
  const totalFrames = u32(u8, stsz.start + 8);
  const wide = stco.type === "co64";
  const chunkCount = u32(u8, stco.start + 4);
  const stscCount = u32(u8, stsc.start + 4);
  const out = [];
  let frames = 0;
  for (let e = 0; e < stscCount; e++) {
    const first = u32(u8, stsc.start + 8 + e * 12) - 1;
    const per = u32(u8, stsc.start + 12 + e * 12);
    const next = e + 1 < stscCount ? u32(u8, stsc.start + 8 + (e + 1) * 12) - 1 : chunkCount;
    for (let c = first; c < next; c++) {
      const n = totalFrames ? Math.min(per, totalFrames - frames) : per;
      if (n <= 0) break;
      out.push({ offset: wide ? u64(u8, stco.start + 8 + c * 8) : u32(u8, stco.start + 8 + c * 4), size: n * frameBytes, frame: frames });
      frames += n;
    }
  }
  return out;
}

function sampleTable(u8, stbl) {
  const stsz = child(u8, stbl, "stsz");
  const stsc = child(u8, stbl, "stsc");
  const stco = child(u8, stbl, "stco") || child(u8, stbl, "co64");
  const stts = child(u8, stbl, "stts");
  if (!stsz || !stsc || !stco || !stts) return null;
  const count = u32(u8, stsz.start + 8);
  if (!count) return null;
  const fixed = u32(u8, stsz.start + 4);
  const sizes = new Uint32Array(count);
  for (let i = 0; i < count; i++) sizes[i] = fixed || u32(u8, stsz.start + 12 + i * 4);
  const wide = stco.type === "co64";
  const chunkCount = u32(u8, stco.start + 4);
  const chunkOffset = (i) => (wide ? u64(u8, stco.start + 8 + i * 8) : u32(u8, stco.start + 8 + i * 4));
  const offsets = new Float64Array(count);
  const stscCount = u32(u8, stsc.start + 4);
  let s = 0;
  for (let e = 0; e < stscCount && s < count; e++) {
    const first = u32(u8, stsc.start + 8 + e * 12) - 1;
    const per = u32(u8, stsc.start + 12 + e * 12);
    const next = e + 1 < stscCount ? u32(u8, stsc.start + 8 + (e + 1) * 12) - 1 : chunkCount;
    for (let c = first; c < next && s < count; c++) {
      let off = chunkOffset(c);
      for (let k = 0; k < per && s < count; k++) {
        offsets[s] = off;
        off += sizes[s];
        s++;
      }
    }
  }
  const times = new Float64Array(count);
  const sttsCount = u32(u8, stts.start + 4);
  let t = 0;
  s = 0;
  for (let e = 0; e < sttsCount && s < count; e++) {
    const n = u32(u8, stts.start + 8 + e * 8);
    const delta = u32(u8, stts.start + 12 + e * 8);
    for (let k = 0; k < n && s < count; k++) {
      times[s++] = t;
      t += delta;
    }
  }
  return { count: count, sizes: sizes, offsets: offsets, times: times };
}

async function openMp4(src) {
  const top = await topLevel(src);
  const moovBox = top.find((b) => b.type === "moov");
  if (!moovBox) throw new UnsupportedMedia("File MP4 thiếu phần mô tả (moov).");
  const u8 = await src.read(moovBox.offset, moovBox.size);
  const moov = { start: moovBox.header, end: moovBox.size };
  let track = null;
  for (const trak of boxes(u8, moov.start, moov.end).filter((b) => b.type === "trak")) {
    const hdlr = find(u8, trak, "mdia", "hdlr");
    if (!hdlr || ascii(u8, hdlr.start + 8, 4) !== "soun") continue;
    const tkhd = child(u8, trak, "tkhd");
    const mdhd = find(u8, trak, "mdia", "mdhd");
    const stbl = find(u8, trak, "mdia", "minf", "stbl");
    const stsd = stbl && child(u8, stbl, "stsd");
    if (!tkhd || !mdhd || !stsd) continue;
    const v1 = u8[mdhd.start] === 1;
    track = {
      id: u32(u8, tkhd.start + (u8[tkhd.start] === 1 ? 20 : 12)),
      timescale: u32(u8, mdhd.start + (v1 ? 20 : 12)),
      duration: v1 ? u64(u8, mdhd.start + 24) : u32(u8, mdhd.start + 16),
      entry: audioEntry(u8, stsd),
      stbl: stbl
    };
    track.table = track.entry.pcm ? null : sampleTable(u8, stbl);
    track.chunks = track.entry.pcm ? pcmChunks(u8, stbl, track.entry.pcm.frameBytes) : null;
    break;
  }
  if (!track) throw new UnsupportedMedia("Video này không có tiếng (không thấy rãnh âm thanh).");
  const timescale = track.timescale || 1;
  const result = Object.assign({ container: "mp4", durationMs: Math.round((track.duration / timescale) * 1000) }, track.entry);

  if (track.chunks && track.chunks.length) {
    const chunks = track.chunks;
    const rate = track.entry.sampleRate || timescale;
    result.packets = async function* () {
      const reader = new Reader(src);
      for (const c of chunks) yield { data: await reader.bytes(c.offset, c.size), timestampUs: Math.round((c.frame / rate) * 1e6) };
    };
    return result;
  }

  if (track.table) {
    const table = track.table;
    result.packets = async function* () {
      const reader = new Reader(src);
      for (let i = 0; i < table.count; i++) {
        yield { data: await reader.bytes(table.offsets[i], table.sizes[i]), timestampUs: Math.round((table.times[i] / timescale) * 1e6) };
      }
    };
    return result;
  }

  // Fragmented MP4 (screen recorders, MediaRecorder): samples are described in each moof.
  const trex = find(u8, moov, "mvex") ? boxes(u8, find(u8, moov, "mvex").start, find(u8, moov, "mvex").end).filter((b) => b.type === "trex").find((b) => u32(u8, b.start + 4) === track.id) : null;
  const defaults = trex ? { duration: u32(u8, trex.start + 12), size: u32(u8, trex.start + 16) } : { duration: 0, size: 0 };
  const moofs = top.filter((b) => b.type === "moof");
  if (!moofs.length) throw new UnsupportedMedia("File MP4 không có dữ liệu âm thanh.");
  result.packets = async function* () {
    const reader = new Reader(src);
    let time = 0;
    for (const m of moofs) {
      const mu = await src.read(m.offset, m.size);
      for (const traf of boxes(mu, m.header, m.size).filter((b) => b.type === "traf")) {
        const tfhd = child(mu, traf, "tfhd");
        if (!tfhd || u32(mu, tfhd.start + 4) !== track.id) continue;
        const flags = u32(mu, tfhd.start) & 0xffffff;
        let p = tfhd.start + 8;
        let base = m.offset;
        if (flags & 0x1) {
          base = u64(mu, p);
          p += 8;
        }
        if (flags & 0x2) p += 4;
        let defDuration = defaults.duration;
        let defSize = defaults.size;
        if (flags & 0x8) {
          defDuration = u32(mu, p);
          p += 4;
        }
        if (flags & 0x10) defSize = u32(mu, p);
        const tfdt = child(mu, traf, "tfdt");
        if (tfdt) time = mu[tfdt.start] === 1 ? u64(mu, tfdt.start + 4) : u32(mu, tfdt.start + 4);
        for (const trun of boxes(mu, traf.start, traf.end).filter((b) => b.type === "trun")) {
          const tf = u32(mu, trun.start) & 0xffffff;
          const n = u32(mu, trun.start + 4);
          let q = trun.start + 8;
          let offset = base;
          if (tf & 0x1) {
            offset = base + (u32(mu, q) | 0);
            q += 4;
          }
          if (tf & 0x4) q += 4;
          for (let i = 0; i < n; i++) {
            let dur = defDuration;
            let size = defSize;
            if (tf & 0x100) {
              dur = u32(mu, q);
              q += 4;
            }
            if (tf & 0x200) {
              size = u32(mu, q);
              q += 4;
            }
            if (tf & 0x400) q += 4;
            if (tf & 0x800) q += 4;
            yield { data: await reader.bytes(offset, size), timestampUs: Math.round((time / timescale) * 1e6) };
            offset += size;
            time += dur;
          }
        }
      }
    }
  };
  return result;
}

// ------------------------------------------------------------------ WebM / MKV (Matroska)
const ID = {
  SEGMENT: 0x18538067,
  INFO: 0x1549a966,
  TIMECODE_SCALE: 0x2ad7b1,
  DURATION: 0x4489,
  TRACKS: 0x1654ae6b,
  TRACK_ENTRY: 0xae,
  TRACK_NUMBER: 0xd7,
  TRACK_TYPE: 0x83,
  CODEC_ID: 0x86,
  CODEC_PRIVATE: 0x63a2,
  AUDIO: 0xe1,
  SAMPLING_FREQUENCY: 0xb5,
  CHANNELS: 0x9f,
  CLUSTER: 0x1f43b675,
  TIMECODE: 0xe7,
  SIMPLE_BLOCK: 0xa3,
  BLOCK_GROUP: 0xa0,
  BLOCK: 0xa1
};
const MKV_CONTAINERS = new Set([ID.SEGMENT, ID.INFO, ID.TRACKS, ID.TRACK_ENTRY, ID.AUDIO, ID.CLUSTER, ID.BLOCK_GROUP]);

/** Variable-length integer at u8[p]: { value, length } (keepMarker for element IDs; value -1 = unknown size). */
export function readVint(u8, p, keepMarker) {
  const first = u8[p];
  let length = 1;
  while (length <= 8 && !(first & (0x80 >> (length - 1)))) length++;
  if (length > 8) throw new Error("EBML hỏng.");
  let value = keepMarker ? first : first & (0xff >> length);
  let allOnes = value === (0xff >> length);
  for (let i = 1; i < length; i++) {
    value = value * 256 + u8[p + i];
    if (u8[p + i] !== 0xff) allOnes = false;
  }
  return { value: !keepMarker && allOnes ? -1 : value, length: length };
}

const uint = (u8) => u8.reduce((v, b) => v * 256 + b, 0);
const float = (u8) => {
  const dv = new DataView(u8.buffer, u8.byteOffset, u8.byteLength);
  return u8.length === 4 ? dv.getFloat32(0) : u8.length === 8 ? dv.getFloat64(0) : 0;
};

/** Frames of a (Simple)Block body, after the track number / timecode / flags header. */
export function blockFrames(u8, p, lacing) {
  if (lacing === 0) return [u8.subarray(p)];
  const count = u8[p] + 1;
  p++;
  const sizes = [];
  if (lacing === 1) {
    for (let i = 0; i < count - 1; i++) {
      let size = 0;
      let b;
      do {
        b = u8[p++];
        size += b;
      } while (b === 255);
      sizes.push(size);
    }
  } else if (lacing === 3) {
    let v = readVint(u8, p);
    p += v.length;
    sizes.push(v.value);
    for (let i = 1; i < count - 1; i++) {
      v = readVint(u8, p);
      p += v.length;
      const diff = v.value - (Math.pow(2, 7 * v.length - 1) - 1);
      sizes.push(sizes[i - 1] + diff);
    }
  } else {
    const each = Math.floor((u8.length - p) / count);
    for (let i = 0; i < count - 1; i++) sizes.push(each);
  }
  const frames = [];
  for (const s of sizes) {
    frames.push(u8.subarray(p, p + s));
    p += s;
  }
  frames.push(u8.subarray(p));
  return frames;
}

function mkvCodec(id, priv) {
  if (id.startsWith("A_AAC")) return { codec: aacCodec(priv), description: priv || undefined };
  if (id === "A_OPUS") return { codec: "opus", description: priv || undefined };
  if (id === "A_VORBIS") return { codec: "vorbis", description: priv || undefined };
  if (id === "A_MPEG/L3") return { codec: "mp3" };
  if (id === "A_FLAC") return { codec: "flac", description: priv || undefined };
  throw new UnsupportedMedia("Định dạng âm thanh “" + id + "” trong file WebM/MKV chưa hỗ trợ.");
}

async function openMatroska(src) {
  const reader = new Reader(src);
  let p = 0;
  let scale = 1000000; // ns per timecode unit
  let duration = 0;
  const tracks = [];
  let cur = null;
  let firstCluster = -1;
  // Header: walk until the first Cluster.
  while (p < src.size) {
    const h = await reader.bytes(p, Math.min(12, src.size - p));
    const id = readVint(h, 0, true);
    const size = readVint(h, id.length);
    const body = p + id.length + size.length;
    if (id.value === ID.CLUSTER) {
      firstCluster = p;
      break;
    }
    if (id.value === ID.TRACK_ENTRY) {
      cur = { number: 0, type: 0, codecId: "", priv: null, rate: 0, channels: 1 };
      tracks.push(cur);
    }
    if (MKV_CONTAINERS.has(id.value) || id.value === 0x1a45dfa3) {
      p = id.value === 0x1a45dfa3 ? body + size.value : body; // skip the EBML header, descend into the rest
      continue;
    }
    if (size.value < 0) throw new UnsupportedMedia("File WebM/MKV có phần không rõ độ dài.");
    const need = [ID.TIMECODE_SCALE, ID.DURATION, ID.TRACK_NUMBER, ID.TRACK_TYPE, ID.CODEC_ID, ID.CODEC_PRIVATE, ID.SAMPLING_FREQUENCY, ID.CHANNELS].includes(id.value);
    if (need) {
      const v = (await reader.bytes(body, size.value)).slice();
      if (id.value === ID.TIMECODE_SCALE) scale = uint(v);
      else if (id.value === ID.DURATION) duration = float(v);
      else if (cur && id.value === ID.TRACK_NUMBER) cur.number = uint(v);
      else if (cur && id.value === ID.TRACK_TYPE) cur.type = uint(v);
      else if (cur && id.value === ID.CODEC_ID) cur.codecId = String.fromCharCode(...v).replace(/\0+$/, "");
      else if (cur && id.value === ID.CODEC_PRIVATE) cur.priv = v;
      else if (cur && id.value === ID.SAMPLING_FREQUENCY) cur.rate = float(v);
      else if (cur && id.value === ID.CHANNELS) cur.channels = uint(v);
    }
    p = body + size.value;
  }
  const audio = tracks.find((t) => t.type === 2 || /^A_/.test(t.codecId));
  if (!audio) throw new UnsupportedMedia("Video này không có tiếng (không thấy rãnh âm thanh).");
  if (firstCluster < 0) throw new UnsupportedMedia("File WebM/MKV không có dữ liệu.");
  const codec = mkvCodec(audio.codecId, audio.priv);
  return Object.assign(
    { container: "matroska", sampleRate: audio.codecId === "A_OPUS" ? 48000 : Math.round(audio.rate) || 48000, numberOfChannels: audio.channels || 1, durationMs: Math.round((duration * scale) / 1e6) },
    codec,
    {
      packets: async function* () {
        let q = firstCluster;
        let clusterTime = 0;
        while (q < src.size) {
          const h = await reader.bytes(q, Math.min(12, src.size - q));
          if (h.length < 2) break;
          const id = readVint(h, 0, true);
          const size = readVint(h, id.length);
          const body = q + id.length + size.length;
          if (id.value === ID.SEGMENT || id.value === ID.CLUSTER || id.value === ID.BLOCK_GROUP) {
            q = body;
            continue;
          }
          if (size.value < 0) throw new Error("File WebM/MKV hỏng (phần không rõ độ dài).");
          if (id.value === ID.TIMECODE) clusterTime = uint(await reader.bytes(body, size.value));
          else if (id.value === ID.SIMPLE_BLOCK || id.value === ID.BLOCK) {
            const peek = await reader.bytes(body, Math.min(size.value, 12));
            const track = readVint(peek, 0);
            if (track.value === audio.number) {
              const block = await reader.bytes(body, size.value);
              const rel = ((block[track.length] << 8) | block[track.length + 1]) << 16 >> 16; // signed int16
              const lacing = (block[track.length + 2] >> 1) & 3;
              const ts = Math.round(((clusterTime + rel) * scale) / 1000);
              for (const frame of blockFrames(block, track.length + 3, lacing)) yield { data: frame, timestampUs: ts };
            }
          }
          q = body + size.value;
        }
      }
    }
  );
}

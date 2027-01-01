import React, { useMemo, useRef, useState } from 'react';
import { ArrowLeft, ShieldCheck } from 'lucide-react';
import { QrReaderTool } from './QrReaderTool.tsx';
import { TOOLS, TOOLS_HUB, TOOL_FAQS, toolById, toolPath, type ToolDef } from '../data/toolsContent.ts';

interface Props {
  toolId: string; // 'tools' for the hub, otherwise a tool route id
  onNavigate: (categoryId: string) => void;
  onBackToHome: () => void;
}

const card = 'rounded-lg border border-stone-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 sm:p-5';
const btn =
  'inline-flex items-center justify-center rounded-md bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold px-4 py-2 cursor-pointer disabled:opacity-50';
const btn2 =
  'inline-flex items-center justify-center rounded-md border border-stone-300 dark:border-slate-700 text-slate-800 dark:text-slate-100 text-sm font-semibold px-3 py-1.5 cursor-pointer hover:bg-stone-100 dark:hover:bg-slate-800';
const input =
  'w-full rounded-md border border-stone-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100 text-sm px-3 py-2';

/* ------------------------------------------------------------------ */
/* 1. EXIF viewer (own small JPEG/TIFF reader, no dependency)          */
/* ------------------------------------------------------------------ */

type Exif = Record<string, string>;

const TYPE_SIZE: Record<number, number> = { 1: 1, 2: 1, 3: 2, 4: 4, 5: 8, 7: 1, 9: 4, 10: 8 };

export function parseExif(buf: ArrayBuffer): { tags: Exif; gps?: { lat: number; lon: number; alt?: string }; hasC2pa: boolean; hasExif: boolean } {
  const v = new DataView(buf);
  const tags: Exif = {};
  let gps: { lat: number; lon: number; alt?: string } | undefined;
  // Content Credentials (C2PA) are stored in JUMBF boxes; look for the markers
  const head = new Uint8Array(buf, 0, Math.min(buf.byteLength, 400000));
  const ascii = Array.from(head, (b) => (b >= 32 && b < 127 ? String.fromCharCode(b) : ' ')).join('');
  const hasC2pa = /jumb/.test(ascii) && /c2pa/i.test(ascii);

  if (v.byteLength < 4 || v.getUint16(0) !== 0xffd8) return { tags, hasC2pa, hasExif: false };
  let off = 2;
  let tiff = -1;
  while (off + 4 < v.byteLength) {
    if (v.getUint8(off) !== 0xff) break;
    const marker = v.getUint8(off + 1);
    if (marker === 0xda) break;
    const len = v.getUint16(off + 2);
    if (marker === 0xe1 && v.getUint32(off + 4) === 0x45786966) {
      tiff = off + 10;
      break;
    }
    off += 2 + len;
  }
  if (tiff < 0) return { tags, hasC2pa, hasExif: false };
  const little = v.getUint16(tiff) === 0x4949;
  const u16 = (o: number) => v.getUint16(o, little);
  const u32 = (o: number) => v.getUint32(o, little);

  const readValue = (type: number, count: number, entry: number): number[] | string => {
    const size = (TYPE_SIZE[type] || 1) * count;
    const base = size <= 4 ? entry + 8 : tiff + u32(entry + 8);
    if (base + size > v.byteLength) return '';
    if (type === 2) {
      let s = '';
      for (let i = 0; i < count; i++) {
        const c = v.getUint8(base + i);
        if (c === 0) break;
        s += String.fromCharCode(c);
      }
      return s.trim();
    }
    const out: number[] = [];
    for (let i = 0; i < count; i++) {
      if (type === 3) out.push(v.getUint16(base + i * 2, little));
      else if (type === 4) out.push(v.getUint32(base + i * 4, little));
      else if (type === 5) {
        const n = v.getUint32(base + i * 8, little);
        const d = v.getUint32(base + i * 8 + 4, little);
        out.push(d ? n / d : 0);
      } else out.push(v.getUint8(base + i));
    }
    return out;
  };

  const readIfd = (ifd: number, names: Record<number, string>, sink: Record<number, number[] | string>) => {
    if (ifd <= 0 || tiff + ifd + 2 > v.byteLength) return;
    const n = u16(tiff + ifd);
    for (let i = 0; i < n; i++) {
      const e = tiff + ifd + 2 + i * 12;
      if (e + 12 > v.byteLength) break;
      const tag = u16(e);
      if (!(tag in names)) continue;
      sink[tag] = readValue(u16(e + 2), u32(e + 4), e);
    }
  };

  const ifd0: Record<number, number[] | string> = {};
  const exif: Record<number, number[] | string> = {};
  const gpsT: Record<number, number[] | string> = {};
  readIfd(u32(tiff + 4), { 0x010f: 'Make', 0x0110: 'Model', 0x0131: 'Software', 0x0132: 'DateTime', 0x0112: 'Orientation', 0x8769: 'x', 0x8825: 'g' }, ifd0);
  const exifPtr = (ifd0[0x8769] as number[] | undefined)?.[0];
  const gpsPtr = (ifd0[0x8825] as number[] | undefined)?.[0];
  if (exifPtr)
    readIfd(exifPtr, { 0x9003: 'DateTimeOriginal', 0x9004: 'CreateDate', 0x829a: 'ExposureTime', 0x829d: 'FNumber', 0x8827: 'ISO', 0x920a: 'FocalLength', 0xa434: 'LensModel', 0xa002: 'W', 0xa003: 'H' }, exif);
  if (gpsPtr) readIfd(gpsPtr, { 1: 'LatRef', 2: 'Lat', 3: 'LonRef', 4: 'Lon', 5: 'AltRef', 6: 'Alt' }, gpsT);

  const str = (x: unknown) => (typeof x === 'string' ? x : '');
  const num = (x: unknown) => (Array.isArray(x) ? (x as number[])[0] : undefined);
  if (str(ifd0[0x010f])) tags['Camera make'] = str(ifd0[0x010f]);
  if (str(ifd0[0x0110])) tags['Camera model'] = str(ifd0[0x0110]);
  if (str(exif[0xa434])) tags['Lens'] = str(exif[0xa434]);
  if (str(ifd0[0x0131])) tags['Software (last saved with)'] = str(ifd0[0x0131]);
  const taken = str(exif[0x9003]) || str(exif[0x9004]);
  if (taken) tags['Date taken (camera clock)'] = taken;
  if (str(ifd0[0x0132])) tags['File modified (EXIF)'] = str(ifd0[0x0132]);
  const et = num(exif[0x829a]);
  if (et) tags['Exposure'] = et < 1 ? `1/${Math.round(1 / et)} s` : `${et} s`;
  const fn = num(exif[0x829d]);
  if (fn) tags['Aperture'] = `f/${fn.toFixed(1)}`;
  const iso = num(exif[0x8827]);
  if (iso) tags['ISO'] = String(iso);
  const fl = num(exif[0x920a]);
  if (fl) tags['Focal length'] = `${fl.toFixed(1)} mm`;
  const w = num(exif[0xa002]);
  const h = num(exif[0xa003]);
  if (w && h) tags['Pixel size (EXIF)'] = `${w} × ${h}`;

  const dms = (x: unknown) => (Array.isArray(x) && x.length >= 3 ? (x[0] as number) + (x[1] as number) / 60 + (x[2] as number) / 3600 : undefined);
  const la = dms(gpsT[2]);
  const lo = dms(gpsT[4]);
  if (la !== undefined && lo !== undefined && (la !== 0 || lo !== 0)) {
    const lat = str(gpsT[1]).toUpperCase() === 'S' ? -la : la;
    const lon = str(gpsT[3]).toUpperCase() === 'W' ? -lo : lo;
    const alt = num(gpsT[6]);
    // GPSAltitudeRef 1 means the height is below sea level
    const below = num(gpsT[5]) === 1 ? -1 : 1;
    gps = { lat, lon, alt: alt !== undefined ? `${(alt * below).toFixed(0)} m` : undefined };
  }
  return { tags, gps, hasC2pa, hasExif: true };
}

const ImageMetadataTool: React.FC = () => {
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [dim, setDim] = useState<string>('');
  const [result, setResult] = useState<ReturnType<typeof parseExif> | null>(null);
  const [error, setError] = useState('');

  const onFile = async (f: File | undefined) => {
    setResult(null);
    setError('');
    setDim('');
    if (!f) return;
    // Some browsers give iPhone HEIC files an empty type, so the file name is checked too
    if (!f.type.startsWith('image/') && !/\.(heic|heif)$/i.test(f.name)) {
      setError('Please choose an image file.');
      return;
    }
    setFile(f);
    if (preview) URL.revokeObjectURL(preview);
    const url = URL.createObjectURL(f);
    setPreview(url);
    const img = new Image();
    img.onload = () => setDim(`${img.naturalWidth} × ${img.naturalHeight}`);
    img.src = url;
    try {
      const buf = await f.arrayBuffer();
      setResult(parseExif(buf));
    } catch {
      setError('This file could not be read.');
    }
  };

  const rows = result ? Object.entries(result.tags) : [];
  const isJpeg = !!file && (file.type === 'image/jpeg' || /\.jpe?g$/i.test(file.name));
  return (
    <div className="space-y-4">
      <div className={card}>
        <label className="block text-sm font-semibold mb-2 text-slate-900 dark:text-white" htmlFor="exif-file">
          Choose a photo (JPEG works best)
        </label>
        <input id="exif-file" type="file" accept="image/*" onChange={(e) => onFile(e.target.files?.[0])} className="text-sm text-slate-700 dark:text-slate-200" />
        <p className="text-xs text-slate-500 dark:text-slate-400 mt-2">Read in your browser. The file is not uploaded.</p>
      </div>
      {error && <p className="text-sm text-red-600">{error}</p>}
      {file && (
        <div className={`${card} grid sm:grid-cols-[160px_1fr] gap-4`}>
          {preview && <img src={preview} alt="Selected file preview" className="w-full max-h-48 object-contain rounded bg-stone-100 dark:bg-slate-800" />}
          <dl className="text-sm space-y-1 text-slate-800 dark:text-slate-200">
            <div><dt className="inline font-semibold">File: </dt><dd className="inline break-all">{file.name}</dd></div>
            <div><dt className="inline font-semibold">Type / size: </dt><dd className="inline">{file.type || 'unknown'}, {(file.size / 1024).toFixed(0)} KB</dd></div>
            {dim && <div><dt className="inline font-semibold">Dimensions: </dt><dd className="inline">{dim}</dd></div>}
            {rows.map(([k, val]) => (
              <div key={k}><dt className="inline font-semibold">{k}: </dt><dd className="inline">{val}</dd></div>
            ))}
            {result?.gps && (
              <div>
                <dt className="inline font-semibold">GPS: </dt>
                <dd className="inline">
                  {result.gps.lat.toFixed(5)}, {result.gps.lon.toFixed(5)}
                  {result.gps.alt ? `, altitude ${result.gps.alt}` : ''} —{' '}
                  <a className="text-blue-600 dark:text-blue-400 underline" target="_blank" rel="noopener noreferrer" href={`https://www.openstreetmap.org/?mlat=${result.gps.lat}&mlon=${result.gps.lon}#map=14/${result.gps.lat}/${result.gps.lon}`}>
                    open in OpenStreetMap
                  </a>
                </dd>
              </div>
            )}
          </dl>
        </div>
      )}
      {result && (
        <div className={`${card} text-sm text-slate-700 dark:text-slate-300 space-y-1`}>
          {file && !result.hasExif && !isJpeg && <p><strong>This file is not a JPEG, so its metadata was not read.</strong> HEIC, TIFF, WebP and PNG files can also carry metadata that this tool does not decode. Open the file's information panel on your device, or save a copy as JPEG and check that; converting can drop some fields.</p>}
          {!result.hasExif && isJpeg && <p><strong>No EXIF block found.</strong> That is common for screenshots, PNG or WebP files and photos shared through messaging apps or social networks, which remove metadata. It does not show whether the picture is real.</p>}
          {result.hasExif && rows.length === 0 && <p>An EXIF block exists but none of the fields this tool reads are filled in.</p>}
          {result.hasExif && !result.gps && <p>No GPS position is stored in this file.</p>}
          {result.hasC2pa && <p><strong>Content Credentials (C2PA) marker found.</strong> This file seems to carry provenance data. This tool does not validate it; use an official Content Credentials verification tool.</p>}
          <p className="text-xs text-slate-500 dark:text-slate-400">Metadata can be edited or removed, so treat it as a clue, not proof.</p>
        </div>
      )}
    </div>
  );
};

/* ------------------------------------------------------------------ */
/* 2. Reverse image search helper                                       */
/* ------------------------------------------------------------------ */

const ReverseImageTool: React.FC = () => {
  const [url, setUrl] = useState('');
  const [preview, setPreview] = useState<string | null>(null);
  const valid = /^https?:\/\/\S+$/i.test(url.trim());
  const u = encodeURIComponent(url.trim());
  const engines = [
    { name: 'Google Lens', href: `https://lens.google.com/uploadbyurl?url=${u}`, upload: 'https://lens.google.com/' },
    { name: 'TinEye', href: `https://tineye.com/search?url=${u}`, upload: 'https://tineye.com/' },
    { name: 'Bing Visual Search', href: `https://www.bing.com/images/search?view=detailv2&iss=sbi&q=imgurl:${u}`, upload: 'https://www.bing.com/visualsearch' },
    { name: 'Yandex Images', href: `https://yandex.com/images/search?rpt=imageview&url=${u}`, upload: 'https://yandex.com/images/' },
  ];
  return (
    <div className="space-y-4">
      <div className={card}>
        <label htmlFor="img-url" className="block text-sm font-semibold mb-2 text-slate-900 dark:text-white">Image link (direct address of the picture)</label>
        <input id="img-url" className={input} placeholder="https://example.com/photo.jpg" value={url} onChange={(e) => setUrl(e.target.value)} />
        <div className="flex flex-wrap gap-2 mt-3">
          {engines.map((e) =>
            valid ? (
              <a key={e.name} className={btn} href={e.href} target="_blank" rel="noopener noreferrer">{e.name}</a>
            ) : (
              <span key={e.name} className={`${btn} opacity-40 pointer-events-none`}>{e.name}</span>
            )
          )}
        </div>
        {!valid && url.trim() !== '' && <p className="text-xs text-red-600 mt-2">Enter a full link starting with http:// or https://</p>}
      </div>
      <div className={card}>
        <p className="text-sm font-semibold mb-2 text-slate-900 dark:text-white">Have the image as a file instead?</p>
        <input type="file" accept="image/*" className="text-sm text-slate-700 dark:text-slate-200" onChange={(e) => {
          const f = e.target.files?.[0];
          if (preview) URL.revokeObjectURL(preview);
          setPreview(f ? URL.createObjectURL(f) : null);
        }} />
        {preview && <img src={preview} alt="Selected file preview" className="mt-3 max-h-40 rounded" />}
        <p className="text-xs text-slate-500 dark:text-slate-400 mt-3">Open an engine's upload page below and drop the same file there:</p>
        <div className="flex flex-wrap gap-2 mt-2">
          {engines.map((e) => (
            <a key={e.name} className={btn2} href={e.upload} target="_blank" rel="noopener noreferrer">{e.name} upload page</a>
          ))}
        </div>
      </div>
    </div>
  );
};

/* ------------------------------------------------------------------ */
/* 3. Headline checklist                                                */
/* ------------------------------------------------------------------ */

const QUESTIONS = [
  'I know which outlet or person published this, and can find an About or contact page for them.',
  'There is a named author, or a clearly named organisation responsible.',
  'The date is visible, and it matches the event being described (not an old story reshared).',
  'The story names or links its primary source (the document, data set, study, court record or official statement).',
  'At least one other independent outlet reports the same facts.',
  'The headline matches what the body of the story actually says.',
  'Any photo or video has been traced to its origin (for example with a reverse image search).',
  'Quotes say who said them, where and when.',
  'The post does not pressure me to share quickly or to "wake up" before it is "deleted".',
  'I searched the main claim in a fact-check database and found no contradicting check.',
];

const FLAG_PATTERNS: [RegExp, string][] = [
  [/(share (this )?(before|now|quickly|asap)|before (it'?s|they)( get| are)? (deleted|removed|taken down))/i, 'Pressure to share quickly or before removal'],
  [/(they don'?t want you to know|what (the )?(media|doctors|government) (won'?t|doesn'?t) (tell|want)|wake up)/i, 'Hidden-truth framing'],
  [/(100% (proof|true|real)|guaranteed|miracle|shocking truth|you won'?t believe)/i, 'Absolute or clickbait wording'],
  [/(\b[A-Z]{4,}\b[^.!?]*){4,}/, 'Many words in capital letters'],
  [/!{3,}/, 'Repeated exclamation marks'],
];

const HeadlineTool: React.FC = () => {
  const [answers, setAnswers] = useState<(0 | 1 | 2)[]>(() => QUESTIONS.map(() => 0)); // 0 unsure, 1 yes, 2 no
  const [text, setText] = useState('');
  const yes = answers.filter((a) => a === 1).length;
  const no = answers.filter((a) => a === 2).length;
  const unsure = answers.length - yes - no;
  const flags = useMemo(() => FLAG_PATTERNS.filter(([re]) => re.test(text)).map(([, l]) => l), [text]);

  let verdict = 'Many checks are still open. Do not share yet; work through the unsure items first.';
  if (no >= 3) verdict = 'Several checks failed. Treat this story with strong caution and look for better sources before sharing.';
  else if (unsure === 0 && no === 0) verdict = 'All ten basic checks passed. That is a good sign, but it is still not proof; keep an eye on corrections.';
  else if (unsure <= 3 && no <= 1) verdict = 'Most checks passed. Finish the open items and then decide.';

  return (
    <div className="space-y-4">
      <ol className={`${card} space-y-4`}>
        {QUESTIONS.map((q, i) => (
          <li key={i} className="text-sm text-slate-800 dark:text-slate-200">
            <p className="mb-1.5">{i + 1}. {q}</p>
            <div className="flex gap-2" role="radiogroup" aria-label={`Question ${i + 1}`}>
              {([[1, 'Yes'], [0, 'Unsure'], [2, 'No']] as [0 | 1 | 2, string][]).map(([val, label]) => (
                <button
                  key={label}
                  role="radio"
                  aria-checked={answers[i] === val}
                  onClick={() => setAnswers((a) => a.map((x, j) => (j === i ? val : x)))}
                  className={`px-3 py-1 rounded-md text-xs font-semibold border cursor-pointer ${
                    answers[i] === val
                      ? val === 1 ? 'bg-emerald-600 text-white border-emerald-600' : val === 2 ? 'bg-red-600 text-white border-red-600' : 'bg-slate-600 text-white border-slate-600'
                      : 'border-stone-300 dark:border-slate-700 text-slate-700 dark:text-slate-300'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          </li>
        ))}
      </ol>
      <div className={card} aria-live="polite">
        <p className="text-sm font-semibold text-slate-900 dark:text-white">Result: {yes} yes · {unsure} unsure · {no} no</p>
        <p className="text-sm text-slate-700 dark:text-slate-300 mt-1">{verdict}</p>
        <p className="text-xs text-slate-500 dark:text-slate-400 mt-2">This checklist measures how much you have verified. It cannot say whether a claim is true.</p>
      </div>
      <div className={card}>
        <label htmlFor="hl-text" className="block text-sm font-semibold mb-2 text-slate-900 dark:text-white">Optional: paste the headline or post text</label>
        <textarea id="hl-text" className={`${input} h-28`} value={text} onChange={(e) => setText(e.target.value)} />
        {text.trim() !== '' && (
          <p className="text-sm text-slate-700 dark:text-slate-300 mt-2">
            {flags.length ? `Language to look at more closely: ${flags.join('; ')}.` : 'No common pressure patterns found in this text. That says nothing about whether the claim is true.'}
          </p>
        )}
      </div>
    </div>
  );
};

/* ------------------------------------------------------------------ */
/* 4. Password strength checker + generator                             */
/* ------------------------------------------------------------------ */

const COMMON = new Set(
  'password 123456 12345678 123456789 qwerty abc123 111111 123123 password1 iloveyou admin welcome login letmein monkey dragon football baseball master sunshine princess qwerty123 1q2w3e4r zaq12wsx passw0rd trustno1 starwars hello freedom whatever shadow michael jordan superman batman pokemon 000000 654321 qazwsx asdfgh asdf1234 abcd1234 changeme secret'.split(' ')
);

export function analyse(pw: string) {
  const issues: string[] = [];
  if (!pw) return { bits: 0, issues, label: '', time: '' };
  const lower = pw.toLowerCase();
  const leet: Record<string, string> = { '0': 'o', '1': 'l', '3': 'e', '4': 'a', '5': 's', '7': 't', '@': 'a', $: 's', '!': 'i' };
  const norm = lower.replace(/[013457@$!]/g, (c) => leet[c] || c);
  // Human-made passwords are mostly words. Treat word-like letter runs as ~12 bits per word-sized chunk
  // (a dictionary of a few thousand common words) and everything else as random characters.
  let bits = 0;
  let wordy = false;
  const rest: string[] = [];
  let i = 0;
  while (i < pw.length) {
    const m = /^[a-z]{4,}/.exec(norm.slice(i));
    if (m) {
      const run = m[0];
      const vowels = (run.match(/[aeiouy]/g) || []).length / run.length;
      const wordLike = vowels >= 0.25 && vowels <= 0.6 && !/[^aeiouy]{5,}/.test(run);
      if (wordLike) {
        bits += Math.ceil(run.length / 7) * 12;
        wordy = true;
        i += run.length;
        continue;
      }
    }
    rest.push(pw[i]);
    i++;
  }
  const r = rest.join('');
  let pool = 0;
  if (/[a-z]/.test(r)) pool += 26;
  if (/[A-Z]/.test(r)) pool += 26;
  if (/\d/.test(r)) pool += 10;
  if (/[^A-Za-z0-9]/.test(r)) pool += 33;
  if (r) bits += r.length * Math.log2(Math.max(pool, 2));
  if (wordy && /[A-Z]/.test(pw) && /[a-z]/.test(pw)) bits += 2;
  if (wordy) issues.push('Built from ordinary words. That is fine in a long passphrase of random words, but attackers try words first, even with swaps like 0 for o.');
  if (COMMON.has(lower) || COMMON.has(lower.replace(/[^a-z0-9]/g, ''))) {
    issues.push('This is among the most common passwords. Attackers try these first.');
    bits = Math.min(bits, 10);
  }
  if (pw.length < 12) issues.push('Shorter than 12 characters. Length is the biggest factor.');
  if (/^(.)\1+$/.test(pw) || /(.)\1{3,}/.test(pw)) {
    issues.push('Contains a long run of the same character.');
    bits *= 0.6;
  }
  if (/(0123|1234|2345|3456|4567|5678|6789|abcd|bcde|cdef|qwer|wert|erty|asdf|sdfg|zxcv)/i.test(pw)) {
    issues.push('Contains an easy sequence such as 1234, abcd or a keyboard row.');
    bits *= 0.7;
  }
  if (/(19|20)\d\d/.test(pw)) issues.push('Contains what looks like a year, which is easy to guess.');
  if (!/[a-zA-Z]/.test(pw) && /\d/.test(pw)) issues.push('Digits only.');
  const guesses = Math.pow(2, bits) / 2;
  const seconds = guesses / 1e10; // assumed offline attack speed, an illustration only
  const fmt = (s: number) => {
    if (s < 1) return 'less than a second';
    const units: [number, string][] = [[31557600 * 1e9, 'billions of years'], [31557600 * 1e6, 'millions of years'], [31557600 * 1000, 'thousands of years'], [31557600, 'years'], [86400, 'days'], [3600, 'hours'], [60, 'minutes'], [1, 'seconds']];
    for (const [d, l] of units) if (s >= d) return `about ${Math.round(s / d).toLocaleString()} ${l}`;
    return 'a few seconds';
  };
  const label = bits < 28 ? 'Very weak' : bits < 40 ? 'Weak' : bits < 60 ? 'Fair' : bits < 80 ? 'Strong' : 'Very strong';
  return { bits: Math.round(bits), issues, label, time: fmt(seconds) };
}

const WORDS =
  'able acid aged also area army atom aunt away baby back ball band bank barn base bath bean bear beat bell belt bend bike bird blue boat body bone book boot born both bowl bulb burn cake calm came camp card care cart case cash cast cave cell chat chef chip city clay clip club coal coat code coin cold cook cool copy cord corn cost crew crop dark data dawn deal deer desk dial dice disk dive dock door dose down draw drip drum duck dust each earn east easy edge face fact fair fall farm fast fern file fill film find fire fish five flag flat flow foam fold food foot fork form fort four frog fuel full gain game gate gift glad glow goat gold golf good grab gram gray grew grid grow gulf hair half hall hand hard harm hawk heat help herb hill hold home hope horn hour huge hunt idea inch iron isle item jade jazz join jump june jury keen keep kind king kite lake lamp land lane last lawn leaf lean left lens life lift lime line lion list live load loan lock long loop lord loud love luck lump made mail main make mall many maps mark mask mass meal meat melt menu mild milk mind mine mint mist moon moss move much nail name navy near neck nest news nice nine node noon note oaks oats ocean once only open oval over pace pack page paid pair palm park part pass path peak pear pine pink pipe plan play plot plum pond pool port post pour pure quiz race rain rank rare read real reef rest rice rich ride ring rise road rock roof room root rope rose rule sail salt sand save seal seed self sell shed ship shop show side sign silk sing site size skin slow snow soft soil sold solo song soon sort soup span spot star stem step stop sure swim tail tale talk tall tank tape task team tent test text thin tide tile time tiny tool tour town tree trip true tube tune turn twin unit upon vase very view vine walk wall warm wave weak west whale wide wild wind wing wire wise wolf wood wool word work yard yarn year zero zone'.split(' ');

function randInt(max: number): number {
  const a = new Uint32Array(1);
  const lim = Math.floor(0x100000000 / max) * max;
  do crypto.getRandomValues(a);
  while (a[0] >= lim);
  return a[0] % max;
}

const PasswordTool: React.FC = () => {
  const [pw, setPw] = useState('');
  const [show, setShow] = useState(false);
  const [generated, setGenerated] = useState('');
  const [copied, setCopied] = useState(false);
  const r = analyse(pw);
  const color = r.bits < 40 ? 'bg-red-500' : r.bits < 60 ? 'bg-amber-500' : 'bg-emerald-500';

  const genPassphrase = () => {
    setCopied(false);
    setGenerated(Array.from({ length: 7 }, () => WORDS[randInt(WORDS.length)]).join('-'));
  };
  const genPassword = () => {
    setCopied(false);
    const set = 'abcdefghijkmnopqrstuvwxyzABCDEFGHJKLMNPQRSTUVWXYZ23456789!@#$%^&*-_=+?';
    setGenerated(Array.from({ length: 18 }, () => set[randInt(set.length)]).join(''));
  };

  return (
    <div className="space-y-4">
      <div className={card}>
        <label htmlFor="pw" className="block text-sm font-semibold mb-2 text-slate-900 dark:text-white">Type a password to test</label>
        <div className="flex gap-2">
          <input id="pw" type={show ? 'text' : 'password'} autoComplete="off" spellCheck={false} className={input} value={pw} onChange={(e) => setPw(e.target.value)} />
          <button className={btn2} onClick={() => setShow((s) => !s)}>{show ? 'Hide' : 'Show'}</button>
        </div>
        <p className="text-xs text-slate-500 dark:text-slate-400 mt-2">Checked in your browser only. Avoid typing a password you currently use; test a similar one.</p>
        {pw && (
          <div className="mt-4 space-y-2" aria-live="polite">
            <div className="h-2 rounded bg-stone-200 dark:bg-slate-800 overflow-hidden">
              <div className={`h-2 ${color}`} style={{ width: `${Math.min(100, (r.bits / 100) * 100)}%` }} />
            </div>
            <p className="text-sm font-semibold text-slate-900 dark:text-white">{r.label} · about {r.bits} bits</p>
            <p className="text-sm text-slate-700 dark:text-slate-300">Rough time to guess at 10 billion guesses per second: {r.time}. This is an illustration, not a promise.</p>
            {r.issues.length > 0 && (
              <ul className="list-disc pl-5 text-sm text-slate-700 dark:text-slate-300">
                {r.issues.map((i) => <li key={i}>{i}</li>)}
              </ul>
            )}
          </div>
        )}
      </div>
      <div className={card}>
        <p className="text-sm font-semibold mb-2 text-slate-900 dark:text-white">Generate one</p>
        <div className="flex flex-wrap gap-2">
          <button className={btn} onClick={genPassphrase}>7-word passphrase</button>
          <button className={btn} onClick={genPassword}>18-character password</button>
        </div>
        {generated && (
          <div className="mt-3 flex items-center gap-2">
            <code className="flex-1 break-all rounded bg-stone-100 dark:bg-slate-800 px-3 py-2 text-sm text-slate-900 dark:text-slate-100">{generated}</code>
            <button className={btn2} onClick={() => navigator.clipboard?.writeText(generated).then(() => setCopied(true)).catch(() => {})}>{copied ? 'Copied' : 'Copy'}</button>
          </div>
        )}
        <p className="text-xs text-slate-500 dark:text-slate-400 mt-2">Generated with your browser's secure random generator. A 7-word passphrase from this list of {WORDS.length} words carries about {Math.round(7 * Math.log2(WORDS.length))} bits. Save it in a password manager straight away; it is not stored here.</p>
      </div>
    </div>
  );
};

/* ------------------------------------------------------------------ */
/* 5. Text counter                                                      */
/* ------------------------------------------------------------------ */

const STOP = new Set('the and for are but not you all any can had her was one our out has have this that with from they will would there their what about which when your said each she how its into than them then these some could other been were more very just like also over such only'.split(' '));

const TextTool: React.FC = () => {
  const [text, setText] = useState('');
  const s = useMemo(() => {
    const words = text.trim() ? text.trim().split(/\s+/) : [];
    const sentences = text.split(/[.!?]+(?:\s|$)/).filter((x) => x.trim()).length;
    const paragraphs = text.split(/\n\s*\n/).filter((x) => x.trim()).length;
    const lines = text ? text.split('\n').length : 0;
    const freq: Record<string, number> = {};
    for (const w of words) {
      const k = w.toLowerCase().replace(/^[^\p{L}\p{N}]+|[^\p{L}\p{N}]+$/gu, '');
      if (k.length > 2 && !STOP.has(k)) freq[k] = (freq[k] || 0) + 1;
    }
    const top = Object.entries(freq).sort((a, b) => b[1] - a[1]).slice(0, 8);
    return { words: words.length, chars: text.length, noSpace: text.replace(/\s/g, '').length, sentences, paragraphs, lines, top };
  }, [text]);
  const mins = (n: number, wpm: number) => {
    if (!n) return '0 sec';
    const sec = Math.round((n / wpm) * 60);
    return sec < 60 ? `${sec} sec` : `${Math.floor(sec / 60)} min ${sec % 60} sec`;
  };
  const stats: [string, string | number][] = [
    ['Words', s.words], ['Characters', s.chars], ['Characters (no spaces)', s.noSpace], ['Sentences', s.sentences],
    ['Paragraphs', s.paragraphs], ['Lines', s.lines], ['Reading time', mins(s.words, 200)], ['Speaking time', mins(s.words, 130)],
  ];
  return (
    <div className="space-y-4">
      <div className={card}>
        <label htmlFor="tx" className="sr-only">Text to count</label>
        <textarea id="tx" className={`${input} h-48`} placeholder="Paste or type your text here" value={text} onChange={(e) => setText(e.target.value)} />
        <div className="flex flex-wrap gap-2 mt-3">
          <button className={btn2} onClick={() => setText((t) => t.toUpperCase())}>UPPERCASE</button>
          <button className={btn2} onClick={() => setText((t) => t.toLowerCase())}>lowercase</button>
          <button className={btn2} onClick={() => setText((t) => t.toLowerCase().replace(/(^\s*\w|[.!?]\s+\w)/g, (m) => m.toUpperCase()))}>Sentence case</button>
          <button className={btn2} onClick={() => setText((t) => t.replace(/[ \t]+/g, ' ').replace(/\n{3,}/g, '\n\n').trim())}>Clean extra spaces</button>
          <button className={btn2} onClick={() => setText('')}>Clear</button>
        </div>
      </div>
      <div className={`${card} grid grid-cols-2 sm:grid-cols-4 gap-3`}>
        {stats.map(([k, val]) => (
          <div key={k}>
            <p className="text-xs text-slate-500 dark:text-slate-400">{k}</p>
            <p className="text-lg font-bold text-slate-900 dark:text-white">{val}</p>
          </div>
        ))}
      </div>
      {s.top.length > 0 && (
        <div className={card}>
          <p className="text-sm font-semibold mb-2 text-slate-900 dark:text-white">Most used words</p>
          <p className="text-sm text-slate-700 dark:text-slate-300">{s.top.map(([w, n]) => `${w} (${n})`).join(' · ')}</p>
        </div>
      )}
    </div>
  );
};

/* ------------------------------------------------------------------ */
/* 6. Domain lookup (RDAP)                                              */
/* ------------------------------------------------------------------ */

function cleanDomain(input: string): string {
  let d = input.trim().toLowerCase().replace(/^[a-z]+:\/\//, '').split(/[/?#]/)[0].split('@').pop() || '';
  d = d.replace(/:\d+$/, '').replace(/\.$/, '').replace(/^www\./, '');
  // Turn international domain names into the ASCII (punycode) form that registries use
  try { d = new URL(`http://${d}`).hostname; } catch { return ''; }
  return /^[a-z0-9-]+(\.[a-z0-9-]+)+$/.test(d) ? d : '';
}

/** Whole calendar years, months and days between two dates (UTC), in plain words. */
export function ageInWords(from: Date, to: Date): string {
  if (!(from.getTime() <= to.getTime())) return '';
  let months = (to.getUTCFullYear() - from.getUTCFullYear()) * 12 + (to.getUTCMonth() - from.getUTCMonth());
  if (to.getUTCDate() < from.getUTCDate()) months--;
  const plural = (n: number, w: string) => `${n} ${w}${n === 1 ? '' : 's'}`;
  if (months < 2) return plural(Math.floor((to.getTime() - from.getTime()) / 86400000), 'day');
  const years = Math.floor(months / 12);
  const rest = months % 12;
  if (!years) return plural(months, 'month');
  return rest ? `${plural(years, 'year')} and ${plural(rest, 'month')}` : plural(years, 'year');
}

const DomainTool: React.FC = () => {
  // ?d=example.com pre-fills the box (used by the QR code reader); nothing is sent until the button is pressed
  const [q, setQ] = useState(() => (typeof window === 'undefined' ? '' : new URLSearchParams(window.location.search).get('d') || ''));
  const [busy, setBusy] = useState(false);
  const [res, setRes] = useState<{ summary: string; rows: [string, string][]; status: string[] } | null>(null);
  const [err, setErr] = useState('');
  const domain = cleanDomain(q);

  const run = async () => {
    if (!domain) return;
    setBusy(true);
    setErr('');
    setRes(null);
    try {
      const ctrl = new AbortController();
      const t = setTimeout(() => ctrl.abort(), 12000);
      // Registries only know registered domains, so for blog.example.com also try example.com
      let name = domain;
      const ask = () => fetch(`https://rdap.org/domain/${encodeURIComponent(name)}`, { signal: ctrl.signal, headers: { Accept: 'application/rdap+json, application/json' } });
      let r = await ask();
      while (r.status === 404 && name.split('.').length > 2) {
        name = name.slice(name.indexOf('.') + 1);
        r = await ask();
      }
      clearTimeout(t);
      // rdap.org answers 404 itself (no redirect) when it knows no RDAP service for that ending
      if (r.status === 404 && !r.redirected) throw new Error(`No public RDAP service is known for .${name.split('.').pop()} domains, so this tool cannot check this one. It does not mean the domain is unregistered.`);
      if (r.status === 404) throw new Error('No registration record was found. The domain may not exist or may be unregistered.');
      if (!r.ok) throw new Error('The registry did not return an answer.');
      const j = await r.json();
      const ev: Record<string, string> = {};
      for (const e of j.events || []) if (e.eventAction && e.eventDate) ev[e.eventAction] = e.eventDate;
      const fmt = (iso?: string) => (iso ? new Date(iso).toISOString().slice(0, 10) : '');
      const rows: [string, string][] = [['Domain', String(j.ldhName || name).toLowerCase()]];
      let summary = '';
      if (ev.registration) {
        const age = ageInWords(new Date(ev.registration), new Date());
        rows.push(['Registered', fmt(ev.registration)]);
        if (age) {
          rows.push(['Domain age', age]);
          summary = `${rows[0][1]} was registered ${age} ago, on ${fmt(ev.registration)}.`;
        }
      }
      if (ev['last changed']) rows.push(['Last changed', fmt(ev['last changed'])]);
      if (ev.expiration) {
        const left = Math.ceil((new Date(ev.expiration).getTime() - Date.now()) / 86400000);
        rows.push(['Expires', `${fmt(ev.expiration)} (${left > 0 ? `in ${left.toLocaleString('en-US')} day${left === 1 ? '' : 's'}` : 'this date has passed'})`]);
      }
      const reg = (j.entities || []).find((x: any) => (x.roles || []).includes('registrar'));
      const regName = reg?.vcardArray?.[1]?.find((p: any) => p[0] === 'fn')?.[3];
      if (regName) rows.push(['Registrar', String(regName)]);
      if (rows.length === 1) throw new Error('The registry answered but gave no dates for this domain.');
      setRes({ summary, rows, status: (j.status || []).map(String) });
    } catch (e: any) {
      setErr(e?.name === 'AbortError' ? 'The lookup timed out.' : e?.message && !/fetch|network|load failed/i.test(e.message) ? e.message : 'The lookup could not be completed from the browser (some registries block it).');
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="space-y-4">
      <div className={card}>
        <label htmlFor="dom" className="block text-sm font-semibold mb-2 text-slate-900 dark:text-white">Domain or website address</label>
        <div className="flex gap-2">
          <input id="dom" className={input} placeholder="example.com" value={q} onChange={(e) => setQ(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && run()} />
          <button className={btn} disabled={!domain || busy} onClick={run}>{busy ? 'Looking up…' : 'Look up'}</button>
        </div>
        {q.trim() && !domain && <p className="text-xs text-red-600 mt-2">Enter a domain such as example.com</p>}
        <p className="text-xs text-slate-500 dark:text-slate-400 mt-2">The domain is sent to rdap.org and the domain's registry to get the answer. Not to FactInfoLive.</p>
      </div>
      {err && (
        <div className={card}>
          <p className="text-sm text-red-600">{err}</p>
          <p className="text-sm text-slate-700 dark:text-slate-300 mt-1">
            You can try the official <a className="text-blue-600 dark:text-blue-400 underline" target="_blank" rel="noopener noreferrer" href={`https://lookup.icann.org/en/lookup?name=${encodeURIComponent(domain)}`}>ICANN lookup</a> instead.
          </p>
        </div>
      )}
      {res && (
        <dl className={`${card} text-sm space-y-1 text-slate-800 dark:text-slate-200`}>
          {res.summary && <p className="text-base font-bold text-slate-900 dark:text-white pb-2" role="status">{res.summary}</p>}
          {res.rows.map(([k, v]) => (
            <div key={k}><dt className="inline font-semibold">{k}: </dt><dd className="inline">{v}</dd></div>
          ))}
          {res.status.length > 0 && <div><dt className="inline font-semibold">Status codes: </dt><dd className="inline">{res.status.join(', ')}</dd></div>}
          <p className="text-xs text-slate-500 dark:text-slate-400 pt-2">Owner details are often redacted for privacy. Age is a clue, not proof of trust.</p>
        </dl>
      )}
    </div>
  );
};

/* ------------------------------------------------------------------ */
/* 7. Wayback link generator                                            */
/* ------------------------------------------------------------------ */

const WaybackTool: React.FC = () => {
  const [url, setUrl] = useState('');
  const [year, setYear] = useState('2020');
  const [closest, setClosest] = useState<string>('');
  const [busy, setBusy] = useState(false);
  const full = /^https?:\/\/\S+$/i.test(url.trim()) ? url.trim() : '';
  const yr = /^(199\d|20\d\d)$/.test(year) ? year : '';
  const links: [string, string][] = full
    ? [
        ['All saved copies (calendar)', `https://web.archive.org/web/*/${full}`],
        ['Earliest copy', `https://web.archive.org/web/1/${full}`],
        ...(yr ? ([[`Copy closest to ${yr}`, `https://web.archive.org/web/${yr}0101000000/${full}`]] as [string, string][]) : []),
        ['Save a copy now (Save Page Now)', `https://web.archive.org/save/${full}`],
      ]
    : [];
  const check = async () => {
    setBusy(true);
    setClosest('');
    try {
      const r = await fetch(`https://archive.org/wayback/available?url=${encodeURIComponent(full)}`);
      const j = await r.json();
      const c = j?.archived_snapshots?.closest;
      if (c?.url) setClosest(`${String(c.url).replace(/^http:/, 'https:')}|${c.timestamp}`);
      else setClosest('none');
    } catch {
      setClosest('error');
    } finally {
      setBusy(false);
    }
  };
  const [cu, ts] = closest.includes('|') ? closest.split('|') : ['', ''];
  return (
    <div className="space-y-4">
      <div className={card}>
        <label htmlFor="wb" className="block text-sm font-semibold mb-2 text-slate-900 dark:text-white">Web address</label>
        <input id="wb" className={input} placeholder="https://example.com/page" value={url} onChange={(e) => { setUrl(e.target.value); setClosest(''); }} />
        <label htmlFor="wby" className="block text-sm font-semibold mt-3 mb-2 text-slate-900 dark:text-white">Year to look near</label>
        <input id="wby" className={`${input} max-w-[8rem]`} value={year} onChange={(e) => setYear(e.target.value)} inputMode="numeric" />
        {!full && url.trim() !== '' && <p className="text-xs text-red-600 mt-2">Enter a full address starting with http:// or https://</p>}
      </div>
      {links.length > 0 && (
        <div className={card}>
          <div className="flex flex-wrap gap-2">
            {links.map(([label, href]) => (
              <a key={label} className={btn} href={href} target="_blank" rel="noopener noreferrer">{label}</a>
            ))}
          </div>
          <div className="mt-4">
            <button className={btn2} disabled={busy} onClick={check}>{busy ? 'Checking…' : 'Check closest copy now'}</button>
            {cu && <p className="text-sm mt-2 text-slate-700 dark:text-slate-300">Closest saved copy: <a className="text-blue-600 dark:text-blue-400 underline" href={cu} target="_blank" rel="noopener noreferrer">{`${ts.slice(0, 4)}-${ts.slice(4, 6)}-${ts.slice(6, 8)}`}</a></p>}
            {closest === 'none' && <p className="text-sm mt-2 text-slate-700 dark:text-slate-300">No saved copy was found for this address.</p>}
            {closest === 'error' && <p className="text-sm mt-2 text-red-600">The archive did not answer. Try the links above.</p>}
          </div>
        </div>
      )}
    </div>
  );
};

/* ------------------------------------------------------------------ */
/* 8. Text compare                                                      */
/* ------------------------------------------------------------------ */

type Op = { t: 'same' | 'add' | 'del'; w: string };

export function diffWords(a: string, b: string): Op[] {
  const allA = a.split(/(\s+)/).filter((x) => x !== '');
  const allB = b.split(/(\s+)/).filter((x) => x !== '');
  // Unchanged start and end need no table; this keeps long, slightly edited texts fast on phones
  let start = 0;
  while (start < allA.length && start < allB.length && allA[start] === allB[start]) start++;
  let end = 0;
  while (end < allA.length - start && end < allB.length - start && allA[allA.length - 1 - end] === allB[allB.length - 1 - end]) end++;
  const A = allA.slice(start, allA.length - end);
  const B = allB.slice(start, allB.length - end);
  const n = A.length;
  const m = B.length;
  const dp: Uint32Array[] = Array.from({ length: n + 1 }, () => new Uint32Array(m + 1));
  for (let i = n - 1; i >= 0; i--) for (let j = m - 1; j >= 0; j--) dp[i][j] = A[i] === B[j] ? dp[i + 1][j + 1] + 1 : Math.max(dp[i + 1][j], dp[i][j + 1]);
  const out: Op[] = allA.slice(0, start).map((w) => ({ t: 'same', w }));
  let i = 0;
  let j = 0;
  while (i < n && j < m) {
    if (A[i] === B[j]) { out.push({ t: 'same', w: A[i] }); i++; j++; }
    else if (dp[i + 1][j] >= dp[i][j + 1]) out.push({ t: 'del', w: A[i++] });
    else out.push({ t: 'add', w: B[j++] });
  }
  while (i < n) out.push({ t: 'del', w: A[i++] });
  while (j < m) out.push({ t: 'add', w: B[j++] });
  for (const w of allA.slice(allA.length - end)) out.push({ t: 'same', w });
  return out;
}

const CompareTool: React.FC = () => {
  const [a, setA] = useState('');
  const [b, setB] = useState('');
  const tooBig = a.split(/\s+/).length > 4000 || b.split(/\s+/).length > 4000;
  const ops = useMemo(() => (tooBig || (!a && !b) ? [] : diffWords(a, b)), [a, b, tooBig]);
  const added = ops.filter((o) => o.t === 'add' && o.w.trim()).length;
  const removed = ops.filter((o) => o.t === 'del' && o.w.trim()).length;
  return (
    <div className="space-y-4">
      <div className="grid sm:grid-cols-2 gap-4">
        <div className={card}>
          <label htmlFor="ca" className="block text-sm font-semibold mb-2 text-slate-900 dark:text-white">Original text</label>
          <textarea id="ca" className={`${input} h-40`} value={a} onChange={(e) => setA(e.target.value)} />
        </div>
        <div className={card}>
          <label htmlFor="cb" className="block text-sm font-semibold mb-2 text-slate-900 dark:text-white">Changed text</label>
          <textarea id="cb" className={`${input} h-40`} value={b} onChange={(e) => setB(e.target.value)} />
        </div>
      </div>
      {tooBig && <p className="text-sm text-red-600">One of the texts is longer than about 4,000 words. Please compare a shorter section.</p>}
      {ops.length > 0 && (
        <div className={card} aria-live="polite">
          <p className="text-sm font-semibold mb-2 text-slate-900 dark:text-white">{added} {added === 1 ? 'word' : 'words'} added · {removed} {removed === 1 ? 'word' : 'words'} removed</p>
          <p className="text-sm leading-relaxed whitespace-pre-wrap break-words text-slate-800 dark:text-slate-200">
            {ops.map((o, i) =>
              o.t === 'same' ? <span key={i}>{o.w}</span> : o.t === 'add' ? <ins key={i} className="bg-emerald-200 dark:bg-emerald-900 text-emerald-900 dark:text-emerald-100 no-underline">{o.w}</ins> : <del key={i} className="bg-red-200 dark:bg-red-900 text-red-900 dark:text-red-100">{o.w}</del>
            )}
          </p>
        </div>
      )}
    </div>
  );
};

/* ------------------------------------------------------------------ */
/* 9. AI-text red flags checklist                                       */
/* ------------------------------------------------------------------ */

const AI_FLAGS = [
  'I searched for at least two of the cited studies, books or quotes and they exist as described.',
  'The text names its sources clearly enough that I can find them (author, title, date or link).',
  'A named person or organisation stands behind the piece and can be contacted.',
  'The specific facts I spot-checked (names, dates, numbers) match reliable sources.',
  'The text is specific about people, places and events and not only general statements.',
  'It does not contradict itself, for example with different numbers for the same thing.',
  'It contains no leftover chatbot wording or unfilled placeholders (use the scan below).',
  'Quotes can be traced to a real recording, document or earlier publication.',
];

const LEFTOVERS: [RegExp, string][] = [
  [/as an ai (language )?model/i, '"As an AI language model"'],
  [/i (do not|don'?t|cannot|can'?t) (have )?(access|browse)[^.]{0,40}(real-time|internet|current)/i, 'A statement about lacking real-time or internet access'],
  [/(my |the )?knowledge cut-?off/i, 'A mention of a knowledge cutoff'],
  [/regenerate (response|answer)/i, '"Regenerate response"'],
  [/\[(insert|your name|company name|date|link|source)[^\]]*\]/i, 'An unfilled placeholder in square brackets'],
  [/i('m| am) sorry,? but i (can'?t|cannot)/i, 'A chatbot refusal line'],
];

const AiFlagsTool: React.FC = () => {
  const [checked, setChecked] = useState<boolean[]>(() => AI_FLAGS.map(() => false));
  const [text, setText] = useState('');
  const hits = useMemo(() => LEFTOVERS.filter(([re]) => re.test(text)).map(([, l]) => l), [text]);
  const done = checked.filter(Boolean).length;
  return (
    <div className="space-y-4">
      <ul className={`${card} space-y-3`}>
        {AI_FLAGS.map((q, i) => (
          <li key={i}>
            <label className="flex gap-2 text-sm text-slate-800 dark:text-slate-200 cursor-pointer">
              <input type="checkbox" checked={checked[i]} onChange={() => setChecked((c) => c.map((x, j) => (j === i ? !x : x)))} className="mt-1" />
              <span>{q}</span>
            </label>
          </li>
        ))}
      </ul>
      <div className={card} aria-live="polite">
        <p className="text-sm font-semibold text-slate-900 dark:text-white">{done} of {AI_FLAGS.length} checks confirmed</p>
        <p className="text-sm text-slate-700 dark:text-slate-300 mt-1">
          {done === AI_FLAGS.length ? 'Everything you checked holds up. That is what matters, whoever wrote the text.' : `Still open: ${AI_FLAGS.length - done}. Do not rely on the text for important decisions until these are checked.`}
        </p>
        <p className="text-xs text-slate-500 dark:text-slate-400 mt-2">This does not say whether a text was written by AI. It shows how much of it you have verified.</p>
      </div>
      <div className={card}>
        <label htmlFor="ait" className="block text-sm font-semibold mb-2 text-slate-900 dark:text-white">Optional: scan for leftover chatbot phrases</label>
        <textarea id="ait" className={`${input} h-28`} value={text} onChange={(e) => setText(e.target.value)} />
        {text.trim() !== '' && (
          <p className="text-sm text-slate-700 dark:text-slate-300 mt-2">
            {hits.length ? `Found: ${hits.join('; ')}. This suggests the text was pasted without editing.` : 'No leftover phrases found. That proves nothing about who wrote the text.'}
          </p>
        )}
      </div>
    </div>
  );
};

/* ------------------------------------------------------------------ */
/* Page shell                                                           */
/* ------------------------------------------------------------------ */

const TOOL_COMPONENTS: Record<string, React.FC> = {
  'tool-qr-reader': QrReaderTool,
  'tool-image-metadata': ImageMetadataTool,
  'tool-reverse-image-search': ReverseImageTool,
  'tool-headline-checklist': HeadlineTool,
  'tool-password-checker': PasswordTool,
  'tool-text-counter': TextTool,
  'tool-domain-lookup': DomainTool,
  'tool-wayback-links': WaybackTool,
  'tool-text-compare': CompareTool,
  'tool-ai-text-checklist': AiFlagsTool,
};

export const ToolsView: React.FC<Props> = ({ toolId, onNavigate, onBackToHome }) => {
  const tool: ToolDef | undefined = toolById(toolId);
  const Active = tool ? TOOL_COMPONENTS[tool.id] : null;
  const topRef = useRef<HTMLDivElement>(null);

  const NavLink = ({ id, path, children, className }: { id: string; path: string; children: React.ReactNode; className?: string }) => (
    <a
      href={path}
      className={className}
      onClick={(e) => {
        e.preventDefault();
        onNavigate(id);
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }}
    >
      {children}
    </a>
  );

  return (
    <div ref={topRef} className="max-w-3xl mx-auto py-8 px-4 sm:px-6 space-y-8">
      {tool ? (
        <NavLink id="tools" path="/tools" className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-blue-600 dark:text-blue-400 hover:underline">
          <ArrowLeft className="w-4 h-4" />
          <span>All free tools</span>
        </NavLink>
      ) : (
        <button onClick={onBackToHome} className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-blue-600 dark:text-blue-400 hover:underline cursor-pointer">
          <ArrowLeft className="w-4 h-4" />
          <span>Back to front page</span>
        </button>
      )}

      <header className="space-y-3 border-b border-stone-200 dark:border-slate-800 pb-6">
        <h1 className="text-3xl sm:text-4xl font-bold font-editorial text-slate-950 dark:text-white">{tool ? tool.name : 'Free Tools'}</h1>
        <p className="text-slate-600 dark:text-slate-300">{tool ? tool.description : TOOLS_HUB.description}</p>
        <p className="inline-flex items-center gap-1.5 text-xs text-emerald-700 dark:text-emerald-400">
          <ShieldCheck className="w-4 h-4" /> {tool && (tool.id === 'tool-domain-lookup' || tool.id === 'tool-wayback-links') ? 'Runs in your browser. Nothing is sent to FactInfoLive; the address you look up goes to the public service named on this page.' : 'Runs in your browser. Nothing you enter or choose is uploaded to our servers.'}
        </p>
      </header>

      {tool && Active ? (
        <>
          <Active />
          {tool.sections.map((sec) => (
            <section key={sec.heading} className="space-y-2">
              <h2 className="text-xl font-bold text-slate-900 dark:text-white">{sec.heading}</h2>
              {sec.paragraphs.map((p, i) => (
                <p key={i} className="text-slate-700 dark:text-slate-300 leading-relaxed">{p}</p>
              ))}
            </section>
          ))}
          {(TOOL_FAQS[tool.id] || []).length > 0 && (
            <section className="space-y-3">
              <h2 className="text-xl font-bold text-slate-900 dark:text-white">Frequently asked questions</h2>
              {TOOL_FAQS[tool.id].map((f) => (
                <div key={f.q}>
                  <h3 className="font-semibold text-slate-900 dark:text-white">{f.q}</h3>
                  <p className="text-slate-700 dark:text-slate-300 leading-relaxed">{f.a}</p>
                </div>
              ))}
            </section>
          )}
          <section className="space-y-2">
            <h2 className="text-xl font-bold text-slate-900 dark:text-white">Related guides</h2>
            <ul className="list-disc pl-5 space-y-1">
              {tool.related.map((r) => (
                <li key={r.slug}>
                  <a className="text-blue-600 dark:text-blue-400 underline" href={`/article/${r.slug}`}>{r.title}</a>
                </li>
              ))}
            </ul>
          </section>
          <section className="space-y-2">
            <h2 className="text-xl font-bold text-slate-900 dark:text-white">More free tools</h2>
            <ul className="list-disc pl-5 space-y-1">
              {TOOLS.filter((t) => t.id !== tool.id).map((t) => (
                <li key={t.id}>
                  <NavLink id={t.id} path={toolPath(t)} className="text-blue-600 dark:text-blue-400 underline">{t.name}</NavLink>
                </li>
              ))}
            </ul>
          </section>
        </>
      ) : (
        <ul className="grid gap-4 sm:grid-cols-2">
          {TOOLS.map((t) => (
            <li key={t.id} className={card}>
              <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                <NavLink id={t.id} path={toolPath(t)} className="hover:underline">{t.name}</NavLink>
              </h2>
              <p className="text-sm text-slate-600 dark:text-slate-300 mt-1">{t.short}</p>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

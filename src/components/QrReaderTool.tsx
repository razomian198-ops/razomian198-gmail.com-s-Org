import React, { useEffect, useState } from 'react';
import { describeQr } from '../utils/qrContent.ts';

const card = 'rounded-lg border border-stone-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 sm:p-5';

async function loadImage(url: string): Promise<HTMLImageElement> {
  const img = new Image();
  img.src = url;
  await img.decode();
  return img;
}

/** Reads the first QR code in the picture. Large photos are tried at several sizes. */
async function decodeQr(img: HTMLImageElement): Promise<string | null> {
  const { default: jsQR } = await import('jsqr');
  const canvas = document.createElement('canvas');
  const ctx = canvas.getContext('2d', { willReadFrequently: true });
  if (!ctx) return null;
  const longest = Math.max(img.naturalWidth, img.naturalHeight);
  for (const max of [1600, 1000, 600, 400]) {
    const scale = Math.min(1, max / longest);
    const w = Math.max(1, Math.round(img.naturalWidth * scale));
    const h = Math.max(1, Math.round(img.naturalHeight * scale));
    // A white margin and background help with cropped or transparent pictures
    const pad = Math.round(Math.max(w, h) * 0.06);
    canvas.width = w + pad * 2;
    canvas.height = h + pad * 2;
    ctx.fillStyle = '#fff';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(img, pad, pad, w, h);
    const data = ctx.getImageData(0, 0, canvas.width, canvas.height);
    const found = jsQR(data.data, data.width, data.height, { inversionAttempts: 'attemptBoth' });
    if (found?.data) return found.data;
  }
  return null;
}

export const QrReaderTool: React.FC = () => {
  const [preview, setPreview] = useState<string | null>(null);
  const [text, setText] = useState<string | null>(null);
  const [status, setStatus] = useState('');
  const [copied, setCopied] = useState(false);
  const latest = React.useRef(0);

  const onFile = async (f: File | undefined | null) => {
    if (!f) return;
    const run = ++latest.current;
    setText(null);
    setCopied(false);
    const url = URL.createObjectURL(f);
    setPreview(url);
    setStatus('Reading the picture…');
    try {
      const found = await decodeQr(await loadImage(url));
      if (run !== latest.current) return;
      setText(found);
      setStatus(found ? '' : 'No QR code could be read in this picture. Try a sharper, straight-on picture that shows the whole code.');
    } catch {
      if (run === latest.current) setStatus('This file could not be opened as a picture. Try a JPEG or PNG image or a screenshot.');
    }
  };

  useEffect(() => () => { if (preview) URL.revokeObjectURL(preview); }, [preview]);

  useEffect(() => {
    const onPaste = (e: ClipboardEvent) => {
      const file = Array.from(e.clipboardData?.files || []).find((f) => f.type.startsWith('image/'));
      if (file) void onFile(file);
    };
    window.addEventListener('paste', onPaste);
    return () => window.removeEventListener('paste', onPaste);
  }, []);

  const info = text !== null ? describeQr(text) : null;

  return (
    <div className="space-y-4">
      <div className={card}>
        <label htmlFor="qr-file" className="block text-sm font-semibold mb-2 text-slate-900 dark:text-white">Choose a picture or screenshot of a QR code</label>
        <input id="qr-file" type="file" accept="image/*" className="text-sm text-slate-700 dark:text-slate-200" onChange={(e) => { void onFile(e.target.files?.[0]); e.target.value = ''; }} />
        <p className="text-xs text-slate-500 dark:text-slate-400 mt-2">You can also paste a copied screenshot. The picture is read in your browser and is not uploaded.</p>
        {preview && <img src={preview} alt="Selected QR code preview" className="mt-3 max-h-48 rounded" />}
        {status && <p className="text-sm mt-3 text-slate-700 dark:text-slate-300" role="status">{status}</p>}
      </div>
      {info && text !== null && (
        <div className={`${card} text-sm space-y-3 text-slate-800 dark:text-slate-200`} aria-live="polite">
          <p><span className="font-semibold">What the code holds: </span>{info.kind}</p>
          {info.host && <p className="text-base"><span className="font-semibold">Website: </span><span className="font-bold break-all">{info.host}</span></p>}
          <code className="block break-all whitespace-pre-wrap rounded bg-stone-100 dark:bg-slate-800 px-3 py-2">{text}</code>
          <button className="inline-flex items-center justify-center rounded-md border border-stone-300 dark:border-slate-700 text-sm font-semibold px-3 py-1.5 cursor-pointer hover:bg-stone-100 dark:hover:bg-slate-800" onClick={() => navigator.clipboard?.writeText(text).then(() => setCopied(true)).catch(() => {})}>
            {copied ? 'Copied' : 'Copy text'}
          </button>
          {info.notes.length > 0 && (
            <ul className="list-disc pl-5 space-y-1">{info.notes.map((n) => <li key={n}>{n}</li>)}</ul>
          )}
          {info.host && info.host.includes('.') && (
            <p><a className="text-blue-600 dark:text-blue-400 underline" href={`/tools/domain-age-lookup?d=${encodeURIComponent(info.host)}`}>Check when this domain was registered</a></p>
          )}
          <p className="text-xs text-slate-500 dark:text-slate-400">Nothing was opened. A link with no notes here can still be a scam, so open it only if you expected the code and recognise the website.</p>
        </div>
      )}
    </div>
  );
};

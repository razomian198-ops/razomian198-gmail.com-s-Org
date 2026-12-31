/** Explains what a decoded QR code holds, without opening anything. Pure text logic. */
export interface QrInfo {
  kind: string;
  host?: string;
  notes: string[];
}

const SHORTENERS = new Set(['bit.ly', 'tinyurl.com', 't.co', 'goo.gl', 'ow.ly', 'is.gd', 'buff.ly', 'cutt.ly', 'rebrand.ly', 'tiny.cc', 'shorturl.at', 'qrco.de']);

export function describeQr(raw: string): QrInfo {
  const text = raw.trim();
  const notes: string[] = [];
  const isWeb = /^https?:\/\//i.test(text) || /^www\.[^\s]+\.[a-z]{2,}(\/\S*)?$/i.test(text);
  if (isWeb) {
    let url: URL;
    try {
      url = new URL(/^https?:/i.test(text) ? text : `http://${text}`);
    } catch {
      return { kind: 'Web address that could not be read', notes: ['This looks like a web address but it is not formed correctly. Do not open it.'] };
    }
    const host = url.hostname.replace(/\.$/, '');
    if (/^http:/i.test(text)) notes.push('The address uses http, not https, so the connection is not encrypted.');
    if (url.username || url.password) notes.push('There is an "@" part before the real host name. This can make a link look as if it goes somewhere else.');
    if (/^\d{1,3}(\.\d{1,3}){3}$/.test(host) || host.startsWith('[')) notes.push('The address is a bare IP number instead of a website name.');
    if (host.split('.').some((p) => p.startsWith('xn--'))) notes.push('The host name uses international characters (shown as "xn--"). Some look-alike addresses rely on this.');
    if (SHORTENERS.has(host.replace(/^www\./, ''))) notes.push('This is a link shortener, so the final website is hidden until the link is opened.');
    if (host.split('.').length > 4) notes.push('The host name has many parts. Read its end carefully: that is where the real site name is.');
    return { kind: 'Web link', host, notes };
  }
  if (/^WIFI:/i.test(text)) return { kind: 'Wi-Fi network details', notes: ['Scanning this with a phone camera may offer to join the network. Join only if you trust whoever put the code there.'] };
  if (/^(mailto:|MATMSG:)/i.test(text)) return { kind: 'Email message', notes: ['It may open a ready-written email. Check the recipient before sending anything.'] };
  if (/^(smsto|sms):/i.test(text)) return { kind: 'Text message', notes: ['It may open a ready-written text message. Check the number: some numbers charge money.'] };
  if (/^tel:/i.test(text)) return { kind: 'Phone number', notes: ['Check the number before calling it.'] };
  if (/^(BEGIN:VCARD|MECARD:)/i.test(text)) return { kind: 'Contact card', notes: [] };
  if (/^BEGIN:(VCALENDAR|VEVENT)/i.test(text)) return { kind: 'Calendar event', notes: [] };
  if (/^geo:/i.test(text)) return { kind: 'Map location', notes: [] };
  if (/^(bitcoin|ethereum|litecoin|upi):/i.test(text)) return { kind: 'Payment request', notes: ['This asks for a payment. Do not pay unless you have confirmed the recipient another way.'] };
  if (/^[a-z][a-z0-9+.-]*:\S+$/i.test(text)) return { kind: 'Link that opens an app or runs an action', notes: ['This is not a normal web link. Do not open it unless you know what it does.'] };
  return { kind: 'Plain text', notes: [] };
}

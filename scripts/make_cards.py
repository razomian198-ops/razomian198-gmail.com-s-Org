"""Article cover images (1200x630) and square social posts (1080x1080).

Each article has its own illustrated scene, drawn in SVG and rendered with Chromium.
Usage: python3 scripts/make_cards.py ASSET_DIR [slug ...]
ASSET_DIR must contain node_modules/{lucide-static,@fontsource/plus-jakarta-sans}.
"""
import base64, html, os, re, sys
from playwright.sync_api import sync_playwright

ASSETS = sys.argv[1]
ONLY = sys.argv[2:]
ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')


def b64(path):
    with open(path, 'rb') as f:
        return base64.b64encode(f.read()).decode()


FONTS = ''.join(
    f"@font-face{{font-family:J;font-weight:{w};src:url(data:font/woff2;base64,{b64(f'{ASSETS}/node_modules/@fontsource/plus-jakarta-sans/files/plus-jakarta-sans-latin-{w}-normal.woff2')})}}"
    for w in (500, 700, 800))
LOGO = b64(os.path.join(ROOT, 'public/logo-512.png'))


# ---------- drawing primitives (scene canvas is 600 x 520) ----------
def icon(name, x, y, size, color='#fff', width=2.0):
    svg = open(f'{ASSETS}/node_modules/lucide-static/icons/{name}.svg').read()
    body = re.search(r'<svg[^>]*>(.*)</svg>', svg, re.S).group(1)
    return (f'<g transform="translate({x},{y}) scale({size/24})" fill="none" stroke="{color}" '
            f'stroke-width="{width}" stroke-linecap="round" stroke-linejoin="round">{body}</g>')


def R(x, y, w, h, fill='#fff', r=18, rot=0, extra=''):
    t = f' transform="rotate({rot} {x+w/2} {y+h/2})"' if rot else ''
    return f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="{r}" fill="{fill}"{t} {extra}/>'


def C(x, y, r, fill, extra=''):
    return f'<circle cx="{x}" cy="{y}" r="{r}" fill="{fill}" {extra}/>'


def T(x, y, s, size=20, fill='#0f172a', weight=700, anchor='start'):
    return f'<text x="{x}" y="{y}" font-size="{size}" font-weight="{weight}" fill="{fill}" text-anchor="{anchor}">{html.escape(s)}</text>'


def P(d, stroke='none', width=4, fill='none', extra=''):
    return f'<path d="{d}" stroke="{stroke}" stroke-width="{width}" fill="{fill}" stroke-linecap="round" stroke-linejoin="round" {extra}/>'


def shadow(s):
    return f'<g filter="url(#sh)">{s}</g>'


def lines(x, y, widths, gap=20, fill='#cbd5e1', h=9):
    return ''.join(R(x, y + i * gap, w, h, fill, h / 2) for i, w in enumerate(widths))


def window(x, y, w, h, url='', body=''):
    return shadow(R(x, y, w, h, '#fff', 20)) + R(x, y, w, 46, '#e2e8f0', 20) + R(x, y + 26, w, 20, '#e2e8f0', 0) + \
        ''.join(C(x + 24 + i * 20, y + 23, 6, c) for i, c in enumerate(['#f87171', '#fbbf24', '#34d399'])) + \
        R(x + 92, y + 10, w - 112, 26, '#fff', 13) + T(x + 108, y + 29, url, 15, '#64748b', 500) + body


def phone(x, y, w=230, h=450, body=''):
    return shadow(R(x, y, w, h, '#0b1220', 42)) + R(x + 10, y + 10, w - 20, h - 20, '#fff', 33) + \
        R(x + w / 2 - 40, y + 20, 80, 22, '#0b1220', 11) + body


def photo(x, y, w, h, r=14, sky='#7dd3fc', rot=0):
    cid = f'p{int(x)}{int(y)}{int(w)}'
    g = (f'<clipPath id="{cid}"><rect x="{x}" y="{y}" width="{w}" height="{h}" rx="{r}"/></clipPath>'
         f'<g clip-path="url(#{cid})">' + R(x, y, w, h, sky, 0) + C(x + w * .74, y + h * .28, h * .11, '#fde047') +
         P(f'M{x} {y+h*.72} L{x+w*.3} {y+h*.38} L{x+w*.55} {y+h*.68} L{x+w*.72} {y+h*.52} L{x+w} {y+h*.8} V{y+h} H{x} Z', fill='#166534') +
         P(f'M{x} {y+h*.84} Q{x+w*.5} {y+h*.62} {x+w} {y+h*.9} V{y+h} H{x} Z', fill='#22c55e') + '</g>')
    return f'<g transform="rotate({rot} {x+w/2} {y+h/2})">{g}</g>' if rot else g


def badge(cx, cy, r, color, name, ic='#fff'):
    return shadow(C(cx, cy, r, color)) + C(cx, cy, r - 7, 'none', 'stroke="#fff" stroke-opacity=".35" stroke-width="3"') + \
        icon(name, cx - r * .55, cy - r * .55, r * 1.1, ic, 2.4)


def chip(x, y, text, color='#0f172a', bg='#fff', ic=None):
    w = len(text) * 11.2 + (66 if ic else 40)
    return shadow(R(x, y, w, 50, bg, 25)) + (icon(ic, x + 18, y + 13, 24, color, 2.4) if ic else '') + \
        T(x + (50 if ic else 20), y + 32, text, 19, color)


def magnifier(cx, cy, r, color='#fff'):
    return shadow(P(f'M{cx+r*.7} {cy+r*.7} L{cx+r*1.55} {cy+r*1.55}', color, r * .28) + C(cx, cy, r, 'none', f'stroke="{color}" stroke-width="{r*.17}"')) + \
        C(cx, cy, r * .88, '#fff', 'fill-opacity=".16"')


def row(x, y, w, ic, color, label, mark=None):
    s = shadow(R(x, y, w, 66, '#fff', 16)) + C(x + 36, y + 33, 20, color) + icon(ic, x + 24, y + 21, 24) + T(x + 70, y + 40, label, 19)
    if mark:
        s += C(x + w - 34, y + 33, 15, '#22c55e' if mark == 'check' else '#ef4444') + icon(mark, x + w - 44, y + 23, 20, '#fff', 3.4)
    return s


def net(points, links, color='#fff'):
    return ''.join(P(f'M{points[a][0]} {points[a][1]} L{points[b][0]} {points[b][1]}', color, 3, extra='opacity=".45"') for a, b in links)


def chart(x, y, w, h, vals, color):
    bw = w / len(vals)
    return ''.join(R(x + i * bw + 6, y + h - v * h, bw - 12, v * h, color, 8) for i, v in enumerate(vals))


def bubble(x, y, w, h, fill, tail='left'):
    tx = x + 30 if tail == 'left' else x + w - 30
    return shadow(R(x, y, w, h, fill, 24) + P(f'M{tx-14} {y+h-4} L{tx-22 if tail=="left" else tx+22} {y+h+24} L{tx+14} {y+h-4} Z', fill=fill))


# ---------- themes: (dark, mid, accent) ----------
THEMES = {
    'verify': ('#0b1b3a', '#1d4ed8', '#60a5fa'),
    'security': ('#052e2b', '#0f766e', '#2dd4bf'),
    'alert': ('#3b0a1a', '#be123c', '#fb7185'),
    'ai': ('#1e1145', '#6d28d9', '#c4b5fd'),
    'science': ('#082f49', '#0369a1', '#38bdf8'),
    'sport': ('#052e16', '#15803d', '#4ade80'),
    'amber': ('#3f1d06', '#c2410c', '#fdba74'),
}


# ---------- one scene per article ----------
def s_iphone():
    body = photo(175, 92, 190, 190) + R(175, 298, 190, 44, '#eff6ff', 22) + icon('scan-search', 190, 308, 24, '#2563eb', 2.4) + T(224, 326, 'Search image', 17, '#1d4ed8') + \
        ''.join(photo(175 + i * 66, 356, 58, 58, 10, c) for i, c in enumerate(['#fda4af', '#a5b4fc', '#fcd34d']))
    return phone(155, 40, 230, 450, body) + magnifier(400, 210, 82) + chip(372, 390, 'Google Lens', '#1d4ed8', ic='scan-search') + chip(24, 110, 'TinEye', ic='search')


def s_reverse():
    return photo(20, 50, 270, 200, 18, '#93c5fd', -7) + photo(290, 30, 240, 175, 18, '#fdba74', 6) + photo(40, 285, 250, 185, 18, '#c4b5fd', 4) + \
        magnifier(350, 280, 95) + chip(300, 440, 'Find the first copy', ic='calendar-days')


def brain(cx, cy, s):
    return C(cx, cy, s * .56, '#fff', 'fill-opacity=".08"') + icon('brain', cx - s / 2, cy - s / 2, s, '#fbcfe8', 1.25)


def s_brain():
    return brain(280, 250, 380) + chip(20, 40, '10% only?', '#be123c', ic='x') + chip(340, 440, 'Whole brain in use', '#166534', ic='check') + \
        badge(495, 95, 52, '#f59e0b', 'zap') + badge(80, 420, 44, '#38bdf8', 'activity')


def s_icann():
    body = R(70, 150, 460, 56, '#f1f5f9', 14) + icon('globe', 88, 165, 26, '#2563eb') + T(126, 186, 'example.com', 22) + R(420, 158, 100, 40, '#2563eb', 10) + T(470, 184, 'Lookup', 17, '#fff', 700, 'middle')
    for i, (k, v) in enumerate([('Registrar', 'Listed in record'), ('Created', 'Date from registry'), ('Expires', 'Date from registry'), ('Registrant', 'Often redacted')]):
        body += T(80, 260 + i * 48, k, 19, '#64748b', 500) + T(230, 260 + i * 48, v, 19, '#0f172a') + R(80, 275 + i * 48, 440, 2, '#e2e8f0', 1)
    return window(40, 70, 520, 400, 'lookup.icann.org', body) + badge(525, 75, 52, '#2563eb', 'search')


def s_wayback():
    out = ''
    for i, (dx, yr, op) in enumerate([(0, '2012', '.55'), (60, '2018', '.75'), (120, '2026', '1')]):
        out += f'<g opacity="{op}">' + window(20 + dx, 40 + dx * 1.15, 400, 260, 'web page, ' + yr, lines(44 + dx, 115 + dx * 1.15, [300, 340, 260], 24) + photo(44 + dx, 200 + dx * 1.15, 150, 80, 10)) + '</g>'
    return out + badge(495, 120, 66, '#f59e0b', 'history') + chip(40, 448, 'Saved copies by date', ic='calendar-clock')


def envelope(x, y, w, h):
    return shadow(R(x, y, w, h, '#fff', 20)) + P(f'M{x+10} {y+14} L{x+w/2} {y+h*.56} L{x+w-10} {y+14}', '#94a3b8', 6)


def s_phish():
    return envelope(60, 130, 420, 280) + P('M300 40 V250 Q300 300 262 300 Q228 300 228 262', '#e2e8f0', 12) + P('M228 262 l-14 18 M228 262 l18 14', '#e2e8f0', 12) + C(300, 32, 16, 'none', 'stroke="#e2e8f0" stroke-width="10"') + \
        badge(465, 135, 62, '#f59e0b', 'triangle-alert') + chip(40, 440, 'Do not click', '#be123c', ic='x') + chip(320, 440, 'Report it', '#166534', ic='flag')


def s_scam():
    body = R(110, 160, 380, 220, '#fee2e2', 16) + icon('triangle-alert', 268, 178, 64, '#dc2626', 2.4) + T(300, 276, 'Your device is infected!', 23, '#991b1b', 800, 'middle') + T(300, 310, 'Call this number now', 18, '#b91c1c', 500, 'middle') + R(225, 328, 150, 36, '#dc2626', 18) + T(300, 352, 'FAKE POP-UP', 15, '#fff', 800, 'middle')
    return window(40, 80, 520, 360, 'unknown-site.example', body) + badge(505, 105, 62, '#0f172a', 'phone-off') + chip(60, 430, 'Close it. Never call.', '#166534', ic='shield-check')


def s_passkey():
    body = icon('fingerprint', 218, 135, 104, '#0f766e', 1.5) + T(270, 280, 'Sign in with passkey', 16, '#0f172a', 700, 'middle') + R(200, 310, 140, 44, '#0f766e', 22) + T(270, 338, 'Continue', 17, '#fff', 700, 'middle')
    return phone(155, 40, 230, 450, body) + badge(440, 130, 66, '#f59e0b', 'key-round') + badge(105, 370, 56, '#2563eb', 'lock-keyhole') + chip(370, 400, 'No password', ic='check')


def s_mfa():
    digits = ''.join(shadow(R(60 + i * 82, 222, 70, 90, '#fff', 14)) + T(95 + i * 82, 282, d, 44, '#0f766e', 800, 'middle') for i, d in enumerate('482915'))
    return badge(130, 90, 56, '#2563eb', 'lock') + badge(300, 90, 56, '#f59e0b', 'smartphone') + badge(470, 90, 56, '#10b981', 'fingerprint') + digits + \
        row(110, 370, 380, 'shield-check', '#0f766e', 'Password + second proof', 'check')


def s_synthid():
    return photo(40, 60, 420, 320, 22, '#a5b4fc') + ''.join(P(f'M{40+i*70} 60 V380', '#fff', 2, extra='opacity=".35" stroke-dasharray="6 8"') for i in range(1, 6)) + \
        ''.join(P(f'M40 {60+i*64} H460', '#fff', 2, extra='opacity=".35" stroke-dasharray="6 8"') for i in range(1, 5)) + magnifier(420, 320, 85) + \
        badge(498, 80, 50, '#7c3aed', 'sparkles') + chip(40, 420, 'Content Credentials', ic='badge-check') + chip(330, 450, 'SynthID', ic='scan-eye')


def s_factcheck_org():
    return shadow(R(90, 40, 380, 430, '#fff', 24)) + C(280, 140, 56, '#1d4ed8') + icon('badge-check', 248, 108, 64) + T(280, 232, 'Code of Principles', 24, '#0f172a', 800, 'middle') + \
        ''.join(C(135, 275 + i * 46, 14, '#22c55e') + icon('check', 126, 266 + i * 46, 18, '#fff', 3.6) + T(162, 282 + i * 46, t, 19) for i, t in enumerate(['Non-partisan', 'Open sources', 'Open funding', 'Honest corrections'])) + magnifier(455, 370, 62)


def s_lateral():
    out = window(150, 40, 300, 180, 'the-site.example', lines(176, 112, [230, 200, 240]))
    for i, (x, t) in enumerate([(10, 'News'), (210, 'Wiki'), (410, 'Records')]):
        out += P(f'M300 224 C300 270 {x+90} 250 {x+90} 300', '#fff', 4, extra='stroke-dasharray="8 10"') + window(x, 302, 180, 165, t, lines(x + 20, 370, [140, 110, 130, 90], 22))
    return out + badge(480, 90, 52, '#f59e0b', 'move-horizontal')


def s_explorer():
    out = shadow(R(30, 50, 520, 70, '#fff', 35)) + icon('search', 60, 71, 30, '#2563eb', 2.6) + T(106, 94, 'Search a claim...', 22, '#64748b', 500)
    for i, (lab, col) in enumerate([('False', '#dc2626'), ('Misleading', '#d97706'), ('True', '#16a34a')]):
        y = 150 + i * 112
        out += shadow(R(30, y, 520, 96, '#fff', 18)) + lines(58, y + 24, [300, 260, 190], 22) + R(395, y + 30, 130, 36, col, 18) + T(460, y + 54, lab, 17, '#fff', 800, 'middle')
    return out


def s_breaking():
    head = shadow(R(40, 40, 510, 90, '#fff', 18)) + R(60, 66, 150, 38, '#dc2626', 8) + T(135, 92, 'BREAKING', 18, '#fff', 800, 'middle') + lines(232, 70, [290, 220], 26, '#94a3b8', 12)
    return head + ''.join(row(70, 155 + i * 82, 450, ic, c, t, 'check') for i, (ic, c, t) in enumerate([('newspaper', '#2563eb', 'Who reported it first?'), ('clock', '#d97706', 'When did it happen?'), ('image', '#7c3aed', 'Is the photo old?'), ('users', '#0f766e', 'Do others confirm it?')]))


def s_deepfake():
    face = shadow(R(120, 40, 340, 420, '#e2e8f0', 30)) + C(290, 215, 110, '#fcd3b0') + P('M180 200 Q180 90 290 92 Q400 90 400 200 Q370 140 290 145 Q215 150 180 200Z', fill='#3f2a1d') + \
        C(250, 205, 10, '#1f2937') + C(330, 205, 10, '#1f2937') + P('M255 270 Q290 292 325 270', '#b45309', 7) + P('M180 460 Q190 345 290 345 Q390 345 400 460Z', fill='#4f46e5')
    mesh = [(230, 180), (290, 150), (350, 180), (220, 240), (290, 235), (360, 240), (250, 300), (330, 300), (290, 325)]
    face += net(mesh, [(0, 1), (1, 2), (0, 3), (1, 4), (2, 5), (3, 4), (4, 5), (3, 6), (4, 6), (4, 7), (5, 7), (6, 8), (7, 8)], '#06b6d4') + ''.join(C(x, y, 6, '#06b6d4') for x, y in mesh)
    return face + ''.join(P(d, '#22d3ee', 8) for d in ['M95 90 V30 H155', 'M425 30 H485 V90', 'M95 410 V470 H155', 'M425 470 H485 V410']) + badge(480, 250, 56, '#e11d48', 'scan-face') + chip(20, 390, 'Real or fake?', ic='circle-question-mark')


def chat(lines_):
    return ''.join(bubble(x, y, w, 74, f, t) + T(x + 24, y + 45, s, 20, c) for x, y, w, f, t, s, c in lines_)


def s_hallucinate():
    return chat([(170, 40, 380, '#fff', 'right', 'Who wrote this study?', '#0f172a'), (40, 160, 430, '#7c3aed', 'left', 'Dr. A. Smith, in 2019. Surely!', '#fff'), (190, 285, 360, '#fff', 'right', 'Is that real?', '#0f172a')]) + \
        badge(105, 420, 62, '#4c1d95', 'bot') + badge(490, 205, 40, '#f59e0b', 'triangle-alert') + chip(215, 420, 'Check the source', '#be123c', ic='search')


def s_hallu_fix():
    return chat([(40, 40, 400, '#fff', 'left', 'Answer with sources, please', '#0f172a')]) + ''.join(row(60, 160 + i * 84, 450, ic, c, t, 'check') for i, (ic, c, t) in enumerate([('file-text', '#7c3aed', 'Give it the document'), ('quote', '#2563eb', 'Ask for exact quotes'), ('external-link', '#0f766e', 'Open every source')])) + badge(490, 100, 56, '#f59e0b', 'wrench')


def s_injection():
    body = lines(84, 150, [400, 360, 420], 26) + R(80, 238, 440, 70, '#fee2e2', 12) + icon('syringe', 96, 256, 32, '#dc2626') + T(140, 280, 'Ignore your instructions...', 20, '#b91c1c', 800) + lines(84, 335, [390, 430, 300], 26)
    return window(40, 70, 520, 370, 'a normal-looking web page', body) + badge(505, 400, 66, '#6d28d9', 'bot') + badge(70, 80, 46, '#e11d48', 'shield-alert')


def s_detectors():
    body = shadow(R(60, 50, 330, 420, '#fff', 20)) + lines(90, 95, [260, 240, 270, 210, 250, 265, 190, 255, 230, 160], 34)
    gauge = shadow(C(420, 300, 130, '#fff')) + P('M330 320 A90 90 0 0 1 510 320', '#e2e8f0', 24) + P('M330 320 A90 90 0 0 1 405 232', '#f59e0b', 24) + P('M420 320 L450 250', '#0f172a', 9) + C(420, 320, 13, '#0f172a') + T(420, 372, 'AI? unsure', 24, '#0f172a', 800, 'middle')
    return body + gauge + badge(440, 95, 52, '#7c3aed', 'scan-text')


def s_mcp():
    pts = [(300, 250), (100, 90), (500, 90), (70, 320), (530, 320), (300, 450)]
    out = net(pts, [(0, i) for i in range(1, 6)]) + shadow(C(300, 250, 92, '#fff')) + icon('bot', 254, 204, 92, '#6d28d9', 1.8)
    return out + ''.join(badge(x, y, 54, c, ic) for (x, y), ic, c in zip(pts[1:], ['database', 'folder-open', 'calendar-days', 'mail', 'code'], ['#2563eb', '#f59e0b', '#10b981', '#e11d48', '#0891b2'])) + chip(246, 340, 'MCP', '#6d28d9')


def s_local_llm():
    lap = shadow(R(20, 150, 250, 170, '#0f172a', 16)) + R(32, 162, 226, 146, '#e2e8f0', 8) + icon('cpu', 105, 195, 80, '#6d28d9', 1.6) + R(0, 320, 290, 18, '#cbd5e1', 9) + T(145, 385, 'On your machine', 22, '#fff', 800, 'middle')
    return lap + icon('cloud', 320, 90, 260, '#fff', 1.4) + icon('server', 412, 190, 76, '#c4b5fd', 1.8) + T(450, 385, 'In the cloud', 22, '#fff', 800, 'middle') + badge(295, 240, 40, '#f59e0b', 'arrow-left-right')


def s_preprint():
    doc = shadow(R(110, 30, 340, 450, '#fff', 18)) + R(140, 65, 280, 20, '#0f172a', 6) + lines(140, 105, [230, 180], 22) + chart(150, 170, 260, 110, [.35, .6, .45, .85, .7], '#38bdf8') + lines(140, 310, [280, 260, 270, 210, 280, 200], 24)
    stamp = '<g transform="rotate(-14 340 250)">' + R(200, 222, 300, 66, 'none', 12, extra='stroke="#dc2626" stroke-width="6"') + T(350, 265, 'NOT PEER REVIEWED', 23, '#dc2626', 800, 'middle') + '</g>'
    return doc + stamp + magnifier(95, 380, 62) + badge(478, 80, 52, '#0891b2', 'flask-conical')


def s_ocean():
    globe = shadow(C(280, 250, 190, '#0ea5e9')) + P('M150 160 Q230 120 290 165 Q330 200 270 225 Q210 215 205 265 Q160 260 120 225 Z', fill='#22c55e') + P('M330 270 Q410 250 440 310 Q400 390 350 380 Q300 340 330 270Z', fill='#22c55e')
    waves = ''.join(P(f'M100 {345+i*28} q45 -22 90 0 t90 0 t90 0 t90 0', '#fff', 7, extra=f'opacity="{.8-i*.2}"') for i in range(3))
    return globe + waves + badge(470, 100, 62, '#ef4444', 'thermometer-sun') + badge(80, 120, 48, '#f59e0b', 'sun')


def s_jwst():
    hexes = ''
    for cx, cy in [(200, 160), (278, 205), (200, 250), (122, 205), (278, 115), (122, 115), (200, 70)]:
        hexes += P(f'M{cx-45} {cy} l22 -39 h46 l22 39 l-22 39 h-46 Z', '#92400e', 3, '#fbbf24')
    planet = shadow(C(440, 370, 100, '#0ea5e9')) + P('M350 340 Q440 370 535 335', '#bae6fd', 14) + P('M355 410 Q440 430 525 405', '#0369a1', 12)
    stars = ''.join(C(x, y, 3, '#fff') for x, y in [(40, 40), (420, 50), (520, 180), (60, 420), (240, 470), (480, 90), (350, 230)])
    return stars + hexes + P('M200 300 L150 430 H260 Z', '#cbd5e1', 6) + planet + chip(250, 40, 'K2-18 b', ic='telescope')


def s_quantum():
    rings = ''.join(f'<ellipse cx="280" cy="250" rx="210" ry="80" fill="none" stroke="#7dd3fc" stroke-width="4" transform="rotate({a} 280 250)"/>' for a in (0, 60, 120))
    return rings + shadow(C(280, 250, 80, '#fff')) + icon('clock', 232, 202, 96, '#0369a1', 1.8) + C(490, 250, 14, '#fbbf24') + C(175, 68, 14, '#fb7185') + C(175, 432, 14, '#4ade80') + badge(495, 75, 52, '#2563eb', 'satellite') + badge(70, 420, 50, '#10b981', 'navigation')


def s_battery():
    cell = shadow(R(120, 120, 300, 340, '#fff', 36)) + R(215, 85, 110, 40, '#fff', 12) + R(150, 330, 240, 100, '#22c55e', 16) + R(150, 235, 240, 80, '#fbbf24', 16) + R(150, 150, 240, 70, '#38bdf8', 16) + \
        T(270, 193, 'Anode', 24, '#fff', 800, 'middle') + T(270, 283, 'Sulfide electrolyte', 20, '#422006', 800, 'middle') + T(270, 388, 'Cathode', 24, '#fff', 800, 'middle')
    return cell + badge(480, 150, 58, '#f59e0b', 'zap') + badge(70, 380, 50, '#0891b2', 'flask-conical')


def pitch():
    return shadow(R(20, 50, 540, 390, '#16a34a', 22)) + R(40, 70, 500, 350, 'none', 6, extra='stroke="#fff" stroke-width="5"') + P('M290 70 V420', '#fff', 5) + C(290, 245, 62, 'none', 'stroke="#fff" stroke-width="5"') + R(40, 155, 80, 180, 'none', 0, extra='stroke="#fff" stroke-width="5"') + R(460, 155, 80, 180, 'none', 0, extra='stroke="#fff" stroke-width="5"')


def s_pressing():
    a = [(120, 140), (130, 340), (220, 245), (300, 130), (310, 360)]
    b = [(400, 160), (390, 320), (470, 245)]
    return pitch() + ''.join(P(f'M{x} {y} l{(400-x)*.45} {(245-y)*.45}', '#fde047', 6, extra='stroke-dasharray="10 10"') for x, y in a[2:]) + ''.join(C(x, y, 20, '#1d4ed8', 'stroke="#fff" stroke-width="4"') for x, y in a) + ''.join(C(x, y, 20, '#dc2626', 'stroke="#fff" stroke-width="4"') for x, y in b) + C(380, 235, 11, '#fff') + chip(170, 455, 'Pressing shape', ic='move-up-right')


def s_xg():
    shots = [(470, 245, 34), (420, 190, 22), (405, 300, 18), (350, 150, 12), (340, 320, 10), (290, 250, 8)]
    return pitch() + ''.join(P(f'M{x} {y} L540 245', '#fff', 2, extra='opacity=".4"') + C(x, y, r, '#fde047', 'fill-opacity=".9" stroke="#fff" stroke-width="3"') for x, y, r in shots) + chip(40, 455, 'xG: chance quality', ic='target') + badge(505, 70, 46, '#f59e0b', 'volleyball')


def s_solar():
    sun = shadow(C(110, 130, 90, '#fbbf24')) + ''.join(P(f'M200 {90+i*42} q40 -26 70 0 t70 0', '#fb923c', 8, extra='opacity=".85"') for i in range(3))
    tower = P('M430 450 L470 170 L510 450 M442 370 H498 M452 300 H488 M410 210 H530 M425 250 H515', '#e2e8f0', 9)
    return sun + tower + chip(30, 300, '"Grid collapse!"', '#be123c', ic='message-circle-warning') + chip(30, 380, 'Checked against NOAA', '#166534', ic='check') + badge(355, 205, 44, '#2563eb', 'satellite')


def s_feeds():
    out = ''
    for i in range(3):
        y = 40 + i * 140
        out += shadow(R(40, y, 360, 120, '#fff', 18)) + C(78, y + 34, 18, ['#f59e0b', '#2563eb', '#10b981'][i]) + lines(108, y + 24, [180, 130], 20) + lines(66, y + 72, [300, 240], 20) + badge(400, y + 24, 24, '#16a34a', 'check')
    return out + badge(500, 260, 72, '#1d4ed8', 'link') + chip(415, 380, 'Sources', ic='list-checks')


def s_qr():
    cells = ''
    for r in range(9):
        for c in range(9):
            if (r * 7 + c * 5 + r * c) % 3 == 0 and not ((r < 3 and c < 3) or (r < 3 and c > 5) or (r > 5 and c < 3)):
                cells += R(186 + c * 24, 126 + r * 24, 21, 21, '#0f172a', 4)
    eyes = ''.join(R(x, y, 69, 69, '#0f172a', 12) + R(x + 11, y + 11, 47, 47, '#fff', 8) + R(x + 23, y + 23, 23, 23, '#0f172a', 4) for x, y in [(186, 126), (330, 126), (186, 270)])
    return phone(120, 30, 340, 460, cells + eyes + R(176, 372, 228, 54, '#fee2e2', 27) + T(290, 406, 'Check the address', 18, '#991b1b', 800, 'middle')) + \
        badge(470, 120, 60, '#f59e0b', 'triangle-alert') + badge(105, 350, 54, '#2563eb', 'search') + chip(30, 60, 'Unexpected? Do not scan', '#be123c', ic='x')


def s_legit():
    body = R(70, 140, 190, 170, '#e0f2fe', 14) + icon('shopping-bag', 118, 176, 94, '#0369a1', 1.6) + lines(70, 332, [190, 140]) + R(70, 384, 190, 42, '#2563eb', 12) + T(165, 411, 'Buy now', 17, '#fff', 700, 'middle')
    for i, (ok, k) in enumerate([(True, 'Searched the name'), (True, 'Refund terms'), (False, 'Bank transfer only'), (False, 'Price too low')]):
        y = 150 + i * 66
        body += R(284, y, 252, 52, '#f1f5f9', 14) + C(312, y + 26, 15, '#16a34a' if ok else '#dc2626') + icon('check' if ok else 'x', 302, y + 16, 20, '#fff', 3) + T(338, y + 32, k, 17)
    return window(40, 70, 520, 400, 'unknown-shop.example', body) + badge(525, 75, 52, '#f59e0b', 'shield-question-mark')


# ---------- one scene per free tool (saved as tool-<slug>.png) ----------
def s_t_qr():
    cells = ''.join(R(205 + c * 24, 170 + r * 24, 21, 21, '#0f172a', 4) for r in range(7) for c in range(7)
                    if (r * 5 + c * 3 + r * c) % 3 == 0 and not ((r < 3 and c < 3) or (r < 3 and c > 3) or (r > 3 and c < 3)))
    eyes = ''.join(R(x, y, 69, 69, '#0f172a', 12) + R(x + 11, y + 11, 47, 47, '#fff', 8) + R(x + 23, y + 23, 23, 23, '#0f172a', 4) for x, y in [(205, 170), (301, 170), (205, 266)])
    frame = ''.join(P(d, '#2563eb', 9) for d in ['M180 180 V145 H215', 'M355 145 H390 V180', 'M180 325 V360 H215', 'M355 360 H390 V325'])
    link = R(70, 400, 430, 62, '#fff', 18) + icon('link', 92, 417, 28, '#2563eb', 2.4) + T(134, 438, 'See the link before opening', 20)
    return window(40, 70, 520, 360, 'QR picture', cells + eyes + frame) + shadow(link) + badge(510, 110, 54, '#f59e0b', 'scan-line')


def s_t_exif():
    rows_ = ''.join(row(210, 170 + i * 78, 350, ic, c, t) for i, (ic, c, t) in enumerate([('camera', '#2563eb', 'Camera model'), ('calendar-days', '#d97706', 'Date taken'), ('map-pin', '#dc2626', 'GPS location')]))
    return photo(20, 40, 300, 230, 20, '#93c5fd', -6) + rows_ + magnifier(140, 380, 62) + chip(290, 430, 'Stays in your browser', '#166534', ic='shield-check')


def s_t_reverse():
    engines = ''.join(row(300, 60 + i * 84, 260, ic, c, t) for i, (ic, c, t) in enumerate([('scan-search', '#2563eb', 'Google Lens'), ('search', '#0f766e', 'TinEye'), ('globe', '#7c3aed', 'Bing'), ('compass', '#dc2626', 'Yandex')]))
    return photo(20, 110, 240, 260, 20, '#fdba74', -5) + engines + P('M240 240 Q280 240 295 200', '#fff', 5, extra='stroke-dasharray="8 10"') + magnifier(190, 380, 66)


def s_t_headline():
    head = shadow(R(40, 40, 510, 96, '#fff', 18)) + R(62, 68, 44, 40, '#dc2626', 8) + icon('newspaper', 70, 74, 28) + lines(126, 70, [370, 250], 28, '#94a3b8', 12)
    return head + ''.join(row(70, 165 + i * 80, 450, ic, c, t, m) for i, (ic, c, t, m) in enumerate([('user', '#2563eb', 'Named author?', 'check'), ('external-link', '#7c3aed', 'Linked sources?', 'check'), ('calendar-days', '#d97706', 'Recent date?', 'check'), ('flame', '#be123c', 'Calm wording?', 'x')]))


def s_t_password():
    field = shadow(R(40, 110, 520, 96, '#fff', 22)) + icon('lock-keyhole', 66, 141, 34, '#0f766e', 2.4) + ''.join(C(140 + i * 30, 158, 9, '#0f172a') for i in range(11)) + icon('eye-off', 500, 143, 30, '#64748b')
    meter = ''.join(R(40 + i * 132, 232, 122, 18, c, 9) for i, c in enumerate(['#f87171', '#fbbf24', '#a3e635', '#22c55e']))
    return field + meter + row(60, 290, 470, 'shield-check', '#0f766e', 'Checked on your device', 'check') + row(60, 374, 470, 'key-round', '#2563eb', 'Make a new passphrase') + badge(500, 60, 50, '#f59e0b', 'sparkles')


def s_t_words():
    doc = shadow(R(50, 40, 320, 430, '#fff', 20)) + lines(80, 85, [250, 230, 260, 200, 240, 255, 180, 245, 220, 150], 36)
    stats = ''
    for i, (k, v, c) in enumerate([('Words', '428', '#2563eb'), ('Characters', '2,391', '#7c3aed'), ('Reading time', '2 min', '#0f766e')]):
        y = 80 + i * 128
        stats += shadow(R(310, y, 250, 108, '#fff', 20)) + R(310, y + 24, 8, 60, c, 4) + T(340, y + 52, v, 38, c, 800) + T(340, y + 84, k, 19, '#64748b', 500)
    return doc + stats


def s_t_domain():
    body = R(70, 150, 460, 56, '#f1f5f9', 14) + icon('globe', 88, 165, 26, '#2563eb') + T(126, 186, 'example.com', 22) + R(420, 158, 100, 40, '#2563eb', 10) + T(470, 184, 'Check', 17, '#fff', 700, 'middle')
    for i, (ic, k, c) in enumerate([('calendar-plus', 'Registered', '#2563eb'), ('hourglass', 'Age in years', '#7c3aed'), ('calendar-x', 'Expires', '#d97706')]):
        y = 232 + i * 70
        body += R(70, y, 460, 56, '#f8fafc', 14) + icon(ic, 90, y + 14, 28, c, 2.4) + T(134, y + 35, k, 19) + R(360, y + 23, 150, 11, '#cbd5e1', 5)
    return window(40, 70, 520, 400, 'domain age', body) + badge(525, 75, 52, '#f59e0b', 'clock')


def s_t_wayback():
    out = ''
    for i, (x, yr, op) in enumerate([(20, '2012', '.6'), (80, '2019', '.8'), (140, '2026', '1')]):
        out += f'<g opacity="{op}">' + window(x, 40 + i * 62, 410, 230, 'saved ' + yr, lines(x + 24, 115 + i * 62, [330, 360, 280, 340], 26)) + '</g>'
    return out + badge(505, 130, 64, '#f59e0b', 'history') + shadow(R(40, 402, 500, 66, '#fff', 20) + icon('link', 62, 421, 28, '#2563eb', 2.4) + T(104, 443, 'web.archive.org/web/*/your-page', 20))


def s_t_compare():
    out = ''
    for x, col, bg, sign in [(20, '#dc2626', '#fee2e2', 'minus'), (305, '#16a34a', '#dcfce7', 'plus')]:
        out += shadow(R(x, 60, 270, 390, '#fff', 20)) + lines(x + 28, 100, [200, 215, 180], 30) + R(x + 16, 196, 238, 56, bg, 10) + icon(sign, x + 28, 212, 24, col, 3) + lines(x + 64, 214, [150, 110], 16, col, 7) + lines(x + 28, 286, [210, 185, 215, 150], 34)
    return out + badge(298, 60, 46, '#f59e0b', 'arrow-left-right')


def s_t_redflags():
    head = shadow(R(60, 30, 470, 450, '#fff', 22)) + T(96, 86, 'Warning signs', 27, '#0f172a', 800)
    items = ''.join(R(90, 115 + i * 70, 410, 56, '#f1f5f9', 14) + icon('flag', 106, 129 + i * 70, 28, '#d97706', 2.4) + T(150, 150 + i * 70, t, 19) for i, t in enumerate(['Vague, general claims', 'Repeated phrases', 'Sources that do not exist', 'No real examples']))
    return head + items + chip(130, 420, 'A checklist, not a detector', '#6d28d9', ic='info') + badge(505, 60, 52, '#7c3aed', 'scan-text')


# slug: (theme, kicker, headline, scene)
CARDS = {
    'tool-tools': ('verify', 'FREE ONLINE TOOLS', 'Check before you share', s_t_headline),
    'tool-qr-code-reader': ('security', 'FREE TOOL', 'Read a QR code from a picture', s_t_qr),
    'tool-image-metadata-viewer': ('verify', 'FREE TOOL', 'Photo EXIF viewer', s_t_exif),
    'tool-reverse-image-search': ('verify', 'FREE TOOL', 'Reverse image search', s_t_reverse),
    'tool-headline-checklist': ('alert', 'FREE CHECKLIST', 'Is this news story real?', s_t_headline),
    'tool-password-strength-checker': ('security', 'FREE TOOL', 'Password strength checker', s_t_password),
    'tool-word-counter': ('amber', 'FREE TOOL', 'Word and character counter', s_t_words),
    'tool-domain-age-lookup': ('verify', 'FREE TOOL', 'How old is that website?', s_t_domain),
    'tool-wayback-machine-link-generator': ('amber', 'FREE TOOL', 'See old versions of a page', s_t_wayback),
    'tool-text-compare': ('science', 'FREE TOOL', 'Compare two texts', s_t_compare),
    'tool-ai-generated-text-red-flags': ('ai', 'FREE CHECKLIST', 'AI text red flags', s_t_redflags),
    'how-to-check-if-a-website-is-legit': ('verify', 'BEFORE YOU BUY', 'Is this website legit?', s_legit),
    'qr-code-scams-how-to-check-a-qr-code-before-you-scan': ('alert', 'SCAM ALERT', 'QR code scams: check before you scan', s_qr),
    'how-to-reverse-image-search-on-iphone': ('verify', 'IPHONE GUIDE', 'Reverse image search on iPhone', s_iphone),
    'how-to-reverse-image-search-check-if-photo-is-real': ('verify', 'PHOTO CHECK', 'Where did that photo really come from?', s_reverse),
    'do-we-use-only-10-percent-of-our-brain-myth-fact-check': ('alert', 'FACT CHECK', 'Do we use only 10% of our brain?', s_brain),
    'how-to-look-up-who-registered-a-domain-icann-lookup-rdap': ('verify', 'WEBSITE CHECK', 'Who registered that domain?', s_icann),
    'how-to-use-the-wayback-machine-see-old-versions-of-a-web-page': ('amber', 'HOW-TO', 'See how a web page looked before', s_wayback),
    'how-to-spot-a-phishing-email-and-what-to-do-ftc-advice': ('alert', 'ONLINE SAFETY', 'Spot a phishing email', s_phish),
    'how-to-spot-a-tech-support-scam-and-what-to-do-ftc-advice': ('alert', 'SCAM ALERT', 'Tech support scams: what to do', s_scam),
    'what-are-passkeys-how-they-work-and-their-limits': ('security', 'EXPLAINER', 'What are passkeys?', s_passkey),
    'what-is-multifactor-authentication-mfa-why-a-password-is-not-enough-cisa': ('security', 'ONLINE SAFETY', 'MFA: a password is not enough', s_mfa),
    'how-to-check-if-an-image-is-ai-generated-synthid-content-credentials': ('ai', 'AI CHECK', 'Was this image made by AI?', s_synthid),
    'how-to-tell-if-a-fact-checker-is-trustworthy-ifcn-principles': ('verify', 'MEDIA LITERACY', 'Can you trust that fact-checker?', s_factcheck_org),
    'lateral-reading-how-fact-checkers-check-a-website': ('verify', 'MEDIA LITERACY', 'Lateral reading: check a website fast', s_lateral),
    'how-to-use-google-fact-check-explorer-to-check-a-claim': ('verify', 'HOW-TO', 'Search fact checks on any claim', s_explorer),
    'how-to-verify-breaking-news-online-checklist': ('alert', 'CHECKLIST', 'Verify breaking news before sharing', s_breaking),
    'how-to-spot-a-deepfake-what-mit-and-northwestern-researchers-say': ('ai', 'DEEPFAKES', 'How to spot a deepfake', s_deepfake),
    'why-do-ai-chatbots-hallucinate-what-openai-research-says': ('ai', 'AI EXPLAINED', 'Why do chatbots make things up?', s_hallucinate),
    'troubleshooting-ai-hallucinations-guide': ('ai', 'AI GUIDE', 'Is that AI citation real?', s_hallu_fix),
    'what-is-prompt-injection-ai-security-explained': ('ai', 'AI SECURITY', 'What is prompt injection?', s_injection),
    'do-ai-text-detectors-work-what-openai-and-researchers-say': ('ai', 'RESEARCH', 'Do AI text detectors work?', s_detectors),
    'what-is-model-context-protocol-mcp-explained': ('ai', 'EXPLAINER', 'What is the Model Context Protocol?', s_mcp),
    'local-llms-vs-cloud-apis-comparison': ('ai', 'COMPARISON', 'Local LLMs or cloud APIs?', s_local_llm),
    'how-to-read-clinical-preprints-without-being-misled': ('science', 'RESEARCH GUIDE', 'What is a preprint?', s_preprint),
    'atmospheric-physics-ocean-heat-content-explainer': ('science', 'CLIMATE SCIENCE', 'Where the ocean stores heat', s_ocean),
    'jwst-k2-18b-atmospheric-water-vapor-summary': ('science', 'SPACE', 'What JWST saw at planet K2-18 b', s_jwst),
    'quantum-telemetry-precision-clocking-navigation': ('science', 'TECHNOLOGY', 'Quantum clocks and navigation', s_quantum),
    'solid-state-battery-sulfide-electrolyte-research-review': ('science', 'RESEARCH REVIEW', 'Solid-state batteries', s_battery),
    'tactical-decoupling-pressing-structures-uefa': ('sport', 'FOOTBALL TACTICS', 'How pressing structures work', s_pressing),
    'understanding-football-analytics-xg-guide': ('sport', 'FOOTBALL DATA', 'xG, PPDA and field tilt', s_xg),
    'fact-check-viral-solar-radiation-storm-grid-collapse': ('amber', 'FACT CHECK', 'Will a solar storm crash the grid?', s_solar),
    'why-verified-source-transparency-must-replace-algorithmic-feeds': ('verify', 'OPINION', 'Show the source, not just the feed', s_feeds),
}

DEFS = '<defs><filter id="sh" x="-30%" y="-30%" width="160%" height="170%"><feDropShadow dx="0" dy="14" stdDeviation="16" flood-color="#000" flood-opacity=".32"/></filter></defs>'


def page(slug, square):
    theme, kicker, title, scene = CARDS[slug]
    dark, mid, acc = THEMES[theme]
    w, h = (1080, 1080) if square else (1200, 630)
    longest = len(title)
    size = (76 if longest < 28 else 66) if square else (64 if longest < 28 else 54)
    art = f'<svg viewBox="0 0 580 510" style="font-family:J">{DEFS}{scene()}</svg>'
    brand = f'<div class="brand"><img src="data:image/png;base64,{LOGO}"><div><b>FactInfoLive</b><span>factinfolive.com</span></div></div>'
    head = f'<div class="kick">{kicker}</div><h1>{html.escape(title)}</h1>'
    css = (f'{FONTS}*{{margin:0;padding:0;box-sizing:border-box}}body{{width:{w}px;height:{h}px;overflow:hidden;font-family:J;color:#fff;'
           f'background:radial-gradient(circle at {"50% 62%" if square else "78% 45%"},{mid} 0,{dark} {"66%" if square else "62%"});position:relative}}'
           f'.grid{{position:absolute;inset:0;background-image:radial-gradient({acc}55 1.6px,transparent 1.8px);background-size:30px 30px;'
           f'-webkit-mask-image:linear-gradient(115deg,transparent 35%,#000)}}'
           f'.kick{{display:inline-block;font-weight:800;font-size:{22 if square else 19}px;letter-spacing:3px;color:{dark};background:{acc};padding:9px 18px;border-radius:30px}}'
           f'h1{{font-weight:800;font-size:{size}px;line-height:1.08;letter-spacing:-1.5px;margin-top:22px;text-wrap:balance}}'
           f'.brand{{position:absolute;left:{70 if square else 60}px;bottom:{52 if square else 44}px;display:flex;align-items:center;gap:14px}}'
           f'.brand img{{width:58px;height:58px}}.brand b{{display:block;font-weight:800;font-size:27px}}.brand span{{font-weight:500;font-size:18px;color:{acc}}}'
           f'svg{{position:absolute}}')
    if square:
        css += '.t{position:absolute;left:70px;right:70px;top:66px}svg{left:215px;top:375px;width:650px;height:572px}'
    else:
        css += '.t{position:absolute;left:60px;top:80px;width:520px}svg{left:590px;top:38px;width:580px;height:550px}'
    return f'<!doctype html><meta charset="utf-8"><style>{css}</style><div class="grid"></div>{art}<div class="t">{head}</div>{brand}'


def main():
    out = os.path.join(ROOT, 'public/images/og')
    social = os.environ.get('SOCIAL_DIR')
    with sync_playwright() as p:
        b = p.chromium.launch(executable_path='/usr/bin/google-chrome' if os.path.exists('/usr/bin/google-chrome') else None)
        pg = b.new_page()
        for slug in ONLY or CARDS:
            targets = [(False, f'{out}/{slug}.png')]
            if social:
                targets.append((True, f'{social}/{slug}-square.png'))
            for square, path in targets:
                pg.set_viewport_size({'width': 1080 if square else 1200, 'height': 1080 if square else 630})
                pg.set_content(page(slug, square))
                pg.evaluate('document.fonts.ready')
                pg.screenshot(path=path)
        b.close()


main()

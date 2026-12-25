import base64
import json
from pathlib import Path

root = Path(__file__).parent
target = root / 'tntu-redesign.user.js'
header = target.read_text(encoding='utf-8').split('// ==/UserScript==')[0] + '// ==/UserScript==\n\n'
ranges = {
    'cyrillic': 'U+0301,U+0400-045F,U+0490-0491,U+04B0-04B1,U+2116',
    'cyrillic-ext': 'U+0460-052F,U+1C80-1C8A,U+20B4,U+2DE0-2DFF,U+A640-A69F,U+FE2E-FE2F',
    'latin': 'U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD',
}
fonts = ''.join(
    '@font-face { font-family: Manrope; font-weight: 200 800; font-display: swap; '
    f'src: url(data:font/woff2;base64,{base64.b64encode((root / "fonts" / f"manrope-{name}-wght-normal.woff2").read_bytes()).decode()}) format("woff2"); '
    f'unicode-range: {unicode_range}; }}\n'
    for name, unicode_range in ranges.items()
)
css = json.dumps(fonts + (root / 'style.css').read_text(encoding='utf-8'), ensure_ascii=False)
style = f"const style = document.createElement('style');\nstyle.textContent = {css};\ndocument.head.append(style);\n\n"
target.write_text(header + style + (root / 'content.js').read_text(encoding='utf-8'), encoding='utf-8')

import json
from pathlib import Path

root = Path(__file__).parent
target = root / 'tntu-redesign.user.js'
header = target.read_text(encoding='utf-8').split('// ==/UserScript==')[0] + '// ==/UserScript==\n\n'
css = json.dumps((root / 'style.css').read_text(encoding='utf-8'), ensure_ascii=False)
style = f"const style = document.createElement('style');\nstyle.textContent = {css};\ndocument.head.append(style);\n\n"
target.write_text(header + style + (root / 'content.js').read_text(encoding='utf-8'), encoding='utf-8')

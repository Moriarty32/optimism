#!/usr/bin/env python3
"""Build the homepage from the user-supplied Expertise reference."""
from pathlib import Path
import hashlib
ROOT=Path(__file__).resolve().parents[1]
html=(ROOT/'partials/expertise-page.html').read_text()
for asset in ('expertise.css','expertise.js','premium-motion.css','premium-motion.js'):
    revision=hashlib.sha256((ROOT/'assets'/asset).read_bytes()).hexdigest()[:12]
    html=html.replace('./assets/'+asset+'"','./assets/'+asset+'?v='+revision+'"')
(ROOT/'index.html').write_text(html)
print('Prepared Expertise homepage:',len(html),'characters')

"""Regenerate the shipped Arabic webfont after copy changes.

Requires fonttools[woff] and brotli. The source is the Noto Sans Arabic variable
font (OFL); the output keeps a real 400-700 weight axis and pins width to 100%.
"""
from pathlib import Path

from fontTools import subset
from fontTools.ttLib import TTFont
from fontTools.varLib.instancer import instantiateVariableFont

root = Path(__file__).resolve().parent.parent
source = root / 'assets/fonts/NotoSansArabic-Variable.ttf'
destination = root / 'public/fonts/arabic-ui.woff2'

font = TTFont(source)
original = font.getBestCmap()
characters = set(''.join(
    path.read_text(encoding='utf-8') for path in (root / 'src').rglob('*')
    if path.is_file() and path.suffix in {'.ts', '.tsx', '.css'}
))
for start, stop in [(0x20, 0x7F), (0x621, 0x63C), (0x641, 0x66B), (0x200C, 0x2010)]:
    characters.update(chr(code) for code in range(start, stop))
characters.update('\u060c\u061b\u061f\u06d4\u204f\u2e41\u2013\u2014\u20ac')

options = subset.Options()
options.flavor = 'woff2'
options.layout_features = ['*']  # Preserve Arabic shaping and marks.
options.hinting = False
options.name_IDs = ['*']
options.recalc_bounds = True
options.recalc_timestamp = False

# Subset first so the variable-font instancer can retain .notdef.
subsetter = subset.Subsetter(options=options)
subsetter.populate(text=''.join(sorted(characters)))
subsetter.subset(font)
instantiateVariableFont(font, {'wdth': 100, 'wght': (400, 700)}, inplace=True, updateFontNames=True)

missing = [char for char in characters if ord(char) in original and ord(char) not in font.getBestCmap()]
assert not missing, ''.join(missing)

destination.parent.mkdir(parents=True, exist_ok=True)
font.save(destination)
check = TTFont(destination)
axes = [(axis.axisTag, axis.minValue, axis.defaultValue, axis.maxValue) for axis in check['fvar'].axes]
assert axes == [('wght', 400.0, 400.0, 700.0)], axes
print(f'Arabic variable webfont: {source.stat().st_size:,} -> {destination.stat().st_size:,} bytes; {len(characters)} characters')

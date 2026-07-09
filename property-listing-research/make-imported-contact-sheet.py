from PIL import Image, ImageDraw
from pathlib import Path
files = sorted(Path('public/source-property-images').glob('*'))[:48]
thumb_w, thumb_h = 180, 135
cols = 6
rows = (len(files) + cols - 1) // cols
sheet = Image.new('RGB', (cols * thumb_w, max(1, rows) * (thumb_h + 24)), 'white')
d = ImageDraw.Draw(sheet)
for i, f in enumerate(files):
    try:
        im = Image.open(f).convert('RGB')
        im.thumbnail((thumb_w, thumb_h))
        x = (i % cols) * thumb_w + (thumb_w - im.width) // 2
        y = (i // cols) * (thumb_h + 24)
        sheet.paste(im, (x, y))
        d.text(((i % cols) * thumb_w + 4, y + thumb_h + 4), f.name[:24], fill=(0, 0, 0))
    except Exception as e:
        d.text(((i % cols) * thumb_w + 4, (i // cols) * (thumb_h + 24) + 4), f'{f.name}: {e}', fill=(200, 0, 0))
out = Path('property-listing-research/imported-image-review-sheet.jpg')
sheet.save(out, quality=90)
print(out.resolve())

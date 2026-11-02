import sys
from pathlib import Path
from PIL import Image, ImageDraw
base = Path('work/liveshow-regenerate-261015-001')
for end in sys.argv[1:]:
    folder = base / end / 'previews'
    for i, names in enumerate([['overview.png', 'cases-top.png', 'cases-bottom.png'], ['pending.png', 'candidates.png', 'execution-scenes.png']]):
        images = []
        for name in names:
            im = Image.open(folder / name).convert('RGB')
            im.thumbnail((1450, 1050))
            canvas = Image.new('RGB', (1450, im.height + 30), 'white')
            canvas.paste(im, (0, 30))
            ImageDraw.Draw(canvas).text((5, 6), f'{end}: {name}', fill='black')
            images.append(canvas)
        contact = Image.new('RGB', (1450, sum(im.height for im in images)), 'white')
        top = 0
        for im in images:
            contact.paste(im, (0, top))
            top += im.height
        contact.save(folder / f'labels-standard-{i+1}.png')
        print(folder / f'labels-standard-{i+1}.png')

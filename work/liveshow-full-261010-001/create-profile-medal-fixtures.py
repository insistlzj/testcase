from pathlib import Path
from PIL import Image, ImageDraw

target = Path('work/liveshow-full-261010-001/user/test-fixtures')
target.mkdir(parents=True, exist_ok=True)
for number, color in enumerate(['#a7dbf2', '#f8be95', '#abd79a', '#d8b1ef', '#f2dc83', '#f3a8b6'], 1):
    canvas = Image.new('RGB', (96, 96), 'white')
    draw = ImageDraw.Draw(canvas)
    draw.ellipse((8, 8, 88, 88), fill=color, outline='black', width=3)
    draw.text((37, 40), f'PM{number}', fill='black')
    canvas.save(target / f'PM{number}.png')
print('Created six distinct PNG resources for prepared medal records; these files do not define business rules.')

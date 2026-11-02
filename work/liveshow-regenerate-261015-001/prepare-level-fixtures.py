from pathlib import Path
from PIL import Image, ImageDraw
import hashlib
import json

folder = Path('work/liveshow-regenerate-261015-001/admin/test-data/levels')
folder.mkdir(parents=True, exist_ok=True)
for name, color, label in [('level-A.jpg', '#c94040', 'A'), ('level-B.jpg', '#2866c7', 'B')]:
    image = Image.new('RGB', (640, 400), color)
    draw = ImageDraw.Draw(image)
    draw.rectangle((40, 40, 600, 360), outline='white', width=12)
    draw.text((300, 190), label, fill='white', stroke_width=2)
    image.save(folder / name, format='JPEG', quality=90)
(folder / 'not-image.jpg').write_text('This is plain text, not an image.\n', encoding='utf-8')
(folder / 'broken-image.jpg').write_bytes(bytes.fromhex('ffd8ffe000104a46494600010100000100010000'))
for name in ['level-A.jpg', 'level-B.jpg']:
    with Image.open(folder / name) as image:
        image.verify()
for name in ['not-image.jpg', 'broken-image.jpg']:
    try:
        with Image.open(folder / name) as image:
            image.verify()
    except (OSError, ValueError):
        pass
    else:
        raise AssertionError(name + ' must fail image decoding')
records = {p.name: hashlib.sha256(p.read_bytes()).hexdigest() for p in folder.glob('*.jpg')}
(folder / 'fixtures.json').write_text(json.dumps({'用途': '仅为本轮等级配置上传测试素材，不定义业务规则', 'SHA256': records}, ensure_ascii=False, indent=2) + '\n')
(folder / 'README.md').write_text('''# 等级配置测试素材

这是上传能力的测试素材，未上传至业务系统，也不定义业务规则。

- level-A.jpg、level-B.jpg：可解码且内容不同的 JPG，用于上传、更换和回退观察。
- not-image.jpg：扩展名为 JPG 的纯文本，用于非图片内容校验。
- broken-image.jpg：只有不完整 JPEG 头的数据，用于损坏图片校验。
- fixtures.json：素材实际字节的 SHA-256；由本轮准备脚本生成并校验解码结果。

仅准备本条用例前置明确涉及的类型和字段，不要求每条都配置四个Tab。编号只读用例只需已有等级；图片用例仅准备对应等级原图A及本次新素材；切换保留才准备两个目标Tab。需要保存门槛的用例，在目标Tab不足三级时通过“新增等级”补齐，一级0、二级100、三级300，其他已有等级按编号乘1000设置并保持递增、全部图片有效；保存后重新加载核对原快照。新增等级缺图用例记录原行数N及最高门槛，计算新增门槛为原最高门槛加1000并写入执行数据。每条独立恢复其必要准备。现有正式配置不是无需准备的固定值，上述测试数值也不是产品默认配置。
''', encoding='utf-8')
print(json.dumps({'已校验有效JPG': 2, '已校验无效图片样例': 2}, ensure_ascii=False))

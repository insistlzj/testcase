import hashlib
import json
import zipfile
from pathlib import Path

base = Path('work/liveshow-regenerate-261015-001')
repair = base / 'business-label-repair-261016'
record_path = base / 'current-export-delivery.json'
record = json.loads(record_path.read_text())
previous = json.loads((repair / 'previous-before-final-scan.json').read_text())
checked = json.loads((repair / 'case-preservation-check.json').read_text())
assert checked['状态'] == '通过' and checked['总用例数'] == 2604
sha = lambda data: hashlib.sha256(data).hexdigest()
encode = lambda value: (json.dumps(value, ensure_ascii=False, indent=2) + '\n').encode()
files = {}
objects = []
for item, end in zip(record['端'], ['user', 'guild', 'admin']):
    data = Path(item['业务JSON']).read_bytes()
    assert data == (base / end / 'final-testcases.json').read_bytes()
    assert sha(Path(item['工作簿']).read_bytes()) == item['工作簿SHA256']
    assert item['JSON回读差异'] == 0 and item['公式错误'] == 0
    label = {'user': '用户App', 'guild': '公会App', 'admin': '管理后台'}[end]
    files[f'业务用例/{label}.json'] = data
    sources = json.loads((base / end / 'independent-source-contracts.json').read_text())
    by_scene = {p['场景标识']: p for p in sources['场景契约']}
    for case in json.loads(data)['测试用例']:
        scene_id = next(x[3:] for x in case['备注'] if x.startswith('场景：SC-'))
        review = by_scene[scene_id].get('中文对象指代复核', {})
        if review.get('映射'):
            objects.append({'端': label, '用例编号': case['用例编号'], '场景标识': scene_id,
                            '对象对照': [{'准备文件代号': code, '本条中文指代': entry['名称']}
                                     for code, entry in review['映射'].items()]})
    for path in sorted((base / end / 'test-data').rglob('*')):
        if path.is_file() and '__pycache__' not in path.parts and path.suffix != '.pyc' and path.name != '.DS_Store':
            files[str(path)] = path.read_bytes()
files['业务用例/准备文件对象对照.json'] = encode({'用途': '只用于关联当前用例的中文指代与既有准备文件代号；实际账号、ID及执行值按准备文件填写，不是服务器已有数据或执行结果', '用例': objects})
files['使用说明.md'] = '''# 三端业务用例与准备文件

配套版本：用户App 053、公会App 045、管理后台 050。共2604条用例，均为“未测”。

本轮调整1811条用例的业务对象指代：简单场景用业务名称，多对象用明确中文编号；执行时独立取得的价格、余额和日期使用中文含义，不编造固定值。现有具体数值、实际ID、文件路径、密码样本及计算公式保持。

“业务用例”目录包含3份当前业务JSON。“准备文件对象对照.json”按用例编号连接中文名称与准备文件原代号；代号只辅助定位，不代表真实账号或ID。使用具体准备数据组时，以本条对象关系及准备文件分组为准。

解压保留目录结构。“work/liveshow-regenerate-261015-001/各端/test-data”与Excel备注中的相对路径一致，包含README、空执行模板、素材及所引用准备脚本。真实账号、记录ID及实时价格等请按相应README在测试环境准备并填写副本；虚构样例不代表已有服务器记录。

这是阶段性成果，原批次仍有生成缺口和业务待确认。未执行真实注册、审批、开播、送礼或退款等服务器操作；原有局部准备隔离保持。
'''.encode()
files['文件校验清单.json'] = encode({'配套版本': {'用户App': '053', '公会App': '045', '管理后台': '050'}, '文件': [{'路径': name, 'SHA256': sha(data), '字节数': len(data)} for name, data in files.items()]})
destination = Path('outputs/Luma Live-case/业务数据与准备文件-三端-261016-004.zip')
with zipfile.ZipFile(destination, 'x', zipfile.ZIP_DEFLATED) as package:
    for name, data in files.items():
        package.writestr(name, data)
with zipfile.ZipFile(destination) as package:
    assert package.testzip() is None and set(package.namelist()) == set(files)
    for name, data in files.items():
        assert package.read(name) == data
for key in ['本轮用户决定', '本轮新增准备隔离', '前置修复', '执行场景归组说明']:
    if key in previous:
        record[key] = previous[key]
record['本轮交付状态'] = '本轮中文对象指代修复完成；新版三端阶段性Excel、业务JSON及准备包已回读和预览核对；原完整批次仍未完成。'
record['对象指代修复'] = checked
record['规则变更'] = 'RCL-0086；默认业务名称及中文编号，必要时保留定位别名；不改JSON接口。'
record['数据包'] = {'路径': str(destination), 'SHA256': sha(destination.read_bytes()), '文件数': len(files), '说明': '3份业务JSON、按用例的对象定位对照及原样test-data；包括准备脚本，排除缓存。'}
archive_path = base / 'export-checkpoints/archive-map.json'
archive = json.loads(archive_path.read_text())
old_record_dir = base / 'export-checkpoints/261015-049'
old_record_dir.mkdir(parents=True, exist_ok=True)
old_record_path = old_record_dir / 'three-end-delivery-record.json'
with old_record_path.open('xb') as stream:
    stream.write((repair / 'previous-current-export-delivery.json').read_bytes())
for item in previous['端']:
    if item['工作簿'] in {entry['工作簿'] for entry in record['端']}:
        continue
    source = Path(item['工作簿'])
    data = source.read_bytes()
    assert sha(data) == item['工作簿SHA256']
    version = source.stem.rsplit('-', 1)[1]
    folder = base / 'export-checkpoints' / f'261015-{version}'
    folder.mkdir(parents=True, exist_ok=True)
    target = folder / source.name
    with target.open('xb') as stream:
        stream.write(data)
    assert sha(target.read_bytes()) == sha(data)
    archive['移动'].append({'原路径': str(source), '归档路径': str(target), 'SHA256': sha(data), '原因': '本轮中文对象指代修复053/045/050完成回读、公式、哈希与预览检查后归档上一版；业务JSON及源设计历史保留。'})
    source.unlink()
archive_path.write_bytes(encode(archive))
record_path.write_bytes(encode(record))
print(json.dumps({'数据包': record['数据包'], '旧工作簿归档数': 1}, ensure_ascii=False, indent=2))

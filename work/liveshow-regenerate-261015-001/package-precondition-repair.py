import hashlib
import json
import shutil
import zipfile
from pathlib import Path

base = Path('work/liveshow-regenerate-261015-001')
repair = base / 'precondition-repair-261016'
record_path = base / 'current-export-delivery.json'
record = json.loads(record_path.read_text())
previous = json.loads((repair / 'previous-export-delivery.json').read_text())
checked = json.loads((repair / 'case-preservation-check.json').read_text())
assert checked['状态'] == '通过'
digest = lambda data: hashlib.sha256(data).hexdigest()
files = {}
for item, end in zip(record['端'], ['user', 'guild', 'admin']):
    data = Path(item['业务JSON']).read_bytes()
    assert data == (base / end / 'final-testcases.json').read_bytes()
    assert digest(Path(item['工作簿']).read_bytes()) == item['工作簿SHA256']
    assert item['JSON回读差异'] == 0 and item['公式错误'] == 0
    label = {'user': '用户App', 'guild': '公会App', 'admin': '管理后台'}[end]
    files[f'业务用例/{label}.json'] = data
    for path in sorted((base / end / 'test-data').rglob('*')):
        if path.is_file() and '__pycache__' not in path.parts and path.suffix != '.pyc' and path.name != '.DS_Store':
            files[str(path)] = path.read_bytes()

readme = '''# 三端业务用例与准备文件

配套版本：用户App 052、公会App 044、管理后台 047。共2604条用例，均为“未测”。

本轮已修复1129条既有用例的前置条件；业务JSON保存在“业务用例”目录。正常准备流程、长数据及素材仍按每条用例的备注使用。

解压时保留目录结构。“work/liveshow-regenerate-261015-001/各端/test-data”与Excel备注中的相对路径一致，可以直接定位具体文件和数据组。准备目录包括README、空执行模板、测试素材及所引用的准备脚本。需要真实账号或记录ID的内容，请按相应README在测试环境准备并填写副本；虚构样例不是已存在的服务器记录。

这是阶段性成果，尚有未生成分支和业务待确认事项。没有执行真实注册、审批、开播、送礼、退款等服务器业务操作。两条等级字段缺失场景仍因准备方式未验证而隔离，未写成业务规则缺失，也未纳入这2604条。
'''
files['使用说明.md'] = readme.encode()
manifest = {'配套版本': {'用户App': '052', '公会App': '044', '管理后台': '047'},
            '文件': [{'路径': name, 'SHA256': digest(data), '字节数': len(data)} for name, data in files.items()]}
files['文件校验清单.json'] = (json.dumps(manifest, ensure_ascii=False, indent=2) + '\n').encode()
destination = Path('outputs/Luma Live-case/业务数据与准备文件-三端-261016-002.zip')
with zipfile.ZipFile(destination, 'x', zipfile.ZIP_DEFLATED) as package:
    for name, data in files.items():
        package.writestr(name, data)
with zipfile.ZipFile(destination) as package:
    assert package.testzip() is None
    assert set(package.namelist()) == set(files)
    for name, data in files.items():
        assert package.read(name) == data

for key in ['本轮用户决定', '本轮新增准备隔离']:
    record[key] = previous[key]
record['本轮交付状态'] = '前置条件修复完成；新版三端阶段性Excel、业务JSON及准备包已回读和预览核对；原完整批次尚未完成。'
record['前置修复'] = checked
record['执行场景归组说明'] = '按实际相同的准备和操作重新归组；分层后共同准备集合变化可能拆分或合并执行组，不新增业务用例。'
record['数据包'] = {'路径': str(destination), 'SHA256': digest(destination.read_bytes()), '文件数': len(files),
                 '说明': '3份业务JSON与可直接定位的完整test-data目录；包括所引用准备脚本，排除缓存文件。'}

# Archive only the three previous, verified, task-owned workbooks.
archive_path = base / 'export-checkpoints/archive-map.json'
archive = json.loads(archive_path.read_text())
old_record_dir = base / 'export-checkpoints/261015-051'
old_record_dir.mkdir(parents=True, exist_ok=True)
old_record_path = old_record_dir / 'three-end-delivery-record.json'
with old_record_path.open('xb') as stream:
    stream.write((repair / 'previous-export-delivery.json').read_bytes())
for item in previous['端']:
    source = Path(item['工作簿'])
    data = source.read_bytes()
    assert digest(data) == item['工作簿SHA256']
    version = source.stem.rsplit('-', 1)[1]
    folder = base / 'export-checkpoints' / f'261015-{version}'
    folder.mkdir(parents=True, exist_ok=True)
    target = folder / source.name
    with target.open('xb') as stream:
        stream.write(data)
    assert digest(target.read_bytes()) == digest(data)
    archive['移动'].append({'原路径': str(source), '归档路径': str(target), 'SHA256': digest(data),
                        '原因': '本轮前置修复新版052/044/047完成回读、公式、哈希及预览检查后归档上一版；业务JSON及源设计历史保留。'})
    source.unlink()
archive_path.write_text(json.dumps(archive, ensure_ascii=False, indent=2) + '\n')
record_path.write_text(json.dumps(record, ensure_ascii=False, indent=2) + '\n')
print(json.dumps({'数据包': record['数据包'], '旧工作簿归档数': 3}, ensure_ascii=False, indent=2))

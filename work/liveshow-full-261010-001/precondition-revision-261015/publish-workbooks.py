"""Merge artifact-authored cells while preserving the nine-sheet native package."""
import copy, datetime, hashlib, io, json, math, pathlib, posixpath, re, zipfile
import xml.etree.ElementTree as E

ROOT=pathlib.Path('/Users/geekonup/testcase')
FAMILY=ROOT/'work/liveshow-full-261010-001'
REV=FAMILY/'precondition-revision-261015'
MAIN='http://schemas.openxmlformats.org/spreadsheetml/2006/main'
OFFICE='http://schemas.openxmlformats.org/officeDocument/2006/relationships'
NS={'s':MAIN}
E.register_namespace('',MAIN);E.register_namespace('r',OFFICE)
def tag(name):return '{'+MAIN+'}'+name
def digest(data):return hashlib.sha256(data).hexdigest()
def read(path):return json.loads(path.read_text())
def dump(path,data):path.write_text(json.dumps(data,ensure_ascii=False,indent=2)+'\n')
def load(path):
    z=zipfile.ZipFile(path);strings=[]
    if 'xl/sharedStrings.xml' in z.namelist():
        strings=[''.join(n.itertext())for n in E.fromstring(z.read('xl/sharedStrings.xml'))]
    rels={r.get('Id'):r.get('Target')for r in E.fromstring(z.read('xl/_rels/workbook.xml.rels'))}
    sheets={}
    for s in E.fromstring(z.read('xl/workbook.xml')).find('s:sheets',NS):
        target=rels[s.get('{'+OFFICE+'}id')]
        part=target.lstrip('/') if target.startswith('/') else posixpath.normpath('xl/'+target)
        root=E.fromstring(z.read(part));cells={};nodes={};formulas={}
        for c in root.findall('s:sheetData/s:row/s:c',NS):
            ref=c.get('r');v=c.find('s:v',NS);value=v.text or '' if v is not None else ''
            if c.get('t')=='s':value=strings[int(value)]
            elif c.get('t')=='inlineStr':value=''.join(c.find('s:is',NS).itertext())
            cells[ref]=value;nodes[ref]=c
            f=c.find('s:f',NS)
            if f is not None:formulas[ref]=f.text
        sheets[s.get('name')]={'part':part,'root':root,'cells':cells,'nodes':nodes,'formulas':formulas}
    return z,sheets

def authored_cell(overlay,ref,style):
    c=copy.deepcopy(overlay['nodes'][ref]);c.set('s',style)
    if c.get('t')=='s':
        if c.find('s:f',NS)is not None:
            c.set('t','str');c.find('s:v',NS).text=overlay['cells'][ref]
        else:
            c[:]=[];c.set('t','inlineStr');E.SubElement(E.SubElement(c,tag('is')),tag('t')).text=overlay['cells'][ref]
    return c

def patch_cells(sheet,overlay,refs):
    data=sheet['root'].find('s:sheetData',NS);rows={int(r.get('r')):r for r in data}
    for ref in refs:
        n=int(re.search(r'\d+',ref)[0]);row=rows.get(n)
        if row is None:row=E.SubElement(data,tag('row'),{'r':str(n)});rows[n]=row
        old=next((c for c in row if c.get('r')==ref),None)
        new=authored_cell(overlay,ref,old.get('s','0')if old is not None else '0')
        if old is not None:row[list(row).index(old)]=new
        else:
            row.append(new);row[:]=sorted(row,key=lambda c:(len(re.match(r'[A-Z]+',c.get('r'))[0]),re.match(r'[A-Z]+',c.get('r'))[0]))

def serialize(root):return E.tostring(root,encoding='utf-8',xml_declaration=True)

authorization=read(REV/'export-authorization.json')
assert authorization['交付要求满足']is True
batch=read(FAMILY/'batch.json');reports=[]
for slug,end in [('user','用户App'),('guild','公会App'),('admin','管理后台')]:
    original=REV/'before/outputs/Luma Live-case'/(end+'-全部模块-261014-025.xlsx')
    active=ROOT/'outputs/Luma Live-case'/original.name
    assert digest(active.read_bytes())==digest(original.read_bytes()),'原交付在修订中发生变化'
    # Recheck every registered source/derived dependency immediately before publication.
    manifest=read(FAMILY/slug/'generation-input-manifest.json')
    for e in manifest['输入文件']:assert digest((ROOT/e['路径']).read_bytes())==e['SHA-256'],e['路径']
    expected=read(REV/(slug+'-expected.json'));source=read(FAMILY/slug/'final-testcases.json')
    z,sheets=load(original);oz,overlay=load(REV/(slug+'-overlay.xlsx'));changes={}
    last=expected['caseLast'];sLast=expected['sceneLast']
    detail=sheets['功能测试用例'];patch_cells(detail,overlay['功能测试用例'],[f'{col}{n}'for col in ['I','O','Q']for n in range(2,last+1)])
    for row in detail['root'].find('s:sheetData',NS):
        height=expected['detailHeights'].get(row.get('r'))
        if height is not None:row.set('ht',str(height));row.set('customHeight','1')
    patch_cells(sheets['执行队列'],overlay['执行队列'],[f'Q{n}'for n in range(2,last+1)])
    patch_cells(sheets['产品决策概览'],overlay['产品决策概览'],['B48','B49','B50','D48','D49'])
    patch_cells(sheets['20天执行计划'],overlay['20天执行计划'],['B43'])
    scene=sheets['执行场景'];data=scene['root'].find('s:sheetData',NS);oldRows=list(data);styles={}
    for row in oldRows[1:]:
        for c in row:styles.setdefault(re.match(r'[A-Z]+',c.get('r'))[0],c.get('s','0'))
    data[:]=[oldRows[0]]
    for n in range(2,sLast+1):
        row=E.SubElement(data,tag('row'),{'r':str(n),'ht':str(expected['sceneHeights'][n-2]),'customHeight':'1'})
        for col in 'ABCDEFGHIJKLMNO':row.append(authored_cell(overlay['执行场景'],f'{col}{n}',styles.get(col,'0')))
    for el in scene['root'].findall('s:dimension',NS)+scene['root'].findall('s:autoFilter',NS):el.set('ref',f'A1:O{sLast}')
    relpart=posixpath.dirname(scene['part'])+'/_rels/'+posixpath.basename(scene['part'])+'.rels'
    rels={r.get('Id'):r.get('Target')for r in E.fromstring(z.read(relpart))}
    for tp in scene['root'].findall('s:tableParts/s:tablePart',NS):
        target=rels[tp.get('{'+OFFICE+'}id')]
        part=target.lstrip('/')if target.startswith('/')else posixpath.normpath(posixpath.dirname(scene['part'])+'/'+target)
        table=E.fromstring(z.read(part));table.set('ref',f'A1:O{sLast}')
        af=table.find('s:autoFilter',NS)
        if af is not None:af.set('ref',f'A1:O{sLast}')
        changes[part]=serialize(table)
    for name in ['功能测试用例','执行队列','产品决策概览','20天执行计划','执行场景']:changes[sheets[name]['part']]=serialize(sheets[name]['root'])
    out=io.BytesIO()
    with zipfile.ZipFile(out,'w')as target:
        for info in z.infolist():
            value=changes.get(info.filename,z.read(info.filename))
            if info.filename.endswith('.rels'):value=value.replace(b'261014-025.xlsx',b'261015-001.xlsx')
            target.writestr(copy.copy(info),value)
    entry=next(e for e in batch['端任务']if e['端名']==end);output=ROOT/entry['工作簿'];assert not output.exists()
    dest=REV/(end+'-native-verified.xlsx');dest.write_bytes(out.getvalue())
    nz,current=load(dest);_,old=load(original)
    # Read back every formal field, not merely a sample or a hash.
    for n,item in enumerate(source['测试用例'],2):
        for i,(key,value)in enumerate(item.items(),1):
            col=chr(64+i)
            if key=='预期结果':value=value[0]
            elif isinstance(value,list):value='\n'.join(f'{j+1}. {v}'for j,v in enumerate(value))
            elif value is None:value=''
            assert current['功能测试用例']['cells'].get(f'{col}{n}','')==str(value),(slug,n,key)
    # Everything outside the authorized values, heights and scene table remains.
    assert list(current)==list(old)and len(current)==9
    for name,previous in old.items():
        if name=='执行场景':continue
        allowed={'功能测试用例':set('IOQ'),'执行队列':{'Q'},'产品决策概览':{'B48','B49','B50','D48','D49'},'20天执行计划':{'B43'}}.get(name,set())
        for ref,value in previous['cells'].items():
            if ref in allowed or re.match(r'[A-Z]+',ref)[0]in allowed:continue
            assert current[name]['cells'].get(ref,'')==value,(slug,name,ref,'无关内容改变')
        for ref,formula in previous['formulas'].items():
            if ref not in allowed:assert current[name]['formulas'].get(ref)==formula,(slug,name,ref,'无关公式改变')
        old_native=[serialize(c) for c in previous['root'] if c.tag not in [tag('sheetData'),tag('dimension')]]
        new_native=[serialize(c) for c in current[name]['root'] if c.tag not in [tag('sheetData'),tag('dimension')]]
        assert old_native==new_native,(slug,name,'原生功能改变')
    for name,d in current.items():
        for c in d['nodes'].values():assert c.get('t')!='e',(slug,name,c.get('r'),'公式错误')
    for ref,v in overlay['执行场景']['cells'].items():
        if int(re.search(r'\d+',ref)[0])==1:continue
        assert current['执行场景']['cells'].get(ref,'')==v,(slug,'执行场景',ref)
    for ref,f in overlay['执行场景']['formulas'].items():assert current['执行场景']['formulas'].get(ref)==f
    for n in range(2,sLast+1):
        assert current['执行场景']['cells']['L'+str(n)]=='未测'
        for col in 'IJK':assert float(current['执行场景']['cells'][col+str(n)])==0
    report=read(FAMILY/slug/'delivery-verification.json')
    report.update({'状态':'通过','JSON一致性差异数':0,'工作簿SHA256':digest(dest.read_bytes()),'候选SHA256':digest((FAMILY/slug/'candidate-testcases.json').read_bytes()),'执行场景核对':expected['review'],'检查时间':datetime.datetime.now(datetime.timezone.utc).isoformat(),'前置条件修订检查':{'源设计及JSON一致':True,'用例编号及步骤预期保持':True,'九表结构及无关原生功能保持':True,'执行场景逐单元格核对':True,'原计划检查点数保持':expected['计划检查点数']}})
    report['工作表']['执行场景']=f'A1:O{sLast}'
    with output.open('xb')as f:f.write(dest.read_bytes())
    dump(FAMILY/slug/'delivery-verification.json',report)
    reports.append({'端':end,'工作簿':str(output.relative_to(ROOT)),**expected['review'],'计划检查点':expected['计划检查点数'],'计划场景':expected['计划场景数'],'JSON差异':0,'公式错误':0})
    print(json.dumps(reports[-1],ensure_ascii=False))
dump(REV/'actual-workbook-check.json',reports)

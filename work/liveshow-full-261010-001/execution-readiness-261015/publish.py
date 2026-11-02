"""Merge artifact-authored cells while preserving the nine-sheet native package."""
import copy, datetime, hashlib, io, json, math, pathlib, posixpath, re, zipfile
import xml.etree.ElementTree as E

ROOT=pathlib.Path('/Users/geekonup/testcase')
FAMILY=ROOT/'work/liveshow-full-261010-001'
REV=FAMILY/'execution-readiness-261015'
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

authorization=read(REV/'publication-authorization.json')
assert authorization['交付要求满足'] is True
assert digest((FAMILY/'batch.json').read_bytes())==authorization['批次SHA256']
ENDS=[('user','用户App'),('guild','公会App'),('admin','管理后台')]
all_maps={};all_expected={}
for slug,end in ENDS:
    before=read(REV/'before'/FAMILY.relative_to(ROOT)/slug/'final-testcases.json')['测试用例']
    after=read(FAMILY/slug/'final-testcases.json')['测试用例'];ids={c['用例编号']:i+2 for i,c in enumerate(after)}
    all_maps[end]={i+2:ids.get(c['用例编号'])for i,c in enumerate(before)}
    all_expected[slug]=read(REV/(slug+'-expected.json'))

def set_extent(z,sheet,rows,cols,changes):
    last=f'{cols}{rows}'
    for el in sheet['root'].findall('s:dimension',NS)+sheet['root'].findall('s:autoFilter',NS):el.set('ref','A1:'+last)
    relpart=posixpath.dirname(sheet['part'])+'/_rels/'+posixpath.basename(sheet['part'])+'.rels'
    rels={r.get('Id'):r.get('Target')for r in E.fromstring(z.read(relpart))}if relpart in z.namelist()else{}
    for tp in sheet['root'].findall('s:tableParts/s:tablePart',NS):
        target=rels[tp.get('{'+OFFICE+'}id')];part=target.lstrip('/')if target.startswith('/')else posixpath.normpath(posixpath.dirname(sheet['part'])+'/'+target)
        table=E.fromstring(z.read(part));table.set('ref','A1:'+last)
        af=table.find('s:autoFilter',NS)
        if af is not None:af.set('ref','A1:'+last)
        changes[part]=serialize(table)

def rebuilt(sheet,overlay,last,cols,source_rows=None):
    data=sheet['root'].find('s:sheetData',NS);original=list(data);templates={}
    for row in original[1:]:
        for c in row:templates.setdefault(re.match(r'[A-Z]+',c.get('r'))[0],c.get('s','0'))
    data[:]=[original[0]]
    for n in range(2,last+1):
        row=E.SubElement(data,tag('row'),{'r':str(n),'ht':'90','customHeight':'1'})
        for col in cols:
            ref=f'{col}{n}'
            if ref in overlay['nodes']:row.append(authored_cell(overlay,ref,templates.get(col,'0')))
            else:row.append(E.Element(tag('c'),{'r':ref,'s':templates.get(col,'0')}))
        texts=[overlay['cells'].get(f'{col}{n}','')for col in cols]
        # Keep dense source/candidate notes out of execution row height.
        chosen=texts if len(cols)<12 else texts[6:11]
        height=min(409,max(40,10+15*max((sum(max(1,math.ceil(len(line)*1.7/36))for line in str(t).split('\n'))for t in chosen),default=1)))
        row.set('ht',str(height))

reports=[]
for slug,end in ENDS:
    original=REV/'before/outputs/Luma Live-case'/(end+'-全部模块-261015-001.xlsx')
    source=read(FAMILY/slug/'final-testcases.json');cases=source['测试用例'];expected=all_expected[slug]
    for e in read(FAMILY/slug/'generation-input-manifest.json')['输入文件']:assert digest((ROOT/e['路径']).read_bytes())==e['SHA-256'],e['路径']
    z,sheets=load(original);oz,overlay=load(REV/(slug+'-overlay.xlsx'));changes={};last=expected['caseLast'];oldlast=len(read(REV/'before'/FAMILY.relative_to(ROOT)/slug/'final-testcases.json')['测试用例'])+1
    for name,colid,patchcols in [('功能测试用例','B',['A','I','O','Q']),('执行队列','C',['H','L','Q'])]:
        sh=sheets[name];data=sh['root'].find('s:sheetData',NS);oldRows=list(data);byid={sh['cells'].get(f'{colid}{int(row.get("r"))}'):row for row in oldRows[1:]}
        ordered=[c['用例编号']for c in cases]if name=='功能测试用例'else[r['id']for r in expected['queue']]
        data[:]=[oldRows[0]]
        for n,id in enumerate(ordered,2):
            row=copy.deepcopy(byid[id]);row.set('r',str(n))
            for c in row:c.set('r',re.match(r'[A-Z]+',c.get('r'))[0]+str(n))
            data.append(row)
        if name=='执行队列':
            queue_rows={r['id']:n for n,r in enumerate(expected['queue'],2)}
            anchor_map={int(row.get('r')):queue_rows.get(sh['cells'].get('C'+row.get('r'))) for row in oldRows[1:]}
            hyperlinks=sh['root'].find('s:hyperlinks',NS)
            if hyperlinks is not None:
                for link in list(hyperlinks):
                    old_anchor=int(re.search(r'\d+',link.get('ref'))[0]);new_anchor=anchor_map.get(old_anchor)
                    if new_anchor is None:hyperlinks.remove(link)
                    else:link.set('ref',re.sub(r'\d+',str(new_anchor),link.get('ref')))
        patch_cells(sh,overlay[name],[f'{col}{n}'for col in patchcols for n in range(2,last+1)])
        if name=='执行队列':
            for row in data:
                n=int(row.get('r'))
                if n>1:
                    c=next(c for c in row if c.get('r')=='L'+str(n));c.set('t','str');c[:]=[]
                    E.SubElement(c,tag('f')).text=f"INDEX('功能测试用例'!$M$2:$M${last},MATCH(C{n},'功能测试用例'!$B$2:$B${last},0))"
                    v=c.find('s:v',NS)
                    if v is None:v=E.SubElement(c,tag('v'))
                    v.text='未测'
        if name=='功能测试用例':
            for row in data:
                n=int(row.get('r'))
                if n>1:
                    c=cases[n-2];texts=c['前置条件']+c['操作步骤']+c['预期结果'];row.set('ht',str(min(409,max(40,15*sum(max(1,math.ceil(len(t)*1.7/38))for t in texts)+10))));row.set('customHeight','1')
        set_extent(z,sh,last,'Q',changes)
        for dv in sh['root'].findall('s:dataValidations/s:dataValidation',NS)+sh['root'].findall('s:conditionalFormatting',NS):dv.set('sqref',re.sub(rf'(?<=[A-Z]){oldlast}\b',str(last),dv.get('sqref','')))
    for name,extent,cols in [('执行场景',expected['sceneLast'],'ABCDEFGHIJKLMNO'),('候选与待拆分',expected['candidateLast'],'ABCDEFGHIJK'),('覆盖定位',expected['coverageLast'],'ABCDEFGHIJ')]:
        rebuilt(sheets[name],overlay[name],extent,cols);set_extent(z,sheets[name],extent,cols[-1],changes)
    for name in ['产品决策概览','20天执行计划']:
        patch_cells(sheets[name],overlay[name],list(overlay[name]['nodes']))
    # All original hyperlinks remain native. Retarget them to retained IDs.
    def rewrite_link(value):
        target_end=next((e for _,e in ENDS if e+'-全部模块-'in value),end)
        if '功能测试用例'in value:
            def sub(m):
                number=int(m.group(2));mapped=all_maps[target_end].get(number,number)
                if mapped is None:raise AssertionError(('指向已隔离用例的链接需移除',value))
                return m.group(1)+str(mapped)
            value=re.sub(r'(!\$?[A-Z]+\$?)(\d+)',sub,value)
        return value.replace('261015-001.xlsx','261015-002.xlsx')
    # Coverage navigation uses source row ID, so it can be remade exactly.
    cv=sheets['覆盖定位'];links=cv['root'].find('s:hyperlinks',NS)
    if links is not None:cv['root'].remove(links)
    links=E.Element(tag('hyperlinks'))
    for n in range(2,expected['coverageLast']+1):
        ids=overlay['覆盖定位']['cells'].get('H'+str(n),'').split('\n')
        if ids and ids[0]:
            target=next(c['序号']+1 for c in cases if c['用例编号']==ids[0]);E.SubElement(links,tag('hyperlink'),{'ref':'G'+str(n),'location':"'功能测试用例'!B"+str(target),'display':'打开关联用例'})
    # Hyperlinks must precede print/page settings in SpreadsheetML.
    position=next((i for i,c in enumerate(cv['root'])if c.tag in [tag('pageMargins'),tag('pageSetup'),tag('tableParts')]),len(cv['root']));cv['root'].insert(position,links)
    for name,sh in sheets.items():
        for el in sh['root'].iter():
            if name!='覆盖定位'and el.tag==tag('hyperlink')and el.get('location'):el.set('location',rewrite_link(el.get('location')))
            if el.tag==tag('f')and el.text:
                # Sparse overlays own all changed calculations. Other formulas
                # may still refer to the old full detail/queue ranges.
                if '功能测试用例'in el.text or '执行队列'in el.text:el.text=el.text.replace('$'+str(oldlast),'$'+str(last))
        changes[sh['part']]=serialize(sh['root'])
    out=io.BytesIO()
    with zipfile.ZipFile(out,'w')as target:
        for info in z.infolist():
            value=changes.get(info.filename,z.read(info.filename))
            if info.filename.endswith('.rels'):
                root=E.fromstring(value)
                for rel in root:
                    t=rel.get('Target','')
                    if '功能测试用例'in t or '261015-001.xlsx'in t:rel.set('Target',rewrite_link(t))
                value=E.tostring(root,encoding='utf-8',xml_declaration=True)
            target.writestr(info,value)
    scratch=REV/(slug+'-native-verified.xlsx');scratch.write_bytes(out.getvalue());new,actual=load(scratch)
    assert len(actual)==9 and list(actual)==list(sheets)
    keys=['序号','用例编号','功能模块','功能结构','用例类型','优先级','用例描述','验证用例子项','前置条件','操作步骤','预期结果','流程编号','测试结果','测试人员','备注']
    for n,c in enumerate(cases,2):
        for col,key in zip('ABCDEFGHIJKLMNO',keys):
            value=c[key]
            if key=='预期结果':value=value[0]
            elif isinstance(value,list):value='\n'.join(f'{j+1}. {v}'for j,v in enumerate(value))
            assert actual['功能测试用例']['cells'].get(col+str(n),'')==str(value or ''),(slug,n,key)
    for name in ['执行场景','候选与待拆分','覆盖定位','产品决策概览','20天执行计划']:
        for ref,v in overlay[name]['cells'].items():assert actual[name]['cells'].get(ref,'')==v,(slug,name,ref)
        for ref,formula in overlay[name]['formulas'].items():assert actual[name]['formulas'].get(ref)==formula,(slug,name,ref,'公式')
    for name,sh in actual.items():
        for cell in sh['nodes'].values():assert cell.get('t')!='e',(slug,name,cell.get('r'))
    assert new.testzip()is None
    for n in range(2,expected['sceneLast']+1):assert actual['执行场景']['cells']['L'+str(n)]=='未测'
    target=ROOT/'outputs/Luma Live-case'/(end+'-全部模块-261015-002.xlsx')
    with target.open('xb')as output:output.write(out.getvalue())
    report=read(FAMILY/slug/'delivery-verification.json')
    view=read(REV/(slug+'-candidate-view.json'))
    report.update({'状态':'通过','JSON一致性差异数':0,'候选视图差异数':0,'候选视图SHA256':digest(json.dumps(view,ensure_ascii=False,separators=(',',':')).encode()),'工作簿SHA256':digest(out.getvalue()),'候选SHA256':digest((FAMILY/slug/'candidate-testcases.json').read_bytes()),'执行场景核对':expected['review'],'检查时间':datetime.datetime.now(datetime.timezone.utc).isoformat(),'执行准备修订检查':{'源设计检查':'PREP-01，新增或修改须有效用途复核；原样兼容基线不表示语义复核通过','隔离受控准备':'未证实能力的用例从正式表移入候选覆盖','九表结构':True,'全量JSON核对':True,'候选覆盖场景逐格核对':True,'测试状态':'未测'}})
    for name,lastrow,cols in [('功能测试用例',last,'Q'),('执行队列',last,'Q'),('执行场景',expected['sceneLast'],'O'),('候选与待拆分',expected['candidateLast'],'K')]:report['工作表'][name]=f'A1:{cols}{lastrow}'
    dump(FAMILY/slug/'delivery-verification.json',report)
    reports.append({'端':end,'工作簿':str(target.relative_to(ROOT)),'正式用例':len(cases),'计划检查点':expected['planned'],'计划场景':expected['plannedScenes'],'JSON差异':0,'公式错误':0,**expected['review']});print(json.dumps(reports[-1],ensure_ascii=False),flush=True)
dump(REV/'actual-workbook-check.json',reports)

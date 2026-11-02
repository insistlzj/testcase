import json,zipfile,xml.etree.ElementTree as E,hashlib,pathlib,re,datetime,functools
base=pathlib.Path('work/liveshow-full-261010-001'); rev=base/'readability'
read=lambda p:json.loads(pathlib.Path(p).read_text())
save=lambda p,j:pathlib.Path(p).write_text(json.dumps(j,ensure_ascii=False,indent=2)+'\n')
sha=lambda p:hashlib.sha256(pathlib.Path(p).read_bytes()).hexdigest()
ns={'s':'http://schemas.openxmlformats.org/spreadsheetml/2006/main'}
@functools.lru_cache(maxsize=12)
def workbook(p):
 z=zipfile.ZipFile(p); strings=[]
 if 'xl/sharedStrings.xml' in z.namelist():strings=[''.join(n.itertext()) for n in E.fromstring(z.read('xl/sharedStrings.xml'))]
 rels={r.get('Id'):r.get('Target') for r in E.fromstring(z.read('xl/_rels/workbook.xml.rels'))}
 sheets={}
 for s in E.fromstring(z.read('xl/workbook.xml')).find('s:sheets',ns):
  target=rels[s.get('{http://schemas.openxmlformats.org/officeDocument/2006/relationships}id')]; part=target.lstrip('/') if target.startswith('/') else 'xl/'+target
  root=E.fromstring(z.read(part));cells={};formulas={}
  for c in root.findall('.//s:sheetData/s:row/s:c',ns):
   assert c.get('t')!='e',(p,c.get('r'),E.tostring(c))
   v=c.find('s:v',ns); val='' if v is None else (v.text or '')
   if c.get('t')=='s':val=strings[int(val)]
   elif c.get('t')=='inlineStr':val=''.join(c.find('s:is',ns).itertext())
   cells[c.get('r')]=val
   f=c.find('s:f',ns)
   if f is not None:formulas[c.get('r')]=f.text
  sheets[s.get('name')]=(root,cells,formulas,part)
 return z,sheets
def cell(cells,a):return str(cells.get(a,''))
def field(v,k):
 if k=='说明':return '正式用例；执行状态见“测试结果”列。'
 if isinstance(v,list):
  if k=='预期结果' and len(v)==1:return v[0]
  return '\n'.join(f'{chr(65+i) if k=="可选方案" else i+1}. {s}' for i,s in enumerate(v))
 return '' if v is None else str(v)
plan=read(rev/'revision.json');reports=[]
for item in plan['端']:
 slug=item['slug'];task=pathlib.Path(item['task']);model=read(rev/slug/'navigation-model.json');z,sheets=workbook(item['工作簿']);oz,old=workbook(rev/'before'/slug/'original.xlsx');data=read(task/'final-testcases.json')
 assert list(sheets)==['产品决策概览','功能测试用例','需求待确认','候选与待拆分','覆盖定位','跨端流程']
 for name,key,width in [('功能测试用例','测试用例',16),('需求待确认','需求待确认',20)]:
  root,cells,forms,part=sheets[name];headers=[cell(cells,f'{chr(65+i)}1') for i in range(width)]
  for row,obj in enumerate(data[key],2):
   for i,k in enumerate(headers):
    a=f'{chr(65+i)}{row}';assert cell(cells,a)==field(obj.get(k),k),(slug,name,a,cell(cells,a),field(obj.get(k),k))
  assert root.find('s:dataValidations',ns) is not None
  assert root.find('s:tableParts',ns) is not None
 # Every candidate cell and pending cell is preserved, including empty trailing rows.
 for name in ['候选与待拆分','需求待确认']:
  for a in set(old[name][1])|set(sheets[name][1]):assert cell(old[name][1],a)==cell(sheets[name][1],a),(slug,name,a)
 pane=sheets['功能测试用例'][0].find('s:sheetViews/s:sheetView/s:pane',ns)
 assert pane.get('xSplit')=='4' and pane.get('ySplit')=='1',E.tostring(pane)
 hidden={int(c.get('min')) for c in sheets['功能测试用例'][0].find('s:cols',ns) if c.get('hidden')=='1'};assert hidden=={12,15,16}
 for name,rows,linkcol in [('覆盖定位',model['coverageRows'],'G'),('跨端流程',model['flowRows'],'J')]:
  root,cells,forms,part=sheets[name]
  for row,values in enumerate(rows,2):
   for i,value in enumerate(values):assert cell(cells,f'{chr(65+i)}{row}')==str(value),(slug,name,row,i)
  assert root.find('s:tableParts',ns) is not None
  links=root.find('s:hyperlinks',ns);expected=sum(bool(r[6] if name=='覆盖定位' else r[9]) for r in rows);assert len(links)==expected
 # Verify all native links, including overview module and quick navigation.
 for name,(root,cells,forms,part) in sheets.items():
  links=root.find('s:hyperlinks',ns)
  if links is None:continue
  relpart=str(pathlib.PurePosixPath(part).parent/'_rels'/(pathlib.PurePosixPath(part).name+'.rels'))
  rels={r.get('Id'):r.get('Target') for r in E.fromstring(z.read(relpart))} if relpart in z.namelist() else {}
  for link in links:
   a=link.get('ref');assert cell(cells,a)==link.get('display')
   address=link.get('location');other=sheets
   if address is None:
    target=rels[link.get('{http://schemas.openxmlformats.org/officeDocument/2006/relationships}id')];filename,address=target.split('#',1);_,other=workbook(pathlib.Path(item['工作簿']).parent/filename)
   sn,ca=address.rsplit('!',1);sn=sn.strip("'");assert sn in other and cell(other[sn][1],ca)
   if name=='跨端流程':assert cell(other[sn][1],ca)==cell(cells,'H'+re.search(r'\d+',a)[0])
 overview=sheets['产品决策概览'][1]
 for i,module in enumerate(model['modules'],21):
  assert int(cell(overview,f'B{i}'))==sum(c['功能模块']==module for c in data['测试用例'])
  assert int(cell(overview,f'C{i}'))==sum(c['功能模块']==module and c['优先级']=='P1' for c in data['测试用例'])
 for col,status in zip('EFGH',['已覆盖','部分覆盖','未覆盖','待确认']):assert int(cell(overview,col+'21'))==sum(r[0]==status for r in model['coverageRows'])
 report=read(rev/'before'/slug/'delivery-verification.json');report.update({'工作簿SHA256':sha(item['工作簿']),'候选SHA256':sha(task/'candidate-testcases.json'),'检查时间':datetime.datetime.now(datetime.timezone.utc).isoformat(),'阅读修订检查':'全量JSON及候选单元格、导航目标、统计缓存、冻结、收起列、下拉、过滤表、公式错误均通过'})
 report['工作表'].update({'产品决策概览':f'A1:H{model["overviewEnd"]}','覆盖定位':f'A1:J{len(model["coverageRows"])+1}','跨端流程':f'A1:J{len(model["flowRows"])+1}'})
 save(task/'delivery-verification.json',report);reports.append({'端':item['name'],'状态':'通过','正文条数':len(data['测试用例']),'工作簿SHA256':report['工作簿SHA256'],'公式错误数':0})
save(rev/'actual-workbook-check.json',reports)
batch=read(base/'batch.json')
for item in plan['端']:
 next(e for e in batch['端任务'] if e['端名']==item['name'])['工作簿']=item['工作簿']
save(base/'batch.json',batch)
print(json.dumps(reports,ensure_ascii=False))

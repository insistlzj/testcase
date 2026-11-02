import pathlib,json,sys,runpy,zipfile,io,copy,hashlib,datetime,re,math
root=pathlib.Path('/Users/geekonup/testcase');revision=root/'work/liveshow-full-261010-001/execution-granularity'
sys.argv=['helper','noop'];helper=runpy.run_path('/private/tmp/luma-20day-excel/workbook-helper.py');load=helper['load'];links=helper['native_links'];ns=helper['ns']
stats=[]
for slug,end in [('user','用户App'),('guild','公会App'),('admin','管理后台')]:
 file=revision/(end+'-全部模块-261014-024.xlsx');old=revision/'backups'/(end+'-全部模块-261014-023.xlsx')
 # Preserve external cross-end navigation under the new version names.
 z,sheets=load(file);out=io.BytesIO();scene=sheets['执行场景'];rowchanges={}
 for row in scene['root'].findall('s:sheetData/s:row',ns):
  n=int(row.get('r'))
  if n==1:continue
  widths=[23,16,26,9,38,38,60];lengths=[]
  for index,width in enumerate(widths):
   text=scene['cells'].get(chr(65+index)+str(n),'')
   lengths.append(sum(max(1,math.ceil(sum(2 if ord(c)>127 else 1 for c in part)/(width*.92)))for part in text.split('\n')))
  row.set('ht',str(min(409,max(40,max(lengths)*15+10))));row.set('customHeight','1')
 rowchanges[scene['part']]=helper['E'].tostring(scene['root'],encoding='utf-8',xml_declaration=True)
 with zipfile.ZipFile(out,'w') as target:
  for info in z.infolist():
   value=rowchanges.get(info.filename,z.read(info.filename))
   if info.filename.endswith('.rels'):value=value.replace(b'261014-023.xlsx',b'261014-024.xlsx')
   target.writestr(copy.copy(info),value)
 file.write_bytes(out.getvalue());z,current=load(file);oz,previous=load(old)
 source=json.loads((root/'work/liveshow-full-261010-001'/slug/'final-testcases.json').read_text())
 for name,key,count in [('功能测试用例','测试用例',15),('需求待确认','需求待确认',20)]:
  cells=current[name]['cells'];headers=[cells.get(chr(65+i)+'1','') for i in range(count)]
  for row,item in enumerate(source[key],2):
   for col,header in enumerate(headers):
    value=item.get(header,'')
    if header=='预期结果' and len(value)==1:value=value[0]
    elif isinstance(value,list):value='\n'.join(f'{chr(65+i) if header=="可选方案" else i+1}. {v}'for i,v in enumerate(value))
    elif value is None:value=''
    assert cells.get(chr(65+col)+str(row),'')==str(value),(end,name,row,header,'与JSON不一致')
 assert len(current)==9 and set(current)-set(previous)=={'执行场景'}
 for name,d in previous.items():
  allowed={'产品决策概览':{'A13'},'20天执行计划':{'B9','C9'}}.get(name,set())
  for cell,value in d['cells'].items():
   if cell not in allowed:assert current[name]['cells'].get(cell,'')==value,(end,name,cell,'原内容变化')
  for cell,f in d['formulas'].items():assert current[name]['formulas'].get(cell)==f,(end,name,cell,'原公式变化')
  oldlinks=links(d['root'],oz,d['part']);newlinks=links(current[name]['root'],z,current[name]['part'])
  for cell,dest in oldlinks.items():assert newlinks.get(cell)==dest.replace('261014-023.xlsx','261014-024.xlsx'),(end,name,cell,'原导航变化')
  for tag in ['dataValidations','mergeCells']:
   a=d['root'].find('s:'+tag,ns);b=current[name]['root'].find('s:'+tag,ns)
   if a is not None:
    norm=lambda r:[(c.tag,dict(c.attrib),[(n.tag,n.text)for n in c])for c in r]
    assert all(item in norm(b) for item in norm(a)),(end,name,tag)
  a=d['root'].find('s:sheetViews/s:sheetView/s:pane',ns);b=current[name]['root'].find('s:sheetViews/s:sheetView/s:pane',ns)
  if a is not None:assert a.attrib==b.attrib,(end,name,'冻结变化')
  for col in d['root'].findall('s:cols/s:col',ns):
   if col.get('hidden')=='1':assert any(c.get('hidden')=='1' and c.get('min')==col.get('min') and c.get('max')==col.get('max') for c in current[name]['root'].findall('s:cols/s:col',ns)),(end,name,'隐藏列变化')
 for name,d in current.items():
  for cell in d['root'].findall('.//s:sheetData/s:row/s:c',ns):assert cell.get('t')!='e',(end,name,cell.get('r'),'公式错误')
 report=json.loads((revision/(slug+'-delivery-verification.json')).read_text());report['工作簿SHA256']=hashlib.sha256(file.read_bytes()).hexdigest();report['执行组织原生检查']='原八表内容、公式、导航、数据验证、冻结和隐藏列保持；无公式错误；跨端链接已指向024'
 (revision/(slug+'-delivery-verification.json')).write_text(json.dumps(report,ensure_ascii=False,indent=2)+'\n')
 stats.append({'端':end,**report['执行场景核对'],'旧数据变化':0,'公式错误':0})
assert sum(s['验证点数']for s in stats)==5024 and sum(s['执行场景数']for s in stats)==4170
(revision/'revision-verification.json').write_text(json.dumps({'状态':'工作簿检查通过，批次检查待执行','检查时间':datetime.datetime.now(datetime.timezone.utc).isoformat(),'三端':stats,'原计划检查点数':903,'未执行产品测试':True},ensure_ascii=False,indent=2)+'\n')
for slug,end in [('user','用户App'),('guild','公会App'),('admin','管理后台')]:
 file=revision/(end+'-全部模块-261014-024.xlsx');dest=root/'outputs/Luma Live-case'/file.name
 assert (root/'outputs/Luma Live-case'/(end+'-全部模块-261014-023.xlsx')).read_bytes()==(revision/'backups'/(end+'-全部模块-261014-023.xlsx')).read_bytes(),'编辑期间源工作簿变化'
 assert not dest.exists();dest.write_bytes(file.read_bytes())
 task=root/'work/liveshow-full-261010-001'/slug
 (revision/'backups'/(slug+'-delivery-verification.json')).write_bytes((task/'delivery-verification.json').read_bytes())
 (task/'delivery-verification.json').write_bytes((revision/(slug+'-delivery-verification.json')).read_bytes())
batch=root/'work/liveshow-full-261010-001/batch.json';data=json.loads(batch.read_text());(revision/'backups/batch.json').write_bytes(batch.read_bytes())
for entry in data['端任务']:entry['工作簿']=entry['工作簿'].replace('261014-023.xlsx','261014-024.xlsx')
batch.write_text(json.dumps(data,ensure_ascii=False,indent=2)+'\n')
print(json.dumps(stats,ensure_ascii=False))

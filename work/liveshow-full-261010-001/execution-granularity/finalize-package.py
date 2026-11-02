import pathlib,json,sys,runpy,zipfile,io,copy,hashlib,math,datetime
root=pathlib.Path('/Users/geekonup/testcase');folder=root/'work/liveshow-full-261010-001/execution-granularity'
sys.argv=['helper','noop'];h=runpy.run_path('/private/tmp/luma-20day-excel/workbook-helper.py');load=h['load'];E=h['E'];ns=h['ns'];main=h['main'];checks=[]
for slug,end in [('user','用户App'),('guild','公会App'),('admin','管理后台')]:
 old=root/'outputs/Luma Live-case'/(end+'-全部模块-261014-024.xlsx');z,sheets=load(old)
 _,overlay=load(folder/(slug+'-view-overlay.xlsx'));expected=json.loads((folder/(slug+'-expected.json')).read_text());scene=sheets['执行场景'];cells=scene['cells']
 for index,row in enumerate(expected['rows'],2):assert overlay['执行场景']['cells']['F'+str(index)]==row[5]
 for row in scene['root'].findall('s:sheetData/s:row',ns):
  n=int(row.get('r'))
  if n==1:continue
  cell=next(c for c in row if c.get('r')=='F'+str(n));cell[:]=[];cell.set('t','inlineStr');E.SubElement(E.SubElement(cell,'{'+main+'}is'),'{'+main+'}t').text=overlay['执行场景']['cells']['F'+str(n)]
  cells['F'+str(n)]=overlay['执行场景']['cells']['F'+str(n)]
  widths=[23,16,26,9,38,38,60];lines=[]
  for index,width in enumerate(widths):lines.append(sum(max(1,math.ceil(sum(2 if ord(c)>127 else 1 for c in text)/(width*.92)))for text in cells.get(chr(65+index)+str(n),'').split('\n')))
  row.set('ht',str(min(409,max(40,max(lines)*15+10))));row.set('customHeight','1')
 modified=E.tostring(scene['root'],encoding='utf-8',xml_declaration=True);out=io.BytesIO()
 with zipfile.ZipFile(out,'w') as target:
  for info in z.infolist():
   content=modified if info.filename==scene['part'] else z.read(info.filename)
   if info.filename.endswith('.rels'):content=content.replace(b'261014-024.xlsx',b'261014-025.xlsx')
   target.writestr(copy.copy(info),content)
 final=folder/(end+'-全部模块-261014-025.xlsx');final.write_bytes(out.getvalue());newz,new=load(final);detail=new['功能测试用例']['cells'];saved=new['执行场景']
 for index,values in enumerate(expected['rows'],2):
  for col,value in enumerate(values[:8]):assert saved['cells'][chr(65+col)+str(index)]==str(value),(end,index,col)
  assert saved['cells']['L'+str(index)]=='未测'
  for col,f in enumerate(expected['formulas'][index-2],8):assert saved['formulas'][chr(65+col)+str(index)]==f[1:]
  assert saved['cells']['F'+str(index)],'只读场景不得显示空操作'
 mapping=dict(expected['map'])
 for row in range(2,len(mapping)+2):assert detail['Q'+str(row)]==mapping[detail['B'+str(row)]]
 for name,data in sheets.items():
  if name!='执行场景':assert new[name]['cells']==data['cells'] and new[name]['formulas']==data['formulas'],(end,name,'原内容变化')
 for name,data in new.items():
  for c in data['root'].findall('.//s:sheetData/s:row/s:c',ns):assert c.get('t')!='e',(end,name,c.get('r'),'公式错误')
 report=json.loads((root/'work/liveshow-full-261010-001'/slug/'delivery-verification.json').read_text());report['执行场景核对']=expected['review'];report['工作簿SHA256']=hashlib.sha256(final.read_bytes()).hexdigest();report['检查时间']=datetime.datetime.now(datetime.timezone.utc).isoformat();report['执行视图显示核对']='场景全量编号、共享步骤、检查点和结果公式逐格核对；只读场景无空操作；行高按正文调整；原八表保持'
 destination=root/'outputs/Luma Live-case'/final.name;assert not destination.exists();destination.write_bytes(final.read_bytes())
 (root/'work/liveshow-full-261010-001'/slug/'delivery-verification.json').write_text(json.dumps(report,ensure_ascii=False,indent=2)+'\n');(folder/(slug+'-delivery-verification.json')).write_text(json.dumps(report,ensure_ascii=False,indent=2)+'\n')
 checks.append({'端':end,**expected['review'],'公式错误':0,'所有场景有操作或查看步骤':True})
batch=root/'work/liveshow-full-261010-001/batch.json';d=json.loads(batch.read_text())
for entry in d['端任务']:entry['工作簿']=entry['工作簿'].replace('261014-024.xlsx','261014-025.xlsx')
batch.write_text(json.dumps(d,ensure_ascii=False,indent=2)+'\n');(folder/'final-view-verification.json').write_text(json.dumps(checks,ensure_ascii=False,indent=2)+'\n');print(json.dumps(checks,ensure_ascii=False))

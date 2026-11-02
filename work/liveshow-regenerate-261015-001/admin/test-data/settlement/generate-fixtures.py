"""准备导入文件；不连接业务系统，不证明账号存在或导入成功。"""
import argparse,csv,json,hashlib
from pathlib import Path

def write_set(folder,kind,columns,valid,invalid):
 import openpyxl,xlwt
 folder.mkdir(parents=True,exist_ok=True)
 for name,rows in [('valid',valid),('invalid-id',invalid)]:
  stem=folder/f'{kind}-{name}'
  with stem.with_suffix('.csv').open('w',encoding='utf-8-sig',newline='') as f:csv.writer(f).writerows([columns,*rows])
  w=openpyxl.Workbook();s=w.active;s.title='导入数据'
  for row in [columns,*rows]:s.append(row)
  w.save(stem.with_suffix('.xlsx'))
  w=xlwt.Workbook();s=w.add_sheet('导入数据')
  for i,row in enumerate([columns,*rows]):
   for j,value in enumerate(row):s.write(i,j,value)
  w.save(str(stem.with_suffix('.xls')))

def main():
 p=argparse.ArgumentParser(description=__doc__);p.add_argument('config',type=Path);p.add_argument('output',type=Path);p.add_argument('--sample',action='store_true',help='仅生成虚构样例，禁止直接当作环境账号');a=p.parse_args()
 c=json.loads(a.config.read_text());assert c['数据性质']==('虚构样例，执行前必须替换' if a.sample else '已从当前测试环境逐项核对')
 assert not a.output.exists(),'为保留原文件，请使用新的输出目录'
 names=['host','guild'];required={'host':['主播名称','主播ID','公会名称','公会ID','分成金额'],'guild':['公会名称','公会ID','分成金额(USD)']}
 for kind in names:
  spec=c[kind];assert spec['列名']==required[kind];assert len(spec['明细'])==2
  rows=spec['明细'];idcol=1;amountcol=len(required[kind])-1
  assert len({str(r[idcol]) for r in rows})==2
  assert [r[amountcol] for r in rows]==[10,20]
  assert all(len(r)==len(required[kind]) and all(str(v).strip() for v in r) for r in rows)
  bad=spec['已核对不存在的ID'];assert str(bad).strip() and str(bad) not in {str(r[idcol]) for r in rows}
  invalid=[list(r) for r in rows];invalid[1][idcol]=str(bad)
  write_set(a.output,kind,spec['列名'],rows,invalid)
 a.output.joinpath('data-status.json').write_text(json.dumps({'数据性质':c['数据性质'],'导入已执行':False,'说明':'有效性以测试前在账户余额页面核对的实际ID为前提；不验证服务端','文件SHA256':{f.name:hashlib.sha256(f.read_bytes()).hexdigest() for f in sorted(a.output.iterdir()) if f.is_file()}},ensure_ascii=False,indent=2)+'\n')
 print('已生成12个文件；未执行任何业务导入')
if __name__=='__main__':main()

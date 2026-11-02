from pathlib import Path
import json,openpyxl
f=Path('work/liveshow-full-261010-001');r=f/'execution-readiness-261015'
for slug,end in [('user','用户App'),('guild','公会App'),('admin','管理后台')]:
 w=openpyxl.load_workbook(r/'before/outputs/Luma Live-case'/(end+'-全部模块-261015-001.xlsx'),read_only=True,data_only=False)
 out={s.title:[list(row)for row in s.values]for s in w};w.close()
 (r/(slug+'-native.json')).write_text(json.dumps(out,ensure_ascii=False,indent=2)+'\n')

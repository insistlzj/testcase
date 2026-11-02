import fs from 'node:fs/promises';
import {collectScopeEvidence} from '../../../scripts/liveshow-scope-evidence.mjs';
import {readAnnotations} from '../../../scripts/evidence-discovery.mjs';

const report=[];
for(const [end,file] of [['用户App','user'],['公会App','guild'],['管理后台','admin']]){
 const evidence=await collectScopeEvidence(process.cwd(),end);
 const annotations=readAnnotations(await fs.readFile(`liveshow-proto/prototype/annotations/${file}.js`,'utf8'));
 const results=[];
 for(const element of evidence.elements){
  const pages=element.关联视图||[];
  const content=pages.flatMap(page=>(annotations[page]?.sections||[]).flatMap(section=>section.d||[])).join('\n');
  const label=String(element.名称||'').trim().replace(/\s+/gu,' ');
  if(!label||label.length>75||/^(?:×|关闭|返回|确定|取消|更多|查看|保存|编辑|删除|提交)$/u.test(label))continue;
  if(!content.includes(label))results.push({页面:element.页面,视图:pages,文件:element.文件,行号:element.行号,名称:label,定位:element.定位,说明:'本页批注未逐字出现此控件；须核对页面文本、交互和业务去向，不能自动判定为缺失需求。'});
 }
 report.push({端:end,控件数:evidence.elements.length,需要人工确认标签数:results.length,逐项:results});
}
await fs.writeFile('work/liveshow-full-261008-001/basis/control-review.json',JSON.stringify({schemaVersion:'1.0',说明:'仅提示当前控件标签与结构化批注未逐字匹配，不等于需求缺失或正式用例',端:report},null,2)+'\n',{flag:'wx'});
for(const r of report)console.log(JSON.stringify({端:r.端,控件:r.控件数,待核对标签:r.需要人工确认标签数,样例:r.逐项.slice(0,8).map(x=>[x.页面,x.名称])}));

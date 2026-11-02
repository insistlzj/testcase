import fs from 'node:fs/promises';
import path from 'node:path';
import assert from 'node:assert/strict';
import vm from 'node:vm';
import { collectScopeEvidence } from '../../../scripts/liveshow-scope-evidence.mjs';
import { readAnnotations, hash } from '../../../scripts/evidence-discovery.mjs';
import { extractPrototypeDirectory } from '../../../scripts/prototype-directory.mjs';

const root=path.resolve(import.meta.dirname,'../../..');
const project='liveshow-proto';
const endFiles=[['用户App','user','01-用户主播App-项目需求清单.md'],['公会App','guild','02-公会App-项目需求清单.md'],['管理后台','admin','03-管理后台-项目需求清单.md']];
const read=file=>fs.readFile(path.join(root,file),'utf8');
const save=(name,data)=>fs.writeFile(path.join(import.meta.dirname,name),JSON.stringify(data,null,2)+'\n');
const index=await read(`${project}/prototype/index.html`);
const directory=extractPrototypeDirectory(index,`${project}/prototype/index.html`);
const annotations=[],controls=[],pages=[];
const semanticIssues=[];
for(const [endName,slug,contextName] of endFiles){
  const annotationPath=`${project}/prototype/annotations/${slug}.js`;
  const annotationText=await read(annotationPath), annotation=readAnnotations(annotationText);
  const literals=new Map();
  for(const match of annotationText.matchAll(/"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'/gu)){
    const value=vm.runInNewContext(match[0]);
    if(!literals.has(value))literals.set(value,[]);
    literals.get(value).push(annotationText.slice(0,match.index).split('\n').length);
  }
  const contextPath=`${project}/context/${contextName}`,context=await read(contextPath),lines=context.split(/\r?\n/);
  const evidence=await collectScopeEvidence(root,endName);
  for(const [key,value] of Object.entries(annotation))for(const [si,section] of (value.sections||[]).entries())for(const [ri,text] of (section.d||[]).entries()){
    const matches=lines.flatMap((line,i)=>line.includes(text)?[{路径:contextPath,行:i+1,原文:line}]:[]);
    let disposition='已同步',explanation='当前批注完整原文在当前 context 保留；状态标签按原文复核';
    if(key==='live-room.html'&&text.includes('x1、x10、x100 的长期平均返还比例')){
      const i=lines.findIndex(line=>line.startsWith('[系统概要优先]')&&line.includes('礼物1、礼物2、礼物3'));
      assert.ok(i>=0,'返还率来源冲突缺少概要覆盖');
      matches.push({路径:contextPath,行:i+1,原文:lines[i]});
      disposition='已替代';explanation='概要3.5.3三种礼物配置各有独立单价、开奖次数、概率与初始返还率；x1/x10/x100赠送数量不决定返还率。旧批注完整保留为反证；流水时点另行待确认。';
    }
    if(key==='admin-report-detail.html'&&text.includes('直播已结束时强制关播不可选')){
      const i=lines.findIndex(line=>line.startsWith('[系统概要优先]')&&line.includes('不能继续按该工单提交警告'));
      assert.ok(i>=0,'举报详情结束分支缺少概要覆盖');
      matches.push({路径:contextPath,行:i+1,原文:lines[i]});
      disposition='已替代';explanation='概要3.4.1结束后直播举报工单自动作废，不再继续警告；有效账号举报封禁分支独立保留。';
    }
    if(!matches.length&&key==='admin-report-handling.html'&&text.includes('场次结束后仍可处理')){
      const i=lines.findIndex(line=>line.startsWith('[系统概要优先]')&&line.includes('举报工单自动作废'));
      if(i>=0){matches.push({路径:contextPath,行:i+1,原文:lines[i]});disposition='已替代';explanation='系统概要 3.4.1 明确场次结束后工单自动作废，优先覆盖本条仍可处理表述；结束后不得强制关播保持一致';}
    }
    if(!matches.length){disposition='未处理';semanticIssues.push({端:endName,页面:key,章节:section.t,原文:text,原因:'当前 context 无完整原文且无已核实替代'});}
    const sourceLines=literals.get(text)||[];
    assert.ok(sourceLines.length,`批注未找到真实字面量：${key} / ${section.t}`);
    const sourceLine=sourceLines[0];
    annotations.push({标识:`AN-${hash([annotationPath,key,si,ri,text]).slice(0,16)}`,端名:endName,页面:key,章节:section.t,
      来源路径:annotationPath,来源SHA256:hash(annotationText),来源位置:`${key} / ${section.t} / ${si+1}.${ri+1}`,来源行:sourceLine,来源行集合:sourceLines,原文:text,
      去向:disposition,说明:explanation,目标:matches});
  }
  for(const [key,page] of Object.entries(evidence.pages)){
    const row=directory.页面.find(x=>x.页面路径===page.file);
    pages.push({页面:key,...page,module:row?.功能模块||null,登记:row||null});
  }
  for(const element of evidence.elements){
    const applicable=Object.keys(evidence.pages).filter(key=>evidence.pages[key].file===element.文件);
    const matching=lines.flatMap((line,i)=>line.startsWith('- ')&&line.includes(`；${element.类型}；`)
      &&line.includes(element.定位)?[{路径:contextPath,行:i+1,原文:line}]:[]);
    controls.push({...element,端名:endName,关联页面:applicable,目标:matching,
      去向:matching.length?'入口定位已记录':'入口待复核',说明:'控件和脚本模板只证明静态入口定位；不以 Mock 示例或控件名称推定业务预期'});
  }
}
const start=JSON.parse(await read('work/liveshow-full-261010-001/basis-v4/mainbasis-start.json'));
const derived=new Set(start.同步前派生文本.map(x=>x.路径));
for(const file of start.上游.filter(x=>!derived.has(x.路径)))assert.equal(hash(await fs.readFile(path.join(root,file.路径))),file['SHA-256'],`上游输入变化：${file.路径}`);
assert.equal(annotations.length,2774,'批注全量分母变化，须重核范围');
assert.equal(new Set(annotations.map(x=>x.标识)).size,annotations.length);
const report={schemaVersion:'1.0',范围:['用户App','公会App','管理后台'],模式:'full',历史输入:[],
  页面目录:directory,批注:annotations,入口控件:controls,页面映射:pages,尚缺语义核对:semanticIssues,
  汇总:{批注:annotations.length,批注未处理:semanticIssues.length,控件:controls.length,入口未定位:controls.filter(x=>!x.目标.length).length},
  说明:'本文件从当前原型、批注、当前 context 和系统概要重建；只是来源核对产物，不是用例覆盖或人工语义复核完成声明'};
await save('current-source-audit.json',report);
console.log(JSON.stringify({汇总:report.汇总,未处理批注:semanticIssues,入口未定位:controls.filter(x=>!x.目标.length).map(x=>({文件:x.文件,行:x.行号,名称:x.名称,定位:x.定位})).slice(0,30)},null,2));

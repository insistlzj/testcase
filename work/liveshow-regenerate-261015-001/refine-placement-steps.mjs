import fs from 'node:fs/promises';
import {refineContracts} from './refine-source-contracts.mjs';
import {fingerprint} from '../../scripts/requirement-traceability.mjs';
import {runGeneratorPreflight,assertGeneratorPreflightCurrent} from '../../scripts/generator-preflight.mjs';
const base='work/liveshow-regenerate-261015-001',d=base+'/admin',script=base+'/refine-placement-steps.mjs',check=await runGeneratorPreflight(process.cwd());
const extraction=JSON.parse(await fs.readFile(d+'/source-rule-extraction.json'));
console.log(await refineContracts('admin',p=>{
 if(!p.准备引用?.some(r=>r.路径===d+'/test-data/placements/README.md'))return;
 if(p.验证子项==='活动长图必填校验')p.用例契约.前置条件=p.用例契约.前置条件.filter(s=>!s.startsWith('P1第1项已保存为活动长图页面')).map(s=>s.startsWith('已按准备说明正常保存P1：')?'P1已通过正常表单保存为直播广场运营位、启用，1项素材A.png、活动长图页面目标activity-long.png；原展示周期为已记录实际业务日D+20至D+22，目标位置测试日期内无其他配置':s);
 p.用例契约.操作步骤=p.用例契约.操作步骤.flatMap(s=>{
  const match=s.match(/^设置P1展示周期为已记录实际日期(.+)至(.+)$/u);
  if(match)return [`输入展示周期开始日为已记录的${match[1]}实际日期`,`输入展示周期结束日为已记录的${match[2]}实际日期`];
  return [s==='设置配置状态为启用'?'勾选配置启用开关':s==='设置配置状态为关闭'?'取消勾选配置启用开关':s];
 });
 const ids=[...(p.用例契约.操作步骤.some(s=>s.includes('编辑'))?['BR-33AE085AA05D6B']:[]),...(p.用例契约.操作步骤.includes('点击保存')?['BR-A82DCB03715FE5','BR-0A74F48C34939F']:[])];
 p.入口证据??=[];for(const e of extraction.规则.filter(r=>ids.includes(r.规则标识)).flatMap(r=>r.来源))if(!p.入口证据.some(v=>fingerprint(v)===fingerprint(e)))p.入口证据.push(e);
 return p.说明+' 操作与来源复核：开始及结束日期分别通过已提供输入框填写；启用使用勾选或取消勾选，不添加调时工具。编辑入口和保存行为附当前MainBasis直接依据。';
}));
const path=d+'/generation-input-manifest.json',m=JSON.parse(await fs.readFile(path));if(!m.输入文件.some(e=>e.路径===script))m.输入文件.push({路径:script,角色:'执行工具',内容类型:'本轮展位配置实际表单操作与入口依据细化',允许定义业务规则:false});for(const e of m.输入文件)e['SHA-256']=fingerprint(await fs.readFile(e.路径));await fs.writeFile(path,JSON.stringify(m,null,2)+'\n');await assertGeneratorPreflightCurrent(process.cwd(),check);

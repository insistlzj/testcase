import fs from 'node:fs/promises';
import assert from 'node:assert/strict';
import {refineContracts} from './refine-source-contracts.mjs';
import {fingerprint} from '../../scripts/requirement-traceability.mjs';
const d='work/liveshow-regenerate-261015-001/admin';
const sourceLines=(await fs.readFile('liveshow-proto/MainBasis/统一需求文档.md','utf8')).split(/\r?\n/);
let count=0;
console.log(await refineContracts('admin',p=>{
 if(!p.外部配合?.some(q=>q.执行者))return;
 const pre=p.用例契约.前置条件;
 const src=p.来源[0];
 for(const n of [13897,13913]){p.入口证据??=[];if(![...p.来源,...p.入口证据].some(e=>e.位置.endsWith(':'+n)))p.入口证据.push({路径:src.路径,SHA256:src.SHA256,位置:`MainBasis统一需求文档.md:${n}`,原文:sourceLines[n-1].replace(/^\[当前批注原文\] /u,'')});}
 const refs=[...p.来源,...(p.入口证据||[])];
 const proof=line=>{const i=refs.findIndex(e=>e.位置.endsWith(':'+line));assert(i>=0,`${p.场景标识} ${line}`);return[i];};
 const create='正常创建新的运营账号O1并完成初始发币结果';assert(pre.some(s=>s.includes(create)));
 p.外部配合=[{角色:'公会长L1',端:'公会App',动作:create,时点:'平台管理员查看记录前',共同对象:'所属G1的运营账号O1',证据:proof(13897)}];
 if(pre.some(s=>s.includes('目标主播H1'))){
  const gift=pre.find(s=>s.startsWith('O1分别正常选择')||s.includes('O1在规则和价格不变时正常选择'));assert(gift);
  p.外部配合.push({角色:'运营账号O1',端:'用户App',动作:gift,时点:'平台管理员查看记录前',共同对象:'本组运营账号O1、主播H1及成功送礼记录',证据:proof(6218)});
 }
 delete p.字段设计复核;count++;
 return '只修正本轮外部配合的字段契约：公会长在公会App正常创建并完成初始发币，涉及消费的组由O1在用户App按当前可选数量正常送礼。动作均对应已有前置条件并绑定当前MainBasis证据；不改变原输入、步骤、预期或覆盖范围。';
}));
assert.equal(count,8);
const path=d+'/generation-input-manifest.json',m=JSON.parse(await fs.readFile(path));m.输入文件.push({路径:'work/liveshow-regenerate-261015-001/repair-operation-partner-contracts.mjs',角色:'执行工具',内容类型:'本轮外部准备配合字段修正',允许定义业务规则:false});for(const e of m.输入文件)e['SHA-256']=fingerprint(await fs.readFile(e.路径));await fs.writeFile(path,JSON.stringify(m,null,2)+'\n');

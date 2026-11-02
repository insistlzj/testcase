import fs from 'node:fs/promises';
import assert from 'node:assert/strict';
import {fingerprint} from '../../scripts/requirement-traceability.mjs';
export async function readCurrentQuantityPolicy(){
 const source='liveshow-proto/MainBasis/统一需求文档.md',bytes=await fs.readFile(source),sha=fingerprint(bytes),lines=bytes.toString().split('\n'),proof=[];let page='';
 for(const [i,line]of lines.entries()){
  if(line.startsWith('## '))page=line.slice(3).split(' / ')[0];
  if(!['admin-gift-send-count-rules.html','admin-gift-send-count-rule-detail.html'].includes(page)||!line.startsWith('[当前批注原文] '))continue;
  const original=line.slice('[当前批注原文] '.length);
  if(/^\| (规则 ID|赠送数量|适用礼物|状态) \|/.test(original)||/规则停用后|添加、删除|启用 ->|客户端默认/.test(original))proof.push({路径:source,SHA256:sha,位置:`MainBasis统一需求文档.md:${i+1}`,原文:original,页面:page,证据类型:'MainBasis当前批注'});
 }
 assert.ok(proof.some(e=>e.原文.includes('不影响已完成赠送')));return proof;
}

import fs from 'node:fs/promises';
import {fingerprint} from '../../scripts/requirement-traceability.mjs';
const path='liveshow-proto/MainBasis/统一需求文档.md',bytes=await fs.readFile(path),lines=bytes.toString('utf8').split('\n'),hash=fingerprint(bytes);
export function currentPageEvidence(pages){
 const selected=new Set(pages),proof=[];let page='';
 for(const [i,line] of lines.entries()){
  if(line.startsWith('## '))page=line.match(/^## (\S+\.html)(?:\s|$)/)?.[1]||'';
  if(!selected.has(page))continue;
  const business=line.startsWith('[当前批注原文]'),entry=/^- .+；(?:button|input|select|a|div)；/.test(line);
  if(business||entry)proof.push({路径:path,SHA256:hash,位置:`MainBasis统一需求文档.md:${i+1}`,原文:business?line.replace(/^\[当前批注原文\] /,''):line,页面:page,证据类型:business?'MainBasis当前批注':'MainBasis入口定位'});
 }
 return proof;
}

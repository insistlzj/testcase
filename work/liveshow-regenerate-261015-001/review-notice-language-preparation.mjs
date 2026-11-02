import fs from 'node:fs/promises';
import {refineContracts} from './refine-source-contracts.mjs';
import {fingerprint} from '../../scripts/requirement-traceability.mjs';
const base='work/liveshow-regenerate-261015-001',script=base+'/review-notice-language-preparation.mjs',file='liveshow-proto/MainBasis/统一需求文档.md',raw=await fs.readFile(file),lines=raw.toString().split(/\r?\n/),ids=['SC-D81AC556A905F4','SC-CCB78C534B4BEC','SC-3761EAD5D871C0'];
console.log(await refineContracts('user',p=>{
 if(ids.includes(p.场景标识)){
  p.语言准备复核??={原始契约:structuredClone(p.用例契约),依据:{路径:file,SHA256:fingerprint(raw),位置:'MainBasis统一需求文档.md:5406',原文:lines[5405]},原因:'默认Bahasa Indonesia；不能将批注中文原文无条件当作首次登录实际当前语言，也未证明首次通知出现前有中文准备入口'};
  p.尚缺内容=['生成待复核：补齐首次通知说明出现前可正常准备中文语言的实际入口或测试准备方法；不得绕过说明选择或伪造账号状态'];
  return '保留三个中文标题、正文和按钮来源设计及原场景编号，因实际语言准备路径尚未完成而局部隔离；这是生成准备缺口，不证明业务缺失，不写入需求待确认，不宣称其他语言文案已确认。';
 }
 if(p.规则标识.includes('BR-503624764B9008')&&p.用例契约){const condition='U0已通过设置页的语言抽屉选择中文，再通过正常入口打开H1主页，期间未切换语言';if(!p.用例契约.前置条件.includes(condition))p.用例契约.前置条件.push(condition);return '未收到属于中文精确文案断言，补充可通过设置页正常完成的中文准备；不为件数或排序场景增加无关语言限制。';}
}));
const mp=base+'/user/generation-input-manifest.json',m=JSON.parse(await fs.readFile(mp));if(!m.输入文件.some(e=>e.路径===script))m.输入文件.push({路径:script,角色:'执行工具',内容类型:'本轮当前语言及首次通知数据准备复核工具',允许定义业务规则:false});for(const e of m.输入文件)e['SHA-256']=fingerprint(await fs.readFile(e.路径));await fs.writeFile(mp,JSON.stringify(m,null,2)+'\n');

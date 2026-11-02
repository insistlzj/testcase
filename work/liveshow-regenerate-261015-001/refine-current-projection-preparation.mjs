import fs from 'node:fs/promises';
import {refineContracts} from './refine-source-contracts.mjs';
import {fingerprint} from '../../scripts/requirement-traceability.mjs';
const base='work/liveshow-regenerate-261015-001',script=base+'/refine-current-projection-preparation.mjs';
console.log(await refineContracts('user',p=>{
 if(p.用例契约.备注.some(s=>s.includes('/gift-quantities/README.md'))){
  const condition='已独立记录G在U1当前语言下的显示名称，以该名称识别礼物面板中的G；实际礼物ID仅用于准备对应，不假定面板展示后台ID';if(p.用例契约.前置条件.includes(condition))return;p.用例契约.前置条件.splice(1,0,condition);
  if(p.字段设计复核)p.字段设计复核.绑定SHA256=fingerprint({来源:p.来源,用例契约:p.用例契约,场景:p.场景,验证子项:p.验证子项});
  return p.说明+' 礼物定位补充当前语言名称，避免将后台实际ID当成客户端可见字段；不附加无关语言或币值限制。';
 }
 if(p.验证子项==='举报类型失效的提交重验'&&p.状态转换){const title=`验证旧表单所选类型${p.状态转换.目标状态==='已删除'?'被删除':'停用'}后提交提示重选`;if(p.场景===title)return;p.场景=title;return p.说明+' 标题明确提交后显示重选反馈，不将它写成保留旧提示。';}
}));
for(const end of ['user','admin']){const d=base+'/'+end+'/test-data/gift-quantities',rp=d+'/README.md',text=await fs.readFile(rp,'utf8'),addition='\n- 用户端按G在当前语言下的实际显示名称定位礼物；先从合法配置独立记录名称与实际ID的对应关系，不要求礼物面板显示后台ID。\n';if(!text.includes('用户端按G在当前语言下'))await fs.writeFile(rp,text+addition);const tp=d+'/execution-record-template.json',t=JSON.parse(await fs.readFile(tp));if(!Object.hasOwn(t,'礼物G在当前语言下的显示名称')){t.礼物G在当前语言下的显示名称=null;await fs.writeFile(tp,JSON.stringify(t,null,2)+'\n');}const mp=base+'/'+end+'/generation-input-manifest.json',m=JSON.parse(await fs.readFile(mp));if(!m.输入文件.some(e=>e.路径===script))m.输入文件.push({路径:script,角色:'执行工具',内容类型:'本轮当前语言礼物定位及举报标题语义修正',允许定义业务规则:false});for(const e of m.输入文件)e['SHA-256']=fingerprint(await fs.readFile(e.路径));await fs.writeFile(mp,JSON.stringify(m,null,2)+'\n');}

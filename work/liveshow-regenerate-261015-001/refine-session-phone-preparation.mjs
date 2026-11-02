import fs from 'node:fs/promises';
import {refineContracts} from './refine-source-contracts.mjs';
import {fingerprint} from '../../scripts/requirement-traceability.mjs';
const base='work/liveshow-regenerate-261015-001',d=base+'/user',script=base+'/refine-session-phone-preparation.mjs';
const rules=JSON.parse(await fs.readFile(d+'/source-rule-extraction.json')).规则;
const proof=rules.filter(r=>r.页面.includes('auth-phone-login.html')&&(/默认按设备地区匹配|进入独立选择页|选择区号后返回本页/.test(r.条款))).flatMap(r=>r.来源);
if(!proof.length)throw Error('缺少区号选择的当前来源');
console.log(await refineContracts('user',p=>{
 if(!p.说明.includes('退出与注销是不同生命周期')||!p.用例契约.前置条件.some(s=>s.includes('设备地区为印度尼西亚')))return;
 p.用例契约.前置条件=p.用例契约.前置条件.map(s=>s.replace('；设备地区为印度尼西亚，本轮未修改凭证','；本轮未修改凭证'));
 p.用例契约.操作步骤=p.用例契约.操作步骤.flatMap(s=>s==='点击使用密码登录'?[s,'点击选择国家或地区区号','选择区号+62']:s);
 for(const e of proof)if(!p.入口证据.some(q=>fingerprint(q)===fingerprint(e)))p.入口证据.push(e);
 return p.说明+' 重新登录时在手机号页明确选择已绑定的+62区号；删除设备地区前置，不要求修改整机地区，也不依赖自动匹配或回退默认值。';
}));
const mp=d+'/generation-input-manifest.json',m=JSON.parse(await fs.readFile(mp));if(!m.输入文件.some(e=>e.路径===script))m.输入文件.push({路径:script,角色:'执行工具',内容类型:'本轮会话用例区号操作及准备必要性修正',允许定义业务规则:false});for(const e of m.输入文件)e['SHA-256']=fingerprint(await fs.readFile(e.路径));await fs.writeFile(mp,JSON.stringify(m,null,2)+'\n');

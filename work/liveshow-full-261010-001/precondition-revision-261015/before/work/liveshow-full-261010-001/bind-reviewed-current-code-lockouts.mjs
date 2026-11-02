import fs from 'node:fs/promises';
import {fingerprint,requirementBranchHash,sealCoverageBranches} from '../../scripts/requirement-traceability.mjs';
import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
const family='work/liveshow-full-261010-001',task=`${family}/user`;await verifyMainBasis(process.cwd(),'liveshow-proto');
const read=async p=>JSON.parse(await fs.readFile(p)),save=async(p,j)=>fs.writeFile(p,JSON.stringify(j,null,2)+'\n');
const [contracts,states,coverage,units,manifest]=await Promise.all([`${task}/independent-source-contracts.json`,`${family}/reviewed-state-transitions.json`,`${task}/requirement-coverage.json`,`${task}/requirement-units.json`,`${task}/generation-input-manifest.json`].map(read)),touched=new Set();let changed=0;
for(const p of contracts.场景契约){
 if(!['手机号第五次错误使验证码失效','邮箱第五次错误使验证码失效'].includes(p.验证子项)||p.尚缺内容.length)continue;
 const state=states.状态转换.find(s=>s.状态转换标识===(p.验证子项.startsWith('手机号')?'ST-5E6C1E0657459D37':'ST-023DE091747BF240'));
 const old=fingerprint([p.用例契约,p.执行角色,p.状态转换标识]);
 p.原验证码锁定设计??=structuredClone(p.用例契约);
 p.执行角色='普通用户';
 p.用例契约.前置条件=p.用例契约.前置条件.map(s=>s.startsWith('执行角色为待登录普通用户')?'执行角色为普通用户U1本人，当前未建立登录会话':s.startsWith('本次正确验证码123456发出未满5分钟')?'本次正确验证码123456已连续提交错误验证码000000四次且均被服务端判为错误，尚未重新获取；本条每次后续提交时距本次验证码发出恰好2分钟，验证码业务时钟由测试环境控制，排除自然到期原因':s);
 if(!p.用例契约.前置条件.includes('本条验证码校验及登录服务正常，没有请求失败、账号封禁或其他身份校验失败'))p.用例契约.前置条件.push('本条验证码校验及登录服务正常，没有请求失败、账号封禁或其他身份校验失败');
 const steps=[];for(const s of p.用例契约.操作步骤){if(/^输入(错误|正确)验证码/.test(s)&&steps.at(-1)!=='清空验证码输入框')steps.push('清空验证码输入框');steps.push(s);}p.用例契约.操作步骤=steps;
 p.状态转换=Object.fromEntries(['共同业务对象','来源状态','触发动作','执行角色','操作端','目标状态','观察端'].map(k=>[k,state[k]]));p.状态转换标识=state.状态转换标识;
 if(!state.关联场景.includes(p.场景标识))state.关联场景.push(p.场景标识);
 if(old===fingerprint([p.用例契约,p.执行角色,p.状态转换标识]))continue;
 changed++;
 for(const row of coverage.逐项){let update=false;for(const b of row.分支基线||[])if(b.源场景标识===p.场景标识){b.执行角色=p.执行角色;b.用例契约=p.用例契约;update=true;}if(update)touched.add(row.来源标识);}
}
for(const row of coverage.逐项.filter(r=>touched.has(r.来源标识))){row.状态='未覆盖';for(const b of row.分支){b.状态='未覆盖';delete b.用例编号;}row.分支基线复核={说明:'直接复核五次错误失效规则，明确实际错误提交、清空原输入与有效期排除，绑定既定验证码锁定转换；未读取候选反填',内容SHA256:requirementBranchHash(units.find(u=>u.标识===row.来源标识),row)};}
sealCoverageBranches(units,coverage);await save(`${task}/independent-source-contracts.json`,contracts);await save(`${task}/requirement-coverage.json`,coverage);await save(`${family}/reviewed-state-transitions.json`,states);
const script=`${family}/bind-reviewed-current-code-lockouts.mjs`;if(!manifest.输入文件.some(e=>e.路径===script))manifest.输入文件.push({路径:script,角色:'执行工具',内容类型:'当前五次错误验证码契约与转换复核',允许定义业务规则:false});for(const e of manifest.输入文件)e['SHA-256']=fingerprint(await fs.readFile(e.路径));await save(`${task}/generation-input-manifest.json`,manifest);
console.log(JSON.stringify({修正并绑定:changed,当前已审状态转换:states.状态转换.length}));

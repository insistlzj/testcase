import fs from 'node:fs/promises';
import assert from 'node:assert/strict';
import {refineContracts} from './refine-source-contracts.mjs';
import {fingerprint,requirementBranchHash,sealCoverageBranches,reviewHash} from '../../scripts/requirement-traceability.mjs';
const base='work/liveshow-regenerate-261015-001',d=base+'/guild',id='SC-2D64290F476E8E',read=async n=>JSON.parse(await fs.readFile(d+'/'+n)),save=async(n,v)=>fs.writeFile(d+'/'+n,JSON.stringify(v,null,2)+'\n');
const [extraction,index]=await Promise.all(['source-rule-extraction.json','mainbasis-page-index.json'].map(read));
assert(extraction.规则.find(r=>r.规则标识==='BR-ED5D869CEA5DFC').条款.includes('30'));
const image=d+'/test-data/image-A.png';await fs.access(image);
const literal='甲'.repeat(31);
console.log(await refineContracts('guild',p=>{
 if(p.场景标识!==id)return;
 p.页面=['guild-operation-accounts.html'];p.入口=index.页面[p.页面[0]].file;
 p.场景='验证输入31字符名称后已保存账号不超长';p.验证子项='名称最大长度约束';
 p.用例契约={
  前置条件:['公会长已登录当前可管理公会并有创建权限','当前公会仅有两名运营账号，名称分别为运营甲、运营乙，已记录其实际系统ID；期间没有其他创建、删除或名称修改','执行前生成并记录账号输入部分：Op加当前UTC时间的14位年月日时分秒，合计16位英文字母数字；准备人员已核对拼接固定后缀@op.test后的完整账号全平台未被使用',`已准备本轮有效PNG头像${image}`],
  操作步骤:['进入创建运营账号',`选择已准备的PNG头像`,`输入名称${literal}`,'输入已记录的账号输入部分','输入初始密码123456//','输入初始虚拟金币0','点击确认创建','进入运营账号列表','查看当前公会各运营账号的完整名称','对比每个完整名称的字符数与30'],
  预期结果:['当前公会全部运营账号的完整名称均不超过30个字符'],
  备注:[`测试数据：边界输入为${literal}，由31个汉字甲构成，每个甲为一个字符；原有两账号名称分别为运营甲、运营乙`,'测试数据：账号输入部分与完整账号按前置说明生成并核对；固定后缀@op.test，初始密码123456//，初始虚拟金币0','观察方法：从账号列表读取全部账号完整名称并计数字符；本条只验证最终可观察的已保存名称上限，不要求本次一定新增账号，也不规定输入框的超长处理方式']
 };
 p.尚缺内容=[];
 p.优先级='P2';p.优先级依据='运营账号创建时名称长度上限的输入边界与已保存结果';
 const proofIds=['BR-B95F9761CF2DB6','BR-B1E43016E5C518','BR-2B9C65A64C30D9'];
 for(const e of extraction.规则.filter(r=>proofIds.includes(r.规则标识)).flatMap(r=>r.来源))if(!p.入口证据.some(x=>fingerprint(x)===fingerprint(e)))p.入口证据.push(e);
 if(p.字段设计复核){p.字段设计复核.说明='直接按30字符上限设计单一结果约束，未从未确认的截断或拒绝方式推导具体提示及保存结果';p.字段设计复核.绑定SHA256=fingerprint({来源:p.来源,用例契约:p.用例契约,场景:p.场景,验证子项:p.验证子项});}
 return '原设计只有输入超长文本、查看输入框，缺少提交和业务观察，曾错误地把具体处理方式当成生成前提。当前最长30字符条款足以支持已保存名称的长度约束；补齐头像、唯一账号、合法初始密码和0金币后提交，再观察列表中所有完整名称，拒绝输入或保存合法长度名称均按同一上限验证，不引入新业务决定。初始两短名称排除计数字符歧义；没有删除原覆盖点或声称其他输入处理已确认。';
}));
const [contracts,cov,units]=await Promise.all(['independent-source-contracts.json','requirement-coverage.json','requirement-units.json'].map(read)),p=contracts.场景契约.find(p=>p.场景标识===id);
for(const row of cov.逐项){const branches=new Set((row.分支基线||[]).filter(b=>b.源场景标识===id).map(b=>b.标识));if(!branches.size)continue;for(const result of row.结果基线||[])if(result.分支标识.some(b=>branches.has(b)))result.结果说明=p.用例契约.预期结果[0];row.分支基线复核.内容SHA256=requirementBranchHash(units.find(u=>u.标识===row.来源标识),row);}
sealCoverageBranches(units,cov);cov.语义复核={说明:'31字符名称边界以当前业务上限约束解除生成隔离，未完成的其他来源继续保留',内容SHA256:reviewHash(cov)};await save('requirement-coverage.json',cov);
const m=await read('generation-input-manifest.json'),tool=base+'/complete-operation-name-boundary.mjs';if(!m.输入文件.some(x=>x.路径===tool))m.输入文件.push({路径:tool,角色:'执行工具',内容类型:'本轮名称最大长度边界的单条源设计完成工具',允许定义业务规则:false});for(const x of m.输入文件)x['SHA-256']=fingerprint(await fs.readFile(x.路径));await save('generation-input-manifest.json',m);

import fs from'node:fs/promises';
import assert from'node:assert/strict';
import{refineContracts}from'./refine-source-contracts.mjs';
import{fingerprint}from'../../scripts/requirement-traceability.mjs';
import{runGeneratorPreflight,assertGeneratorPreflightCurrent}from'../../scripts/generator-preflight.mjs';
const b='work/liveshow-regenerate-261015-001',d=b+'/guild',script=b+'/refine-guild-leave-record-data.mjs',folder=d+'/test-data/leave-existing-records',fixture=folder+'/dataset-template.json',readme=folder+'/README.md',read=async n=>JSON.parse(await fs.readFile(d+'/'+n));
const base='执行公会长L1已正常登录并选中有权管理的启用公会G1，具有退会申请查看权限；已独立记录G1真实ID、目标申请A1提交时主播H1实际ID及本次提交记录；本条从退会列表按原提交时主播ID及时间打开A1，不要求系统生成ID1001，期间无其他申请、审核、移除或关系变化';
const pending='H1当前为G1正常在会主播，通过正常流程提交A1，尚待公会审核，未移除；独立保存实际提交记录';
const approved='A1已经有权限公会长正常审核通过，保留实际审核成功记录；H1因本次通过已经退出G1并失去主播身份，未重新入会，不能要求H1仍是当前在会主播';
const rejected='A1已经有权限公会长正常驳回，保留实际审核成功记录；H1仍是G1在会主播，未重新申请';
const invalid='A1待审核时H1已由公会正常直接移除，保留移除成功及旧A1失效记录；H1已退出，未重新入会，不能要求其仍是当前在会主播';
const authority='L1仍具有本公会退会初审权限，不能用权限不足解释已处理记录没有审核入口';
const groups={default:['执行公会长L1已正常登录并选中有权管理的启用公会G1，具有退会申请查看权限；本次正常首次从公会业务入口进入退会列表，尚未操作本页筛选，不清存储或使用开发重置'],pending:[base,pending],approved:[base,approved],rejected:[base,rejected],invalid:[base,invalid],approvedReadonly:[base,approved,authority],rejectedReadonly:[base,rejected,authority],invalidReadonly:[base,invalid,authority],noReason:[base,rejected,'本次正常驳回前审核人员已清空理由并点击确认驳回，独立保存无理由成功记录，不直接改保存字段'],reason:[base,pending,'H1本次正常提交退会原因个人时间安排调整，独立保留原始提交文本'],rejectAction:[base,pending,'L1当前具有实际退会审核权限，本条使用新的待审核申请，不重复处理已完成记录']};
const map=new Map([
 ['SC-39737A4D85ED91','default'],['SC-872BD8527A4AF8','default'],['SC-CF3F2F32651346','default'],
 ['SC-15CD084B385FB4','pending'],['SC-CF859A480C7631','approved'],['SC-9849580B73DEC6','rejected'],['SC-879E426CAF4EFE','invalid'],
 ['SC-55B0C14DC16E8B','approvedReadonly'],['SC-3FA58820D80531','approvedReadonly'],['SC-2B6AC0B4E747A8','rejectedReadonly'],['SC-D477E88E826866','rejectedReadonly'],['SC-805994548BA5F7','invalidReadonly'],['SC-072489A602C35C','invalidReadonly'],
 ['SC-80EB3B3D40F5D2','invalid'],['SC-3C17EA70C6DC25','invalid'],['SC-EE7058B3C9F0CC','noReason'],['SC-AF0D021F8AAF2F','noReason'],['SC-FEA08033DFBB7C','reason'],['SC-82C5D0B589132F','rejectAction'],['SC-426063CB43A06F','rejectAction']
]);assert.equal(map.size,20);const c=await read('independent-source-contracts.json');for(const id of map.keys())assert(c.场景契约.find(p=>p.场景标识===id)?.用例契约);
const check=await runGeneratorPreflight(process.cwd()),review='逐条回到当前MainBasis复核退会准备。正常提交、通过、驳回和待审核时直接移除分别形成实际状态；通过和移除后的申请人已经退出，使用原提交时主播ID与旧申请身份，不再同时要求其为当前在会主播。系统生成ID不强制1001。已处理只读继续保留真实审核权限；空理由由正常清空并确认形成，不改存储。保留原期望与原场景，不将只读、状态显示或驳回动作冒称用户端停播及身份联动已经验证。未执行真实申请、审核、移除或登录。';
const data={性质:'本轮已有退会场景的正常业务记录准备，未执行',状态组:Object.entries(groups).map(([key,pre])=>({数据组:key,前置条件:pre,实际L1:null,实际G1:null,实际申请A1:null,实际提交时主播ID:null,正常提交及处理记录:[],实际结果:null,测试结果:'未测'})),场景关联:[...map].map(([id,key])=>({场景标识:id,数据组:key,实际结果:null,测试结果:'未测'}))},db=JSON.stringify(data,null,2)+'\n';await fs.mkdir(folder,{recursive:true});await fs.writeFile(fixture,db,{flag:'wx'});await fs.writeFile(readme,'# 已有退会场景的正常准备\n\n二十条源场景保持编号和预期。正常状态分别由真实提交、审核通过、审核驳回及待审核时直接移除形成。通过或移除后，H1是历史申请人且已经退出，不准备“当前仍在会”矛盾状态；使用独立保存的原提交时主播ID和提交记录定位旧A1。\n\n已处理只读检查保留L1审核权限，避免缺权限伪通过。空理由正常清空后确认驳回；本次退会原因固定准备个人时间安排调整。驳回操作每条使用新的待审核记录，200字符输入仍按原精确字符串执行。实际ID和事件记录留空，不强制1001，不改存储，全部未测。默认筛选只走正常首次入口，不清存储。\n',{flag:'wx'});
console.log(await refineContracts('guild',p=>{const key=map.get(p.场景标识);if(!key)return;p.退会正常准备复核={原前置:structuredClone(p.用例契约.前置条件),原备注:structuredClone(p.用例契约.备注),原步骤:structuredClone(p.用例契约.操作步骤),说明:review};p.用例契约.前置条件=structuredClone(groups[key]);p.用例契约.备注=[`测试数据：正常状态组${key}见${fixture}；边界见${readme}`];p.准备引用=[{路径:fixture,SHA256:fingerprint(Buffer.from(db)),位置:key,用途:'本轮正常退会记录与空执行结果准备，禁止定义业务规则'}];if(key==='rejectAction')p.用例契约.操作步骤=p.用例契约.操作步骤.map(s=>s==='点击确认'?'点击确认驳回':s);delete p.字段设计复核;return review;}));
const mp=d+'/generation-input-manifest.json',m=await read('generation-input-manifest.json');for(const[path,role]of[[script,'执行工具'],[fixture,'本次派生产物'],[readme,'本次派生产物']])m.输入文件.push({路径:path,角色:role,内容类型:'本轮已有退会场景正常记录准备复核',允许定义业务规则:false});for(const p of m.输入文件)p['SHA-256']=fingerprint(await fs.readFile(p.路径));await fs.writeFile(mp,JSON.stringify(m,null,2)+'\n');await assertGeneratorPreflightCurrent(process.cwd(),check);console.log({复核场景:20,实际执行业务:false});

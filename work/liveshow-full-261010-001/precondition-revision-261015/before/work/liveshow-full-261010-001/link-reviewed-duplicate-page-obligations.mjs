import fs from 'node:fs/promises';
import assert from 'node:assert/strict';
import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {fingerprint,requirementBranchHash,sealCoverageBranches} from '../../scripts/requirement-traceability.mjs';
const family='work/liveshow-full-261010-001',script=`${family}/link-reviewed-duplicate-page-obligations.mjs`,read=async p=>JSON.parse(await fs.readFile(p)),save=async(p,v)=>fs.writeFile(p,JSON.stringify(v,null,2)+'\n');
await verifyMainBasis(process.cwd(),'liveshow-proto');
// Explicit page obligations reviewed against the current MainBasis text.
// These links add evidence to independently designed paths; they do not close
// their original discovery branches or claim a composite obligation complete.
const specs={user:[
 ['BR-F105AF2A6A181A','后台已启用的价格档位全部平铺展示，只能单选',['门票仅展示有效档位','门票价格切换保持单选']],
 ['BR-FB79F2921F013A','选择门票房时，平铺展示后台已启用的门票价格档位，用户单选',['门票仅展示有效档位','门票价格切换保持单选']],
 ['BR-A7A2519E8EB8DE','门票房必选',['门票未选价格拒绝确认']],
 ['BR-F6D56BE7AE76FB','未选择或档位已停用时不保存并提示“请选择有效的门票价格”',['门票未选价格拒绝确认','门票选择后停用拒绝确认']],
 ['BR-CC122F1854D378','密码房必填，必须为 4-12 个数字',['开播密码为空','开播密码123非法','开播密码1234567890123非法','开播密码12a4非法','开播密码4位有效','开播密码12位有效']],
 ['BR-A9C3D4107E7BEC','密码必须为 4-12 个数字',['开播密码为空','开播密码123非法','开播密码1234567890123非法','开播密码12a4非法','开播密码4位有效','开播密码12位有效']],
 ['BR-372509642E553F','无效时保留输入并提示“密码必须是4-12个数字”',['开播密码为空','开播密码123非法','开播密码1234567890123非法','开播密码12a4非法']],
 ['BR-863336348A773A','无历史时默认开启',['首次房型广场默认开启']],
 ['BR-530200887EE6D8','无历史时默认关闭',['首次房型成员限制默认关闭']],
 ['BR-6BF7C7D35439CD','首次使用默认“在广场展示”开启、成员限制关闭',['首次房型广场默认开启','首次房型成员限制默认关闭']],
 ['BR-308052B90A9F65','主播未创建粉丝团时不可开启',['无粉丝团不能开启成员限制']],
 ['BR-088FF1239C1D50','开播需要相机和麦克风权限',['iOS相机拒绝后保留开播设置页','iOS麦克风拒绝后保留开播设置页','Android相机拒绝后保留开播设置页','Android麦克风拒绝后保留开播设置页']],
 ['BR-4E537D3357390A','关闭抽屉或点击遮罩 -> 不保存修改',['点击房型抽屉关闭按钮不保存修改','点击房型抽屉外遮罩不保存修改','关闭按钮退出密码房不保存房间密码','关闭按钮退出密码房不保存成员限制','外遮罩退出密码房不保存房间密码','外遮罩退出密码房不保存成员限制']],
 ['BR-4AEF07143234D4','选择区号后返回本页，保留已输入手机号、登录方式和协议勾选状态',['手机号输入保留','验证码登录方式保留',...['密码','短信验证码'].flatMap(m=>[true,false].flatMap(c=>['新区号','协议状态'].map(f=>`选择区号后${m}协议${c?'勾选':'未勾选'}${f}`))),'选择区号后密码协议勾选手机号','选择区号后密码协议勾选密码方式']],
 ['BR-313A8D15482377','不提供中国大陆 +86',['国家选择全列表排除中国大陆区号']],
 ['BR-FF9A32E0CC1664','默认使用系统昵称',['昵称初始取值']],
 ['BR-EFE3EF1608E194','保存后使用用户填写的资料，跳过则保留系统默认头像和昵称',['首次补全1字昵称保存本人资料','首次补全20字昵称保存本人资料','首次补全保存采用所选A1头像','首次补全修改后跳过仍用系统A0','首次补全修改后跳过仍用系统昵称']]
],guild:[
 ['BR-EED2183E689A18','中文、English、Bahasa Indonesia、Bahasa Melayu',['公会语言选项包含中文','公会语言选项包含English','公会语言选项包含Bahasa Indonesia','公会语言选项包含Bahasa Melayu']],
 ['BR-D9585DDC4CE647','选择后更新当前语言显示',['中文语言切换','English语言切换','Bahasa Indonesia语言切换','Bahasa Melayu语言切换']]
],admin:[
 ['BR-FFD5878D506130','正整数金币且不得重复',['门票价格0拒绝保存','门票价格-1拒绝保存','门票价格0.5拒绝保存','门票重复价格拒绝保存','门票合法价格1保存后可读取','门票合法价格30保存后可读取']],
 ['BR-9C13A4281111E6','至少保留一个启用档位',['最后启用档位停用失败仍启用','保留另一启用档位时可停用L1']],
 ['BR-42BB9EE5F9F3A4','正整数，数值越小越靠前',['排序0拒绝保存','排序-1拒绝保存','排序0.5拒绝保存','合法排序保存后按新顺序展示']]
]};
for(const end of ['user','guild','admin']){
 const task=`${family}/${end}`,[rules,c,v,u,m]=await Promise.all(['source-rule-extraction.json','independent-source-contracts.json','requirement-coverage.json','requirement-units.json','generation-input-manifest.json'].map(n=>read(`${task}/${n}`))),touched=new Set(),audit=[];
 for(const [rid,text,points]of specs[end]){
  const r=rules.规则.find(r=>r.规则标识===rid);assert.equal(r.条款,text);
  const plans=points.map(point=>c.场景契约.find(p=>!p.尚缺内容.length&&p.验证子项===point&&p.来源[0]?.位置===r.来源[0]?.位置)||c.场景契约.find(p=>!p.尚缺内容.length&&p.验证子项===point));assert(plans.every(Boolean),rid);
  for(const p of plans){
   const before=[...p.来源,...(p.入口证据||[])];if(!p.规则标识.includes(rid))p.规则标识.push(rid);for(const e of r.来源)if(!p.来源.some(x=>fingerprint(x)===fingerprint(e)))p.来源.push(e);const after=[...p.来源,...(p.入口证据||[])];for(const ext of p.外部配合||[])ext.证据=ext.证据.map(i=>{assert(before[i]);const n=after.findIndex(e=>fingerprint(e)===fingerprint(before[i]));assert(n>=0);return n;});
   for(const e of r.来源){const unit=u.find(u=>!u.风险&&u.行===Number(e.位置.split(':').at(-1))),row=v.逐项.find(x=>x.来源标识===unit.标识),id=`RB-${fingerprint([unit.标识,rid,p.场景标识,'reviewed-page-obligation']).slice(0,16).toUpperCase()}`;
    if(row.分支基线.some(b=>b.标识===id))continue;const fragment=unit.原文.includes(text)?text:e.原文;
    row.分支基线.push({标识:id,来源片段:fragment,执行角色:p.执行角色,目标端:p.目标端,入口:p.入口,用例契约:p.用例契约,尚缺内容:[],源场景标识:p.场景标识,源规则标识:rid});row.分支.push({标识:id,来源片段:fragment,状态:'未覆盖',说明:'当前逐页义务显式关联先行独立设计，原分支仍保留'});row.结果基线.push({标识:`RR-${fingerprint(id).slice(0,16).toUpperCase()}`,来源片段:fragment,结果说明:p.用例契约.预期结果[0],分支标识:[id]});touched.add(unit.标识);audit.push({源规则:rid,条款:text,场景:p.场景标识,分支:id});
   }
  }
 }
 for(const row of v.逐项.filter(r=>touched.has(r.来源标识))){row.状态='未覆盖';for(const b of row.分支){b.状态='未覆盖';delete b.用例编号;}row.分支基线复核={说明:'逐项回读当前页面条款后显式关联既有独立设计，保留原始分支，不据此声称复合条款全覆盖',内容SHA256:requirementBranchHash(u.find(x=>x.标识===row.来源标识),row)};}
 sealCoverageBranches(u,v);await save(`${task}/independent-source-contracts.json`,c);await save(`${task}/requirement-coverage.json`,v);const report=`${task}/reviewed-duplicate-page-obligation-links.json`;await save(report,{关联:audit});for(const [path,role]of[[script,'执行工具'],[report,'本次派生产物']])if(!m.输入文件.some(e=>e.路径===path))m.输入文件.push({路径:path,角色:role,内容类型:'本轮逐页原子义务关联',允许定义业务规则:false});for(const e of m.输入文件)e['SHA-256']=fingerprint(await fs.readFile(e.路径));await save(`${task}/generation-input-manifest.json`,m);console.log(JSON.stringify({端:end,新增关联:audit.length}));
}

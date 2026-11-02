import fs from 'node:fs/promises';
import assert from 'node:assert/strict';
import {fingerprint,requirementBranchHash,sealCoverageBranches} from '../../scripts/requirement-traceability.mjs';
import {splitAtomicResults} from '../../scripts/validate-testcase-json.mjs';
import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
const family='work/liveshow-full-261010-001';await verifyMainBasis(process.cwd(),'liveshow-proto');
const read=async p=>JSON.parse(await fs.readFile(p,'utf8')),save=async(p,v)=>fs.writeFile(p,JSON.stringify(v,null,2)+'\n');
function author(rule,page){
 const f=rule.字段,t=rule.条款,items=[];
 const add=(point,data,steps,result)=>{assert.equal(splitAtomicResults(result).length,1,result);items.push({执行角色:rule.角色,目标端:page.endName,入口:page.file,用例契约:{前置条件:[`执行角色为${rule.角色}，具备${page.name}访问权限`,...data],操作步骤:steps,预期结果:[result]},验证子项:point,场景:`验证${page.name}的${point}在指定记录上的内容`,用例类型:'功能需求'});};
 const view=name=>[`进入${page.name}页面`,`查看目标记录的${name}`];
 if(f&&!/[ /、]|Tab/u.test(f)&&/(状态|房型|类型|身份)$/u.test(f)){
   const enums=t.replace(/^(?:仅|包括|含有|可选为|可选)/u,'').split(/、|和/u);
   if(enums.length>=2&&enums.length<=6&&enums.every(e=>/^[\p{Script=Han}]{2,6}$/u.test(e)))for(const e of enums)add(`${f}${e}展示`,[`准备目标业务记录R1，其${f}原始值为“${e}”；另有不同${f}值的记录R2`],view(f),`记录R1的${f}显示“${e}”`);
 }
 if(f==='姓名'&&t==='申请人提交的姓名，区别于账号昵称')add('申请实名与昵称区分',['申请人账号昵称为“主播昵称甲”，申请提交实名为“认证姓名乙”'],view(f),'姓名显示“认证姓名乙”');
 if(f==='电话'&&t==='申请人提交的联系电话')add('申请联系电话快照',['申请J1提交联系电话081234567890；当前账号手机号已改为089876543210'],view(f),'电话显示081234567890');
 if(f==='申请公会'&&t==='本次申请目标公会名称')add('目标公会名称',['当前查看申请J1，其目标公会名称为“测试公会甲”；另一申请J2目标为“测试公会乙”'],view(f),'申请公会显示“测试公会甲”');
 if(f==='原充值订单'&&/必须关联支付成功且未退款的充值订单/u.test(t))add('退款关联原充值订单',['退款记录R1对应充值订单C1，充值订单C1为支付成功且退款前未退款；另有充值订单C2'],view(f),'退款R1关联原充值订单C1');
 if(f==='金币余额'&&/当前真实金币余额/u.test(t))add('真实余额与虚拟币区分',['用户U1真实金币余额500，运营虚拟金币额度另为900；当前查看U1资料'],view(f),'金币余额显示500');
 if(f==='金币余额'&&t==='充值退款可使其为负')add('负余额可展示',['用户U1当前真实金币余额为-100，该余额来自已完成充值退款'],view(f),'金币余额显示-100');
 if(f==='退款金额'&&/原(?:充值)?订单实付金额/u.test(t))add('退款取实付全额',['原充值订单C1实付金额10美元、基础金币100、赠送金币20，关联退款已完成'],view(f),'退款金额显示10美元');
 if(f==='支付渠道'&&t==='实际完成支付的渠道')add('订单支付渠道快照',['充值订单C1经Apple支付成功；用户后续另有Google订单C2'],view(f),'订单C1支付渠道显示Apple');
 if(f==='申请时间'&&/本次申请提交时间/u.test(t))add('本次申请时间快照',['目标申请J1提交时间为2026-01-02 09:05；同一用户旧申请J0提交时间为2026-01-01 08:00'],view(f),page.endName==='管理后台'?'申请时间显示2/1/2026 09.05':'申请时间显示02/01/2026 09.05');
 if(f==='注册时间'&&t==='首次注册时间')add('首次注册时间保留',['用户U1首次注册时间为2026-01-02 09:05，最近登录时间为2026-10-12 10:00'],view(f),'注册时间显示2/1/2026 09.05');
 if(f==='通知时间'&&t==='按服务端生成时间倒序')add('通知时间降序',['通知N1、N2、N3服务端生成时间分别为2026-10-12 09:00、10:00、11:00；当前三条均属于同一通知分类'],view('通知列表'),'通知顺序为N3 > N2 > N1');
 if(f==='直播状态'&&t==='当前直播中或已结束')for(const state of ['直播中','已结束'])add(`通知关联场次${state}`, [`通知N1关联主播H1的场次S1；S1当前${state}，H1其他场次S2状态不同`],view(f),`通知N1的直播状态显示${state}`);
 if(f==='房间号'&&t==='账号有主播身份时显示房间号，非主播不显示'){
   add('主播房间号可见',['搜索命中主播H1，房间号为700001；普通用户U1无主播身份'],view('主播H1房间号'),'主播H1显示房间号700001');
   add('普通用户无房间号',['搜索命中普通用户U1，U1无主播身份'],view('普通用户U1资料'),'普通用户U1不显示房间号');
 }
 if(f==='时间'&&t==='按生成时间倒序排列')add('公会通知生成时间降序',['当前公会通知N1、N2、N3生成时间分别为09:00、10:00、11:00，属于同一自然日'],view('通知列表'),'公会通知顺序为N3 > N2 > N1');
 if(f==='时间'&&t==='通知生成时间')add('通知生成时间与处理时间区分',['通知N1生成时间为2026-01-02 09:05，关联业务处理时间为2026-01-02 10:00'],view(f),'时间显示02/01/2026 09.05');
 return items;
}
for(const slug of ['user','guild','admin']){
 const task=`${family}/${slug}`,[rules,index,contracts,coverage,units]=await Promise.all(['source-rule-extraction.json','mainbasis-page-index.json','independent-source-contracts.json','requirement-coverage.json','requirement-units.json'].map(n=>read(`${task}/${n}`)));
 const touched=new Set();let added=0;
 for(const rule of rules.规则){if(rule.页面[0].startsWith('views/'))continue;const page=index.页面[rule.页面[0]];
  for(const item of author(rule,page)){
   const id=`SC-${fingerprint([rule.规则标识,'confirmed-field',item]).slice(0,14).toUpperCase()}`;if(contracts.场景契约.some(p=>p.场景标识===id))continue;
   const plan={场景标识:id,规则标识:[rule.规则标识],源场景类型:'逐条字段语义设计',来源:rule.来源,页面:rule.页面,...item,尚缺内容:[],说明:'从当前字段业务定义设计有区分度的已准备记录；测试值用于验证字段来源、枚举、快照或归属，不把Mock示例写成默认业务规则'};contracts.场景契约.push(plan);added++;
   for(const evidence of rule.来源){
    const unit=units.find(u=>!u.风险&&u.行===Number(evidence.位置.split(':').at(-1))),row=coverage.逐项.find(r=>r.来源标识===unit.标识),fragment=unit.原文.includes(rule.条款)?rule.条款:evidence.原文;
    const bid=`RB-${fingerprint([unit.标识,rule.规则标识,id]).slice(0,16).toUpperCase()}`;
    row.分支基线??=[];row.结果基线??=[];
    row.分支基线.push({标识:bid,来源片段:fragment,执行角色:item.执行角色,目标端:item.目标端,入口:item.入口,用例契约:item.用例契约,尚缺内容:[],源场景标识:id,源规则标识:rule.规则标识});
    row.结果基线.push({标识:`RR-${fingerprint([unit.标识,id]).slice(0,16).toUpperCase()}`,来源片段:fragment,结果说明:item.用例契约.预期结果[0],分支标识:[bid]});
    row.分支.push({标识:bid,来源片段:fragment,状态:'未覆盖',说明:'新来源契约先锁定后渲染，原有分支保留'});touched.add(unit.标识);
   }
  }
 }
 for(const row of coverage.逐项.filter(r=>touched.has(r.来源标识))){for(const b of row.分支){b.状态='未覆盖';delete b.用例编号;b.说明='新增来源契约导致本条锁定记录变化，返回本来源依赖闭包重新绑定设计';}row.状态='未覆盖';row.分支基线复核={说明:'仅扩展当前来源的字段定义测试；原结果基线和未完成分支全部保留，新契约从需求独立作者生成，不读取已导出用例',内容SHA256:requirementBranchHash(units.find(u=>u.标识===row.来源标识),row)};}
 sealCoverageBranches(units,coverage);await save(`${task}/independent-source-contracts.json`,contracts);await save(`${task}/requirement-coverage.json`,coverage);
 const manifest=await read(`${task}/generation-input-manifest.json`),script=`${family}/extend-confirmed-field-contracts.mjs`;
 if(!manifest.输入文件.some(e=>e.路径===script))manifest.输入文件.push({路径:script,角色:'执行工具',内容类型:'本轮字段语义契约扩展工具',允许定义业务规则:false});for(const e of manifest.输入文件)e['SHA-256']=fingerprint(await fs.readFile(e.路径));await save(`${task}/generation-input-manifest.json`,manifest);
 console.log(JSON.stringify({端:slug,新字段契约:added,受影响来源:touched.size}));
}

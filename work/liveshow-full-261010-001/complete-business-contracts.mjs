import fs from 'node:fs/promises';
import path from 'node:path';
import assert from 'node:assert/strict';
import {fingerprint,requirementBranchHash,sealCoverageBranches} from '../../scripts/requirement-traceability.mjs';
import {splitAtomicResults,hasBalancedDelimiters} from '../../scripts/validate-testcase-json.mjs';
import {verifyMainBasis} from '../../scripts/mainbasis.mjs';

const root=path.resolve(import.meta.dirname,'../..'),family='work/liveshow-full-261010-001';
await verifyMainBasis(root,'liveshow-proto');
const read=async p=>JSON.parse(await fs.readFile(path.join(root,p),'utf8'));
const save=async(p,v)=>fs.writeFile(path.join(root,p),JSON.stringify(v,null,2)+'\n');
const sourceStates=[];
function knownCases(rule,page){
 const text=rule.条款,field=rule.字段,role=rule.角色,result=[];
 const base=[`执行角色为${role}，当前账号具备${page.name}访问权限`];
 const add=(point,pre,steps,expected,extra={})=>{
   assert.equal(splitAtomicResults(expected).length,1,expected);
   result.push({执行角色:role,目标端:page.endName,入口:page.file,用例契约:{前置条件:[...base,...pre],操作步骤:steps,预期结果:[expected]},验证子项:point,场景:`验证${page.name}在${point}场景下的数据和业务结果`,用例类型:'逻辑校验',...extra});
 };
 const view=(object=field||page.name)=>[`进入${page.name}页面`,`查看${object}的记录值`];
 if(/当前关注该主播的人数，不是周期新增粉丝累计/u.test(text))add('当前关注人数',['主播H1当前有用户U1、U2、U3关注；U4曾关注后已取关'],view('粉丝数'),'主播H1粉丝数为3');
 if(/对应日或月新增关注人数，不扣除取关/u.test(text))add('新增关注不扣取关',['统计周期内U1、U2、U3分别新增关注主播H1；U2随后取关'],view('新增粉丝'),'主播H1该周期新增粉丝数为3');
 if(/当前时刻正在直播的去重主播数/u.test(text))add('实时开播人数去重',['本公会H1、H2正在直播；H3已结束直播；列表数据含H1重复记录'],view('直播中'),'直播中人数为2');
 if(/至少完成 1 场直播的去重主播数/u.test(text))add('周期开播人数去重',['所选周期内本公会H1完成2场，H2完成1场；H3未完成直播'],view(field||'开播人数'),'开播人数为2');
 if(/当日累计有效直播满 3 小时的主播数|最新自然日累计有效直播不少于 3 小时的去重主播数|当日累计直播时长达到 3 小时的主播数/u.test(text))add('有效天三小时边界',['当日同一公会关系内H1有效直播179分钟、H2分两场合计180分钟、H3有效直播181分钟'],view(field||'达成有效天'),'达成有效天主播人数为2');
 if(/收益金币汇总|计入收益的礼物金币总和|当日主播收益金币汇总/u.test(text)&&!/[×*]|幸运|分成比例/u.test(text))add('收益金币与分成区分',['本公会关系有效期间且所选周期内H1收益100金币，H2收益200金币；H1转入前收益900金币；公会分成金额另有记录'],view(field||'收益'),'主播收益汇总为100+200=300金币',{计算:{公式:'主播收益汇总 = 纳入周期与公会关系的主播收益相加',数据范围:'所选周期且公会关系有效期间',结果单位:'金币',证据:[0],变量:[{名称:'A',业务含义:'主播H1纳入汇总的收益',单位:'金币',数值:100},{名称:'B',业务含义:'主播H2纳入汇总的收益',单位:'金币',数值:200}],表达式:{运算:'+',参数:[{变量:'A'},{变量:'B'}]},最终值:300}});
 if(/当前场次进入直播间的去重非运营账号用户数/u.test(text))add('场次观众去重排除运营',['当前场次普通用户U1进入2次、U2进入1次；运营账号O1进入1次'],view(field||'观众数量'),'当前场次观众数量为2');
 if(/当前场次非运营账号成功送礼的去重用户数/u.test(text))add('送礼用户去重排除运营',['当前场次U1成功送礼2次、U2成功送礼1次；U3送礼失败；O1为运营账号且送礼成功'],view(field||'送礼观众'),'送礼观众人数为2');
 if(/当前场次非运营账号成功收到的礼物件数之和/u.test(text))add('礼物件数排除失败与运营',['当前场次普通用户两笔成功礼物件数分别2件、3件；失败礼物5件；运营账号礼物8件'],view(field||'礼物数量'),'礼物数量为2+3=5件',{计算:{公式:'礼物数量 = 非运营账号成功礼物件数之和',数据范围:'当前场次',结果单位:'件',证据:[0],变量:[{名称:'A',业务含义:'第一笔成功礼物件数',单位:'件',数值:2},{名称:'B',业务含义:'第二笔成功礼物件数',单位:'件',数值:3}],表达式:{运算:'+',参数:[{变量:'A'},{变量:'B'}]},最终值:5}});
 if(/按.{1,20}时间倒序|列表按加入时间倒序/u.test(text)){
   const attribute=text.match(/按(.+?)时间倒序/u)?.[1]||'加入';
   add(`${attribute}时间降序`,[`目标列表存在同一筛选范围的记录A、B、C，${attribute}时间分别为2026-10-10 09:00、2026-10-10 10:00、2026-10-10 11:00`],view(field||page.name),'列表记录顺序为C、B、A');
 }
 if(/^仅展示当前公会的主播$/u.test(text))add('当前公会主播隔离',['当前管理公会G1，主播H1属于G1，主播H2属于G2'],view(field||'主播列表'),'主播列表仅包含H1');
 if(/^仅展示当前账号可管理且处于启用状态的公会$/u.test(text))add('可管理启用公会交集',['账号可管理G1和G2，G1启用、G2停用；G3启用但当前账号无管理权限'],view('公会列表'),'可选公会列表仅包含G1');
 if(/^默认(?:审核中|在会|今日|本月|近半年)$/u.test(text))add('首次进入默认选项',['本次首次进入页面，未设置筛选条件'],view(field||'筛选项'),`当前选项为${text.slice(2)}`);
 if(/(?:未填显示|无处置结果显示)[「“]([^」”]+)[」”]/u.test(text)){
  const empty=text.match(/(?:未填显示|无处置结果显示)[「“]([^」”]+)[」”]/u)[1];
  add('空值展示区分',['目标记录处于允许展示该项的已处理状态，该项原始内容为空'],view(field),`${field}显示“${empty}”`);
 }
 if(/当前登录公会长的名称和账号唯一标识/u.test(text)){
  add('当前登录公会长名称',['登录公会长账号名称为“测试公会长A”，账号唯一标识为600001'],view('名称'),'名称显示“测试公会长A”');
  add('当前登录公会长账号标识',['登录公会长账号名称为“测试公会长A”，账号唯一标识为600001'],view('用户ID'),'用户ID显示600001');
 }
 if(/主播账号唯一标识/u.test(text)&&field==='主播 ID')add('主播唯一标识',['当前查看主播H1的账号唯一标识为500001，另一主播H2的标识为500002'],view(field),'主播ID显示500001');
 if(/当前主播账号头像和名称/u.test(text))add('主播名称取当前资料',['主播H1当前账号名称为“测试主播甲”，历史名称为“测试主播乙”'],view('名称'),'名称显示“测试主播甲”');
 if(/当前登录角色为公会长/u.test(text))add('登录身份展示',['当前登录账号具有公会长身份'],view('身份'),'身份显示公会长');
 if(/平台终审待审核时公会停用，状态为已失效/u.test(text)){
  add('停用公会申请失效',['入会申请J1为平台终审待审核；其目标公会已被平台停用'],view('申请状态'),'申请J1状态为已失效');
  add('停用公会申请失效原因',['入会申请J1为平台终审待审核；其目标公会已被平台停用'],view('失效原因'),'申请J1失效原因显示“申请公会已停用”');
 }
 if(/本次申请公会审核通过后，自动进入平台审核节点/u.test(text))add('公会初审通过转平台终审',['入会申请J1处于待公会审核；当前公会启用；申请人尚未加入公会'],[`进入${page.name}页面`,'选择入会申请J1的通过操作','点击确认通过按钮','查看申请J1的处理节点'],'申请J1进入平台审核节点',{用例类型:'业务流程',状态转换:{共同业务对象:'入会申请单',来源状态:'待公会审核',触发动作:'公会初审通过',执行角色:role,操作端:page.endName,目标状态:'待平台审核',观察端:['用户App','公会App','管理后台']}});
 if(/^通过 -> 立即结束当前直播、解除公会关系并失去主播身份$/u.test(text)){
   const pre=['退会申请L1待公会审核；主播H1当前在会且正在直播'],steps=[`进入${page.name}页面`,'选择退会申请L1的通过操作','点击确认按钮','查看主播H1的公会关系'];
   add('退会通过解除公会关系',pre,steps,'主播H1公会关系为已退出',{用例类型:'业务流程',状态转换:{共同业务对象:'主播公会关系',来源状态:'在会',触发动作:'公会通过退会申请',执行角色:role,操作端:page.endName,目标状态:'已退出',观察端:['用户App','公会App']}});
 }
 if(/^驳回 -> 保留主播身份和公会关系$/u.test(text))add('退会驳回保留在会关系',['退会申请L1待公会审核；主播H1当前在会'],[`进入${page.name}页面`,'选择退会申请L1的驳回操作','清空驳回理由输入框','点击确认驳回按钮','查看主播H1的公会关系'],'主播H1公会关系仍为在会',{用例类型:'业务流程'});
 if(/^公会长账号被停用后不可登录，不影响公会内主播账号$/u.test(text))add('停用公会长拒绝登录',['公会长账号A1已停用，准备其正确账号和密码，公会仍正常'],['进入公会登录页面','输入公会账号A1','输入账号A1的正确密码','点击登录按钮'],'停留在公会登录页面',{用例类型:'异常用例'});
 if(/^新设备登录成功后，旧设备会话立即失效$/u.test(text))add('新设备登录使旧会话失效',['同一公会长账号A1已在设备D1成功登录，设备D2尚未登录'],['在设备D2输入账号A1及正确密码','在设备D2点击登录按钮','在设备D1刷新公会首页'],'设备D1提示“账号已在其他设备登录”',{用例类型:'业务流程'});
 if(/^新设备登录失败不影响旧设备现有会话$/u.test(text))add('失败登录保留旧会话',['公会长A1已在设备D1成功登录；D2未登录'],['在设备D2输入账号A1及错误密码','在设备D2点击登录按钮','在设备D1刷新公会首页'],'设备D1仍可访问公会首页',{用例类型:'异常用例'});
 if(/^当前页不提供删除入口$/u.test(text))add('等级配置无删除操作',['当前Tab已有1级、2级配置'],view('等级配置行'),'等级配置行没有删除入口');
 if(/^1 级金币数值固定为 0 且不可修改$/u.test(text))add('一级门槛固定零',['当前Tab已有1级配置'],view('1级金币数值'),'1级金币数值为0');
 if(/^2 级及以上必填，并且必须大于上一级/u.test(text)){
  for(const n of [0,100,101])add(`二级门槛${n}金币`,['1级门槛固定0，2级门槛原为100，3级门槛原为200；每级已有有效图片'],[`进入${page.name}页面`,'选择主播等级Tab',`输入2级金币数值${n}`,'点击保存按钮','查看当前Tab配置保存状态'],n<=0?'2级金币数值不允许保存':`2级门槛保存为${n}金币`,{用例类型:n<=0?'异常用例':'逻辑校验'});
 }
 if(/^每次新增等级，当前 Tab 的等级编号自动加 1/u.test(text))add('新增等级连续编号',['当前Tab已有1级至3级，其他Tab配置各自独立'],[`进入${page.name}页面`,'选择主播等级Tab','点击新增等级按钮','查看新增等级编号'],'新增等级编号为4');
 if(/^切换 Tab 保留各自未保存的输入和图片$/u.test(text))add('Tab切换保留未保存输入',['主播等级2级原门槛100，财富等级2级原门槛200，两者均已有有效图片'],[`进入${page.name}页面`,'选择主播等级Tab','输入2级门槛150','选择财富等级Tab','输入2级门槛250','选择主播等级Tab','查看2级门槛输入值'],'主播等级2级未保存门槛保持150');
 if(/^取消选择保留原图片$/u.test(text))add('取消图片选择保留原图',['当前Tab的2级已有有效图片A'],[`进入${page.name}页面`,'点击2级上传图片入口','取消系统图片选择','查看2级图片预览'],'2级图片仍为图片A');
 if(/^非图片或损坏图片提示重新选择，保留原有有效图片$/u.test(text))add('损坏图片保留有效原图',['当前Tab的2级已有有效图片A，准备无法解码的图片文件B'],[`进入${page.name}页面`,'点击2级上传图片入口','选择损坏图片文件B','查看2级图片预览'],'2级图片仍为图片A',{用例类型:'异常用例'});
 if(/^缺少图片时提示对应等级并阻止保存$/u.test(text))add('缺少等级图片阻止保存',['当前Tab的2级门槛合法但没有图片，其他等级输入合法'],[`进入${page.name}页面`,'点击保存按钮','查看2级图片校验提示'],'提示2级缺少图片',{用例类型:'异常用例'});
 return result;
}
for(const slug of ['user','guild','admin']){
 const task=`${family}/${slug}`,[units,coverage,extraction,index,contracts]=await Promise.all(['requirement-units.json','requirement-coverage.json','source-rule-extraction.json','mainbasis-page-index.json','independent-source-contracts.json'].map(n=>read(`${task}/${n}`)));
 assert.ok(!coverage.逐项.some(r=>r.分支.some(b=>b.状态==='已设计')),'语义设计须先于候选生成');
 let added=0;
 for(const rule of extraction.规则){
  const page=index.页面[rule.页面[0]],items=knownCases(rule,page);
  for(const item of items){
   const id=`SC-${fingerprint([rule.规则标识,item.验证子项,item.用例契约]).slice(0,14).toUpperCase()}`;
   if(contracts.场景契约.some(p=>p.场景标识===id))continue;
   const plan={场景标识:id,规则标识:[rule.规则标识],源场景类型:'逐条语义设计',来源:rule.来源,页面:rule.页面,...item,尚缺内容:[],说明:'当前条款的逐条语义设计，包含具体测试数据、明确动作及单一观察结果；先锁定契约后渲染'};
   contracts.场景契约.push(plan);added++;
   for(const e of rule.来源){
    const unit=units.find(u=>u.行===Number(e.位置.split(':').at(-1))&&!u.风险),row=coverage.逐项.find(r=>r.来源标识===unit.标识);
    const fragment=unit.原文.includes(rule.条款)?rule.条款:e.原文;
    const branchId=`RB-${fingerprint([unit.标识,rule.规则标识,id]).slice(0,16).toUpperCase()}`;
    const branch={标识:branchId,来源片段:fragment,执行角色:item.执行角色,目标端:item.目标端,入口:item.入口,用例契约:item.用例契约,尚缺内容:[],源场景标识:id,源规则标识:rule.规则标识};
    row.分支基线??=[];row.结果基线??=[];
    row.分支基线.push(branch);row.分支.push({标识:branchId,来源片段:fragment,状态:'未覆盖',说明:'逐条语义契约已补齐，尚未渲染及校验'});
    row.结果基线.push({标识:`RR-${fingerprint([unit.标识,id]).slice(0,16).toUpperCase()}`,来源片段:fragment,结果说明:item.用例契约.预期结果[0],分支标识:[branchId]});
    row.分支基线复核={说明:'对当前来源补充具体数据和单结果分支，保留仍未完成的原始发现，不把新增契约数量当作完整覆盖',内容SHA256:requirementBranchHash(unit,row)};
   }
   if(item.状态转换){const state={...item.状态转换,状态转换标识:`ST-${fingerprint(item.状态转换).slice(0,16).toUpperCase()}`,证据:rule.来源,关联场景:[id]};sourceStates.push(state);}
  }
 }
 sealCoverageBranches(units,coverage);await save(`${task}/requirement-coverage.json`,coverage);await save(`${task}/independent-source-contracts.json`,contracts);
 const manifest=await read(`${task}/generation-input-manifest.json`);
 const script=`${family}/complete-business-contracts.mjs`;if(!manifest.输入文件.some(e=>e.路径===script))manifest.输入文件.push({路径:script,角色:'执行工具',内容类型:'本轮逐条语义设计工具',允许定义业务规则:false});
 for(const e of manifest.输入文件)e['SHA-256']=fingerprint(await fs.readFile(path.join(root,e.路径)));await save(`${task}/generation-input-manifest.json`,manifest);
 console.log(JSON.stringify({端:slug,新增具体业务契约:added,已就绪契约:contracts.场景契约.filter(s=>!s.尚缺内容.length).length}));
}
await save(`${family}/reviewed-state-transitions.json`,{schemaVersion:'1.0',状态转换:sourceStates,说明:'从本轮逐条语义契约确认的状态转换；其余发现仍须继续，不声明全流程闭环'});

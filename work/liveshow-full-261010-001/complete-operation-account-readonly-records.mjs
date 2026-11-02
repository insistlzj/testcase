import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {publishSourceContracts} from './source-contract-publisher.mjs';
const family='work/liveshow-full-261010-001';await verifyMainBasis(process.cwd(),'liveshow-proto');
const calc=(values,op,meanings,unit='虚拟金币')=>({公式:op==='-'?'累计成功发放减去累计成功消费':op==='*'?'礼物单价乘成功数量':'纳入记录相加',数据范围:'所选运营账号O1的成功记录',结果单位:unit,证据:[0],变量:values.map((n,i)=>({名称:`V${i}`,数值:n,单位:op==='*'&&i===1?'件':unit,业务含义:meanings[i]})),表达式:{运算:op,参数:values.map((_,i)=>({变量:`V${i}`}))},最终值:op==='-'?values[0]-values[1]:op==='*'?values[0]*values[1]:values.reduce((a,b)=>a+b,0)});
function author(r,page,extraction){
 const name=r.页面[0];if(!['guild-operation-account-detail.html','admin-operation-account-detail.html'].includes(name))return [];
 const guild=name.startsWith('guild-'),out=[],role=guild?'公会长':'平台管理员',end=guild?'公会App':'管理后台';
 const base=[`${role}A1正常登录，具有当前所选运营账号O1(ID5001)的查看权限；O1归属启用公会G1(ID3001，名称公会甲)，当前名称运营甲、头像图片甲、登录账号Op123；另有G2的O2(ID5002)，资料及资产不同`,'O1上月成功发放80并成功送礼消费40，本月成功发放100并成功送礼消费30；没有其他成功收支，累计发放180、累计消费70、当前虚拟余额110；另有本月失败发放50、失败送礼90，不计入成功收支','本月唯一成功发放I1于2026年10月12日10:00由公会长账号A1执行，发放前余额40、发放100后余额140；本月唯一成功送礼记录R1于10月12日11:00赠送普通礼物鲜花甲，单价10虚拟金币、数量3；两笔记录均已持久化且没有并发修改'];
 const add=(point,pre,steps,result,extra={})=>out.push({执行角色:role,目标端:end,入口:page.file,验证子项:point,场景:`验证${role}查看运营账号记录时${point}的结果`,用例类型:'业务流程',用例契约:{前置条件:[...base,...pre],操作步骤:['进入运营账号O1(ID5001)详情',...steps],预期结果:[result]},...extra});
 if(guild){
  if(r.条款==='当前运营账号资料和唯一标识')for(const [field,value] of [['头像','图片甲'],['名称','运营甲'],['账号ID','5001']])add(`公会运营详情${field}对应所选账号`,[],[`查看账号${field}`],`${field}为${value}`);
  if(r.条款==='启用或禁用')for(const state of ['启用','禁用'])add(`公会运营详情显示${state}状态`,[`O1平台未停用，当前公会设置账号状态为${state}，公会管理权限开启`],['查看账号启用状态'],`账号启用状态为${state}`);
  if(r.条款==='与平台管理权限锁定状态分开')for(const state of ['启用','禁用'])add(`关闭管理权限保留${state}状态展示`,[`O1平台未停用，公会先前设置账号状态为${state}；平台仅关闭O1公会管理权限，没有修改其账号启用状态`],['查看账号启用状态'],`账号启用状态仍为${state}`);
  if(r.条款==='账号历史成功送礼实际消费虚拟金币总和')add('公会运营历史累计消费跨月合计',[],['查看累计消费指标'],'累计消费合计为40+30=70虚拟金币',{计算:calc([40,30],'+',['上月成功消费','本月成功消费'])});
  if(r.条款==='按自然日汇总该账号虚拟金币消费')add('运营详情日消费不混失败或其他账号',['当前日期范围仅2026年10月12日；O2该日另有成功消费60虚拟金币；O1该日失败消费90不计入本条'],['查看10月12日消费金币'],'10月12日消费金币为30虚拟金币');
 }else{
  if(r.条款==='头像、名称、登录账号和所属公会，由公会维护')for(const [field,value] of [['头像','图片甲'],['名称','运营甲'],['登录账号','Op123'],['所属公会','公会甲']])add(`后台运营详情${field}采用所属账号资料`,[],[`查看账号${field}`],`${field}为${value}`);
  if(r.条款==='Σ 发放金币 - Σ 成功消费金币')add('后台运营余额按成功收支差额',[],['查看虚拟金币余额'],'虚拟金币余额计算结果为180-70=110虚拟金币',{计算:calc([180,70],'-',['累计成功发放','累计成功消费'])});
  if(r.条款==='发放后余额 = 发放前余额 + 发放金币')add('后台单次发放余额取当次快照',[],['选择发放记录Tab','查看发放记录I1的发放后余额'],'发放后余额计算结果为40+100=140虚拟金币',{计算:calc([40,100],'+',['I1发放前余额','I1本次成功发放'])});
  if(r.条款==='消费金币 = 礼物单价 × 数量')add('后台运营单次送礼消费复算',[],['选择送礼记录Tab','查看记录R1的消费金币'],'消费金币计算结果为10*3=30虚拟金币',{计算:calc([10,3],'*',['R1礼物单价','R1成功赠送数量'])});
  if(r.条款==='切换 Tab -> 加载记录'){
   add('后台运营发放Tab加载本账号发放',[],['选择发放记录Tab','查看所加载的记录'],'发放记录仅包含O1的成功发放I0与I1');
   add('后台运营送礼Tab加载本账号消费',['O1上月成功送礼记录R0，本月成功送礼R1；O2有其他成功送礼记录，不属于O1'],['选择送礼记录Tab','查看所加载的记录'],'送礼记录仅包含O1的成功消费R0与R1');
  }
 }
 return out;
}
for(const end of ['guild','admin'])console.log(JSON.stringify({端:end,...await publishSourceContracts(`${family}/${end}`,author,`${family}/complete-operation-account-readonly-records.mjs`)}));

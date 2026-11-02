import {pathToFileURL} from 'node:url';
import {prepareIssueRecord} from '../../scripts/projects/luma-live/record-preparation.mjs';
import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {publishSourceContracts} from './source-contract-publisher.mjs';
const family='work/liveshow-full-261010-001';await verifyMainBasis(process.cwd(),'liveshow-proto');
const calc=(values,op,meanings,scope,units)=>({公式:op==='*'?'本次单价乘成功赠送数量':'本次发放前余额加发放金币',数据范围:scope,结果单位:'虚拟金币',证据:[0],变量:values.map((n,i)=>({名称:`V${i}`,数值:n,单位:units?.[i]||'虚拟金币',业务含义:meanings[i]})),表达式:{运算:op,参数:values.map((_,i)=>({变量:`V${i}`}))},最终值:op==='*'?values[0]*values[1]:values.reduce((a,b)=>a+b,0)});
export function author(r,page){
 const name=r.页面[0];if(!['guild-operation-gift-records.html','admin-operation-gift-records.html','admin-operation-issue-records.html'].includes(name))return [];
 const guild=name.startsWith('guild-'),issue=name==='admin-operation-issue-records.html',out=[],role=guild?'公会长':'平台管理员',end=guild?'公会App':'管理后台';
 const base=[`${role}A1正常登录且具备所选记录的查看权限；G1名下运营账号O1(ID5001，昵称AlphaOne，登录账号Op123)、O2(ID5002，昵称BetaTwo，登录账号Op456)，G2名下O3(ID6001，昵称Gamma，登录账号Op789)，公会均启用；数据无并发修改`,'受控当前业务日2026年10月12日；R1为G1/O1于10月12日10:00成功赠送普通礼物鲜花甲，单价10虚拟金币、数量3，接收主播H1(ID2001，昵称主播甲)；R2为G1/O2于10月12日11:00成功赠送定制礼物定制甲，单价20虚拟金币、数量2，接收H2(ID2002，昵称主播乙)','另有10月11日G1/O1成功送礼R0，以及10月12日G2/O3成功送礼R4；G1/O1的失败尝试R3未形成成功赠送记录；所列日期范围内没有其他成功赠送'];
 const add=(point,pre,steps,result,extra={})=>{const plan={来源:r.来源,执行角色:role,目标端:end,入口:page.file,验证子项:point,场景:`验证${role}查询虚拟金币记录时${point}的结果`,用例类型:'业务流程',用例契约:{前置条件:[...(issue?[]:base),...pre],操作步骤:steps,预期结果:[result]},...extra};if(issue&&!prepareIssueRecord(plan,extra.准备设计标识))throw new Error('缺少发放记录准备设计标识');out.push(plan);};
 if(guild){
  const selected=['当前公会G1，送礼记录页已选O1及O2两个运营账号，日期范围仅2026年10月12日'];
  const open=['进入当前公会运营送礼记录页','点击成功记录R1'];
  if(r.条款==='每行一笔成功赠送记录')add('公会送礼列表不混失败或外部账号',selected,['进入当前公会运营送礼记录页','查看成功赠送记录列表'],'记录列表仅包含R1、R2');
  if(r.条款==='单价 × 数量，均为运营账号虚拟金币')add('公会送礼列表消费使用虚拟币',selected,['进入当前公会运营送礼记录页','查看成功记录R1的消费金币'],'消费金币计算结果为10*3=30虚拟金币',{计算:calc([10,3],'*',['R1单价','R1数量'],'成功记录R1',['虚拟金币/件','件'])});
  if(r.条款==='礼物单价 × 赠送数量，不等于主播分成')add('公会虚拟送礼详情消费复算',selected,[...open,'查看消费金币'],'消费金币计算结果为10*3=30虚拟金币',{计算:calc([10,3],'*',['R1单价','R1数量'],'成功记录R1',['虚拟金币/件','件'])});
  for(const [clause,point,field,value] of [['该笔成功赠送发生时间','公会虚拟送礼时间取本笔','赠送时间','2026年10月12日10:00'],['赠送礼物名称','公会虚拟送礼名称取本笔','礼物名称','鲜花甲'],['本次赠送采用的单件礼物金币价格','公会虚拟送礼单价取本笔','礼物单价','10虚拟金币'],['该笔礼物件数，单位为件','公会虚拟送礼数量取成功件数','赠送数量','3件']])if(r.条款===clause)add(point,selected,[...open,`查看${field}`],`${field}为${value}`);
  if(r.条款==='对应普通、定制等礼物类型')for(const [id,type] of [['R1','普通礼物'],['R2','定制礼物']])add(`公会虚拟送礼${type}类型`,selected,['进入当前公会运营送礼记录页',`点击成功记录${id}`,'查看礼物类型'],`礼物类型为${type}`);
  if(r.条款==='该笔礼物接收主播的名称及唯一标识')for(const [field,value] of [['主播名称','主播甲'],['主播ID','2001']])add(`公会虚拟送礼接收${field}`,selected,[...open,`查看接收${field}`],`接收${field}为${value}`);
  if(r.条款==='筛选范围内成功送礼记录数')add('公会运营送礼次数不等于赠送件数',selected,['进入当前公会运营送礼记录页','查看总送礼次数'],'总送礼次数为2次');
  if(r.条款==='筛选范围内各成功送礼记录的礼物单价乘赠送数量之和')add('公会运营总消费只汇总筛选成功记录',selected,['进入当前公会运营送礼记录页','查看总消费金币'],'总消费金币计算结果为30+40=70虚拟金币',{计算:calc([30,40],'+',['R1消费','R2消费'],'所选O1/O2在10月12日成功记录')});
  if(r.条款==='点击记录 -> 打开送礼详情')add('公会点击记录打开对应送礼详情',selected,[...open,'查看详情对应的礼物名称'],'详情礼物名称为鲜花甲');
 }else if(issue){
  const prep=['成功发放I1为G1/O1，于2026年10月12日10:00由公会长A1(ID1001)发放100虚拟金币，发放前余额40、发放后余额140；I2为G1/O2当日发放，I3为G2/O1历史关系期间的当日发放，I0为G1/O1在10月11日发放；无其他符合本条筛选条件记录'];
  // I3 deliberately belongs to a different issuing guild/account; use O3,
  // never attach a current O1 record to an unproven former guild relationship.
  prep[0]=prep[0].replace('G2/O1历史关系期间的当日发放','G2/O3的当日发放');
  const find=['进入运营金币发放记录页','选择所属公会G1','输入运营账号ID5001','选择日期范围2026年10月12日至10月12日','点击查询按钮'];
  if(r.条款==='本次公会发放的正整数虚拟金币')add('后台发放金币取本次成功金额',prep,[...find,'查看记录I1发放金币'],'I1发放金币为100虚拟金币',{准备设计标识:'issue-amount'});
  if(r.条款==='发放前余额 + 发放金币')add('后台发放记录余额复算',prep,[...find,'查看记录I1发放后余额'],'发放后余额计算结果为40+100=140虚拟金币',{准备设计标识:'issue-balance',计算:calc([40,100],'+',['I1发放前余额','I1本次发放'],'成功发放I1')});
  if(r.条款==='实际执行发放的公会账号')add('后台发放操作人采用公会执行者',prep,[...find,'查看记录I1操作人'],'操作人为公会长账号A1(ID1001)',{准备设计标识:'issue-operator'});
  if(r.条款==='发放成功时间，计入对应自然月额度')add('后台发放时间取成功时刻',prep,[...find,'查看记录I1发放时间'],'发放时间为2026年10月12日10:00',{准备设计标识:'issue-time'});
  if(r.条款==='查询 -> 公会、账号和时间取交集')add('后台发放三条件取交集',prep,[...find,'查看筛选结果'],'筛选结果仅包含成功发放I1',{准备设计标识:'issue-intersection'});
 }else{
  const find=['进入运营账号送礼记录页','选择所属公会G1','输入运营账号ID5001','选择赠送日期范围2026年10月12日至10月12日','点击查询按钮'];
  if(r.条款==='赠送时普通或定制礼物及接收主播快照')for(const [field,value] of [['礼物名称','鲜花甲'],['接收主播名称','主播甲'],['接收主播ID','2001']])add(`后台虚拟送礼${field}保留快照`,['当前鲜花礼物已更名鲜花乙，H1当前昵称已改为主播丙；历史R1快照仍为赠送时名称及主播资料'],[...find,`查看记录R1的${field}`],`R1的${field}为${value}`);
  if(r.条款==='礼物单价 × 赠送数量，从虚拟金币账户扣减')add('后台虚拟送礼记录消费复算',[],[...find,'查看记录R1的消费金币'],'消费金币计算结果为10*3=30虚拟金币',{计算:calc([10,3],'*',['R1单价','R1成功赠送数量'],'成功记录R1',['虚拟金币/件','件'])});
  if(r.条款==='成功扣减和送礼完成时间')add('后台虚拟送礼时间取成功完成',[],[...find,'查看记录R1的赠送时间'],'赠送时间为2026年10月12日10:00');
  if(r.条款==='输入运营账号昵称或账号 ID，忽略大小写进行模糊搜索')for(const [point,key] of [['昵称忽略大小写模糊查询','aLpHa'],['账号ID局部匹配查询','5001']])add(`后台运营送礼${point}`,[],['进入运营账号送礼记录页','选择所属公会G1',`输入运营账号查询词${key}`,'选择赠送日期范围2026年10月12日至10月12日','点击查询按钮','查看查询结果'],'查询结果仅包含O1成功记录R1');
  if(r.条款==='与所属公会、赠送时间条件取交集')add('后台运营送礼三条件交集',[],[...find,'查看查询结果'],'查询结果仅包含O1成功记录R1');
  if(r.条款==='登录账号不作为搜索字段')add('后台运营送礼不按登录账号匹配',[],['进入运营账号送礼记录页','选择所属公会G1','输入运营账号查询词Op123','选择赠送日期范围2026年10月12日至10月12日','点击查询按钮','查看查询结果'],'查询结果没有匹配记录');
 }
 return out;
}
if(import.meta.url===pathToFileURL(process.argv[1]||'').href)for(const end of ['guild','admin'])console.log(JSON.stringify({端:end,...await publishSourceContracts(`${family}/${end}`,author,`${family}/complete-operation-issue-gift-records-and-search.mjs`)}));

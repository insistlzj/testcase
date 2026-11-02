import fs from 'node:fs/promises';
import {publishSourceContracts} from './source-contract-publisher.mjs';
import {fingerprint} from '../../scripts/requirement-traceability.mjs';
import {selectPreparation,recordPreparationReview} from '../../scripts/execution-preparation.mjs';
const family='work/liveshow-regenerate-261015-001',script=family+'/author-current-contracts.mjs';
function author(r,page,extraction,index){
 const key=r.页面[0],t=r.条款,f=r.字段,m=r.模型||{},items=[];
 const same=extraction.规则.filter(x=>x.页面.includes(key));
 const add=(point,pre,steps,result,{data=[],priority='P2',reason='读取已存在数据，不改变账号、资金或业务状态',type='功能需求',calc=null,state=null}={})=>{
  const plan={场景标识:`SC-${fingerprint([r.规则标识,point,pre,steps,result]).slice(0,14).toUpperCase()}`,规则标识:[r.规则标识],来源:r.来源,执行角色:r.角色,目标端:page.endName,页面:r.页面,入口:page.file,入口证据:[],验证子项:point,场景:`验证${page.name}的${point}`,用例类型:type,优先级:priority,优先级依据:reason,计算:calc,尚缺内容:[],说明:`当前原文：${t}；本条只验证${point}`,用例契约:{前置条件:pre,操作步骤:steps,预期结果:[result],备注:data.map(x=>'测试数据：'+x)},...(state?{状态转换:state}:{})};
  const selections=pre.map((条件,i)=>({条件,用途:i===0?'入口权限':'状态隔离',必要性:i===0?`${r.角色}身份用于进入${page.name}本端入口`:`缺少“${条件}”时，${point}的观察对象或来源状态不成立`,关联步骤:[1]}));
  selectPreparation(plan,selections,{删去条件的影响:`本条观察${point}，只保留本端身份及该观察对象；操作取值写入步骤，记录字段输入单列测试数据，不附加其他模块的环境说明`,优先级判断:reason});
  recordPreparationReview(plan,`已按当前条款“${t}”核对：${steps.join('；')}直接观察“${result}”；前提仅建立${pre.join('、')}，不把触发动作预先完成，不用实现示例代替业务规则`);
  items.push(plan);
 };
 const login=()=>`${r.角色}已登录`;
 const open=()=>`进入${page.name}`;
 // Literal navigation is a page transition, never a surrogate for payment,
 // moderation, approval or an external callback.
 if(m.类型==='状态转换'&&typeof m.触发==='string'&&typeof m.结果==='string'){
  const trigger=m.触发.replace(/^已登录用户/u,'').replace(/^通知说明/u,'');
  if(/^点击[^，；。或]{1,20}$/u.test(trigger)&&/^进入[^，；。或且]{1,24}$/u.test(m.结果)
   &&!/(对应|^进入该|权限|申请|审核|封禁|删除|失效|结算|充值|房间|直播间|用户主页|主播主页)/u.test(m.结果)){
    const extra=/卡片|记录|行|通知/u.test(trigger)?[`当前${page.name}存在一条可查看记录`]:[];
    add(`${trigger.slice(2)}页面去向`,[login(),...extra],[open(),trigger,'查看当前页面'],m.结果,{type:'业务流程'});
  }
 }
 if(f&&m.类型==='字段默认'&&/^默认(?:为)?[^，；。]{1,18}$/u.test(t)&&!/[×+÷=]|按|排序|计算|时间|值为空/u.test(t)){
  const value=t.replace(/^默认(?:为)?/u,'');
  add(`${f}初始值`,[login(),'本次首次打开未修改的表单或筛选页'],[open(),`查看${f}`],`${f}默认值为${value}`);
 }
 // The assertion is field presence, not a claim that arbitrary saved values
 // are already known. Quantities, calculations and conditional contents are
 // authored separately below.
 if(m.类型==='字段展示'&&f&&/^展示|^显示/u.test(t)&&!/[，；。]|按|当前仍|未填|只|仅|最多|最少|不|数量|人数|累计|收益|余额|金币|次数|时长|等级|状态|进度|日期|时间|可编辑|点击|可点/u.test(t)){
  const fields=t.replace(/^展示|^显示/u,'').split(/、|和/u).map(v=>v.trim()).filter(Boolean);
  for(const field of fields){
   if(field.length>18||/当前|对应|匹配|本场|该|各/u.test(field))continue;
   add(`${field}字段呈现`,[login(),`${page.name}存在包含${field}的记录`],[open(),`查看${f}区域`],`${f}区域显示${field}`);
  }
 }
 // Explicit single field labels whose identity is the business rule.
 if(f&&/^(?:仅)?(?:正常、封禁|待审核、已通过、已驳回、已失效|通过、驳回)$/u.test(t)){
  add(`${f}可选状态`,[login()],[open(),`查看${f}可选项`],`${f}可选项为${t.replace(/^仅/u,'')}`);
 }
 // Empty affiliation is directly observable in the target list.
 if(key==='admin-user-list.html'&&f==='所属公会'&&t.includes('无公会显示'))add('未入会用户公会占位',[login(),'目标用户没有当前有效公会关系'],['进入用户列表','查看目标用户行','查看所属公会字段'],'所属公会显示“-”');
 // Login paths use real credentials prepared for the selected account. The
 // password is test input and is not repeated in prerequisites.
 if(key==='guild-login.html'){
  const start=['进入公会登录页','输入公会账号“Chief123”','输入密码“Test1234!”','点击登录'];
  const data=['平台已创建公会长账号Chief123，密码Test1234!'];
  if(t==='登录校验通过 -> 进入「选择公会」')add('公会长成功登录',['当前未登录','公会长账号启用且可管理一个启用公会'],[...start,'查看当前页面'],'进入选择公会页面',{data,type:'业务流程',priority:'P1',reason:'公会长登录是公会端全部业务的共同入口'});
  if(t==='账号已停用 -> 停留当前页并提示“账号已停用”')add('停用公会长登录提示',['当前未登录','公会长账号已停用'],[...start,'查看登录提示'],'提示“账号已停用”',{data,type:'异常用例',priority:'P1',reason:'停用账号不得取得管理会话'});
  if(t==='账号或密码错误 -> 停留当前页并提示“账号或密码错误”')add('密码错误提示',['当前未登录','公会长账号启用'],['进入公会登录页','输入公会账号“Chief123”','输入错误密码“Wrong123!”','点击登录','查看登录提示'],'提示“账号或密码错误”',{data,type:'异常用例',priority:'P1',reason:'错误凭据不能建立管理会话'});
  if(t==='运营账号不能登录公会端')add('运营账号拒绝公会端登录',['当前未登录','运营账号处于启用状态'],['进入公会登录页','输入运营账号“Operator123”','输入其正确密码“Test1234!”','点击登录','查看当前页面'],'仍停留在公会登录页',{data:['启用运营账号Operator123，密码Test1234!'],type:'异常用例',priority:'P1',reason:'隔离运营身份与公会长管理权限'});
 }
 // Home notification decision branches: no simulated service failure needed.
 if(key==='live-plaza.html'){
  if(t.includes('点击暂不开启 -> 仅关闭说明'))add('暂不开启关闭说明',[login(),'当前显示首次通知授权说明'],['点击暂不开启','查看通知授权说明'],'通知授权说明关闭',{type:'业务流程'});
  if(t==='无符合数据时隐藏')add('无关注直播隐藏关注区',[login(),'已关注账号中没有正在直播的主播'],['进入首页','查看关注区'],'首页不显示关注区');
 }
 if(key==='guild-notifications.html'&&f==='未读标记'&&t==='未读通知显示圆点，已读不显示'){
  add('未读通知圆点',[login(),'存在一条未读平台系统公告'],[open(),'查看该公告的未读标记'],'该公告显示未读圆点');
  add('已读通知无圆点',[login(),'存在一条已读平台系统公告'],[open(),'查看该公告的未读标记'],'该公告不显示未读圆点');
 }
 if(key==='guild-join-review-detail.html'&&f==='驳回理由'&&t.includes('未填显示'))add('空驳回理由占位',[login(),'目标入会申请已被公会驳回且未填写驳回理由'],[open(),'查看公会审核节点的驳回理由'],'公会审核节点的驳回理由显示“未填写”');
 if(key==='admin-lucky-gift-config.html'&&t.includes('默认 1%'))add('幸运礼物收益初始比例',[login(),'幸运礼物收益配置首次初始化且尚未修改'],[open(),'查看幸运礼物收益比例'],'幸运礼物收益比例为1%');
 return items;
}
for(const slug of ['user','guild','admin'])console.log(JSON.stringify({端:slug,...await publishSourceContracts(family+'/'+slug,author,script)}));

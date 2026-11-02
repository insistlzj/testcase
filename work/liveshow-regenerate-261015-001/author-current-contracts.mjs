import fs from 'node:fs/promises';
import {publishSourceContracts} from './source-contract-publisher.mjs';
import {fingerprint} from '../../scripts/requirement-traceability.mjs';
import {selectPreparation,recordPreparationReview,preparationHash as awaitPreparationHash} from '../../scripts/execution-preparation.mjs';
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

 // Date-based ordering uses three deliberately different source timestamps;
 // it never substitutes the live contribution-board template.
 const order=t.match(/(?:按|默认按)([^，；。]{1,12}时间)倒序/u);
 if(order&&!/配置|权重|同一|时间轴|最近一次/u.test(t)&&!key.startsWith('views/')&&/列表|记录|通知|粉丝|关注|好友|房管/u.test(page.name+' '+f)){
  const time=order[1];
  add(`${time}倒序`,[login(),'本次查询范围只包含记录R1、R2、R3'],[open(),'查看三条记录的排列顺序'],'记录从前到后依次为R2、R3、R1',{
   data:[`R1的${time}为2026年10月12日09:00，R2为同日11:00，R3为同日10:00；录入顺序R1、R2、R3，三条记录均满足本页查询条件`],type:'逻辑校验'});
 }
 // Independently calculable signed follower delta. Scope records are inputs,
 // not a set of already computed dashboard totals.
 if(/新增(?:关注|粉丝)人数.{0,3}[-－].{0,3}取关人数/u.test(t)&&!key.startsWith('views/')){
  for(const [follow,unfollow,total]of [[3,1,2],[1,3,-2],[2,2,0]])add(`新增粉丝差额${total}`,[login(),'所选统计周期仅包含本条关注与取关事件'],[open(),'查看新增粉丝指标'],`新增粉丝计算结果=${total}人`,{
   data:[`所选周期新增关注${follow}人，取关${unfollow}人；没有其他关系变动，均为非运营账号`],type:'逻辑校验',
   calc:{公式:'新增粉丝=新增关注人数-取关人数',数据范围:'本次所选周期内的非运营账号关注及取关事件',结果单位:'人',证据:[0],变量:[{名称:'follow',数值:follow,业务含义:'本周期新增关注人数',单位:'人'},{名称:'unfollow',数值:unfollow,业务含义:'本周期取关人数',单位:'人'}],表达式:{运算:'-',参数:[{变量:'follow'},{变量:'unfollow'}]},最终值:total}});
 }
 // Current summary defines lucky gift host income on gross value, not the
 // purchaser's net debit. Observe only pages that expose that income.
 const luckyIncome=/幸运礼物.*(?:收益|计入|汇总)|幸运礼物 =/u.test(t)&&/价值.*[×*].*(?:比例|配置)/u.test(t)
  &&!key.startsWith('views/')&&!/配置|订单|消费金币|销售额/u.test(f+' '+page.name)
  &&/收益|统计|直播记录|直播数据|当日经营|主播数据|公会首页|首页|直播结束/u.test(page.name);
 if(luckyIncome){
  const field=/收益/u.test(f)&&!/[\/／]/u.test(f)?f:'幸运礼物收益';
  add('幸运礼物收益不减返奖',[login(),'所选范围仅有一笔非运营账号成功幸运礼物消费'],[open(),`查看${field}`],`${field}计算结果=10金币`,{
   data:['本次送出礼物价值1000金币，赠送时已生效主播收益比例1%，返奖900金币；范围内没有其他收入或消费'],type:'逻辑校验',
   calc:{公式:'主播幸运礼物收益=送出礼物价值×赠送时收益比例',数据范围:'当前所选范围内的一笔成功幸运礼物消费，返奖不冲减收益基数',结果单位:'金币',证据:[0],变量:[{名称:'value',数值:1000,业务含义:'成功送出礼物价值',单位:'金币'},{名称:'percent',数值:1,业务含义:'赠送时已生效收益百分比',单位:'%'},{名称:'scale',数值:100,业务含义:'百分比换算常数',单位:'%'}],表达式:{运算:'/',参数:[{运算:'*',参数:[{变量:'value'},{变量:'percent'}]},{变量:'scale'}]},最终值:10}});
  items.at(-1).用例契约.备注.push('测试数据：百分比换算基准100%');
  // Notes participate in the preparation hash; reseal only after the explicit
  // arithmetic decision above, never at rendering time.
  const plan=items.at(-1);plan.执行准备设计.契约SHA256=(awaitPreparationHash(plan));recordPreparationReview(plan,'1000金币与1%相乘得到10金币，900金币返奖不参与主播收益基数；没有把净消费100金币或实际分成金额当作主播收益；100%仅作百分比换算常数');
 }
 return items;
}
for(const slug of ['user','guild','admin'])console.log(JSON.stringify({端:slug,...await publishSourceContracts(family+'/'+slug,author,script)}));

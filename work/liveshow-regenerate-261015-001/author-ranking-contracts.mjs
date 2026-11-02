import {publishSourceContracts}from'./source-contract-publisher.mjs';
import{fingerprint}from'../../scripts/requirement-traceability.mjs';
import{selectPreparation,recordPreparationReview}from'../../scripts/execution-preparation.mjs';
const family='work/liveshow-regenerate-261015-001',script=family+'/author-ranking-contracts.mjs';
function author(r,page){
 const key=r.页面[0];if(!['host-ranking.html','contribution-ranking.html'].includes(key))return[];
 const host=key==='host-ranking.html',entity=host?'主播':'用户',score=host?'收礼值':'贡献值',items=[],t=r.条款;
 const add=(point,pre,steps,result,data,extra={})=>{
  const p={场景标识:`SC-${fingerprint([r.规则标识,point]).slice(0,14).toUpperCase()}`,规则标识:[r.规则标识],来源:r.来源,页面:r.页面,执行角色:'用户',目标端:'用户App',入口:page.file,验证子项:point,场景:`验证平台${page.name}的${point}`,用例类型:'逻辑校验',优先级:'P2',优先级依据:'榜单查询核对排序和统计，不执行资产交易或状态处置',计算:null,尚缺内容:[],说明:`按平台${page.name}的当前规则独立设计，不复用直播间贡献榜`,用例契约:{前置条件:pre,操作步骤:steps,预期结果:[result],备注:data.map(s=>'测试数据：'+s)},...extra};
  selectPreparation(p,pre.map((条件,i)=>({条件,用途:i?'状态隔离':'入口权限',必要性:i?`本条只比较${point}，必须限定所选周期和本组记录`:'用户身份用于从首页进入本平台榜单',关联步骤:[1]})),{删去条件的影响:`没有所选周期的明确记录集合便无法辨别排序规则；其他数值只作本条对照输入，不附加消费、审批或直播状态的无关环境`,优先级判断:p.优先级依据});
  recordPreparationReview(p,`已核对本条原文“${t}”：${point}使用${entity}对象，观察平台${page.name}；${result}由测试数据中的排序优先级或统计口径直接决定，不引入直播间榜单入口`);items.push(p);
 };
 const start=['进入首页',`点击${page.name}`,'选择当日'];
 const pre=['用户已登录',`当日平台${page.name}只包含本组非运营${entity}`];
 if(r.字段==='排名'&&t.includes(`依次按${score}`)){
  add(`${score}优先于等级`,pre,[...start,'查看A与B的排列顺序'],'A排在B之前',[`${entity}A(ID1001)${score}200金币、财富等级1${host?'、主播等级1':''}；${entity}B(ID1002)${score}100金币、财富等级5${host?'、主播等级5':''}；均处于可上榜状态`]);
  if(host)add('同收礼值比较主播等级',pre,[...start,'查看A与B的排列顺序'],'B排在A之前',['主播A(ID1001)收礼值100金币、主播等级1、财富等级5；主播B(ID1002)收礼值100金币、主播等级2、财富等级1']);
  add('前序值相同比较财富等级',pre,[...start,'查看A与B的排列顺序'],'B排在A之前',[`${entity}A(ID1001)${score}100金币、财富等级1${host?'、主播等级2':''}；${entity}B(ID1002)${score}100金币、财富等级2${host?'、主播等级2':''}`]);
  add('全部数值相同比较数字ID',pre,[...start,'查看A与B的排列顺序'],'A排在B之前',[`${entity}A(ID1001)、B(ID1002)的${score}均为100金币，财富等级均为2${host?'、主播等级均为2':''}；初始记录顺序为B、A`]);
  add('完整排序连续编号',pre,[...start,'查看榜单名次'],'A、B的名次依次为1、2',[`${entity}A(ID1001)、B(ID1002)的${score}均为100金币，财富等级均为2${host?'、主播等级均为2':''}`]);
 }
 if(r.字段==='榜单数量'&&t.includes('30'))for(const period of ['当日','本周','本月']){
  add(`${period}最多展示30名`,['用户已登录',`${period}内平台${page.name}有31名符合条件的非运营${entity}`],['进入首页',`点击${page.name}`,`选择${period}`,'查看榜单人数'],'榜单仅显示30名',[`符合条件的${entity}ID为1001至1031，${score}均为100金币，财富等级均为2${host?'、主播等级均为2':''}；范围内无其他上榜对象`]);
  add(`${period}同值截断按ID`,['用户已登录',`${period}内平台${page.name}有31名符合条件的非运营${entity}`],['进入首页',`点击${page.name}`,`选择${period}`,'查看最后一名的ID'],'最后一名的ID为1030',[`符合条件的${entity}ID为1001至1031，${score}均为100金币，财富等级均为2${host?'、主播等级均为2':''}；ID1031不满足前30名截断位置`]);
 }
 if(t.includes(`返奖不冲减${score}`))add('幸运礼物返奖不减榜单值',pre,[...start,`查看A的${score}`],`A的${score}为1000金币`,[`${entity}A(ID1001)当日${host?'成功收到':'成功送出'}一笔价值1000金币幸运礼物，该笔已返奖900金币；没有其他赠礼`]);
 if(t.includes('账号注销后保留历史数值')){
  add('注销账号名称占位',['用户已登录',`当日上榜${entity}A已注销`],[...start,'查看A的名称'],'A的名称显示“账号已注销”',[`A(ID1001)注销前的当日${score}为100金币，注销后仍在本周期榜单范围`]);
  add('注销账号保留历史值',['用户已登录',`当日上榜${entity}A已注销`],[...start,`查看A的${score}`],`A的${score}仍为100金币`,[`A(ID1001)注销前的当日${score}为100金币，无其他本周期变动`]);
  add('注销账号不能进入主页',['用户已登录',`当日上榜${entity}A已注销`],[...start,'点击A的榜单行','查看当前页面'],`仍停留在${page.name}`,[`A(ID1001)当日${score}为100金币，名称已显示账号已注销`]);
 }
 if(host&&t.includes('主播等级或财富等级缺失时按 0'))for(const field of ['主播等级','财富等级'])add(`缺失${field}按零排序`,pre,[...start,'查看A与B的排列顺序'],'B排在A之前',[`主播A(ID1001)的${field}缺失，主播B(ID1002)的${field}为1；两者收礼值均为100金币，另一等级均为2`]);
 return items;
}
console.log(JSON.stringify(await publishSourceContracts(family+'/user',author,script)));

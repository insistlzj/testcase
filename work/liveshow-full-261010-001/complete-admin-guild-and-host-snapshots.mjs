import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {publishSourceContracts} from './source-contract-publisher.mjs';
const family='work/liveshow-full-261010-001';await verifyMainBasis(process.cwd(),'liveshow-proto');
function author(r,page){
 const out=[];if(!['admin-guild-list.html','admin-host-detail.html'].includes(r.页面[0]))return out;
 const add=(point,pre,steps,result)=>out.push({执行角色:'平台管理员',目标端:'管理后台',入口:page.file,验证子项:point,场景:`验证管理员当前详情或列表中${point}的业务数据`,用例类型:'业务流程',用例契约:{前置条件:['平台管理员A1正常登录且具备所选记录的查看权限；测试数据已同步，没有其他管理员并发修改',...pre],操作步骤:steps,预期结果:[result]}});
 if(r.页面[0]==='admin-guild-list.html'){
  const pre=['启用公会G1的公会ID为3001，当前名称“公会甲”、Logo为图片甲；公会长账号ID1001、昵称“会长甲”、管理账号Chief123，账号与公会ID不同','G1另有旧名称“旧公会名”及旧Logo图片乙，当前资料修改已保存；G2使用其他名称及Logo'];
  if(r.条款==='全局唯一 ID、当前名称和 Logo')for(const [field,value] of [['公会ID','3001'],['公会名称','公会甲'],['Logo','图片甲']])add(`公会列表${field}使用当前公会资料`,pre,['进入公会列表','输入公会ID3001进行查询','点击查询按钮',`查看G1的${field}`],`${field}显示“${value}”`);
  if(r.条款==='昵称和管理账号')for(const [field,value] of [['公会长昵称','会长甲'],['管理账号','Chief123']])add(`公会列表${field}使用管理人资料`,pre,['进入公会列表','输入公会ID3001进行查询','点击查询按钮',`查看G1的${field}`],`${field}显示“${value}”`);
  if(r.条款==='当前公会有效主播关系去重计数')add('公会列表主播人数按当前有效关系去重',[...pre,'G1当前有效主播关系为H1、H2；H1在同一关系下有多条直播记录；H3与G1历史关系已退出，H4仅属于G2；没有其他G1主播关系'],['进入公会列表','输入公会ID3001进行查询','点击查询按钮','查看G1主播人数'],'主播人数为2');
 }
 if(r.页面[0]==='admin-host-detail.html'){
  const pre=['所选主播H1(ID1001)当前账号可用、有效归属G1，具有已结束场次S0及S1；两场记录已持久化，没有进行中的新场次','S0为2026年10月11日普通房：已完成时长30分钟、实际消费100金币、处置为警告、收益100金币；S1为2026年10月12日门票房：已完成时长20分钟、实际消费200金币、处置为无、收益200金币'];
  if(r.条款==='每次开播生成独立场次并保留房型、时长、消费、处置和收益')for(const [field,value] of [['房型','普通房'],['时长','30分钟'],['消费','100金币'],['处置','警告'],['收益','100金币']])add(`主播旧场次保留${field}快照`,pre,['进入主播H1(ID1001)详情','选择直播记录Tab','查看2026年10月11日已结束场次S0',`查看S0的${field}`],`S0的${field}显示${value}`);
  if(r.条款==='已确认处置及时间')for(const [field,value] of [['处置','警告'],['时间','2026年10月11日10:00']])add(`主播违规详情保留已确认${field}`,['所选主播H1(ID1001)有违规记录V01，已确认处置为警告，处置时间2026年10月11日10:00；V02为不同处置及时间，无其他并发审核'],['进入主播H1(ID1001)详情','选择直播间违规记录Tab','查看违规记录V01',`查看V01的${field}`],`V01的${field}显示${value}`);
 }
 return out;
}
for(const end of ['user','guild','admin'])console.log(JSON.stringify({端:end,...await publishSourceContracts(`${family}/${end}`,author,`${family}/complete-admin-guild-and-host-snapshots.mjs`)}));

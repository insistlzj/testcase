import {publishSourceContracts} from './source-contract-publisher.mjs';
import {currentPageEvidence} from './read-current-mainbasis-entry-evidence.mjs';
const family='work/liveshow-full-261010-001';
function author(r,page){
 const key=r.页面[0],account=key==='admin-account-violation.html',out=[];
 const add=(point,pre,steps,result,pages=[key])=>out.push({执行角色:'平台管理员A1本人',目标端:'管理后台',入口:page.file,入口证据:currentPageEvidence(pages),验证子项:point,场景:`验证举报工单列表的${point}`,用例类型:'功能需求',用例契约:{前置条件:['平台管理员A1本人正常登录，具有本条举报工单列表查询权限；本条使用独立工单R1，查询范围内无其他工单；无并发账号、场次或工单处置',...pre],操作步骤:[`进入${account?'账号':'直播场次'}举报工单列表`,...steps],预期结果:[result]}});
 if(r.规则标识==='BR-C0686F543D7898')for(const [role,id,name]of [['普通用户','2001','Alpha2001'],['主播','500001','Host500001']])for(const [field,value]of [['昵称',name],['账号ID',id],['账号类型',role]])add(`被举报${role}账号${field}对应当前对象`,[`工单R1举报对象为${role}账号${id}，昵称${name}；其账号类型和昵称未在举报后变更`],[`查看R1的被举报账号${field}`],`R1被举报账号${field}为${value}`);
 if(['BR-9160C60A26F63B','BR-C59C5FBB5BF2A4'].includes(r.规则标识))add(`${account?'账号':'直播'}举报类型采用提交时名称`,['工单R1提交时选择已启用自定义类型T1，中文名称类型甲；工单原始提交数据可供核对；当前T1名称、状态未变更',...(!account?['R1关联仍在直播的场次S1，直播未结束']:[])],['查看R1的举报类型'],'R1举报类型显示提交时的类型甲');
 if(r.规则标识==='BR-04DF81F2F3D71F')for(const [change,fixture]of [['更名','当前T1中文名称已更名为类型乙'],['停用','当前T1已停用，名称仍为类型甲'],['删除','当前自定义类型T1已完成删除']])add(`类型${change}后账号举报保留原名称`,['R1提交时选择已启用自定义类型T1，中文名称类型甲；原始提交快照可供核对',fixture],['查看R1的举报类型'],'R1举报类型仍显示提交时的类型甲');
 if(r.规则标识==='BR-93745C593E7B85')for(const state of ['正常','封禁'])add(`账号举报展示当前${state}状态`,[`R1举报对象为普通用户U1(ID2001)，提交时账号正常；目前U1账号状态为${state}，当前状态数据可供核对`],['查看R1的账号状态'],`R1账号状态显示${state}`);
 if(r.规则标识==='BR-6F0BE6CF3711BC')add('账号举报提交时间采用工单生成时间',['R1对应账号U1，工单于2026年10月12日09:30生成；当前查询时间为10月13日10:00；生成记录可供核对，生成和查询使用同一业务时区'],['查看R1提交时间'],'R1提交时间为2026年10月12日09:30');
 if(r.规则标识==='BR-9A517C0F945D37')add('直播举报提交时间采用用户提交时刻',['普通用户U1在主播H1场次S1直播中于2026年10月12日09:30提交举报并生成R1；S1仍在直播；当前查询时间为10月13日10:00；提交和查询使用同一业务时区'],['查看R1提交时间'],'R1提交时间为2026年10月12日09:30');
 if(r.规则标识==='BR-9B2E11A84235B3')for(const ended of [false,true])add(`直播举报关联${ended?'已结束':'直播中'}的原场次`,[`U1在主播H1的场次S1(ID900001)直播中提交R1；${ended?'S1现已结束，H1后来开播的新场次S2(ID900002)正在直播，R1已按来源规则作废':'S1仍在直播，主播其他历史场次S0(ID900000)已结束'}；只查询R1关联场次，不通过作废工单执行处置`],['查看R1关联的直播场次ID'],'R1关联直播场次ID仍为900001');
 return out;
}
console.log(JSON.stringify(await publishSourceContracts(`${family}/admin`,author,`${family}/complete-admin-report-list-current-fields.mjs`)));

import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {publishSourceContracts} from './source-contract-publisher.mjs';
const family='work/liveshow-full-261010-001';await verifyMainBasis(process.cwd(),'liveshow-proto');
function author(r,page){
 const list=r.页面[0]==='admin-content-audit.html',detail=r.页面[0]==='admin-content-audit-detail.html';if(!list&&!detail)return [];
 const out=[],base=['平台管理员A1(ID1001)正常登录，具有机审告警AL1查看与复审权限；无并发处理、告警删除或资料更新','AL1关联场次S1、主播H1(ID2001)，命中类型敏感词命中、风险等级高风险、告警时间2026年10月12日09:00，原告警材料截图甲.jpg；AL2是同场09:01另一独立告警，材料截图乙.jpg，本条当前选择AL1','AL1基础信息与材料已经同步，直播当前画面已变化为画面丙；本条按专用前置准备对应审核状态，不将当前直播画面替代原告警材料'];
 const add=(point,pre,steps,result)=>out.push({执行角色:'平台管理员',目标端:'管理后台',入口:page.file,验证子项:point,场景:`验证平台查看告警AL1时${point}的结果`,用例类型:'逻辑校验',用例契约:{前置条件:[...base,...pre],操作步骤:steps,预期结果:[result]}});
 if(list&&r.条款==='每条机审告警唯一')add('同场多条告警审核单号不同',[],['进入内容审核列表','查看09:00与09:01两条S1告警的审核单号'],'两条告警审核单号不同');
 if(list&&r.条款==='命中时证据快照')add('告警截图不使用当前直播画面',[],['进入内容审核列表','查看告警AL1截图'],'告警AL1截图为截图甲.jpg');
 if(list&&r.条款==='未处理为“-”')add('机审未处理结果采用占位',['AL1尚未处理，尚未提交人工处置'],['进入内容审核列表','查看AL1处置结果'],'处置结果为“-”');
 if(list&&r.条款==='处理后为最终动作')for(const action of ['忽略','警告','强制关播'])add(`机审处置结果显示最终${action}`,[`AL1已成功完成${action}处置且复审记录已固化；没有后续其他动作`],['进入内容审核列表','查看AL1处置结果'],`处置结果为${action}`);
 if(detail&&r.条款==='审核单、场次、主播、命中类型、风险和时间只读'){
  add('告警详情基础信息没有编辑入口',[],['进入告警AL1详情','查看基础信息区域的编辑能力'],'基础信息区域没有编辑入口');
  for(const [field,value]of[['审核单','AL1'],['场次','S1'],['主播ID','2001'],['命中类型','敏感词命中'],['风险等级','高风险'],['告警时间','2026年10月12日09:00']])add(`告警详情${field}对应原告警`,[],['进入告警AL1详情',`查看基础信息${field}`],`${field}为${value}`);
 }
 if(detail&&r.条款==='提交时必填，同时保存审核人和时间'){
  add('空复审原因不生成处置记录',['AL1待处理且没有历史复审记录，本次处理服务正常；没有其他管理员操作，未预先完成提交'],['进入告警AL1详情','点击处理按钮','选择复审结果误报','选择处置动作忽略','清空处置原因','点击确认按钮','点击取消入口关闭处理弹窗','选择复审与处置记录Tab','查看AL1复审记录'],'AL1复审记录仍为空');
  add('成功复审保存本次处理时间',['AL1待处理且没有历史复审记录；测试服务配合本次误报忽略提交成功，点击确认前尚未处理；平台审理时钟在确认时固定2026年10月12日10:00'],['进入告警AL1详情','点击处理按钮','选择复审结果误报','选择处置动作忽略','输入处置原因“画面为合规背景”','点击确认按钮','选择复审与处置记录Tab','查看本次复审记录时间'],'本次复审记录时间为2026年10月12日10:00');
 }
 return out;
}
console.log(JSON.stringify({端:'admin',...await publishSourceContracts(`${family}/admin`,author,`${family}/complete-admin-audit-evidence-and-required-reason.mjs`)}));

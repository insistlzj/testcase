import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {publishSourceContracts} from './source-contract-publisher.mjs';
const family='work/liveshow-full-261010-001';await verifyMainBasis(process.cwd(),'liveshow-proto');
function author(r,page,extraction,index){
 const k=r.页面[0],t=r.条款,out=[];
 if(!['admin-content-audit.html','admin-content-audit-detail.html'].includes(k))return out;
 const pre=['平台管理员A1已登录，具有内容审核、直播场次和主播管理查看权限','当前告警A01为待处理，关联H1主播ID1001、普通房场次S1，S1直播中，H1账号正常且没有其他并发处置；告警材料截图P1已保存'];
 const process=['进入内容审核列表','打开告警A01详情','点击处理入口','审核结果选择误报','处置动作选择忽略','填写处置原因误报复核完成','点击确认按钮'];
 const add=(point,key,extra,steps,result)=>out.push({执行角色:'平台管理员',目标端:'管理后台',页面:[key],入口:index.页面[key].file,验证子项:point,场景:`验证内容审核告警A01在${point}时的业务结果`,用例类型:'业务流程',用例契约:{前置条件:[...pre,...extra],操作步骤:steps,预期结果:[result]},入口证据:extraction.规则.filter(x=>['admin-content-audit.html',key].includes(x.页面[0])&&/状态|直播|账号|处置|提交/.test(x.字段+' '+x.条款)).flatMap(x=>x.来源)});
 if(k==='admin-content-audit.html'&&t==='快捷忽略 -> 完成告警')add('快捷忽略更新告警终态',k,[],['进入内容审核列表','对告警A01点击忽略快捷入口','查看告警A01状态'],'告警A01状态为已忽略');
 if(k==='admin-content-audit.html'&&t==='转人工复审保持处理中')add('转人工复审进入复审中',k,[],['进入内容审核列表','对告警A01点击处理入口','审核结果选择轻微违规','处置动作选择转人工复审','填写处置原因需要进一步核验','点击确认按钮','查看告警A01状态'],'告警A01状态为人工复审中');
 if(k==='admin-content-audit-detail.html'&&t==='忽略不改变直播或账号'){
  add('忽略告警不结束关联直播','admin-live-management.html',[],[...process,'进入直播场次列表','输入主播ID1001','点击查询','查看关联场次S1直播状态'],'关联场次S1仍为直播中');
  add('忽略告警不封禁关联主播','admin-host-list.html',[],[...process,'进入主播列表','输入主播ID1001','点击查询','查看H1账号状态'],'H1账号状态仍为正常');
 }
 if(k==='admin-content-audit-detail.html'&&t==='机审截图或视频，处理后保留')add('忽略后保留原告警材料',k,[],[...process,'切换至告警材料Tab','查看告警A01材料'],'告警A01材料仍包含原截图P1');
 if(k==='admin-content-audit-detail.html'&&t==='提交时必填，同时保存审核人和时间'){
  const prefix=process.slice(0,-1);
  add('复审记录保存本次操作人',k,[],[...prefix,'点击确认按钮','切换至复审与处置记录Tab','查看本次记录审核人'],'本次处置记录审核人为A1');
  add('复审记录保存本次原因',k,[],[...prefix,'点击确认按钮','切换至复审与处置记录Tab','查看本次记录原因'],'本次处置原因是误报复核完成');
 }
 return out;
}
for(const end of ['user','guild','admin'])console.log(JSON.stringify({端:end,...await publishSourceContracts(`${family}/${end}`,author,`${family}/complete-content-audit-process-results.mjs`)}));

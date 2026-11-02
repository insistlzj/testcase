import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {publishSourceContracts} from './source-contract-publisher.mjs';
const family='work/liveshow-full-261010-001';await verifyMainBasis(process.cwd(),'liveshow-proto');
function author(r,page){
 if(r.页面[0]!=='welfare-center.html'||r.条款!=='标题显示后台配置的当前语言任务名称，目标值单独显示，并展示当前进度、金币奖励和领取状态')return [];
 const rows=[['观看直播','30分钟','10分钟',10],['送出礼物','1个','0个',20],['分享直播间','1个','0个',30]],out=[];
 for(const [kind,target,progress,reward] of rows)for(const [field,value] of [['目标值',target],['当前进度',progress],['金币奖励',`${reward}金币`]])out.push({执行角色:'普通用户',目标端:'用户App',入口:page.file,验证子项:`${kind}任务${field}读取本档数据`,场景:`验证已启用${kind}任务的${field}与当前档位配置一致`,用例类型:'业务流程',用例契约:{前置条件:['普通用户U1正常登录，不是运营账号，当前语言中文；三种任务均已启用，当天不存在并发进度更新或领取',`${kind}任务当前待完成档位目标${target}、进度${progress}、金币奖励${reward}；其他任务奖励及数值不同，服务已同步`],操作步骤:['进入福利中心',`查看${kind}任务的${field}`],预期结果:[`${kind}任务的${field}为${value}`]}});
 return out;
}
for(const end of ['user','guild','admin'])console.log(JSON.stringify({端:end,...await publishSourceContracts(`${family}/${end}`,author,`${family}/complete-welfare-task-field-values.mjs`)}));

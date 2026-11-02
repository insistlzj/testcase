import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {publishSourceContracts} from './source-contract-publisher.mjs';
const family='work/liveshow-full-261010-001';await verifyMainBasis(process.cwd(),'liveshow-proto');
function author(r,page,extraction){
 if(!['welfare-center.html','all-tasks.html'].includes(r.页面[0]))return [];
 const out=[],base=['普通用户U1正常登录，账号不是运营账号，福利及任务服务正常；后台任务配置已同步，本条没有并发修改'];
 const add=(point,pre,steps,result,extra={})=>out.push({执行角色:'普通用户',目标端:'用户App',入口:page.file,验证子项:point,场景:`验证用户进入福利后${point}的业务结果`,用例类型:'业务流程',用例契约:{前置条件:[...base,...pre],操作步骤:steps,预期结果:[result]},...extra});
 if(r.条款==='点击卡片进入「邀请好友」P009')add('福利邀请卡片进入邀请好友',[],['进入福利中心','点击邀请好友卡片','查看当前页面'],'进入邀请好友页面');
 if(r.条款==='点击卡片进入充值页')add('福利充值卡片进入充值页面',[],['进入福利中心','点击充值福利卡片','查看当前页面'],'进入充值页面');
 if(r.条款==='点击返回 -> 回到充值福利页')add('全部任务返回充值福利', ['U1已从充值福利页进入全部任务页'],['进入当前全部任务页','点击返回充值福利按钮','查看当前页面'],'返回充值福利页面');
 if(r.条款==='今日未签到时显示「签到」')add('今日未手动签到显示签到入口',['签到已启用，U1昨日手动签到成功，今天仅登录且尚未签到'],['进入福利中心','查看今日签到按钮文字'],'今日签到按钮显示“签到”');
 if(r.条款==='仅登录不增加该数值')add('今日仅登录不增加签到天数',['U1昨天完成连续第2天手动签到，今天仅正常登录且没有点击签到；签到配置持续启用，无其他设备签到'],['进入福利中心','查看连续签到成功天数'],'连续签到成功天数仍为2');
 if(r.条款==='卡片「+10」数值取后台配置的每成功邀请 1 位好友可获得的金币奖励')add('邀请卡片奖励读取当前配置',['邀请每成功1位好友的奖励当前配置25金币，已替换旧配置10金币'],['进入福利中心','查看邀请好友卡片的金币奖励提示'],'邀请卡片提示奖励25金币');
 if(r.条款==='固定展示观看直播、送出礼物、分享直播间三个任务')add('福利任务仅展示三种固定业务',['观看直播、送出礼物、分享直播间均已启用；签到另在签到区域，U1当天尚未完成三种任务'],['进入福利中心','查看任务中心的任务种类'],'任务中心只包含观看直播、送出礼物及分享直播间');
 if(r.条款==='标题显示后台配置的当前语言任务名称，目标值单独显示，并展示当前进度、金币奖励和领取状态'){
  const kinds=['观看直播','送出礼物','分享直播间'];
  const words=[['中文',['观看甲','赠礼甲','分享甲']],['English',['Watch Alpha','Gift Alpha','Share Alpha']],['Bahasa Indonesia',['Tonton Alpha','Hadiah Alpha','Bagikan Alpha']],['Bahasa Melayu',['Tonton Beta','Hadiah Beta','Kongsi Beta']]];
  for(const [lang,labels] of words)for(let i=0;i<3;i++)add(`${lang}${kinds[i]}标题采用配置名称`,[`U1当前界面语言为${lang}；三种任务均启用且存在未完成条件`,`后台${lang}任务名称分别配置为“${labels[0]}”“${labels[1]}”“${labels[2]}”；其他语言名称不同，配置已同步`],['进入福利中心',`查看${kinds[i]}任务标题`],`任务标题显示“${labels[i]}”`);
 }
 return out;
}
for(const end of ['user','guild','admin'])console.log(JSON.stringify({端:end,...await publishSourceContracts(`${family}/${end}`,author,`${family}/complete-welfare-navigation-and-task-names.mjs`)}));

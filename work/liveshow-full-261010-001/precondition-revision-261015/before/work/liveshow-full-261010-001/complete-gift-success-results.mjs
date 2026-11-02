import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {publishSourceContracts} from './source-contract-publisher.mjs';
const family='work/liveshow-full-261010-001';await verifyMainBasis(process.cwd(),'liveshow-proto');
function author(r,page,extraction,index){
 const out=[],key=r.页面[0],t=r.条款;
 if(key!=='views/live-room/gift.html'||t!=='普通/定制礼物成功 -> 直接扣款')return out;
 const proof=(k,re)=>extraction.规则.filter(x=>x.页面[0]===k&&re.test(x.条款)).flatMap(x=>x.来源);
 for(const [kind,count]of [['普通',1],['普通',10],['定制',1]]){
  const pre=[`执行角色为普通观众U1，当前正常登录自己的账号且处于H1普通房场次S1；本条只观察U1的赠送结果`,`${kind}礼物G1单价10金币，上架且未过期，本次端允许赠送数量${count}；U1赠送前真实金币1000，没有其他入账或消费，本次请求成功且已完成服务端扣款`];
  const steps=['点击打开礼物面板入口',`选择${kind}礼物G1`,`选择赠送数量${count}`,'点击赠送按钮'];
  const add=(point,obs,expected,extra={})=>out.push({执行角色:'观众',目标端:'用户App',页面:['live-room.html'],入口:index.页面['live-room.html'].file,用例契约:{前置条件:pre,操作步骤:[...steps,...obs],预期结果:[expected]},验证子项:point,场景:`验证直播间${kind}礼物成功赠送${count}份的业务结果`,用例类型:'业务流程',...extra});
  add(`${kind}礼物${count}份成功扣款`,['点击退出直播间入口','进入本人我的页面','查看真实金币余额'],`真实金币余额计算结果为1000-10×${count}=${1000-10*count}金币`,{页面:['profile.html'],入口:index.页面['profile.html'].file,入口证据:[...proof('profile.html',/金币资产|当前账号可用金币/),...proof('views/live-room/gift.html',/成功赠送后播放礼物效果|成功.*直接扣款/)],计算:{公式:'赠送后余额 = 赠送前余额 - 礼物单价 × 成功赠送数量',数据范围:'本人本次成功赠送，无其他收支',结果单位:'金币',证据:[0],变量:[{名称:'B',数值:1000,单位:'金币',业务含义:'赠送前本人真实余额'},{名称:'P',数值:10,单位:'金币/份',业务含义:'当前礼物单价'},{名称:'N',数值:count,单位:'份',业务含义:'成功赠送数量'}],表达式:{运算:'-',参数:[{变量:'B'},{运算:'*',参数:[{变量:'P'},{变量:'N'}]}]},最终值:1000-10*count}});
  add(`${kind}礼物${count}份成功播放效果`,['查看本次礼物播放效果'],`直播间播放本次G1礼物效果`,{入口证据:proof('views/live-room/gift.html',/成功赠送后播放礼物效果/)});
 }
 return out;
}
for(const end of ['user','guild','admin'])console.log(JSON.stringify({端:end,...await publishSourceContracts(`${family}/${end}`,author,`${family}/complete-gift-success-results.mjs`)}));

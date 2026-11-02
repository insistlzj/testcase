import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {publishSourceContracts} from './source-contract-publisher.mjs';
const family='work/liveshow-full-261010-001';await verifyMainBasis(process.cwd(),'liveshow-proto');
function author(r,page,extraction,index){
 const out=[],k=r.页面[0],t=r.条款;if(k!=='views/live-room/gift.html')return out;
 const proof=re=>extraction.规则.filter(x=>x.页面[0]===k&&re.test(x.条款)).flatMap(x=>x.来源);
 const add=(point,role,pre,steps,result)=>out.push({执行角色:role,目标端:'用户App',页面:['live-room.html'],入口:index.页面['live-room.html'].file,用例契约:{前置条件:[`${role}本人已正常登录用户App，已进入H1普通房场次S1并打开礼物面板；当前场次直播中且没有拉黑或踢出限制`,...pre],操作步骤:steps,预期结果:[result]},验证子项:point,场景:`验证送礼在${point}场景下的账户结果`,用例类型:'业务流程',入口证据:proof(/普通用户显示真实金币余额|运营账号只显示所属公会/)});
 if(t==='请求失败或余额不足时不开奖、不扣款')for(const kind of ['普通','定制'])add(`${kind}礼物请求失败不扣真实金币`,'普通用户',['当前商品G1为有效上架未过期的'+kind+'礼物，单价10金币；普通用户U1当前真实金币100，没有其他收支','测试配合本次赠送请求返回明确失败，不返回成功，不自动重试；点击赠送前本次请求尚未发出'],[`选择${kind}礼物G1`,'选择赠送数量1','点击赠送按钮','查看礼物面板真实金币余额'],'真实金币余额仍为100金币');
 if(t==='普通用户余额不足 -> 不开奖、不扣款并打开充值视图')add('普通用户送礼不足打开充值视图','普通用户',['普通用户U1真实金币9，G1普通礼物单价10金币，商品有效上架且未过期；没有其他收支或自动充值'],['选择普通礼物G1','选择赠送数量1','点击赠送按钮','查看当前充值视图'],'页面打开充值视图');
 if(t==='运营账号虚拟金币不足 -> 不显示充值入口并提示联系公会发放'){
  const pre=['运营账号O1归属启用公会G1且平台启用，当前只有该公会发放的虚拟金币9，不存在真实金币账户；当前普通礼物G2单价10金币，有效上架未过期，没有其他发放或消费'];
  add('运营虚拟金币不足不提供充值','运营账号',pre,['选择普通礼物G2','选择赠送数量1','点击赠送按钮','查看余额不足后的操作入口'],'余额不足时不提供充值入口');
  add('运营虚拟金币不足提示公会发放','运营账号',pre,['选择普通礼物G2','选择赠送数量1','点击赠送按钮','查看余额不足提示'],'页面提示联系公会发放虚拟金币');
 }
 return out;
}
for(const end of ['user','guild','admin'])console.log(JSON.stringify({端:end,...await publishSourceContracts(`${family}/${end}`,author,`${family}/complete-gift-failure-results.mjs`)}));

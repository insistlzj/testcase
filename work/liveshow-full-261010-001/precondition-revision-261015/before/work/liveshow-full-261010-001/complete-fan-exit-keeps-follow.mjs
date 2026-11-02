import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {publishSourceContracts} from './source-contract-publisher.mjs';
const family='work/liveshow-full-261010-001';await verifyMainBasis(process.cwd(),'liveshow-proto');
function author(r,page,extraction){
 if(r.页面[0]!=='group-manage-member.html'||r.条款!=='关注关系不受影响')return [];
 const proof=extraction.规则.filter(x=>x.页面[0]==='my-following.html'&&/当前账号|关注/.test(x.条款)||x.页面[0]==='my.html'&&/关注/.test(x.条款)||x.页面[0]==='group-manage-member.html'&&x.条款.startsWith('退出粉丝团 ->')).flatMap(x=>x.来源);
 return [{执行角色:'主动退出F1的普通成员U1本人',目标端:'用户App',入口:page.file,页面:['my-following.html'],验证子项:'本人主动退团后仍关注H1',场景:'验证U1主动退出F1粉丝团不会解除对所属主播H1的关注',用例类型:'逻辑校验',用例契约:{前置条件:['普通用户U1本人正常登录，当前为H1(ID3001，唯一昵称主播甲)粉丝团F1的普通有效成员，非群主；U1已关注H1，未关注H2(ID3002，昵称主播乙)','当前在F1成员管理页，退出及查询服务正常，无并发关注、拉黑、团籍或昵称变化；H1账号正常，没有注销或主播身份变化'],操作步骤:['点击退出粉丝团入口','点击本次退出二次确认按钮','点击消息中心的我的导航入口','点击查看我的关注入口','查看本人关注列表中的主播甲'],预期结果:['本人关注列表仍包含H1的主播甲']},入口证据:proof}];
}
console.log(JSON.stringify({端:'user',...await publishSourceContracts(`${family}/user`,author,`${family}/complete-fan-exit-keeps-follow.mjs`)}));

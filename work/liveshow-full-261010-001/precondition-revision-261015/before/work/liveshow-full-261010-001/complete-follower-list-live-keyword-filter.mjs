import {publishSourceContracts} from './source-contract-publisher.mjs';
import {currentPageEvidence} from './read-current-mainbasis-entry-evidence.mjs';
const family='work/liveshow-full-261010-001';
function author(r,page){
 if(page.endName!=='用户App'||r.规则标识!=='BR-B9565E38BD3D4A')return [];
 return ['粉丝','关注'].map(kind=>({执行角色:'普通用户U1本人',目标端:'用户App',入口:page.file,入口证据:currentPageEvidence(['user-home.html','follower-list.html']),验证子项:`其他U2${kind}列表输入关键词即刷新范围`,场景:'验证查看其他账号关系时按用户名实时过滤',用例类型:'功能需求',用例契约:{前置条件:[`U1(ID2001)本人正常登录；当前从普通用户U2(ID2002)主页进入U2${kind}列表，查询正常，没有并发关注关系或昵称变化`, `U2当前${kind}列表仅有U3(ID2003,Alpha3003)、U4(ID2004,PALM3004)、U5(ID2005,Beta3005)；其他账号U6(ID2006,AlphaOther)仅与U2为好友，不属于当前${kind}关系；搜索前显示全部三个关系对象，输入框为空`],操作步骤:['输入用户名搜索关键词aL','查看输入后当前列表账号ID集合'],'预期结果':['当前列表账号ID集合仅为2003及2004']}}));
}
console.log(JSON.stringify(await publishSourceContracts(`${family}/user`,author,`${family}/complete-follower-list-live-keyword-filter.mjs`)));

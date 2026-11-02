import {publishSourceContracts} from './source-contract-publisher.mjs';
import {currentPageEvidence} from './read-current-mainbasis-entry-evidence.mjs';
const family='work/liveshow-full-261010-001';
function author(r,page,extraction,index){
 if(page.endName!=='用户App'||!['BR-E06FFCEEB9A1D4','BR-79C43D20D5E2D4'].includes(r.规则标识))return [];
 const host=r.规则标识==='BR-E06FFCEEB9A1D4',dest=host?'host-home.html':'user-home.html',name=host?'Beta2102':'Beta2003',id=host?'2102':'2003',target=host?'主播H2':'普通用户U3',rank=host?'主播榜':'贡献榜';
 return [{执行角色:'普通用户U1本人',目标端:'用户App',页面:[dest],入口:index.页面[dest].file,入口证据:currentPageEvidence([r.页面[0],dest]),验证子项:`${rank}点击第二账号进入所选主页`,场景:'验证榜单账号点击保留所选对象',用例类型:'业务流程',用例契约:{前置条件:['U1(ID2001)本人正常登录且可浏览榜单与公开资料；列表及主页查询正常，没有并发昵称、账号状态或排名变化',host?'当前主播榜至少包含不同账号H1(ID2101,Alpha2101)与H2(ID2102,Beta2102)，H1排第一、H2排第二，两名主播正常可查看':'当前贡献榜至少包含不同普通用户U2(ID2002,Alpha2002)与U3(ID2003,Beta2003)，U2排第一、U3排第二；两名用户均未获得主播身份且资料正常可查看'],操作步骤:[`进入${rank}页面`,`点击第二名${target}(ID${id},${name})的账号资料入口`,`查看进入后的${host?'主播':'用户'}主页昵称`],预期结果:[`${host?'主播':'用户'}主页昵称为所选账号${name}`]}}];
}
console.log(JSON.stringify(await publishSourceContracts(`${family}/user`,author,`${family}/complete-ranking-selected-profile-navigation.mjs`)));

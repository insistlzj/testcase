import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {publishSourceContracts} from './source-contract-publisher.mjs';
const family='work/liveshow-full-261010-001';await verifyMainBasis(process.cwd(),'liveshow-proto');
function author(r,page,extraction,index){
 if(r.页面[0]!=='friend-list.html'||r.来源.some(e=>e.证据类型==='当前MainBasis全文条款'))return [];
 const base=['普通用户U1本人已登录，当前有效双向好友恰为H1(主播，ID1001，昵称AlphaHost)、F2(普通用户，ID3002，昵称BetaFriend)、F3(普通用户，ID3003，昵称AlphaGamma)；好友建立时间依次为2026年10月12日、10月11日、10月13日，三个建立时间不同；本条没有并发关系或资料变化',
 '另有昵称AlphaOutside的N1，仅与U1存在关注关系，没有好友关系；昵称AlphaDeleted的N2原好友关系已解除；H1、F2、F3头像、财富等级及显示勋章已配置，普通用户与主播身份在本条期间保持不变'];
 const proof=extraction.规则.filter(x=>['friend-list.html','user-home.html','host-home.html'].includes(x.页面[0])&&x.来源.every(e=>e.证据类型!=='当前MainBasis全文条款')).flatMap(x=>x.来源);
 const make=(point,steps,result,target='friend-list.html',pre=[])=>({执行角色:'普通用户U1本人',目标端:'用户App',页面:[target],入口:index.页面[target].file,验证子项:point,场景:'验证本人好友列表的当前关系筛选与整行跳转',用例类型:'功能需求',入口证据:proof,用例契约:{前置条件:[...base,...pre],操作步骤:steps,预期结果:[result]}});
 const search=()=>make('好友实时搜索排除仅关注和已删账号',['进入本人好友列表','清空搜索用户名输入框','输入搜索用户名ALPHA','查看当前好友搜索结果账号集合'],'搜索结果账号集合为F3(ID3003)、H1(ID1001)');
 if(['按用户名模糊筛选，忽略大小写','搜索仅匹配这些好友','输入用户名 -> 实时模糊筛选'].includes(r.条款))return [search()];
 if(r.条款==='空值展示全部好友')return [make('清空好友搜索恢复全部有效关系',['进入本人好友列表','输入搜索用户名ALPHA','清空搜索用户名输入框','查看当前好友结果账号集合'],'好友结果账号集合为F3(ID3003)、H1(ID1001)、F2(ID3002)')];
 if(r.条款==='无匹配时展示空状态')return [make('好友搜索不匹配时展示空状态',['进入本人好友列表','输入搜索用户名ZzzNoFriend999','查看好友结果区'],'好友结果区显示空状态','friend-list.html',['当前三名好友用户名均不包含ZzzNoFriend999'])];
 if(r.条款==='默认按好友关系建立时间倒序')return [make('好友默认顺序采用关系建立时间',['进入本人好友列表','清空搜索用户名输入框','查看三个好友的显示顺序'],'好友显示顺序为F3→H1→F2')];
 if(r.条款==='搜索不改变结果的相对顺序')return [make('好友筛选保留匹配关系的相对顺序',['进入本人好友列表','输入搜索用户名ALPHA','查看两名匹配好友的显示顺序'],'好友搜索结果顺序为F3→H1')];
 if(['点击好友整行（头像、昵称、等级、勋章或行内空白）-> 进入对方主页','主播进入主播主页，普通用户进入用户主页'].includes(r.条款))return ['头像','昵称','财富等级','勋章','行内空白'].flatMap(part=>[['H1','host-home.html','AlphaHost'],['F3','user-home.html','AlphaGamma']].map(([who,target,name])=>make(`好友${who}行内${part}进入对应主页`,['进入本人好友列表','清空搜索用户名输入框',`点击${who}好友行的${part}`,`查看当前${who==='H1'?'主播':'用户'}主页昵称`],`${who==='H1'?'主播':'用户'}主页当前昵称为${name}`,target)));
 return [];
}
console.log(JSON.stringify({端:'user',...await publishSourceContracts(`${family}/user`,author,`${family}/complete-user-friend-search-and-row-targets.mjs`)}));

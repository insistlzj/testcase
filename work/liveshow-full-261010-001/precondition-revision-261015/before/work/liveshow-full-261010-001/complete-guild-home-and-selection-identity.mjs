import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {publishSourceContracts} from './source-contract-publisher.mjs';
const family='work/liveshow-full-261010-001';await verifyMainBasis(process.cwd(),'liveshow-proto');
export function author(r,page){
 const selection=r.页面[0]==='guild-switch.html',home=r.页面[0]==='guild-home.html';if(!selection&&!home)return [];
 const base=['公会长C1(ID1001，名称公会长甲，登录账号Chief123)正常登录，可以管理启用公会G1(ID3001，名称公会甲，Logo图片甲)与G2(ID3002，名称公会乙，Logo图片乙)','当前选中的公会为G1，G2同样启用但尚未选中；公会、账号、管理权限和资料在本条执行期间不变化'],out=[];
 const add=(point,pre,steps,result)=>out.push({执行角色:'公会长',目标端:'公会App',入口:page.file,验证子项:point,场景:`验证公会长C1查看${selection?'可管理公会':'当前公会首页'}时${point}的结果`,用例类型:'功能需求',用例契约:{前置条件:[...base,...pre],操作步骤:steps,预期结果:[result]}});
 if(selection&&r.条款==='可管理公会的标识、名称及唯一 ID')for(const [field,value]of[['Logo','图片乙'],['名称','公会乙'],['ID','3002']])add(`选择公会列表${field}采用对应公会资料`,[],['进入选择公会页面',`查看G2对应的公会${field}`],`G2的公会${field}为${value}`);
 if(selection&&r.条款==='不是启用状态'){
  add('当前公会标记不标记全部启用公会',[],['进入选择公会页面','查看G1当前公会标记'],'G1显示“当前公会”');
  add('非当前启用公会保留选择入口',[],['进入选择公会页面','查看G2公会选择入口'],'G2显示选择入口');
 }
 if(home&&r.条款==='当前管理的公会')for(const [field,value]of[['Logo','图片甲'],['名称','公会甲'],['ID','3001']])add(`首页公会${field}对应当前G1`,[],['进入公会首页',`查看首页公会${field}`],`首页公会${field}为${value}`);
 if(home&&r.条款==='点击进入选择公会')add('首页公会身份入口进入选择',[],['进入公会首页','点击切换公会入口','查看当前页面'],'进入选择公会页面');
 if(home&&r.条款==='通知入口上的未读提示')add('首页未读提示对应未读通知',['当前G1存在一条C1尚未查看的入会审核通知N1；已同步到公会端，没有同时阅读'],['进入公会首页','查看通知入口上的未读提示'],'通知入口显示未读提示');
 if(home&&r.条款==='点击进入通知消息')add('首页通知入口打开通知列表',[],['进入公会首页','点击通知入口','查看当前页面'],'进入公会通知消息页面');
 if(home&&r.条款==='进入当前公会长的账号设置')add('首页账号设置进入本人设置',[],['进入公会首页','点击账号设置入口','查看账号设置页面'],'进入当前公会长C1的账号设置页面');
 return out;
}
if(process.argv[1]?.endsWith('/complete-guild-home-and-selection-identity.mjs'))console.log(JSON.stringify({端:'guild',...await publishSourceContracts(`${family}/guild`,author,`${family}/complete-guild-home-and-selection-identity.mjs`)}));

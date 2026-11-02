import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {publishSourceContracts} from './source-contract-publisher.mjs';
const family='work/liveshow-full-261010-001';await verifyMainBasis(process.cwd(),'liveshow-proto');
function author(rule,page){
 const t=rule.条款,key=rule.页面[0],items=[];
 const add=(point,pre,steps,result)=>items.push({执行角色:rule.角色,目标端:page.endName,入口:page.file,用例契约:{前置条件:[`执行角色为${rule.角色}，本条执行账号为U1`,pre],操作步骤:steps,预期结果:[result]},验证子项:point,场景:`验证${page.name}的${point}`,用例类型:'逻辑校验'});
 if(key==='host-home.html'&&t.includes('成员数及当前用户团籍'))for(const [label,state]of[['已加入','当前为F1有效成员'],['未加入','当前没有F1有效团籍']])add(`主页粉丝团${label}团籍`, `U1查看主播H1主页，H1有启用粉丝团F1，U1${state}；不存在账号拉黑`,['进入H1主播主页','查看F1当前用户团籍'],`当前用户团籍为${label}`);
 if(key==='chat-settings.html'&&t.includes('等级与勋章'))add('私信对象勋章取当前佩戴','U1与U2当前为好友并打开会话C1设置；U2当前穿戴有效勋章M1，资源M1.png，旧勋章M0已卸下',['进入与U2的聊天设置页面','查看U2勋章'],'U2勋章与M1.png一致');
 if(key==='guild-application-records.html'&&rule.字段==='关系状态'&&t.includes('已失效或已退出'))add('公会申请失效卡片状态','U1对G1申请J1待平台终审期间，G1被停用导致J1已失效；U1没有其他G1申请或在会关系',['进入我的公会申请记录页面','查看G1卡片关系状态'],'G1卡片关系状态为已失效');
 return items;
}
for(const slug of ['user','guild','admin'])console.log(JSON.stringify({端:slug,...await publishSourceContracts(`${family}/${slug}`,author,`${family}/complete-compound-field-contracts.mjs`)}));

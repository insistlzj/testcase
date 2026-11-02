import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {publishSourceContracts} from './source-contract-publisher.mjs';
import {currentPageEvidence} from './read-current-mainbasis-entry-evidence.mjs';
const family='work/liveshow-full-261010-001',script=family+'/complete-current-password-plaza-independence.mjs';await verifyMainBasis(process.cwd(),'liveshow-proto');
function author(r,page,indexed,index){
 if(!['BR-345B143380B1A9','BR-1EFFDE20C09B39'].includes(r.规则标识))return [];
 const proof=currentPageEvidence(['live-plaza.html','my-following.html','live-room.html','live-room-host-password.html','views/live-room-host-password/access-scope.html','views/live-room/password-room-restricted.html']);
 const out=[];
 for(const enabled of [false,true]){
  const flag=enabled?'开启':'关闭',old=enabled?'关闭':'开启';
  for(const mode of r.规则标识==='BR-1EFFDE20C09B39'?['热门展示']:['不限成员正确密码','不限成员错误密码','限制成员正确密码','限制成员错误密码','限制非成员']){
   const restricted=mode.startsWith('限制'),member=mode!=='限制非成员',wrong=mode.includes('错误');
   const action='在本人密码房S1点击直播设置，打开访问范围，将在广场展示从'+old+'改为'+flag+'，保持成员限制'+(restricted?'开启':'关闭')+'并点击确认';
   const pre=['普通观众U1(ID1001)本人正常登录、不是运营账号，已有效关注主播H1(ID3001，主播甲)，与H1无双方拉黑及本场踢出限制；H1正常已认证、有效公会关系及双重直播权限开启，持续主持密码房S1(ID7001)，有效密码1234',
    'H1已创建有效粉丝团F1(ID5001)，U1当前'+(member?'是F1有效成员':'不是F1成员')+'；原成员限制为'+(restricted?'开启':'关闭')+'且本条不改变团籍或成员限制，U1此前从未进入或验证过S1；没有其他准入限制',
    'S1原在广场展示为'+old+'，H1当前还未确认本次修改；列表采用已同步实时场次配置，不受分页、分类筛选、排序截断或缓存干扰；热门列表当前可完整查询全部有效场次，无其他并发开关修改或场次结束',
    '外部配合：主播H1本人'+action+'，确认请求成功且场次配置与列表查询同步完成；U1不操作主播账号，不预设本条观察结果'];
   const external=[{角色:'主播H1本人',端:'用户App',动作:action,时点:'U1查询或进入原S1前实际确认访问范围，设置查询同步完成',共同对象:'H1当前密码房场次S1的广场展示配置',证据:[...r.来源,...proof].map((e,i)=>e.页面==='views/live-room-host-password/access-scope.html'&&/在广场展示|确认|当前密码房|相互独立/.test(e.原文)?i:-1).filter(i=>i>=0)}];
   let steps,result;
   if(mode==='热门展示'){steps=['进入首页直播广场','选择热门区域并清除分类筛选','查看完整热门列表中是否有H1原S1卡片'];result='热门区域'+(enabled?'包含':'不包含')+'H1当前密码房S1卡片';}
   else{
    steps=['进入本人我的页','点击查看我的关注入口','点击开播中的主播甲H1进入当前S1'];
    if(mode==='限制非成员'){steps.push('查看本次进入拦截提示');result='显示非粉丝团成员访问受限提示';}
    else{steps.push('在密码准入弹窗输入'+(wrong?'5678':'1234'),'确认密码校验',wrong?'查看当前是否已进入S1':'查看当前进入场次');result=wrong?'U1未进入密码房场次S1':'U1进入H1当前密码房场次S1';}
   }
   out.push({执行角色:'普通观众U1本人',目标端:'用户App',页面:mode==='热门展示'?['live-plaza.html']:['my-following.html','live-room.html'],入口:index.页面[mode==='热门展示'?'live-plaza.html':'my-following.html'].file,验证子项:'S1广场展示实际'+flag+'后'+mode,场景:'验证密码房广场展示与密码及成员准入条件独立',用例类型:'业务流程',入口证据:proof,外部配合:external,用例契约:{前置条件:pre,操作步骤:steps,预期结果:[result]}});
  }
 }
 return out;
}
console.log(JSON.stringify(await publishSourceContracts(family+'/user',author,script)));

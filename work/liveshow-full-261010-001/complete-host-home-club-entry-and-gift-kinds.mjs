import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {publishSourceContracts} from './source-contract-publisher.mjs';
import {currentPageEvidence} from './read-current-mainbasis-entry-evidence.mjs';
const family='work/liveshow-full-261010-001';await verifyMainBasis(process.cwd(),'liveshow-proto');
function author(r,page,extraction,index){
 if(r.页面[0]!=='host-home.html')return [];
 const out=[],base=['普通用户U1(ID1001)本人正常登录，非运营账号，账号正常；当前查看主播H1(ID3001，主播甲)主页，H1有正常主播身份及有效公会关系；双方无拉黑，页面和关系查询正常，没有并发修改',
 'H1唯一创建的粉丝团F1(ID5001，甲团)有效；另有主播H2(ID3002，主播乙)的F2(ID5002，乙团)，本条只操作H1对应入口，不混用H2资料或团籍'];
 const add=(point,pre,steps,result,observe='host-home.html',role='普通用户U1本人',proof=[])=>out.push({执行角色:role,目标端:'用户App',入口:page.file,页面:[observe],验证子项:point,场景:'验证指定主播主页按本人有效团籍和本主播记录承载业务入口',用例类型:'功能需求',用例契约:{前置条件:pre,操作步骤:steps,预期结果:[result]},入口证据:proof});
 if(r.规则标识==='BR-BCF3BD1003316A')add('已入H1团从其主页进入甲团群聊',[...base,'U1有F1和F2有效团籍，群聊查询正常；当前H1粉丝团入口为已加入'],['点击H1主页粉丝团入口','查看进入群聊的群名称'],'当前进入甲团F1群聊','fan-group-chat.html','普通用户U1本人',currentPageEvidence(['fan-group-chat.html']));
 if(r.规则标识==='BR-5FC939E3B23AF7')add('未入H1团从其主页打开入团介绍',[...base,'U1从未加入F1，当前没有F1团籍或群聊权限；U1虽有F2团籍，也不具备F1权限'],['点击H1主页粉丝团入口','查看当前粉丝团介绍弹层'],'当前显示H1粉丝团F1入团介绍弹层');
 if(r.规则标识==='BR-069A8E47F8572D')add('运营O1查看H1主页没有入团入口',['运营账号O1(ID9001)本人正常登录用户App，所属启用公会G1，运营账号状态正常；H1(ID3001，主播甲)所属G1，F1(ID5001，甲团)有效且正在招收普通用户','O1当前没有任何有效团籍，本条不以普通用户身份或查看器预设视角执行；数据及权限同步正常'],['进入H1主播主页','查看粉丝团区域的可执行加入入口'],'H1主页不显示加入粉丝团入口','host-home.html','运营账号O1本人');
 if(r.规则标识==='BR-785F19A956B9CF'){
  const pre=[...base,'当前平台礼物目录仅三种：G101玫瑰、G102汽车、G103花朵，均为正常上架普通礼物；没有其他礼物或下架历史；种类按礼物ID去重，不按订单数或件数',
   'H1历史非运营账号成功记录仅U2赠玫瑰2件、U3赠玫瑰3件、U2赠汽车1件；另有U2赠花朵4件失败未到账记录及O1虚拟金币成功赠花朵5件；H2另有普通用户成功赠花朵7件；记录已同步，无后续送礼或撤销'];
  add('H1主页已收种类按有效礼物ID去重',pre,['查看H1主页礼物展馆入口的已收种类数'],'H1已收到礼物种类数为2','host-home.html','普通用户U1本人',currentPageEvidence(['host-gift-gallery.html']));
  add('H1主页礼物总种类取当前三项目录',pre,['查看H1主页礼物展馆入口的总种类数'],'礼物总种类数为3','host-home.html','普通用户U1本人',currentPageEvidence(['host-gift-gallery.html']));
 }
 return out;
}
console.log(JSON.stringify({端:'user',...await publishSourceContracts(`${family}/user`,author,`${family}/complete-host-home-club-entry-and-gift-kinds.mjs`)}));

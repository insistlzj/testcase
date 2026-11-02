import {publishSourceContracts} from './source-contract-publisher.mjs';
const family='work/liveshow-full-261010-001';
function author(r,page,extraction,index){
 if(r.页面[0]!=='moderator-management.html'||r.来源.some(e=>e.证据类型==='当前MainBasis全文条款'))return [];
 const proof=extraction.规则.filter(x=>['moderator-management.html','host-home.html','user-home.html'].includes(x.页面[0])&&!x.来源.some(e=>e.证据类型==='当前MainBasis全文条款')).flatMap(x=>x.来源),items=[];
 const base=['执行账号为正常登录的主播H1本人，访问本人房管管理；H2为另一主播；页面和授权服务正常，无并发授权变更','M1、M2、M3分别为普通账号ID1001、1002、1003；如本条仍有效，则持续关注H1且不在H1直播间黑名单，双方无账号拉黑；不存在本条未列出的H1房管'];
 const add=(point,pre,steps,result)=>items.push({执行角色:'主播H1本人',目标端:'用户App',页面:['moderator-management.html'],入口:index.页面['moderator-management.html'].file,入口证据:proof,验证子项:point,场景:'验证本人房管授权数量与资格变化',用例类型:'业务流程',用例契约:{前置条件:[...base,...pre],操作步骤:steps,预期结果:[result]}});
 if(r.条款==='最多 3 人，按当前长期授权关系统计')for(const n of [0,1,3])add(`本人有效房管${n}人数统计`,[`H1仅有${n}名仍有效长期房管${n?'：'+['M1','M2','M3'].slice(0,n).join('、'):''}；M4仅为H2房管，M5曾是H1房管但已撤销`],['进入本人房管管理页面','查看当前房管数量'],`当前房管数量为${n}`);
 if(r.条款==='房管达到 3 人时保留添加入口，点击不执行并提示“已达3人上限”'){
  add('三人上限仍显示添加入口',['H1当前有效房管为M1、M2、M3'],['进入本人房管管理页面','查看添加入口'],'页面仍显示添加入口');
  add('三人上限点击后授权集合不变',['H1当前有效房管为M1、M2、M3'],['进入本人房管管理页面','点击添加入口','查看当前房管列表'],'当前房管集合仍为M1、M2、M3');
 }
 if(r.条款==='重新关注后不自动恢复，须由主播重新添加')add('M1重新关注后仍未恢复房管',['M1曾获H1长期房管授权，取消关注后已自动解除；M1随后重新关注H1，H1尚未重新添加；M2为唯一保留的有效房管'],['进入本人房管管理页面','查看M1是否出现在房管列表'],'房管列表不包含M1');
 if(r.条款==='房管取消关注或因拉黑自动解除 -> 立即移出房管列表并更新人数')for(const trigger of ['M1取消关注H1','H1拉黑M1','M1拉黑H1'])for(const count of [false,true]){
  const point=`${trigger}后${count?'有效房管人数为1':'有效房管仅保留M2'}`;
  add(point,[`变更前H1的有效房管为M1、M2；${trigger}已成功生效，M1未重新授权；M2授权仍有效`],['进入本人房管管理页面',`查看当前房管${count?'数量':'列表'}`],count?'当前房管数量为1':'当前房管集合仅为M2');
 }
 return items;
}
console.log(JSON.stringify(await publishSourceContracts(`${family}/user`,author,`${family}/complete-user-moderator-count-and-refollow.mjs`)));

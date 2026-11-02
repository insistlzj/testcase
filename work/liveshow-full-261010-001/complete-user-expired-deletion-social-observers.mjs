import {publishSourceContracts} from './source-contract-publisher.mjs';
const family='work/liveshow-full-261010-001';
function author(r,page,extraction,index){
 if(r.页面[0]!=='settings.html'||r.条款!=='期满仍未取消时，才解除社交关系、解散创建的粉丝团并最终删除账号及相关数据'||r.来源.some(e=>e.证据类型==='当前MainBasis全文条款'))return [];
 return [['friend-list.html','好友','查看好友列表'],['my-following.html','关注','查看我的关注'],['follower-list.html','粉丝','查看粉丝列表']].map(([target,kind,entry])=>{
  const proof=extraction.规则.filter(x=>[target,'profile.html','settings.html'].includes(x.页面[0])&&x.来源.every(e=>e.证据类型!=='当前MainBasis全文条款')).flatMap(x=>x.来源);
  return {执行角色:'普通用户U2本人',目标端:'用户App',页面:[target],入口:index.页面[target].file,验证子项:`注销期满U2本人${kind}列表不保留旧关系`,场景:'验证未取消注销的账号期满后与其他账号的社交关系解除',用例类型:'业务流程',入口证据:proof,
   用例契约:{前置条件:['普通用户U2(ID2002)本人当前会话有效；U1(ID1001，昵称AlphaExpire)和U3(ID3003，昵称BetaRemain)昵称不重复；U3账号及全部原关系保持正常，不存在并发新增或解除关系',
    `注销申请前，U2本人${kind}列表只有U1和U3两条关系；U1于2026年10月12日10:00成功提交注销申请，提交时余额0金币、没有主播身份或当前公会关系；可取消截止时间为10月19日10:00，始终未取消`,
    '测试读取时点为统一业务时区10月19日10:01；U1期满删除处理已执行完毕，相关事件与查询服务已同步；准备过程不预设U2当前社交列表的显示结果；U2未对U1执行删除好友、取消关注或拉黑；搜索关键词为空'],
    操作步骤:['进入U2本人我的页',`点击${entry}入口`,`查看当前本人${kind}列表全部账号记录集合`],预期结果:[`U2本人${kind}列表的记录集合只包含昵称BetaRemain的U3一条`]}};
 });
}
console.log(JSON.stringify(await publishSourceContracts(`${family}/user`,author,`${family}/complete-user-expired-deletion-social-observers.mjs`)));

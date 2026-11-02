import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {publishSourceContracts} from './source-contract-publisher.mjs';
const family='work/liveshow-full-261010-001';
await verifyMainBasis(process.cwd(),'liveshow-proto');
function author(r,page,extraction,index){
 if(page.endName!=='用户App'||r.条款!=='- 用户身份和主播身份共用账号、个人资料、社交关系及金币资产。')return [];
 const action='对U1入会申请A01完成平台终审通过';
 const pre=['执行角色为用户U1本人，使用用户ID1001原有账号登录用户App','U1原无主播身份；入会申请A01已通过公会初审并待平台终审',`外部配合平台管理员A1${action}；身份已同步后仍使用U1原账号会话，不切换其他账号`];
 const rows=[
  ['成为主播保留原头像','profile.html','U1原头像已保存并通过内容审核，使用本任务实际图片test-fixtures/H1.jpg；审核期间没有头像修改',['进入本人我的页面','查看本人头像'],'本人头像仍为审核前保存的H1.jpg图片内容'],
  ['成为主播保留原拉黑记录','blacklist-management.html','审核前U1已拉黑唯一昵称黑名单丙的U3；U3不是U1好友或已关注对象；审核期间没有新增或取消拉黑',['进入本人我的页面','点击黑名单入口','查看本人黑名单用户昵称'],'本人黑名单仍包含昵称“黑名单丙”'],
  ['成为主播保留原有效团籍','my-fan-clubs.html','审核前U1已有效加入另一主播H2的唯一粉丝团F2，团名称为粉丝团乙；期间未退团、被移出、拉黑H2或解散F2，H2账号状态正常',['进入本人我的页面','点击粉丝团入口','查看本人已加入粉丝团卡片名称'],'本人已加入粉丝团列表仍包含“粉丝团乙”卡片']
 ];
 return rows.map(([point,key,data,steps,result])=>({执行角色:'用户本人',目标端:'用户App',页面:[key],入口:index.页面[key].file,验证子项:point,场景:`验证主播身份生效后${point}的同账号数据`,用例类型:'业务流程',用例契约:{前置条件:[...pre,data],操作步骤:steps,预期结果:[result]},入口证据:extraction.规则.filter(x=>x.页面[0]===key&&/头像|黑名单用户|粉丝团名称|有效团籍/.test(x.条款)).flatMap(x=>x.来源),外部配合:[{角色:'平台管理员',端:'管理后台',动作:action,时点:'U1原资料及关系基线建立后，本条观察前',共同对象:'U1申请A01及其共用账号',证据:[0]}]}));
}
for(const end of ['user','guild','admin'])console.log(JSON.stringify({端:end,...await publishSourceContracts(`${family}/${end}`,author,`${family}/complete-shared-host-account-retained-relations.mjs`)}));

import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {publishSourceContracts} from './source-contract-publisher.mjs';
const family='work/liveshow-full-261010-001';await verifyMainBasis(process.cwd(),'liveshow-proto');
function author(r,page,extraction){
 const out=[],k=r.页面[0],t=r.条款;if(k!=='admin-live-management.html')return out;
 for(const kind of ['密码','门票']){
  const action=`成功开始${kind}房新场次S1`,pre=['平台管理员A1已登录并具有直播场次查询权限；当前平台业务日期2026年10月12日，测试统计及场次数据已同步','H1主播ID1001，账号正常、公会有效、平台与公会权限均开启；历史场次S0的场次ID为3001，普通房，2026年10月12日10:00至11:00，已结束',`外部配合主播H1${action}，本次开播时间2026年10月12日12:00，S1当前直播中；${kind==='密码'?'密码为1234、成员限制关闭':'后台门票功能及价格10金币档位已启用，H1单选10金币'}；当前只有S0、S1两条H1场次且均在第一页`];
  const steps=['进入直播场次页','输入主播ID1001','选择全部状态','选择全部房型','选择开始日期2026年10月12日','选择结束日期2026年10月12日','点击查询按钮'];
  const add=(point,obs,result)=>out.push({执行角色:'平台管理员',目标端:'管理后台',入口:page.file,用例契约:{前置条件:pre,操作步骤:[...steps,obs],预期结果:[result]},验证子项:point,场景:`验证主播新开${kind}房后${point}的场次快照`,用例类型:'业务流程',外部配合:[{角色:'主播',端:'用户App',动作:action,时点:'H1历史普通房S0结束后，本条查询之前',共同对象:'H1历史场次S0及新场次S1',证据:[0]}],入口证据:extraction.规则.filter(x=>x.页面[0]==='admin-host-review-detail.html'&&x.条款.includes('每次开播创建一个新的直播场次')).flatMap(x=>x.来源)});
  if(t==='每次开播唯一')add(`新${kind}房生成不同于旧场次的ID`,'查看12:00开始的新场次ID','12:00开始的新场次ID不等于3001');
  if(t==='普通、密码、门票，取开播时快照'){
   add(`新${kind}房不覆盖旧普通房类型`,'查看历史场次3001的房型','历史场次3001的房型仍为普通房');
   add(`新${kind}场次记录本次房型`,'查看12:00开始的新场次房型',`12:00开始的新场次房型为${kind}房`);
  }
 }
 return out;
}
for(const end of ['user','guild','admin'])console.log(JSON.stringify({端:end,...await publishSourceContracts(`${family}/${end}`,author,`${family}/complete-live-session-snapshots.mjs`)}));

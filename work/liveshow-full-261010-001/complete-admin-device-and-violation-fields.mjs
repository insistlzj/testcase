import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {publishSourceContracts} from './source-contract-publisher.mjs';
const family='work/liveshow-full-261010-001';await verifyMainBasis(process.cwd(),'liveshow-proto');
function author(r,page){
 if(r.页面[0]!=='admin-user-detail.html')return [];
 const out=[],base=['平台管理员A1正常登录且可查看正常账号U1(ID1001)的用户详情；当前只选择U1，不操作其他用户；测试数据已同步'];
 const add=(point,pre,steps,result)=>out.push({执行角色:'平台管理员',目标端:'管理后台',入口:page.file,验证子项:point,场景:`验证管理员核对U1的${point}数据取值`,用例类型:'业务流程',用例契约:{前置条件:[...base,...pre],操作步骤:['进入用户U1(ID1001)详情',...steps],预期结果:[result]}});
 if(r.条款==='设备、系统、应用版本、最近登录时间和状态')for(const [field,result] of [['设备','设备显示Pixel 8'],['系统','系统显示Android 14'],['应用版本','应用版本显示1.2.3'],['最近登录时间','最近登录时间显示2026年10月12日10:00']])add(`登录设备${field}对应当前记录`,['U1设备记录D1为Pixel 8、Android 14、App版本1.2.3，最近登录时间2026年10月12日10:00；另有D2不同设备和旧登录时间，两条记录可区分'],['选择登录设备Tab','查看设备记录D1',`查看D1的${field}`],result);
 if(r.条款==='举报或审核来源、结论、处置和时间')for(const source of ['举报','审核']){
  const id=source==='举报'?'R01':'R02';
  const pre=[`U1违规记录${id}来源为${source}，结论“违规成立”，处置“警告”，记录时间2026年10月12日11:00；另一记录R03结论、处置和时间不同`];
  for(const [field,result] of [['来源',`来源显示${source}`],['结论','结论显示“违规成立”'],['处置','处置显示“警告”'],['时间','时间显示2026年10月12日11:00']])add(`${source}违规记录${field}对应本条`,pre,['选择违规记录Tab',`查看违规记录${id}`,`查看${id}的${field}`],result);
 }
 return out;
}
for(const end of ['user','guild','admin'])console.log(JSON.stringify({端:end,...await publishSourceContracts(`${family}/${end}`,author,`${family}/complete-admin-device-and-violation-fields.mjs`)}));

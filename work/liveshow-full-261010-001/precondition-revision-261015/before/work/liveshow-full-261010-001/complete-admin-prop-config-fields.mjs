import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {publishSourceContracts} from './source-contract-publisher.mjs';
const family='work/liveshow-full-261010-001';await verifyMainBasis(process.cwd(),'liveshow-proto');
function author(r,page,extraction){
 if(!['admin-prop-list.html','admin-prop-detail.html'].includes(r.页面[0]))return [];
 const detail= r.页面[0]==='admin-prop-detail.html';
 const pre=['平台管理员A1本人正常登录，有道具查询及编辑权限；勋章P1(ID5101)、气泡P2(ID5102)、头像框P3(ID5103)均为已登记道具，各单价10金币、排序1、上架，当前业务日期2026年10月13日','三个道具均已配置满足对应格式的图标和素材，以及全部四语非空名称；可佩戴期限2026年10月13日至11月13日，所有其他必填内容有效；没有已获得者数据变化或并发编辑，保存与查询正常'];
 const proof=extraction.规则.filter(x=>['admin-prop-list.html','admin-prop-detail.html'].includes(x.页面[0])&&/四语|全部必填|正整数|固定类型/.test(x.条款)).flatMap(x=>x.来源);
 const make=(point,steps,result,extra=[])=>({执行角色:'维护道具配置的平台管理员A1本人',目标端:'管理后台',入口:page.file,验证子项:point,场景:`验证A1保持其他道具配置有效时${point}的保存结果`,用例类型:'逻辑校验',用例契约:{前置条件:[...pre,...extra],操作步骤:steps,预期结果:[result]},入口证据:proof});
 if(!detail&&r.条款==='类型名称支持四语配置')return ['勋章','气泡','头像框'].flatMap(kind=>[['中文','类型甲'],['English','TypeAlpha'],['Bahasa Indonesia','JenisAlpha'],['Bahasa Melayu','JenisBeta']].map(([lang,value])=>make(`${kind}类型${lang}名称独立保存`,[`点击修改${kind}按钮`,`将${lang}类型名称改为${value}`,'点击类型名称保存按钮','刷新当前道具列表',`点击修改${kind}按钮`,`查看${lang}类型名称`],`${lang}类型名称为${value}`)));
 if(detail&&r.字段==='四语名称'&&r.条款==='全部必填')return [['中文','道具丙'],['英语','PropGamma'],['印尼语','PropertiGamma'],['马来语','PropGama']].map(([lang,value])=>make(`道具${lang}非空名称独立保存`,['点击P1编辑入口',`将${lang}名称改为${value}`,'点击保存按钮','刷新P1详情','点击P1编辑入口',`查看${lang}名称`],`${lang}名称为${value}`,['本条当前为勋章P1详情，仅修改所列语言名称，其他三语名称保持原有效配置']));
 if(!detail&&r.字段==='单价'&&r.条款==='用户通过金币购买道具时，每件道具扣减的金币数量，必须为正整数')return [['勋章','P1'],['气泡','P2'],['头像框','P3']].flatMap(([kind,id])=>[0,-1,0.5,1,'空'].map(n=>make(`${kind}单价${n}保存结果`,[`点击${kind}类型Tab`,`点击${id}编辑入口`,n==='空'?'清空道具单价输入框':`将道具单价改为${n}`,'点击保存按钮','刷新道具列表',`点击${id}编辑入口`,'查看当前单价'],`${id}当前单价为${n===1?1:10}金币`,['本条只修改所列道具单价，其他配置保持有效；校验失败时不指定未定义的错误文案'])));
 return [];
}
console.log(JSON.stringify({端:'admin',...await publishSourceContracts(`${family}/admin`,author,`${family}/complete-admin-prop-config-fields.mjs`)}));

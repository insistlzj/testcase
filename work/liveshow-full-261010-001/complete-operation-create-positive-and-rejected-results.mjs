import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {publishSourceContracts} from './source-contract-publisher.mjs';
const family='work/liveshow-full-261010-001';await verifyMainBasis(process.cwd(),'liveshow-proto');
function author(r,page,extraction,index){
 if(r.页面[0]!=='guild-operation-account-compose.html')return [];
 const out=[],base=['公会长C1本人正常登录并管理启用公会G1；每条使用独立数据，G1只有原运营账号O1，无本条拟创建的名称，所有本条拟填登录账号全平台未使用','当前创建表单已打开，头像已选择photo.png，名称运营新甲，登录账号Operate123，密码123456//，账号状态启用；不重新打开表单，除本条修改的字段外均合法','单账号月额度100金币，公会月额度300金币；O1本月已获得100、未消费，G1本月已发放100；新账号尚不存在且本月未获金币，没有其他变更'];
 const createProof=extraction.规则.filter(x=>x.页面[0]===r.页面[0]&&x.条款.startsWith('确认创建 ->')).flatMap(x=>x.来源);
 const listProof=extraction.规则.filter(x=>x.页面[0]==='guild-operation-accounts.html'&&['本月已发放','余额','名称 / 账号 ID'].includes(x.字段)).flatMap(x=>x.来源);
 const add=(point,steps,result,pre=[],extra={})=>out.push({执行角色:'公会长本人',目标端:'公会App',入口:page.file,验证子项:point,场景:`验证公会创建运营账号${point}的结果`,用例类型:'逻辑校验',用例契约:{前置条件:[...base,'初始发放金币已填0',...pre],操作步骤:steps,预期结果:[result]},入口证据:createProof,...extra});
 if(r.条款==='必填，8-20 位英文字母或数字，可只用其中一种或两种组合'){
  for(const [point,value]of [['七位','Ab12345'],['二十一位','Ab'+'1'.repeat(19)],['含符号','Ab12345!'],['含汉字','Ab12345营']])add(`运营登录账号${point}不创建`,[`输入登录账号${value}`,'点击确认创建按钮','查看当前页面'],'当前页面仍为创建运营账号页');
 }
 if(r.条款==='初始发放虚拟金币，默认 0，非负且不超过本次可发额度')for(const qty of [0,100]){
  add(`初始发放${qty}边界可创建`,[`输入初始发放金币${qty}`,'点击确认创建按钮','查看当前页面'],'当前页面为运营账号列表');
  add(`初始发放${qty}新账号余额`,[`输入初始发放金币${qty}`,'点击确认创建按钮','查看名称运营新甲的余额'],`运营新甲余额为${qty}虚拟金币`,[],{页面:['guild-operation-accounts.html'],入口证据:[...createProof,...listProof]});
  add(`初始发放${qty}记入公会额度`,[`输入初始发放金币${qty}`,'点击确认创建按钮','查看公会本月已发放'],`G1本月已发放为${100+qty}虚拟金币`,[],{页面:['guild-operation-accounts.html'],入口证据:[...createProof,...listProof],计算:{公式:'本月已发放 = 已发放 + 本次成功初始发放',数据范围:'G1当前自然月',结果单位:'虚拟金币',证据:[0,1],变量:[{名称:'B',数值:100,单位:'虚拟金币',业务含义:'创建前已发放'},{名称:'Q',数值:qty,单位:'虚拟金币',业务含义:'本次初始发放'}],表达式:{运算:'+',参数:[{变量:'B'},{变量:'Q'}]},最终值:100+qty}});
 }
 if(r.条款==='必填，最多 30 字符'){
  const name='营'.repeat(31),back=index.页面[r.页面[0]].entryEvidence.find(x=>x.原文.startsWith('- ‹；'));
  const proof=back?[{路径:r.来源[0].路径,SHA256:r.来源[0].SHA256,位置:`MainBasis统一需求文档.md:${back.行}`,原文:back.原文,证明内容:'创建页左上返回入口'}]:[];
  add('运营名称三十一字符不成为完整账号名称',[`尝试输入名称${name}`,'点击确认创建按钮','若仍在创建页，点击左上角返回按钮','查看G1运营账号列表中的名称'],`列表不存在名称恰好为${name}的运营账号`,[`本条31字符名称及其30字符前缀在G1均未使用；仅验证最大长度，不假设输入截断或保存拒绝的具体实现`],{页面:['guild-operation-accounts.html'],入口证据:[...createProof,...listProof,...proof]});
 }
 return out;
}
console.log(JSON.stringify({端:'guild',...await publishSourceContracts(`${family}/guild`,author,`${family}/complete-operation-create-positive-and-rejected-results.mjs`)}));

import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {publishSourceContracts} from './source-contract-publisher.mjs';
const family='work/liveshow-full-261010-001';await verifyMainBasis(process.cwd(),'liveshow-proto');
function author(r,page,extraction,index){
 if(r.页面[0]!=='guild-operation-accounts.html')return [];
 const base=['公会长A1本人正常登录公会App，可管理启用公会G1，当前已选择G1；相关账号服务正常，没有并发创建、删除或改名'];
 const make=(point,pre,steps,result,key,proof)=>({执行角色:'管理本公会运营账号的公会长A1本人',目标端:'公会App',页面:[key],入口:index.页面[key].file,验证子项:point,场景:`验证运营账号列表入口后${point}`,用例类型:'业务流程',用例契约:{前置条件:[...base,...pre],操作步骤:steps,预期结果:[result]},入口证据:proof});
 if(r.条款==='点击账号 -> 进入账号主页')return [make('运营列表进入所选O1账号ID',['G1列表有O1(ID2001、运营甲)及O2(ID2002、运营乙)，两者均为本会账号且可查看'],['进入G1运营账号列表','点击O1(ID2001、运营甲)账号行','查看账号主页的账号ID'],'账号主页的账号ID为2001','guild-operation-account-detail.html',extraction.规则.filter(x=>x.页面[0]==='guild-operation-account-detail.html'&&x.字段==='头像 / 名称 / 账号 ID').flatMap(x=>x.来源))];
 if(['创建 -> 新建账号','进入创建运营账号页'].includes(r.条款))return [make('运营列表创建入口形成本会新账号',['G1不存在名称为运营导航甲的账号，登录账号NavOper123在全平台未使用；G1本业务月没有成功发放，当前单账号月额度100、公会月额度200','本条图片使用实际测试文件work/liveshow-full-261010-001/guild/test-fixtures/photo.jpg，可解码且满足JPG要求；不使用真实个人认证材料'],['进入G1运营账号列表','点击创建入口','选择运营头像photo.jpg','输入运营名称运营导航甲','输入登录账号NavOper123','输入初始密码123456//','输入初始发放数量0','点击确认创建按钮','查看返回的G1运营账号列表'],'G1运营账号列表新增名称为运营导航甲的账号','guild-operation-accounts.html',extraction.规则.filter(x=>x.页面[0]==='guild-operation-account-compose.html'&&x.来源.every(e=>e.证据类型!=='当前MainBasis全文条款')).flatMap(x=>x.来源))];
 return [];
}
console.log(JSON.stringify({端:'guild',...await publishSourceContracts(`${family}/guild`,author,`${family}/complete-guild-operation-list-entry-results.mjs`)}));

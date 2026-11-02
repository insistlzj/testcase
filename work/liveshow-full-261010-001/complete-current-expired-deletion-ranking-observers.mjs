import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {publishSourceContracts} from './source-contract-publisher.mjs';
import {currentPageEvidence} from './read-current-mainbasis-entry-evidence.mjs';
const family='work/liveshow-full-261010-001',script=family+'/complete-current-expired-deletion-ranking-observers.mjs';await verifyMainBasis(process.cwd(),'liveshow-proto');
function author(r,page){
 if(r.规则标识!=='BR-B4DC4C763DDC14')return [];
 const proof=currentPageEvidence(['contribution-ranking.html','live-plaza.html','settings.html','auth-login-register.html','views/auth-login-register/deletion-cooling.html']);
 const pre=['普通用户U2(ID2002)本人正常登录，非游客非运营账号；U1(ID1001，AlphaExpire)原正常普通用户，无主播身份与当前公会关系；只有U1和U3(ID3003，BetaRemain)满足本月榜单资格，本条两者贡献分别200与100金币、财富等级均1，不存在其他榜单记录或并发送礼',
  'U1于2026年10月12日10:00在余额0且满足注销条件时成功提交注销申请，已进入七日冷静期，可取消截止时间为10月19日10:00；截至期满始终未取消，没有其他账号处置或注销申请，本条不把U1预置为已删除',
  '测试系统业务自然日及客户端、查询时钟一致；当前为10月19日10:00，已实际跨过U1的七日截止并完成后台期满处理与同步；不预设账号详情、名称或历史贡献是否保留，U2本月榜单查询为服务实时结果且排除缓存；U3仍正常，既有200与100的历史贡献快照已记录'];
 return [['保留本月历史贡献','查看原ID1001记录的历史贡献值','原U1记录的本月历史贡献仍为200金币'],['显示注销名称','查看原ID1001记录的当前名称','原U1记录名称显示“账号已注销”'],['不能打开原账号主页','点击原ID1001的榜单记录并查看当前页面','不能进入原U1账号主页']].map(([point,step,result])=>({执行角色:'普通用户U2本人',目标端:'用户App',页面:['contribution-ranking.html'],入口:page.file,验证子项:'U1实际冷静期满后本月贡献榜'+point,场景:'验证真实期满注销与历史榜单快照保留例外',用例类型:'业务流程',入口证据:proof,用例契约:{前置条件:pre,操作步骤:['进入直播广场','点击贡献榜入口','点击本月周期按钮',step],预期结果:[result]}}));
}
console.log(JSON.stringify(await publishSourceContracts(family+'/user',author,script)));

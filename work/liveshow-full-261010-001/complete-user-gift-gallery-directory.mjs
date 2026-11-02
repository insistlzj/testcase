import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {publishSourceContracts} from './source-contract-publisher.mjs';
const family='work/liveshow-full-261010-001';await verifyMainBasis(process.cwd(),'liveshow-proto');
function author(r,page,extraction){
 if(r.页面[0]!=='host-gift-gallery.html')return [];
 const pre=['普通用户U1本人正常登录，当前查看认证主播H1(ID3001，主播甲)的礼物展馆；H2(ID3002，主播乙)不作为当前查看对象','当前平台礼物目录仅有G1(ID1001，礼物甲)、G2(ID1002，礼物乙)、G3(ID1003，礼物丙)，已生效的配置顺序为G2、G1、G3；H1历史成功收到非运营账号G1共10件、G3共2件，从未收到G2；无失败、撤销、运营虚拟赠送及并发目录或收礼变化','H2收到G2共100件，H1与H2收礼记录不混用；查询服务与网络正常'];
 const make=(point,steps,result)=>({执行角色:'查看H1礼物展馆的普通用户U1本人',目标端:'用户App',入口:page.file,验证子项:point,场景:`验证U1查看H1礼物展馆时的${point}`,用例类型:'逻辑校验',用例契约:{前置条件:pre,操作步骤:steps,预期结果:[result]}});
 if(r.条款==='排序：沿用礼物目录的配置顺序')return [make('礼物展馆按目录而非收礼数量排序',['查看H1礼物展馆三个礼物的排列顺序'],'礼物顺序为G2、G1、G3')];
 if(r.条款==='没有记录时显示未收到')return [make('H1未收到礼物不借用H2记录',['查看H1展馆G2收礼状态'],'G2显示未收到')];
 if(r.条款==='未收到的礼物也展示')return [make('H1未收到G2仍展示目录礼物',['查看H1礼物展馆G2卡片'],'礼物展馆展示礼物乙G2')];
 if(r.条款==='当前主播累计收到的礼物件数')return [make('展馆总收礼件数采用当前H1',['查看H1礼物展馆累计收礼数量'],'H1累计收礼数量为12件')];
 if(r.条款==='已收到至少 1 件礼物的种类数 / 当前礼物目录总种类数')return [make('展馆收到种类与目录种类分别计数',['查看H1礼物展馆礼物种类进度'],'H1礼物种类进度为2/3')];
 return [];
}
console.log(JSON.stringify({端:'user',...await publishSourceContracts(`${family}/user`,author,`${family}/complete-user-gift-gallery-directory.mjs`)}));

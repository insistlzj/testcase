import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {publishSourceContracts} from './source-contract-publisher.mjs';
const family='work/liveshow-full-261010-001';await verifyMainBasis(process.cwd(),'liveshow-proto');
function author(r,page,extraction){
 if(r.页面[0]!=='fan-club.html')return [];
 const base=['粉丝团所属主播H1本人正常登录，当前查看自己的F1成员页面；当前日期2026年10月13日，无并发团籍、送礼或时间范围变更',
 'F1仅有U1(ID1001)、U2(ID1002)、U3(ID1003)三个有效成员，昵称分别成员甲、成员乙、成员丙；U4已退出F1，其历史贡献900金币不再进入有效成员列表；H2的F2成员U5贡献9000金币，未加入F1'];
 const values=['U1给H1全部历史贡献300金币，其中入团前200、本次团籍期间100，本月30；U2全部历史200、本月50；U3全部历史100、本月40；均为成功送达的非运营金币礼物','U1本次加入2026年10月10日10:00，U2为10月11日10:00，U3为10月12日10:00'];
 const proof=extraction.规则.filter(x=>x.页面[0]==='fan-club.html'&&/排序：|“本月最多”|“最新加入”|用户 ID 升序|数据范围/.test(x.条款)).flatMap(x=>x.来源);
 const make=(point,pre,steps,result)=>({执行角色:'粉丝团所属主播H1本人',目标端:'用户App',入口:page.file,验证子项:point,场景:`验证H1查看F1当前有效成员时的${point}`,用例类型:'逻辑校验',用例契约:{前置条件:[...base,...pre],操作步骤:steps,预期结果:[result]},入口证据:proof});
 if(r.条款==='排序：默认按给当前主播刷出的全部历史贡献从高到低')return [make('成员默认累计贡献包含入团前历史',values,['重新进入本人F1成员页面','查看当前成员顺序'],'成员顺序为U1、U2、U3')];
 if(r.条款==='“本月最多”按本月内的全部贡献从高到低')return [make('成员本月贡献排序不采用累计值',values,['点击本月最多入口','查看当前成员顺序'],'成员顺序为U2、U3、U1')];
 if(r.条款==='“最新加入”按加入时间从新到旧')return [make('成员最新加入排序不采用贡献值',values,['点击最新加入入口','查看当前成员顺序'],'成员顺序为U3、U2、U1')];
 if(r.条款==='数值或时间相同时按用户 ID 升序')return ['累计最多','本月最多','最新加入'].map(kind=>make(`${kind}相同时按成员ID升序`,['U1、U2、U3各自全部历史成功礼物贡献300金币、本月50金币，本次加入时间均为2026年10月12日10:00；当前列表初始顺序U3、U1、U2'],[`点击${kind}入口`,'查看当前成员顺序'],'成员顺序为U1、U2、U3'));
 if(r.条款==='数据范围：当前主播粉丝团的有效成员')return [make('成员列表不混入退团或他团账号',values,['查看当前F1成员列表'],'F1成员列表仅含U1、U2、U3')];
 if(r.条款==='按当前有效团籍统计，上限 500 人')return [make('成员数排除退团与他团账号',values,['查看当前F1成员数'],'F1成员数为3人')];
 return [];
}
console.log(JSON.stringify({端:'user',...await publishSourceContracts(`${family}/user`,author,`${family}/complete-fan-owner-member-order.mjs`)}));

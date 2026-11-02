import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {publishSourceContracts} from './source-contract-publisher.mjs';
const family='work/liveshow-full-261010-001';await verifyMainBasis(process.cwd(),'liveshow-proto');
function author(r,page,extraction){
 if(r.页面[0]!=='admin-user-detail.html')return [];
 const out=[],t=r.条款;
 const base=['平台管理员A1已登录，具有用户列表及用户详情查询权限，当前查看正常用户U1(ID1001)详情，所有数据已同步，无并发资料或账务变更'];
 const add=(point,pre,steps,result)=>out.push({执行角色:'平台管理员',目标端:'管理后台',入口:page.file,验证子项:point,场景:`验证所选用户U1详情中${point}的来源值`,用例类型:'功能需求',用例契约:{前置条件:[...base,...pre],操作步骤:['进入用户列表','输入用户ID1001','点击查询','打开U1详情',...steps],预期结果:[result]},入口证据:extraction.规则.filter(x=>x.页面[0]==='admin-user-list.html'&&/用户 ID|用户信息|查询/.test(x.字段+' '+x.条款)).flatMap(x=>x.来源)});
 if(t==='充值订单、基础金币、赠送金币、渠道和状态'){
  const pre=['U1存在成功充值订单RC-001：基础金币1000、赠送金币100、渠道Google Play；没有RC-001退款记录，其他用户U2另有充值订单RC-002'];
  for(const [point,field,result]of [['充值流水基础金币取原订单','基础金币','RC-001基础金币为1000金币'],['充值流水赠送金币取原订单','赠送金币','RC-001赠送金币为100金币'],['充值流水渠道取原订单','渠道','RC-001充值渠道为Google Play']])add(point,pre,['点击充值流水Tab','定位充值订单RC-001',`查看${field}`],result);
 }
 if(t==='商品、数量、扣减金币、主播和直播场次，只读'){
  const pre=['U1存在已成功普通礼物消费订单GC-001：商品鲜花G1，单价10金币、数量3、实际扣减30金币、收礼主播H1(ID2001)、直播场次S1(ID3001)；未退款、未撤销，非运营账号虚拟赠送'];
  for(const [point,field,result]of [['消费流水商品取本笔记录','商品','GC-001商品为鲜花G1'],['消费流水数量取本笔记录','数量','GC-001数量为3'],['消费流水扣减不取礼物单价','扣减金币','GC-001扣减金币为30金币'],['消费流水主播取本笔记录','主播','GC-001主播ID为2001'],['消费流水场次取本笔记录','直播场次','GC-001直播场次ID为3001']])add(point,pre,['点击消费流水Tab','定位订单GC-001',`查看${field}`],result);
 }
 if(t==='当前有效关系'){
  add('关注明细仅当前有效关系',['U1当前只关注U2(ID1002)，曾关注U3(ID1003)但已成功取消；U4(ID1004)关注U5(ID1005)，U1未关注U5，所有账号正常'],['点击关注Tab','查看关注账号ID列表'],'关注列表仅包含用户ID1002');
  add('粉丝明细仅当前有效关系',['U1当前只有粉丝U2(ID1002)，原粉丝U3(ID1003)已成功取消关注U1；U4(ID1004)关注U5(ID1005)，U4未关注U1，所有账号正常'],['点击粉丝Tab','查看粉丝账号ID列表'],'粉丝列表仅包含用户ID1002');
 }
 return out;
}
for(const end of ['user','guild','admin'])console.log(JSON.stringify({端:end,...await publishSourceContracts(`${family}/${end}`,author,`${family}/complete-admin-user-detail-ledger-fields.mjs`)}));

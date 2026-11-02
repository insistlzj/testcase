import fs from 'node:fs/promises';
import assert from 'node:assert/strict';
import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {publishSourceContracts} from './source-contract-publisher.mjs';
import {fingerprint} from '../../scripts/requirement-traceability.mjs';
import {readCurrentQuantityPolicy} from './read-current-quantity-policy.mjs';
const family='work/liveshow-full-261010-001';await verifyMainBasis(process.cwd(),'liveshow-proto');
const adminProof=await readCurrentQuantityPolicy();assert.ok(adminProof.some(e=>e.原文.includes('不影响已完成赠送')));
function author(r,page,extraction,index){
 if(r.来源.some(e=>e.证据类型==='当前MainBasis全文条款'))return [];
 const history=r.页面[0]==='order-expense-detail.html'&&r.字段==='赠送礼物';
 const balance=r.页面[0]==='recharge.html'&&r.条款==='当前账号可用金币余额，单位为金币';
 if(!history&&!balance)return [];
 const proof=[...extraction.规则.filter(x=>['profile.html','recharge.html','balance-detail.html','order-expense-detail.html','views/live-room/gift.html'].includes(x.页面[0])&&x.来源.every(e=>e.证据类型!=='当前MainBasis全文条款')).flatMap(x=>x.来源),...adminProof];
 return [['普通礼物G1',10,0],['定制礼物J1',20,0],['幸运礼物L1',100,900]].flatMap(([gift,price,award])=>(history?['数量','礼物价值']:['余额']).map(field=>{
  const external='平台管理员A1本人在管理后台购买份数配置查询R1(ID7001)，点击编辑，取消勾选规则启用开关并点击保存';
  const citations=[...r.来源,...proof].map((e,i)=>adminProof.some(a=>a.位置===e.位置&&a.SHA256===e.SHA256)?i:-1).filter(i=>i>=0),target=history?'order-expense-detail.html':'recharge.html';
  return {执行角色:'普通用户U1本人',目标端:'用户App',页面:[target],入口:index.页面[target].file,入口证据:proof,验证子项:`${gift}规则停用保留历史${field}`,场景:'验证数量规则停用不改变已完成赠送的记录及当前资产',用例类型:'业务流程',外部配合:[{角色:'平台管理员A1本人',端:'管理后台',动作:external,时点:'U1读取历史赠送及余额之前',共同对象:'R1及所关联礼物的赠送数量配置',证据:citations}],
   用例契约:{前置条件:[`普通用户U1(ID1001)本人已登录；停止规则前余额2000金币，已在H1场次S1于2026年10月13日10:00成功赠送${gift}10份，单价${price}金币；礼物价值${price*10}金币；${award?'该笔全部开奖已完成，返还900金币，已完成结算':'未发生返奖'}；没有其他余额变化，实际当前余额为${2000-price*10+award}金币`,
    `R1(ID7001)最初启用，可选数量配置10→100，仅关联${gift}；这笔赠送发生时规则有效；赠送记录及相关流水可查询，当前赠送记录快照已保留原数量及价值，准备过程不预设规则停用后的显示结果`,
    `外部配合：${external}`,'停用配置、客户端及订单查询已同步；本人会话有效，没有其他赠送、退款、重试或配置并发变化'],
    操作步骤:['进入U1本人我的页','点击充值入口',...(history?['点击明细入口',`点击10月13日10:00赠送${gift}的流水记录`,`查看赠送明细${field}`]:['查看当前金币余额'])],预期结果:[field==='数量'?'原赠送数量仍为10份':field==='礼物价值'?`原赠送礼物价值仍为${price*10}金币`:`当前金币余额仍为${2000-price*10+award}金币`]}};
 }));
}
console.log(JSON.stringify(await publishSourceContracts(`${family}/user`,author,`${family}/complete-user-quantity-stop-historical-observers.mjs`)));
const p=`${family}/user/generation-input-manifest.json`,m=JSON.parse(await fs.readFile(p)),proofPath=`${family}/read-current-quantity-policy.mjs`;if(!m.输入文件.some(e=>e.路径===proofPath))m.输入文件.push({路径:proofPath,角色:'执行工具',内容类型:'仅直接读取当前MainBasis数量政策的引用定位工具',允许定义业务规则:false});for(const e of m.输入文件)e['SHA-256']=fingerprint(await fs.readFile(e.路径));await fs.writeFile(p,JSON.stringify(m,null,2)+'\n');

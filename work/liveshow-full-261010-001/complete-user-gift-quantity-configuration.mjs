import fs from 'node:fs/promises';
import assert from 'node:assert/strict';
import {publishSourceContracts} from './source-contract-publisher.mjs';
import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {fingerprint} from '../../scripts/requirement-traceability.mjs';
import {readCurrentQuantityPolicy} from './read-current-quantity-policy.mjs';
const family='work/liveshow-full-261010-001';
await verifyMainBasis(process.cwd(),'liveshow-proto');
const adminProof=await readCurrentQuantityPolicy();
assert.ok(adminProof.some(e=>e.原文.includes('规则停用后关联礼物仅支持')));
function author(r,page,extraction,index){
 if(r.页面[0]!=='views/live-room/gift.html'||r.条款!=='默认 1'||r.来源.some(e=>e.证据类型==='当前MainBasis全文条款'))return [];
 const proof=[...extraction.规则.filter(x=>['views/live-room/gift.html','live-room.html'].includes(x.页面[0])&&x.来源.every(e=>e.证据类型!=='当前MainBasis全文条款')).flatMap(x=>x.来源),...adminProof];
 return ['普通礼物G1','定制礼物J1','幸运礼物L1'].flatMap(gift=>[false,true].map(stopped=>{
  const external='平台管理员A1本人在管理后台购买份数配置查询R1(ID7001)，点击编辑，取消勾选规则启用开关并点击保存';
  const joined=[...r.来源,...proof],citations=joined.map((e,i)=>adminProof.some(a=>a.位置===e.位置&&a.SHA256===e.SHA256)?i:-1).filter(i=>i>=0);
  return {执行角色:'普通用户U1本人（直播观众视角）',目标端:'用户App',页面:['views/live-room/gift.html'],入口:index.页面['views/live-room/gift.html'].file,入口证据:proof,
   验证子项:`${gift}${stopped?'规则停用后只允许1份':'已配置10和100仍默认1份'}`,场景:'验证后台数量规则与观众礼物面板的可选数量及默认值',用例类型:'业务流程',
   ...(stopped?{外部配合:[{角色:'平台管理员A1本人',端:'管理后台',动作:external,时点:'U1重新打开礼物面板之前',共同对象:'R1及所关联礼物的赠送数量配置',证据:citations}]}:{}),
   用例契约:{前置条件:[`普通用户U1(ID1001)本人已登录并成功进入H1正在直播的普通房S1，无准入遮挡；网络及查询服务正常；本人真实余额2000金币，未手动修改本次赠送数量；${gift}上架且未过期`,
    `R1(ID7001)最初启用，可选数量配置顺序为10→100，仅关联${gift}，没有其他启用规则关联该礼物；规则及面板数据已同步；本条没有赠送操作或并发礼物变更`,
    ...(stopped?[`外部配合：${external}`,'规则保存及客户端刷新已完成同步；U1已关闭原面板，本条从新打开面板观察，不预设当前可选数量结果']:[])],
    操作步骤:['点击打开礼物面板入口',`选择${gift}`,`查看${stopped?'该礼物全部可执行赠送数量集合':'当前赠送数量'}`],
    预期结果:[stopped?'可执行赠送数量集合只包含1份':'当前默认赠送数量为1份']}};
 }));
}
console.log(JSON.stringify(await publishSourceContracts(`${family}/user`,author,`${family}/complete-user-gift-quantity-configuration.mjs`)));
const manifestPath=`${family}/user/generation-input-manifest.json`,manifest=JSON.parse(await fs.readFile(manifestPath));
const proofPath=`${family}/read-current-quantity-policy.mjs`;
if(!manifest.输入文件.some(e=>e.路径===proofPath))manifest.输入文件.push({路径:proofPath,角色:'执行工具',内容类型:'仅直接读取当前MainBasis数量政策的引用定位工具',允许定义业务规则:false});
for(const e of manifest.输入文件)e['SHA-256']=fingerprint(await fs.readFile(e.路径));
await fs.writeFile(manifestPath,JSON.stringify(manifest,null,2)+'\n');

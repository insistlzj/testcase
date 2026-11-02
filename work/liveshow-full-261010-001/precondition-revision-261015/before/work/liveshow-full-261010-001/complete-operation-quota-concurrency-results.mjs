import fs from 'node:fs/promises';
import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {publishSourceContracts} from './source-contract-publisher.mjs';
const family='work/liveshow-full-261010-001';await verifyMainBasis(process.cwd(),'liveshow-proto');
const lines=(await fs.readFile('liveshow-proto/MainBasis/统一需求文档.md','utf8')).split('\n');
function author(r,page,extraction){
 if(r.页面[0]!=='guild-operation-account-detail.html')return [];
 const out=[],base=['公会长C1正常登录，当前管理启用公会G1，运营账号O1(ID1001)属于G1，没有并发送礼、其他发放或账号状态修改','当前平台业务自然月为2026年10月，O1余额50虚拟金币来自上月剩余，本月已发放0；G1本月已发放0，单账号月额度200，公会月额度400'],open=['进入运营账号O1详情','点击管理入口','点击发放金币入口'];
 let section='',adminProof=[];for(const [i,line]of lines.entries()){if(line.startsWith('## '))section=line.split(' ')[1];if(section==='admin-operation-guild-controls.html'&&line.startsWith('[当前批注原文]')&&/保存后立即生效|允许修改|配置额度/.test(line))adminProof.push({路径:r.来源[0].路径,SHA256:r.来源[0].SHA256,位置:`MainBasis统一需求文档.md:${i+1}`,原文:line,页面:section,证据类型:'MainBasis当前批注'});}
 const action='在G1额度配置中将单账号月额度从200改为100并保存，公会月额度仍为400';
 const external={角色:'平台管理员',端:'管理后台',动作:action,时点:'公会长本条打开发放弹窗后、点击确认发放之前，保存及同步均完成',共同对象:'G1月度额度和O1本月累计发放',证据:[r.来源.length]};
 const add=(point,pre,steps,result,extra={})=>out.push({执行角色:'公会长',目标端:'公会App',入口:page.file,验证子项:point,场景:`验证公会发放虚拟金币时${point}的结果`,用例类型:'逻辑校验',用例契约:{前置条件:pre,操作步骤:steps,预期结果:[result]},...extra});
 if(r.条款==='输入数量超过最新可发额度时不发放，并提示“限额已调整，请重新发放”'){
  const pre=[...base,`外部配合平台管理员A1${action}；配合在本条弹窗打开后执行，公会长确认前已成功生效`];
  add('弹窗额度减少超限不改余额',pre,[...open,'输入本次发放数量150','点击确认发放按钮','点击取消发放按钮','点击关闭管理弹层入口','查看O1账户余额'],'O1账户余额仍为50虚拟金币',{入口证据:adminProof,外部配合:[external]});
  add('弹窗额度减少超限不计本月发放',pre,[...open,'输入本次发放数量150','点击确认发放按钮','点击取消发放按钮','点击关闭管理弹层入口','查看O1本月发放'],'O1本月发放仍为0虚拟金币',{入口证据:adminProof,外部配合:[external]});
 }
 if(r.条款==='输入本次发放虚拟金币，受账号与公会月剩余额度共同限制'){
  for(const qty of [99,100]){
   const pre=[...base,`外部配合平台管理员A1${action}；配合在本条弹窗打开后执行，公会长确认前已成功生效`];
   const calc={公式:'成功发放后余额 = 原余额 + 本次发放数量',数据范围:'本次已完成发放的O1虚拟金币账户',结果单位:'虚拟金币',证据:[0],变量:[{名称:'B',业务含义:'发放前余额',单位:'虚拟金币',数值:50},{名称:'Q',业务含义:'本次发放数量',单位:'虚拟金币',数值:qty}],表达式:{运算:'+',参数:[{变量:'B'},{变量:'Q'}]},最终值:50+qty};
   add(`弹窗最新额度内${qty}金币成功发放`,pre,[...open,`输入本次发放数量${qty}`,'点击确认发放按钮','点击关闭管理弹层入口','查看O1账户余额'],`O1账户余额计算结果为50+${qty}=${50+qty}虚拟金币`,{入口证据:adminProof,外部配合:[external],计算:calc});
  }
 }
 if(r.条款==='本月已发放达到或超过新额度时，可发上限显示 0，继续发放提示“发放数量已达上限”'){
  for(const used of [100,120]){
   const pre=['公会长C1正常登录，当前管理启用公会G1及所属运营账号O1(ID1001)','O1本月只有一笔已成功发放'+used+'金币，之后已成功消费'+(used-50)+'虚拟金币，当前余额50；G1本月无其他发放，公会月额度400，平台现已将单账号月额度改为100并生效；没有并发额度、消费或发放变更'];
   add(`月发放${used}达到新额度继续发放提示`,pre,[...open,'输入本次发放数量1','点击确认发放按钮','查看发放校验提示'],'提示“发放数量已达上限”');
  }
 }
 return out;
}
console.log(JSON.stringify({端:'guild',...await publishSourceContracts(`${family}/guild`,author,`${family}/complete-operation-quota-concurrency-results.mjs`)}));

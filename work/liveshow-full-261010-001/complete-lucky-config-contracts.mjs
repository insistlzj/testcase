import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {publishSourceContracts} from './source-contract-publisher.mjs';
const family='work/liveshow-full-261010-001';await verifyMainBasis(process.cwd(),'liveshow-proto');
const rewards=[0,5,10,50,100,1000],decimal=n=>String(n).replace('.',',');
function rtp(probabilities){
 const variables=[{名称:'C',业务含义:'单次开奖消耗',单位:'金币',数值:10}];
 for(let i=0;i<rewards.length;i++)variables.push({名称:`A${i}`,业务含义:`第${i+1}档奖励金币`,单位:'金币',数值:rewards[i]},{名称:`P${i}`,业务含义:`第${i+1}档中奖概率百分数值，32表示32%`,单位:'%',数值:probabilities[i]});
 return {公式:'RTP百分数值 = Σ(奖励金币 × 概率百分数值) / 单次消耗金币',数据范围:'当前幸运礼物的六个奖励档位及单次消耗',结果单位:'%',证据:[0],变量:variables,表达式:{运算:'/',参数:[{运算:'+',参数:rewards.map((_,i)=>({运算:'*',参数:[{变量:`A${i}`},{变量:`P${i}`}]}))},{变量:'C'}]},最终值:rewards.reduce((sum,value,i)=>sum+value*probabilities[i],0)/10};
}
function author(rule,page){
 if(rule.页面[0]!=='admin-lucky-gift-detail.html')return[];
 const t=rule.条款,items=[],valid=['幸运礼物G1为已保存的有效配置，四语名称、图标及资源均有效；单次消耗10金币、开奖次数1；原奖励档为0、5、10、50、100、1000，概率分别10.4%、32%、55%、2%、0.5%、0.1%'];
 const add=(point,pre,steps,result,extra={})=>items.push({执行角色:rule.角色,目标端:page.endName,入口:page.file,用例契约:{前置条件:[`执行角色为${rule.角色}，测试账号可维护幸运礼物G1`,...valid,...pre],操作步骤:steps,预期结果:[result]},验证子项:point,场景:`验证幸运礼物配置的${point}`,用例类型:'逻辑校验',...extra});
 if(t.startsWith('Σ（奖励金币 × 概率）'))for(const [draws,p]of [[1,[10.4,32,55,2,0.5,0.1]],[10,[8.4,34,55,2,0.5,0.1]],[100,[6.4,36,55,2,0.5,0.1]]]){
  const c=rtp(p),steps=['进入幸运礼物G1详情','输入单次消耗10',`输入开奖次数${draws}`,...p.map((n,i)=>`输入${rewards[i]}金币档中奖概率${decimal(n)}`),'查看实时RTP'];
  add(`开奖${draws}次的六档RTP`,[],steps,`RTP计算结果为${c.最终值*10}/10=${c.最终值}%`,{计算:c});
 }
 if(t==='礼物单价 = 单次消耗 × 开奖次数')for(const draws of [1,10,100])add(`开奖${draws}次决定单价`,[],['进入幸运礼物G1详情','输入单次消耗10',`输入开奖次数${draws}`,'查看礼物单价'],`礼物单价计算结果为10×${draws}=${10*draws}金币`,{计算:{公式:'礼物单价 = 单次消耗 × 开奖次数',数据范围:'当前幸运礼物配置',结果单位:'金币',证据:[0],变量:[{名称:'C',业务含义:'单次消耗',单位:'金币/次',数值:10},{名称:'N',业务含义:'每个礼物开奖次数',单位:'次',数值:draws}],表达式:{运算:'*',参数:[{变量:'C'},{变量:'N'}]},最终值:10*draws}});
 if(t==='概率合计非 100% 或 RTP 未验证时不得生效')for(const n of [10.3,10.5])add(`概率合计${(89.6+n).toFixed(1)}拒绝生效`,[],['进入幸运礼物G1详情',`输入0金币档中奖概率${decimal(n)}`,'点击保存按钮','重新进入幸运礼物G1详情','查看0金币档已保存中奖概率'],'0金币档已保存中奖概率仍为10.4%',{用例类型:'异常用例'});
 if(t==='每档非负整数，可为 0')for(const n of [-1,0.5])add(`奖励金币${n}拒绝保存`,[],['进入幸运礼物G1详情',`输入原5金币奖励档金额为${decimal(n)}`,'点击保存按钮','重新进入幸运礼物G1详情','查看原5金币奖励档金额'],'原奖励档金额仍为5金币',{用例类型:'异常用例'});
 if(t==='档位不可重复')add('重复奖励档拒绝保存',[],['进入幸运礼物G1详情','输入原5金币奖励档金额为0','点击保存按钮','重新进入幸运礼物G1详情','查看原5金币奖励档金额'],'原奖励档金额仍为5金币',{用例类型:'异常用例'});
 return items;
}
for(const slug of ['user','guild','admin'])console.log(JSON.stringify({端:slug,...await publishSourceContracts(`${family}/${slug}`,author,`${family}/complete-lucky-config-contracts.mjs`)}));

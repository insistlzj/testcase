import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {publishSourceContracts} from './source-contract-publisher.mjs';
const family='work/liveshow-full-261010-001';await verifyMainBasis(process.cwd(),'liveshow-proto');
const moneyCalc=(values,meanings,formula)=>({公式:formula,数据范围:'本次导入批次或当前财务账户',结果单位:'USD',证据:[0],变量:values.map((n,i)=>({名称:`V${i}`,业务含义:meanings[i],单位:'USD',数值:n})),表达式:{运算:'+',参数:values.map((n,i)=>({变量:`V${i}`}))},最终值:values.reduce((a,b)=>a+b,0)});
function author(rule,page,extraction){
 const key=rule.页面[0],t=rule.条款,items=[],host=key.startsWith('admin-settlement')||key.startsWith('admin-host'),object=host?'主播':'公会';
 const add=(point,pre,steps,result,extra={})=>items.push({执行角色:rule.角色,目标端:page.endName,入口:page.file,用例契约:{前置条件:[`执行角色为${rule.角色}，当前财务测试账号有${page.name}访问及相应操作权限`,...pre],操作步骤:steps,预期结果:[result]},验证子项:point,场景:`验证${page.name}的${point}`,用例类型:'业务流程',...extra});
 if(['admin-settlement-record.html','admin-guild-settlement-record.html'].includes(key)){
  const valid=[`按当前导入模板T0准备文件F1，仅含${object}O1金额10 USD、${object}O2金额20 USD两行，O1和O2均存在于${object}账户余额列表；备注为“本期线下核算结果”`];
  const upload=[`进入${object}分成记录页面`,'点击上传分成入口','输入分成备注“本期线下核算结果”','选择文件F1','点击确认上传操作'];
  if(t===`Σ ${object}分成明细金额，USD`)add('导入分成总金额',valid,[...upload,'查看本次导入批次分成总金额'],'分成总金额计算结果为10+20=30 USD',{计算:moneyCalc([10,20],['O1已核算分成金额','O2已核算分成金额'],'批次分成总金额 = 各明细金额之和')});
  if(t===`导入文件中有效且去重的${object}${host?'明细行数':'明细数'}`)add('导入有效对象去重数量',valid,[...upload,`查看本次导入批次${object}${host?'人数':'数量'}`],`${object}${host?'人数':'数量'}为2`,{用例类型:'逻辑校验'});
  if(/任意一行校验失败，则整批上传失败|任一行校验失败则整批不导入/u.test(t))add('一行失败整批不生成记录',[`按当前模板T0准备文件F1，第2行${object}O1有效、金额10 USD，第3行ID77219999不在${object}账户余额列表，金额20 USD；未曾导入本文件`],upload,'本次上传不生成分成记录',{用例类型:'异常用例'});
  if(t===`校验失败 -> 在弹窗内显示“上传失败，存在 N 个主播ID无法查询”和可复制的纯文本错误数据`)add('失败反馈无法查询ID数量',['文件F1按当前模板制作，只有ID77219999和77219998两个主播ID无法查询，其他数据有效'],upload,'提示“上传失败，存在 2 个主播ID无法查询”',{用例类型:'异常用例'});
  if(t==='重新上传 -> 留在上传弹窗，保留分成备注，清空文件和错误结果'||t==='重新上传 -> 保留分成备注，清空文件和错误结果'){
   add('重新上传保留分成备注',['当前上传弹窗中备注为“本期线下核算结果”，文件F0已校验失败且显示错误结果'],[`进入${object}分成记录页面当前上传弹窗`,'点击重新上传操作','查看分成备注'],'分成备注仍为“本期线下核算结果”');
   add('重新上传清空原文件',['当前上传弹窗中备注为“本期线下核算结果”，文件F0已校验失败且显示错误结果'],[`进入${object}分成记录页面当前上传弹窗`,'点击重新上传操作','查看文件选择区域'],'已选文件被清空');
   add('重新上传清空错误结果',['当前上传弹窗中备注为“本期线下核算结果”，文件F0已校验失败且显示错误结果'],[`进入${object}分成记录页面当前上传弹窗`,'点击重新上传操作','查看上传错误结果区域'],'旧错误结果已清空');
  }
  if(t==='导入成功后记录锁定，不可编辑或删除'||t==='成功后记录锁定，不可编辑或删除'){
   add('上传成功记录不能编辑',['分成批次B1已由有效文件成功导入'],[`进入${object}分成记录页面`,'查看批次B1编辑操作'],'批次B1不可编辑');
   add('上传成功记录不能删除',['分成批次B1已由有效文件成功导入'],[`进入${object}分成记录页面`,'查看批次B1删除操作'],'批次B1不可删除');
  }
 }
 if(['admin-settlement-record-detail.html','admin-guild-settlement-record-detail.html'].includes(key)){
  if(t.startsWith('Σ 全部'))add('批次明细总金额',['已上传批次B1只有O1分成10 USD、O2分成20 USD两条有效明细'],[`进入${object}分成批次B1详情`,'查看分成总金额'],'分成总金额计算结果为10+20=30 USD',{计算:moneyCalc([10,20],['第一条明细金额','第二条明细金额'],'批次总额 = 全部明细金额之和')});
  if(t==='始终保留导入时的名称、ID 和金额')add('公会分成名称快照',['B1导入时公会G1名称为“原公会名”，ID10001，分成10 USD；当前G1已改名“新公会名”'],['进入公会分成批次B1详情','查看G1明细名称'],'G1明细名称为“原公会名”');
  if(t==='主播身份、公会归属或账号状态变化不改写历史明细')add('退会不改写分成所属公会',['B1导入时H1属于G1，分成10 USD；H1后来退出G1并加入G2'],['进入主播分成批次B1详情','查看H1明细所属公会'],'H1历史明细所属公会仍为G1');
 }
 if(['admin-host-balance-change-record.html','admin-guild-balance-change-record.html'].includes(key)){
  const correction=[`进入${object}O1余额变更记录`,'点击余额变更入口'];
  if(t==='不得为 0，最多两位小数'){
   add('零金额禁止分成修正',[`${object}O1当前账户余额100 USD`],[...correction,'输入变更金额0','输入原因“对账修正”','点击确认操作'],'不生成零金额修正流水',{用例类型:'异常用例'});
   add('三位小数禁止分成修正',[`${object}O1当前账户余额100 USD`],[...correction,'输入变更金额10,001','输入原因“对账修正”','点击确认操作'],'不生成该笔三位小数修正流水',{用例类型:'异常用例'});
  }
  if(t==='变更前余额 + 有符号变更金额')for(const n of [10.5,-10.5])add(`${n>0?'正':'负'}向修正余额`,[`${object}O1当前账户余额100 USD，测试期间无其他入账或修正`],[...correction,`输入变更金额${String(n).replace('.',',')}`,'输入原因“对账修正”','点击确认操作','查看本笔变更后余额'],`变更后余额计算结果为100${n>0?'+':''}${n}=${100+n} USD`,{计算:moneyCalc([100,n],['变更前余额','本次有符号修正金额'],'变更后余额 = 变更前余额 + 有符号修正金额')});
 }
 return items;
}
for(const slug of ['user','guild','admin'])console.log(JSON.stringify({端:slug,...await publishSourceContracts(`${family}/${slug}`,author,`${family}/complete-finance-import-contracts.mjs`)}));

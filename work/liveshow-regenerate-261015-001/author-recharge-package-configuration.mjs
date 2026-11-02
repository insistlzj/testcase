import {currentDesign} from './reviewed-current-design.mjs';
import {publishSourceContracts} from './source-contract-publisher.mjs';
import {refineContracts} from './refine-source-contracts.mjs';
import {runGeneratorPreflight,assertGeneratorPreflightCurrent} from '../../scripts/generator-preflight.mjs';
const base='work/liveshow-regenerate-261015-001',d=base+'/admin',script=base+'/author-recharge-package-configuration.mjs';
const check=await runGeneratorPreflight(process.cwd());
const auth='平台管理员已登录，具备充值套餐查看和编辑权限；只在测试环境操作，每条执行前独立恢复初始配置，无并发配置变更或真实支付';
const common='已有合法常规套餐P1，已记录实际套餐ID，排序10、封面为已记录的有效图片A、状态上架；商品均来自当前测试开发者账号且已记录实际商品ID、档位、价格、币种和地区，不使用本用例代号替代真实ID';
const open=['进入充值套餐','点击重置','输入已记录的P1完整套餐ID','点击查询','点击P1所在行的编辑'];
const reload=['点击保存','点击返回充值套餐','点击重置','输入已记录的P1完整套餐ID','点击查询','点击P1所在行的编辑'];
const review='充值金币与赠送金币分别验证整数和下限；非法值场景仅改变目标输入，重新打开P1读取原已保存值，不编造固定错误文案。启用平台与商品已选状态分别决定输入可用性，双平台商品只使用执行前核对的实际测试开发者商品。商店目录是准备数据而非业务默认值，前置不要求执行真实购买。默认活动日期的月末口径、订单历史及商品销售资格另行保留，不从配置保存推断订单结果。本批每条恢复P1原配置，不依赖上一条副作用。';
const rows=[];
const add=(rule,description,point,pre,steps,result)=>rows.push({rule,description,point,pre,steps,result});
for(const platform of ['iOS','Android']){
 const other=platform==='iOS'?'Android':'iOS',initial=`P1只启用${platform}且已选择实际商品I1，充值金币100、赠送金币10；${other}关闭，I1仅绑定P1`;
 for(const [field,values,old]of [['充值金币',['','0','-1','1.5'],'100'],['赠送金币',['','-1','0.5'],'10']]){
  for(const value of values)add(value===''?'BR-FC1FDB88D0D238':'BR-D759CFAF236F84',`验证${platform}${field}${value===''?'为空':`输入${value}`}不能写入套餐`,`${platform}${field}无效输入保存隔离`,[initial],[...open,value===''?`清空${platform}${field}`:`输入${platform}${field}${value}`,...reload,`查看${platform}${field}`],`${platform}${field}仍为${old}`);
 }
 for(const [field,value]of [['充值金币','1'],['充值金币','2'],['赠送金币','0'],['赠送金币','1']])add('BR-D759CFAF236F84',`验证${platform}${field}${value}在保存后完整回显`,`${platform}${field}合法下限`,[initial],[...open,`输入${platform}${field}${value}`,...reload,`查看${platform}${field}`],`${platform}${field}为${value}`);
 for(const field of ['充值金币','赠送金币']){
  add('BR-029E7C08DF1289',`验证${platform}未选商品时不能输入${field}`,`${platform}未选商品输入保护`,[initial],[...open,`将${platform}商品选择为请选择商品`,`查看${platform}${field}可编辑状态`],`${platform}${field}不可输入`);
  add('BR-90B5DC6F48C027',`验证${platform}选择商品后可输入${field}`,`${platform}已选商品输入开放`,[initial],[...open,`将${platform}商品选择为请选择商品`,`选择已记录的${platform}商品I1`,`查看${platform}${field}可编辑状态`],`${platform}${field}可输入`);
  add('BR-430743450F1E16',`验证关闭${platform}后禁止输入${field}`,`${platform}关闭后的金币输入保护`,[initial],[...open,`关闭是否启用${platform}`,`查看${platform}${field}可编辑状态`],`${platform}${field}不可输入`);
 }
 add('BR-430743450F1E16',`验证关闭${platform}后商品选择不可用`,`${platform}关闭后的商品选择保护`,[initial],[...open,`关闭是否启用${platform}`,`查看${platform}商品可选择状态`],`${platform}商品不可选择`);
 add('BR-FC1FDB88D0D238',`验证启用${platform}但未选商品时不能清除原绑定`,`${platform}启用必选商品`,[initial],[...open,`将${platform}商品选择为请选择商品`,...reload,`查看${platform}商品ID`],`${platform}商品ID仍为已记录的I1实际ID`);
 add('BR-500564ADEF7586',`验证${platform}已绑定其他套餐的商品不能重复绑定`,`${platform}商品绑定唯一性`,[initial,`另一合法套餐P2已绑定${platform}商品I2，已记录P2和I2实际ID；I1与I2不同，I2可在当前商品目录中选择`],[...open,`选择已记录的${platform}商品I2`,...reload,`查看${platform}商品ID`],`${platform}商品ID仍为已记录的I1实际ID`);
}
const single='P1只启用iOS，已选择商品I1，充值金币100、赠送金币10；Android关闭';
add('BR-1B830B6BB422E5','验证关闭全部平台时不能保存套餐','套餐至少保留一个启用平台',[single],[...open,'关闭是否启用iOS','关闭是否启用Android',...reload,'查看是否启用iOS'],'是否启用iOS仍为开启');
add('BR-3056567B4BCEC2','验证删除唯一封面后不能保存充值套餐','套餐封面必传',[single],[...open,'点击删除套餐封面',...reload,'查看套餐封面'],'套餐封面仍为已记录的有效图片A');
add('BR-16F9EC9F157210','验证非整数排序不能覆盖已保存充值套餐排序','套餐排序整数校验',[single],[...open,'输入排序1.5',...reload,'查看排序'],'排序仍为10');
for(const value of [0,1])add('BR-16F9EC9F157210',`验证整数排序${value}在充值套餐保存后生效`,'套餐排序整数保存',[single],[...open,`输入排序${value}`,...reload,'查看排序'],`排序为${value}`);
for(const [type,field,result,rule]of [['首充','单用户限购次数','单用户限购次数为1次','BR-068FB38615B92D'],['首充','有效时间','有效时间为不限','BR-068FB38615B92D'],['常规','单用户限购次数','单用户限购次数为不限','BR-E3ACCDC12E766C'],['常规','有效时间','有效时间为不限','BR-E3ACCDC12E766C'],['活动','单用户限购次数','单用户限购次数为1次','BR-7682DA9000B23F']])add(rule,`验证切换${type}套餐后${field}采用该类型规则`,'套餐类型切换的'+field,[single],[...open,'选择套餐类型活动',`选择套餐类型${type}`,`查看${field}`],result);
for(const field of ['单用户限购次数','有效时间开始','有效时间结束'])add('BR-6936E2D83E3BCC',`验证活动套餐缺少${field}时不能覆盖原常规配置`,'活动套餐'+field+'必填',[single],[...open,'选择套餐类型活动',`清空${field}`,...reload,'查看套餐类型'],'套餐类型仍为常规');
add('BR-E9FD6E82C40197','验证选择商店商品后销售价格按目录回显','套餐销售价格来源',[single,'准备人员已记录iOS商品I1当前实际销售价格V和地区R，目录在执行期间不变'],[...open,'查看销售价格'],'销售价格与已记录的I1实际销售价格V一致');
add('BR-E9FD6E82C40197','验证选择商店商品后地区按目录回显','套餐销售地区来源',[single,'准备人员已记录iOS商品I1当前实际销售价格V和地区R，目录在执行期间不变'],[...open,'查看销售地区'],'销售地区与已记录的I1地区R一致');
add('BR-E9FD6E82C40197','验证套餐销售价格没有手动修改入口','套餐销售价格编辑保护',[single],[...open,'查看销售价格的可编辑状态'],'销售价格不可手动修改');
add('BR-E9FD6E82C40197','验证套餐销售地区没有手动修改入口','套餐销售地区编辑保护',[single],[...open,'查看销售地区的可编辑状态'],'销售地区不可手动修改');
add('BR-8229B776311B59','验证成功保存套餐后仍位于当前编辑页','充值套餐保存后的页面归属',[single],[...open,'输入排序11','点击保存','查看当前页面'],'当前页面仍为套餐P1编辑页');
const matching='P1只启用iOS商品I1；Android商品A1尚未绑定其他套餐；I1和A1为当前测试目录中档位、价格、币种、地区完全一致的配对商品，实际商品ID不同且均已记录';
add('BR-03F04FE9697DDC','验证两端商品ID不同时允许保存相同档位套餐','双平台匹配允许不同商品标识',[matching],[...open,'开启是否启用Android','选择已记录的Android商品A1','输入Android充值金币100','输入Android赠送金币10',...reload,'查看Android商品ID'],'Android商品ID为已记录的A1实际ID');
console.log(await publishSourceContracts(d,(r,page,x,index)=>rows.filter(row=>row.rule===r.规则标识).map(row=>{
 const saves=row.steps.includes('点击保存'),typeOnly=row.point.startsWith('套餐类型切换');
 const commonPre=saves?common:'已有常规套餐P1，已记录实际套餐ID，当前配置可正常读取';
 const specificPre=typeOnly?['P1当前套餐类型为常规']:row.pre.map(s=>saves?s:s.replace(/，充值金币100、赠送金币10/g,''));
 const p=currentDesign(r,index.页面['admin-recharge-package-detail.html'],{description:row.description,point:row.point,pre:[auth,commonPre,...specificPre],steps:row.steps,result:row.result,proof:x.规则.filter(q=>q.页面.includes('admin-recharge-package.html')||['BR-1B830B6BB422E5','BR-FC1FDB88D0D238','BR-D759CFAF236F84','BR-A73C53E3FC464B','BR-AC2AE76FF896E1'].includes(q.规则标识)).flatMap(q=>q.来源),priority:saves?'P1':'P2',priorityReason:saves?'充值配置金额输入、平台绑定和套餐类型规则直接影响后续销售配置':'字段编辑保护与类型切换必须遵守当前页面规则',type:'功能需求',review:review+' 不保存的输入保护场景仅准备目标平台、商品和选择状态；类型切换仅准备当前类型，不增加图片、金额或商店目录准备。'});p.页面=['admin-recharge-package-detail.html'];return p;
}),script));
console.log(await refineContracts('admin',()=>undefined));
await assertGeneratorPreflightCurrent(process.cwd(),check);

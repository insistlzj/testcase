import {currentDesign} from './reviewed-current-design.mjs';
import {publishSourceContracts} from './source-contract-publisher.mjs';
import {refineContracts} from './refine-source-contracts.mjs';
import {runGeneratorPreflight,assertGeneratorPreflightCurrent} from '../../scripts/generator-preflight.mjs';
const base='work/liveshow-regenerate-261015-001',d=base+'/admin',script=base+'/author-recharge-package-list.mjs',check=await runGeneratorPreflight(process.cwd());
const auth='平台管理员已登录并有充值套餐查看权限；本条实际套餐ID及预期字段均在执行前从准备记录核对，期间没有套餐创建、删除、上下架或配置变更';
const open=['进入充值套餐','点击重置','选择全部类型','点击上下架状态的全部'];
const target=[...open,'输入已记录的P1完整套餐ID','点击查询'];
const rows=[];const add=(rule,description,point,pre,steps,result,file='admin-recharge-package.html')=>rows.push({rule,description,point,pre,steps,result,file});
for(const [label,pre,result]of [
 ['套餐ID','已有合法套餐P1，已记录实际ID','套餐ID与已记录的P1实际ID一致'],
 ['封面','已有合法套餐P1，已记录实际ID及已保存的封面原图A','封面为已保存的图片A'],
 ['类型','已有合法套餐P1，已记录实际ID，套餐类型为常规','套餐类型为常规'],
 ['商店销售价格','已有合法套餐P1，已记录实际ID及当前所绑定商店商品的销售价格V，目录无变更','销售价格为已记录的V'],
 ['排序','已有合法套餐P1，已记录实际ID，已保存排序17','排序为17'],
 ['更新时间','已有合法套餐P1，已记录实际ID及最近一次实际保存完成时间T，之后未再次修改','更新时间为已记录的T']
])add('BR-F6D85EC7F733E2',`验证充值套餐列表${label}属于目标已保存记录`,'充值套餐列表'+label,[pre],[...target,`查看P1的${label}`],result);
for(const status of ['上架','下架'])add('BR-F6D85EC7F733E2',`验证${status}套餐在全部列表回显对应销售状态`,'充值套餐列表销售状态',[`已有合法套餐P1，已记录实际ID，当前已保存为${status}`],[...target,'查看P1的上下架状态'],`上下架状态为${status}`);
for(const [platform,result]of [['iOS',110],['Android',220]])add('BR-59E37BD48C3DCE',`验证充值套餐${platform}到账金币包含充值与赠送部分`,`${platform}到账金币合计`,['已有合法套餐P1，已记录实际ID；两平台均启用，所选商品档位、价格、币种和地区匹配；iOS充值100、赠送10，Android充值200、赠送20'],[...target,`查看P1的${platform}到账金币`],`${platform}到账金币为${result}`);
add('BR-39704B05F255D6','验证套餐类型排序优先于不同类型的排序权重','套餐类型优先级排序',['当前列表只有三个合法套餐P1、P2、P3，已记录实际ID；类型依次为首充、活动、常规，排序依次为1、99、999；所有状态相同且在一页内可见'],[...open,'点击查询','查看套餐ID排列顺序'],'套餐ID顺序依次为P1、P2、P3对应的实际ID');
add('BR-8A31C93F503674','验证同类型套餐按排序值从高到低排列','同类型套餐排序权重',['当前列表只有三个合法常规套餐P1、P2、P3，已记录实际ID；排序依次为10、30、20；所有状态相同且在一页内可见'],[...open,'点击查询','查看套餐ID排列顺序'],'套餐ID顺序依次为P2、P3、P1对应的实际ID');
add('BR-8A31C93F503674','验证同类型同权重套餐按实际ID升序排列','套餐排序权重相同时的标识顺序',['当前列表只有两个合法常规套餐，排序均为50，所有状态相同且在一页内可见；两个实际ID位数相同，执行前按升序记录为S1、S2'],[...open,'点击查询','查看套餐ID排列顺序'],'套餐ID顺序依次为已记录的S1、S2');
add('BR-39BAA3FDE04629','验证新增套餐进入独立的新建编辑模式','充值套餐新增入口',[],[...open,'点击新增套餐','查看当前编辑模式'],'当前页面为新建充值套餐编辑模式','admin-recharge-package-detail.html');
add('BR-39BAA3FDE04629','验证列表编辑操作打开所选套餐而非其他记录','充值套餐编辑目标绑定',['已有两个合法套餐P1、P2，已记录不同的实际套餐ID'],[...target,'点击P1所在行的编辑','查看套餐ID'],'套餐ID为已记录的P1实际ID','admin-recharge-package-detail.html');
const review='列表字段以执行前独立准备的记录为准，不从当前列表值复制预期。价格采用实际商店目录记录，不规定默认价格；更新时间使用实际保存完成时间，不用原型固定时间。到账金币分别核对两平台充值加赠送之和，两个平台的商品匹配不等于金币必须相同。排序分别隔离类型优先、同类型权重和同权重ID分支；只准备少量一页可观察的合法记录，不引入分页容量业务规则。新增只验证页面模式，没有调用保存或真实充值。';
console.log(await publishSourceContracts(d,(r,page,x,index)=>rows.filter(row=>row.rule===r.规则标识).map(row=>{const proofIds=r.规则标识==='BR-39BAA3FDE04629'?['BR-F61E6A2F3B398A']:r.规则标识==='BR-59E37BD48C3DCE'?['BR-AC2AE76FF896E1']:[];const p=currentDesign(r,index.页面[row.file],{description:row.description,point:row.point,pre:[r.规则标识==='BR-39BAA3FDE04629'?auth.replace('查看权限','查看及新增编辑权限'):auth,...row.pre],steps:row.steps,result:row.result,proof:x.规则.filter(q=>proofIds.includes(q.规则标识)).flatMap(q=>q.来源),priority:'P2',priorityReason:'运营人员必须能够识别目标套餐、平台到账金币及正确销售顺序',type:'功能需求',review});p.页面=[row.file];return p;}),script));
console.log(await refineContracts('admin',()=>undefined));await assertGeneratorPreflightCurrent(process.cwd(),check);

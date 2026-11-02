import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {publishSourceContracts} from './source-contract-publisher.mjs';
const family='work/liveshow-full-261010-001';await verifyMainBasis(process.cwd(),'liveshow-proto');
const languages=[['中文','测试条目甲'],['英语','Entry A'],['印尼语','Entri A'],['马来语','Item A']];
const namePages=new Set(['admin-violation-type-detail.html','admin-gift-detail.html','admin-lucky-gift-detail.html','admin-prop-detail.html','admin-task-detail.html','admin-live-type.html']);
function author(rule,page,extraction){
 const key=rule.页面[0],t=rule.条款,items=[];
 if(!page||page.endName!=='管理后台'||rule.模型?.类型==='当前来源尚未完成语义拆分')return items;
 const saveRule=extraction.规则.find(r=>r.页面[0]===key&&r.条款.startsWith('保存 -> 校验'));
 const add=(point,pre,steps,result,extra={})=>items.push({执行角色:rule.角色,目标端:page.endName,入口:page.file,入口证据:saveRule?.来源||[],用例契约:{前置条件:[`执行角色为${rule.角色}，账号有当前配置的维护权限`,...pre],操作步骤:steps,预期结果:[result]},验证子项:point,场景:`验证${page.name}的${point}`,用例类型:'异常用例',...extra});
 if(namePages.has(key)&&/四语/.test(rule.字段)&&/必填/.test(t))for(const [language,value]of languages)add(`${language}名称空值拒绝保存`,[`已保存有效条目A的${language}名称为“${value}”；当前编辑A，其他语言名称、图标、资源、数值、时间及状态均符合本条目的保存规则`],[`进入条目A的${page.name}配置界面`,`清空${language}名称`,'点击保存按钮',`重新进入条目A的${page.name}配置界面`,`查看${language}名称`],`${language}名称仍为“${value}”`);
 if(key==='admin-violation-type-detail.html'&&t.includes('同语言不可重复'))for(const [language,value]of languages)add(`${language}违规类型名称重复拒绝保存`,[`当前有效违规类型A的${language}名称为“${value}”；类型B该语言名称为“B类别”，其他语言名称均各自唯一；当前编辑B，其他保存字段有效`],[`进入违规类型B详情`,`输入${language}名称为“${value}”`,'点击保存按钮','重新进入违规类型B详情',`查看${language}名称`],`${language}名称仍为“B类别”`);
 if(key==='admin-push-detail.html'&&rule.字段==='四语标题 / 内容'&&t.includes('均必填'))for(const [language,value]of languages)for(const field of ['标题','内容'])add(`${language}${field}空值拒绝保存`,[`当前编辑有效推送草稿A，${language}${field}原值为“${value}”；其他七个语言标题及内容字段均已填写，发送对象和其他保存字段有效`],['进入推送草稿A详情',`清空${language}${field}`,'点击保存按钮','重新进入推送草稿A详情',`查看${language}${field}`],`${language}${field}仍为“${value}”`);
 if(key==='admin-ticket-price-level-detail.html'&&rule.字段==='门票价格'&&t==='必填正整数金币，全局不重复'){
  for(const value of [0,-1,0.5])add(`门票价格${value}拒绝保存`,['有效档位P1的原价格为10金币，另有启用档位P2为100金币；当前编辑P1，排序为有效正整数'],['进入门票价格档位P1详情',`输入门票价格${String(value).replace('.',',')}`,'点击保存按钮','重新进入门票价格档位P1详情','查看门票价格'],'门票价格仍为10金币');
  add('门票重复价格拒绝保存',['有效档位P1原价格10金币，另一档位P2价格100金币；当前编辑P1，排序和状态有效'],['进入门票价格档位P1详情','输入门票价格100','点击保存按钮','重新进入门票价格档位P1详情','查看门票价格'],'门票价格仍为10金币');
 }
 if(['admin-ticket-price-level-detail.html','admin-violation-type-detail.html'].includes(key)&&rule.字段==='排序'&&t==='必填正整数')for(const value of [0,-1,0.5])add(`排序${value}拒绝保存`,['条目A已保存且原排序为1；当前编辑A，其他字段全部有效'],[`进入条目A的${page.name}配置界面`,`输入排序${String(value).replace('.',',')}`,'点击保存按钮',`重新进入条目A的${page.name}配置界面`,'查看排序'],'排序仍为1');
 if(key==='admin-guild-recommendation-detail.html'&&rule.字段==='排序权重'&&t==='必填正整数')for(const value of [0,-1,0.5])add(`推荐权重${value}拒绝保存`,['推荐记录R1关联有效公会G1且没有重复推荐，原权重为1；当前编辑R1'],['进入公会推荐R1详情',`输入排序权重${String(value).replace('.',',')}`,'点击保存按钮','重新进入公会推荐R1详情','查看排序权重'],'排序权重仍为1');
 return items;
}
for(const slug of ['user','guild','admin'])console.log(JSON.stringify({端:slug,...await publishSourceContracts(`${family}/${slug}`,author,`${family}/complete-admin-required-contracts.mjs`)}));

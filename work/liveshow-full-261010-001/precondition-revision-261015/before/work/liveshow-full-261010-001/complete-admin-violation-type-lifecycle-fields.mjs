import {publishSourceContracts} from './source-contract-publisher.mjs';
import {currentPageEvidence} from './read-current-mainbasis-entry-evidence.mjs';
const family='work/liveshow-full-261010-001';
function author(r,page,extraction,index){
 if(!['admin-violation-types.html','admin-violation-type-detail.html'].includes(r.页面[0])||r.来源.some(e=>e.证据类型==='当前MainBasis全文条款'))return [];
 const proof=currentPageEvidence(['admin-violation-types.html','admin-violation-type-detail.html']);
 const pre=['平台管理员P1已登录且具有违规类型管理权限；查询和保存服务正常，无并发编辑、删除或启停','当前仅有T1(ID101，系统预置，启用，排序20)、T2(ID201，自定义，启用，排序5)、T3(ID202，自定义，启用，排序10)；T2四语名称为中文垃圾信息、英语Spam、印尼语SpamID、马来语SpamMY；T1与T3四语名称均有效，任一语言下三种类型的名称互不重复'];
 const items=[];
 const add=(point,steps,result,observe=r.页面[0])=>items.push({执行角色:'平台管理员P1本人',目标端:'管理后台',页面:[observe],入口:index.页面[observe].file,入口证据:proof,验证子项:point,场景:'验证当前违规类型的名称、排序、属性及删除结果',用例类型:'功能需求',用例契约:{前置条件:pre,操作步骤:steps,预期结果:[result]}});
 if(r.页面[0]==='admin-violation-types.html'){
  if(r.条款==='正整数，数值越小越靠前')add('违规类型列表按5再10再20排序',['进入违规类型列表','查看类型自上而下顺序'],'类型顺序为T2→T3→T1');
  if(r.条款==='列表中文，用户端按语言展示')add('违规类型后台采用T2中文名',['进入违规类型列表','查看T2类型名称'],'T2类型名称显示垃圾信息');
  if(r.条款==='系统预置、自定义'){
   add('违规类型T1属性为系统预置',['进入违规类型列表','查看T1类型属性'],'T1类型属性为系统预置');
   add('违规类型T2属性为自定义',['进入违规类型列表','查看T2类型属性'],'T2类型属性为自定义');
  }
  if(r.条款==='预置不可删除')add('系统预置T1无可用删除操作',['进入违规类型列表','查看T1删除操作能力'],'T1不提供可用的删除操作');
  if(r.条款==='删除自定义类型 -> 确认后移除'){
   add('取消删除自定义T2保留类型',['进入违规类型列表','点击T2删除入口','点击删除确认弹窗的取消按钮','刷新违规类型列表','查看T2类型记录'],'违规类型列表仍包含T2');
   add('确认删除自定义T2移除本类型',['进入违规类型列表','点击T2删除入口','点击确认删除按钮','刷新违规类型列表','查看T2类型记录'],'违规类型列表不包含T2');
  }
 }
 if(r.页面[0]==='admin-violation-type-detail.html'){
  if(r.条款==='必填正整数'){
   add('违规类型空排序不覆盖原5',['进入T2违规类型详情','清空排序输入框','点击保存按钮','刷新T2违规类型详情','查看已保存排序'],'已保存排序仍为5');
   add('违规类型排序1可保存',['进入T2违规类型详情','清空排序输入框','输入排序1','点击保存按钮','重新进入T2违规类型详情','查看已保存排序'],'已保存排序为1');
  }
  if(r.条款==='创建后不可切换预置 / 自定义')for(const type of ['T1','T2'])add(`${type}已有类型属性不能切换`,[`进入${type}违规类型详情`,'查看类型属性修改能力'],'不提供可修改类型属性的操作');
  if(r.条款==='新建系统生成，编辑只读')add('编辑T2不能修改既有类型ID',['进入T2违规类型详情','查看类型ID修改能力'],'类型ID只读');
 }
 return items;
}
console.log(JSON.stringify(await publishSourceContracts(`${family}/admin`,author,`${family}/complete-admin-violation-type-lifecycle-fields.mjs`)));

import {verifyMainBasis} from '../../scripts/mainbasis.mjs';
import {publishSourceContracts} from './source-contract-publisher.mjs';
const family='work/liveshow-full-261010-001';await verifyMainBasis(process.cwd(),'liveshow-proto');
function author(rule,page,extraction,index){
 const key=rule.页面[0],t=rule.条款,items=[];
 if(!key.startsWith('views/start-live-settings/'))return items;
 const physical=index.页面['start-live-settings.html'];
 const entryEvidence=physical.entryEvidence.map(e=>({路径:rule.来源[0].路径,SHA256:rule.来源[0].SHA256,位置:`MainBasis统一需求文档.md:${e.行}`,原文:e.原文,证明内容:'当前开播设置页的真实控件入口；子视图为同一物理页面的设置状态'}));
 const add=(point,pre,steps,result,type='逻辑校验')=>items.push({执行角色:'主播',目标端:'用户App',入口:physical.file,页面:['start-live-settings.html'],入口证据:entryEvidence,用例契约:{前置条件:['执行角色为主播H1，账号正常、公会有效、认证通过、直播权限开启；当前未直播',...pre],操作步骤:steps,预期结果:[result]},验证子项:point,场景:`验证开播设置的${point}`,用例类型:type});
 const open=['进入开播设置页面','点击房型设置入口'];
 if(key.endsWith('/room-normal.html')&&t.startsWith('选择普通房 -> 清除门票和密码必填校验'))add('普通房清除门票密码必填',['原选择密码房但密码尚未填写'],[...open,'选择普通房','点击房型确认按钮','查看回填房型'],'回填房型为普通房');
 if(key.endsWith('/room-ticket.html')){
  if(t==='门票房受平台功能开关控制，关闭时不可选择')add('门票开关关闭不可选',['平台门票房功能开关已关闭'],[...open,'查看门票房选项'],'门票房不可选择','异常用例');
  if(t.startsWith('选择门票房 -> 平铺展示后台已启用的价格档位')){
   const price=['后台已启用价格档位P1为10金币、P2为100金币；P3为1000金币且已停用，排列顺序P2在P1之前'];
   add('门票仅展示有效档位',price,[...open,'选择门票房','查看门票价格档位'],'可选价格档位为P2、P1');
   add('门票价格切换保持单选',price,[...open,'选择门票房','选择价格档位P1','选择价格档位P2','查看已选价格档位'],'仅P2为选中状态');
   add('门票未选价格拒绝确认',[...price,'本次首次设置门票房，尚未选择任何价格档位'],[...open,'选择门票房','点击房型确认按钮','查看价格校验提示'],'显示“请选择有效的门票价格”','异常用例');
   add('门票选择后停用拒绝确认',[...price,'当前门票房抽屉已经打开并选中P1；后台配合账号在选中之后已停用P1，尚未点击确认'],['点击房型确认按钮','查看价格校验提示'],'显示“请选择有效的门票价格”','异常用例');
  }
 }
 if(key.endsWith('/room-password.html')){
  if(t==='密码房受平台功能开关控制，关闭时不可选择')add('密码房开关关闭不可选',['平台密码房功能开关已关闭'],[...open,'查看密码房选项'],'密码房不可选择','异常用例');
  if(t.startsWith('密码不是 4-12 个数字 -> 不保存')){
   for(const value of ['', '123','1234567890123','12a4'])add(value?`开播密码${value}非法`:'开播密码为空',['平台密码房开关开启'],[...open,'选择密码房',value?'输入房间密码'+value:'清空房间密码','点击房型确认按钮','查看密码校验提示'],'显示“密码必须是4-12个数字”','异常用例');
   for(const value of ['1234','123456789012'])add(`开播密码${value.length}位有效`,['平台密码房开关开启'],[...open,'选择密码房','输入房间密码'+value,'点击房型确认按钮','查看回填房型'],'回填房型为密码房');
  }
  if(t.startsWith('两个开关读取上次确认值')){
   add('首次房型广场默认开启',['H1首次使用密码房，无历史确认值；平台密码房开关开启'],[...open,'选择密码房','查看在广场展示开关'],'在广场展示开关为开启');
   add('首次房型成员限制默认关闭',['H1首次使用密码房，无历史确认值；平台密码房开关开启'],[...open,'选择密码房','查看仅粉丝团成员开关'],'仅粉丝团成员开关为关闭');
   add('无粉丝团不能开启成员限制',['H1尚未创建粉丝团，平台密码房开关开启'],[...open,'选择密码房','点击仅粉丝团成员开关','查看开关状态'],'仅粉丝团成员开关仍为关闭','异常用例');
  }
  if(t==='关闭抽屉或点击遮罩 -> 不保存修改')for(const action of ['点击房型抽屉关闭按钮','点击房型抽屉外遮罩'])add(`${action}不保存修改`,['平台密码房开关开启；上次已确认密码1234、广场展示开启、成员限制关闭'],[...open,'选择密码房','输入房间密码5678','点击在广场展示开关使其关闭',action,'点击房型设置入口','查看在广场展示开关'],'在广场展示开关仍为开启');
 }
 if(key.endsWith('/category.html')){
  if(t==='已下架分类不可新选，历史场次仍保留原分类快照')add('分类下架不能新选',['平台分类C1启用、C2已下架'],['进入开播设置页面','点击直播分类入口','查看当前可选分类'],'可选分类不包含C2','异常用例');
  if(t==='关闭未选择 -> 保留原分类')add('关闭分类保留原值',['当前已选启用分类C1；C2也启用'],['进入开播设置页面','点击直播分类入口','点击分类抽屉关闭按钮','查看回填分类'],'回填分类仍为C1');
 }
 if(key.endsWith('/beauty.html')&&t==='恢复默认 -> 清除选中项并将全部参数重置为 50')add('美颜恢复默认数值',['H1已将一个美颜项目设置为0、一个美型项目设置为100'],['进入开播设置页面','点击美颜设置入口','点击恢复默认按钮','查看美颜和美型参数'],'全部美颜和美型参数为50');
 return items;
}
for(const slug of ['user','guild','admin'])console.log(JSON.stringify({端:slug,...await publishSourceContracts(`${family}/${slug}`,author,`${family}/complete-start-live-contracts.mjs`)}));

import {publishSourceContracts} from './source-contract-publisher.mjs';
import {currentPageEvidence} from './read-current-mainbasis-entry-evidence.mjs';
const family='work/liveshow-full-261010-001';
function author(r,page){
 if(r.页面[0]!=='settings.html')return [];
 const out=[],proof=currentPageEvidence(['settings.html','profile.html']);
 const add=(point,pre,steps,result,role='普通用户U1本人')=>{
  const item={执行角色:role,目标端:'用户App',入口:page.file,入口证据:proof,验证子项:point,场景:`验证本人设置页的${point}`,用例类型:'功能需求',用例契约:{前置条件:pre,操作步骤:steps,预期结果:[result]}};
  const language=point.match(/^主播本人选择(.+?)(?:更新当前语言|关闭语言抽屉)$/u)?.[1];
  if(language)item.状态转换={共同业务对象:'H1当前用户App语言',来源状态:language==='Bahasa Melayu'?'中文':'Bahasa Melayu',触发动作:`点击${language}语言选项`,执行角色:role,操作端:'用户App',目标状态:language,观察端:['用户App']};
  if(point==='拒绝模拟授权后设置状态已拒绝')item.状态转换={共同业务对象:'当前设备App模拟系统通知授权状态',来源状态:'从未申请（未开启）',触发动作:'拒绝本次模拟系统通知授权',执行角色:role,操作端:'用户App',目标状态:'已拒绝',观察端:['用户App']};
  out.push(item);
 };
 const host=['认证主播H1本人正常登录当前用户App，账号身份仍为有效主播，具备本人资料与设置访问资格；无注销申请或并发设置变更','本条通过本人资料页的设置入口操作用户App内主播身份的设置，不将管理后台、公会App或直播房设置作为语言入口'];
 if(r.规则标识==='BR-10AF911AF2305F')add('本人绑定号码中间部分已脱敏',['普通用户U1本人正常登录，已绑定本人马来西亚手机号+60123456789，当前在本人设置页；无联系方式变更','原本地号码为123456789，中间段对应第2至第8位的2345678；本条不规定具体掩码符号或掩码数量'],['查看本人设置页手机号的号码部分','对比显示内容与原号码123456789的中间段2345678'],'显示号码的中间部分隐藏了原中间段2345678的部分原始数字');
 if(r.规则标识==='BR-26EF3A7BFDF8B7'){
  for(const lang of ['中文','English','Bahasa Indonesia','Bahasa Melayu'])add(`主播本人选择${lang}更新当前语言`,[...host,`当前账号语言为${lang==='Bahasa Melayu'?'中文':'Bahasa Melayu'}，尚未选择本条目标语言`],['进入本人资料页','点击设置入口','点击语言入口',`点击${lang}语言选项`,'查看设置中的当前语言'],`当前语言对应${lang}`,'认证主播H1本人');
  add('主播未选语言时默认印尼语',[...host,'当前设备使用新安装App，H1此前从未手动选择语言，账号侧没有已保存语言偏好；不从旧设备继承语言偏好'],['进入本人资料页','点击设置入口','点击语言入口','查看当前选中语言'],'当前选中语言为Bahasa Indonesia','认证主播H1本人');
 }
 if(r.规则标识==='BR-D57B4C521A7AF1')for(const lang of ['中文','English','Bahasa Indonesia','Bahasa Melayu'])add(`主播本人选择${lang}关闭语言抽屉`,[...host,`当前账号语言为${lang==='Bahasa Melayu'?'中文':'Bahasa Melayu'}`],['进入本人资料页','点击设置入口','点击语言入口',`点击${lang}语言选项`,'查看语言选择抽屉'],'语言选择抽屉已关闭','认证主播H1本人');
 if(r.规则标识==='BR-D57B4C521A7AF1')for(const [who,role,pre]of [['普通用户','普通用户U1本人',['普通用户U1本人正常登录，当前为普通身份，无注销申请或并发语言变更']],['主播','认证主播H1本人',host]])for(const field of ['保持当前语言','关闭抽屉'])add(`${who}再次选择已选中文后${field}`,[...pre,'当前用户App语言为中文，当前在本人设置页'],['点击语言入口','点击中文语言选项',field==='保持当前语言'?'查看本人设置页当前语言':'查看语言选择抽屉'],field==='保持当前语言'?'当前用户App语言仍为中文':'语言选择抽屉已关闭',role);
 if(r.规则标识==='BR-35F47C4377AFCD')add('从未申请系统通知时显示模拟授权弹窗',['普通用户U1本人正常登录当前设备，当前在本人设置页','当前App系统通知授权从未申请，手机系统通知状态为未开启；本条验证需求明确的模拟系统授权路径'],['点击系统通知入口','查看本次授权弹窗'],'显示本次模拟系统通知授权弹窗');
 if(r.规则标识==='BR-247DDD4701D0C9')add('拒绝模拟授权后设置状态已拒绝',['普通用户U1本人正常登录当前设备，当前在本人设置页','当前App系统通知授权从未申请，手机系统通知状态为未开启；本条验证需求明确的模拟系统授权路径'],['点击系统通知入口','拒绝本次模拟系统通知授权','查看本人设置页的系统通知状态'],'系统通知状态为已拒绝');
 if(r.规则标识==='BR-386E2F9352D9D4')add('已拒绝通知入口提示前往手机系统设置',['普通用户U1本人正常登录当前设备，当前在本人设置页','当前设备的App系统通知授权状态已拒绝，设置页系统通知字段显示已拒绝'],['点击系统通知入口','查看本次弹窗的提示内容'],'本次弹窗提示说明需要前往手机系统设置开启通知');
 if(r.规则标识==='BR-178CD22F692257')for(const balance of [50,100])for(const [name,content]of [['余额门槛','0≤金币余额<100可注销'],['最终社交与粉丝团清理','最终注销后解除全部社交关系及解散粉丝团'],['七日撤销','注销后七日内可取消注销']])add(`余额${balance}注销弹窗提示${name}`,['普通用户U1本人正常登录，当前在本人设置页，未申请注销',`本条准备U1实际金币余额${balance}金币，余额服务正常且无并发收支；只操作一次注销入口，不把原型演示交替作为真实余额判定`],['点击注销账号入口',`查看本次弹窗关于${name}的提示`],`本次弹窗包含说明${content}的提示`);
 if(['BR-4767023611F1A7','BR-08DD2F20E3A9CA'].includes(r.规则标识)){
  const blocked=r.规则标识==='BR-4767023611F1A7',balance=blocked?100:50;
  add(`余额${balance}注销弹窗提供对应业务选择`,['普通用户U1本人正常登录，当前在本人设置页，未申请注销',`U1实际金币余额为${balance}金币，余额服务正常，无并发收支；本条只验证业务操作集合，不测试按钮视觉位置`],['点击注销账号入口','查看本次弹窗可执行的操作'],`本次弹窗业务操作集合为${blocked?'查看余额、取消':'确认注销、取消'}`);
 }
 if(r.规则标识==='BR-F9CC50DFEE7EFF')add('确认注销后的倒计时弹窗仅可取消',['普通用户U1本人正常登录，当前金币余额50金币，未申请注销；无并发余额变化','当前在本人设置页，注销入口本次按真实余额进入可确认情境'],['点击注销账号入口','点击确认注销按钮','查看本次新弹窗的业务操作'],'本次倒计时弹窗仅提供取消操作');
 return out;
}
console.log(JSON.stringify(await publishSourceContracts(`${family}/user`,author,`${family}/complete-user-settings-role-language-and-dialog-fields.mjs`)));
